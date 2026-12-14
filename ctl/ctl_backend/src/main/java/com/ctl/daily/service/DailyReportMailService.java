package com.ctl.daily.service;

import com.ctl.common.entity.DailyReportMailHistory;
import com.ctl.common.model.Member;
import com.ctl.daily.mapper.DailyReportMailHistoryMapper;
import com.ctl.daily.mapper.DailyReportMapper;
import com.ctl.daily.properties.DailyReportProperties;
import jakarta.mail.*;
import jakarta.mail.internet.MimeUtility;
import jakarta.mail.search.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.*;


@Slf4j
@Service
@RequiredArgsConstructor
public class DailyReportMailService {

    private final DailyReportProperties properties;
    private final DailyReportService dailyReportService;
    private final DailyReportMapper dailyReportMapper;
    private final DailyReportMailHistoryMapper dailyReportMailHistoryMapper;

    public void fetchAndUploadDailyReports() {
        Long memberId = dailyReportMapper.findMemberIdByEmail(properties.getMail().getUsername().trim());
        if (memberId == null) {
            log.error(
                    "데일리 리포트 메일 업로드 회원을 찾을 수 없습니다. member_info.email={}",
                    properties.getMail().getUsername()
            );
            return;
        }

        Member uploader = Member.builder().id(memberId).build();

        Store store = null;
        Folder inbox = null;

        try {
            Properties props = new Properties();
            props.put("mail.store.protocol", "imaps");
            props.put("mail.imaps.ssl.enable", "true");
            props.put("mail.imaps.host", properties.getMail().getHost());
            props.put("mail.imaps.port", String.valueOf(properties.getMail().getPort()));

            Session session = Session.getInstance(props);

            store = session.getStore("imaps");
            store.connect(
                    properties.getMail().getHost(),
                    properties.getMail().getUsername(),
                    properties.getMail().getPassword()
            );

            inbox = store.getFolder(properties.getMail().getFolder());
            inbox.open(Folder.READ_WRITE);

            // 메일 제목 날짜는 전일 기준 (예: 08/13 실행 → "... - 08/12/2026")
            String expectedSubject = targetSubject();
            SearchTerm subjectTerm = new SubjectTerm(expectedSubject);
            SearchTerm fromTerm = new FromStringTerm(properties.getCondition().getFrom());

            Message[] messages = inbox.search(
                    new AndTerm(subjectTerm, fromTerm)
            );

            log.info("fetchAndUploadDailyReports 로그 - 검색 제목: {}, from: {}, 메일 수: {}",
                    expectedSubject, properties.getCondition().getFrom(), messages.length);

            for (Message message : messages) {
                String messageId = getMessageId(message);

                if (dailyReportMailHistoryMapper.existsByMessageId(messageId)) {
                    log.info("fetchAndUploadDailyReports 로그 - 이미 처리된 메일입니다. messageId={}", messageId);
                    continue;
                }

                if (!isTargetMail(message)) {
                    continue;
                }

                processMail(message, uploader, messageId);
            }

        } catch (Exception e) {
            log.error("fetchAndUploadDailyReports 로그 - 데일리 리포트 메일 연동 실패", e);
        } finally {
            closeQuietly(inbox, store);
        }
    }

    /** 메일 제목에 들어가는 날짜는 실행일 기준 하루 전 */
    private String targetSubject() {
        String reportDate = LocalDate.now()
                .minusDays(1)
                .format(DateTimeFormatter.ofPattern("MM/dd/yyyy"));

        return properties.getCondition().getSubjectPrefix() + " - " + reportDate;
    }

    private boolean isTargetMail(Message message) throws MessagingException {
        String subject = message.getSubject();
        String expectedSubject = targetSubject();

        boolean subjectMatched = subject != null
                && subject.trim().equals(expectedSubject);

        boolean fromMatched = Arrays.stream(message.getFrom())
                .anyMatch(address ->
                        address.toString().contains(properties.getCondition().getFrom())
                );

        log.info("isTargetMail - 메일 제목: {}, 기대 제목: {}, 대상 여부: {}",
                subject, expectedSubject, subjectMatched && fromMatched);

        return subjectMatched && fromMatched;
    }

