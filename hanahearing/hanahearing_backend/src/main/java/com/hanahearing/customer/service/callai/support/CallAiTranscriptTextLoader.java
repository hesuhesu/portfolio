package com.hanahearing.customer.service.callai.support;

import static com.hanahearing.filemanagement.manager.CommonFileManager.readFileBytes;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.FileRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.mapper.CallAiClassificationMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.nio.charset.StandardCharsets;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Component;

/** call_transcript_file 메타를 UTF-8 평문으로 읽는다. */
@Component
@RequiredArgsConstructor
@Slf4j
public class CallAiTranscriptTextLoader {

	private final CallAiClassificationMapper mapper;

	public String readUtf8(FileRow file) {
		return new String(
				readFileBytes(file.getFileKey(), file.getFileOrgName(), file.getFileUrl()),
				StandardCharsets.UTF_8);
	}

	/** 분류용 메인 전사 — 파일 없으면 NOT_FOUND_FILE */
	public String readMainTranscript(RequestRow request) {
		FileRow transcriptFile = mapper.selectTranscriptFileByKey(request.getTranscriptFileKey());
		if (transcriptFile == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}
		return readUtf8(transcriptFile);
	}

	/** stt 포함 파일명의 보조 전사 — 없으면 빈 문자열 */
	public String readSttText(Long requestId) {
		if (requestId == null) {
			return "";
		}
		List<FileRow> transcriptFiles = mapper.selectTranscriptFilesByRequestId(requestId);
		return transcriptFiles.stream()
				.filter(file -> file.getFileOrgName() != null)
				.filter(file -> file.getFileOrgName().toLowerCase().contains("stt"))
				.findFirst()
				.map(this::readUtf8)
				.orElse("");
	}

	/** pending 상세 UI용 — 실패·누락 시 빈 문자열과 warn 로그 */
	public String readForPendingDetail(RequestRow request) {
		if (request == null || StringUtils.isBlank(request.getTranscriptFileKey())) {
			return "";
		}
		try {
			FileRow file = mapper.selectTranscriptFileByKey(request.getTranscriptFileKey());
			if (file == null) {
				return "";
			}
			return readUtf8(file);
		} catch (Exception e) {
			log.warn("[call-ai] pending 상세 전사 본문 로드 실패 requestId={}", request.getRequestId(), e);
			return "";
		}
	}
}