    private void processMail(Message message, Member uploader, String messageId) {
        try {
            boolean uploaded = uploadAttachments(message, uploader);

            if (!uploaded) {
                log.warn("processMail - 처리 대상 메일이지만 업로드 가능한 첨부파일이 없습니다. subject={}", message.getSubject());

                dailyReportMailHistoryMapper.insert(
                        buildHistory(message, messageId, "FAIL", "업로드 가능한 첨부파일이 없습니다.")
                );

                return;
            }

            dailyReportMailHistoryMapper.insert(
                    buildHistory(message, messageId, "SUCCESS", null)
            );

            log.info("processMail - 메일 처리 완료. subject={}", message.getSubject());

        } catch (Exception e) {
            log.error("processMail - 메일 처리 실패. messageId={}", messageId, e);

            try {
                dailyReportMailHistoryMapper.insert(
                        buildHistory(message, messageId, "FAIL", e.getMessage())
                );
            } catch (Exception historyException) {
                log.error("processMail - 메일 처리 실패 이력 저장 실패. messageId={}", messageId, historyException);
            }
        }
    }

    private boolean uploadAttachments(Message message, Member uploader) throws Exception {
        Object content = message.getContent();

        if (!(content instanceof Multipart multipart)) {
            return false;
        }

        return uploadFromMultipart(multipart, uploader);
    }

    private boolean uploadFromMultipart(Multipart multipart, Member uploader) throws Exception {
        boolean uploaded = false;

        for (int i = 0; i < multipart.getCount(); i++) {
            BodyPart part = multipart.getBodyPart(i);

            if (part.getContent() instanceof Multipart nestedMultipart) {
                uploaded = uploadFromMultipart(nestedMultipart, uploader) || uploaded;
                continue;
            }

            String disposition = part.getDisposition();
            String fileName = part.getFileName();

            if (disposition == null || fileName == null) {
                continue;
            }

            if (!Part.ATTACHMENT.equalsIgnoreCase(disposition)) {
                continue;
            }

            fileName = MimeUtility.decodeText(fileName);

            if (!isDailyReportFile(fileName)) {
                log.info("uploadFromMultipart - 지원하지 않는 첨부파일 확장자: {}", fileName);
                continue;
            }

            try (InputStream inputStream = part.getInputStream()) {
                dailyReportService.upload(fileName, inputStream, uploader);
            }

            uploaded = true;
            log.info("uploadFromMultipart - 첨부파일 업로드 완료: {}", fileName);
        }

        return uploaded;
    }


    private boolean isDailyReportFile(String fileName) {
        String lowerName = fileName.toLowerCase();

        return lowerName.endsWith(".xlsx")
                || lowerName.endsWith(".xls")
                || lowerName.endsWith(".csv");
    }


    private void closeQuietly(Folder folder, Store store) {
        try {
            if (folder != null && folder.isOpen()) {
                folder.close(false);
            }

            if (store != null && store.isConnected()) {
                store.close();
            }
        } catch (Exception ignored) {
        }
    }

    private String getMessageId(Message message) throws MessagingException {
        String[] headers = message.getHeader("Message-ID");

        if (headers != null && headers.length > 0) {
            return headers[0];
        }

        return message.getFolder().getFullName() + ":" + message.getMessageNumber();
    }

    private DailyReportMailHistory buildHistory(
            Message message,
            String messageId,
            String status,
            String errorMessage
    ) throws MessagingException {

        return DailyReportMailHistory.builder()
                .messageId(messageId)
                .subject(message.getSubject())
                .fromAddress(getFromAddress(message))
                .receivedAt(toLocalDateTime(message.getReceivedDate()))
                .processedAt(LocalDateTime.now())
                .status(status)
                .errorMessage(errorMessage)
                .build();
    }

    private String getFromAddress(Message message) throws MessagingException {
        Address[] froms = message.getFrom();

        if (froms == null || froms.length == 0) {
            return null;
        }

        return froms[0].toString();
    }
    private LocalDateTime toLocalDateTime(Date date) {
        if (date == null) {
            return null;
        }

        return date.toInstant()
                .atZone(ZoneId.systemDefault())
                .toLocalDateTime();
    }

}
