package com.healingsam.angeljournal.user.usage.status.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.healingsam.angeljournal.common.converter.LibreOfficeConverter;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.MapperUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.common.utils.TimeUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.diary.log.mapper.DiaryLogMapper;
import com.healingsam.angeljournal.user.domain.HealthConsultationCard;
import com.healingsam.angeljournal.user.domain.HealthConsultationCard.ExtendInfo;
import com.healingsam.angeljournal.user.domain.HospitalTransfer;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.file.dto.req.File;
import com.healingsam.angeljournal.user.file.dto.req.FileModifyReq;
import com.healingsam.angeljournal.user.file.dto.req.FileSaveReq;
import com.healingsam.angeljournal.user.file.enums.FileDomain;
import com.healingsam.angeljournal.user.file.enums.FileType;
import com.healingsam.angeljournal.user.file.mapper.FileMapper;
import com.healingsam.angeljournal.user.file.service.FileService;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.usage.status.dto.req.HealthConsultationCardReq;
import com.healingsam.angeljournal.user.usage.status.dto.req.HealthConsultationStudentReq;
import com.healingsam.angeljournal.user.usage.status.dto.req.HighFrequencyStudentReq;
import com.healingsam.angeljournal.user.usage.status.dto.req.HospitalTransferReq;
import com.healingsam.angeljournal.user.usage.status.dto.req.HospitalTransferStudentReq;
import com.healingsam.angeljournal.user.usage.status.dto.res.HealthConsultationStudentRes;
import com.healingsam.angeljournal.user.usage.status.dto.res.HighFrequencyStudentRes;
import com.healingsam.angeljournal.user.usage.status.dto.res.HospitalTransferStudentRes;
import com.healingsam.angeljournal.user.usage.status.mapper.UsageStatusMapper;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class UsageStatusService {

    private final UsageStatusMapper usageStatusMapper;
    private final SchoolMapper schoolMapper;
    private final FileUtils fileUtils;
    private final DiaryLogMapper diaryLogMapper;
    private final FileService fileService;
    private final FileMapper fileMapper;
    private final LibreOfficeConverter libreOfficeConverter;
    private final AuthUtils authUtils;

    // 다빈도 이용학생 목록
    public List<HighFrequencyStudentRes> findHighFrequencyList(HighFrequencyStudentReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        // 학교 조회
        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        // 학교 급 목록
        List<String> subList =
            school.getType() != null && !school.getType().equals("A") ? List.of(school.getType())
                : Arrays.stream(school.getSchoolSub().split(",")).toList();

        // 학교 급 유효성 체크
        if (request.getSchoolSub() != null) {
            if (!subList.contains(request.getSchoolSub().name())) {
                log.error("학교 급 데이터 오류 - 학교oid: {}, 요청 sub: {}", school.getOid(),
                    request.getSchoolSub());
                throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
            }
        }

        if (request.getSchoolSub() == null) {
            if (school.getType().equals("A")) {
                request.setOriginSchoolSub(school.getSchoolSub());
            } else {
                request.setOriginSchoolSub(school.getType());
            }
        } else {
            request.setOriginSchoolSub(request.getSchoolSub().name());
        }

        return usageStatusMapper.selectHighFrequencyStudentList(request);
    }

    // 다빈도 이용학생 목록 테이블 내용 엑셀 다운로드
    public byte[] downloadExcelByHighFrequency(HighFrequencyStudentReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        List<HighFrequencyStudentRes> highFrequencyList = findHighFrequencyList(request);

        if (highFrequencyList.isEmpty()) {
            throw new CommonException(ExceptionCode.HIGH_FREQUENCY_LIST_EMPTY);
        }

        try {
            String fileName = "다빈도_이용학생_목록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 학교명
            StringBuilder schoolInfo = new StringBuilder();
            schoolInfo.append("학교명 : ").append(school.getSchoolName());

            if (request.getSchoolSub() != null) {
                schoolInfo.append("(").append(request.getSchoolSub().getDescription()).append(")");
            }

            sheet.getRow(2).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(schoolInfo.toString());

            // 기간
            String period = "기간 : ";

            if (request.getStartDate() != null && request.getEndDate() != null
                && !request.getStartDate().isEmpty() && !request.getEndDate().isEmpty()) {
                period += request.getStartDate() + " - " + request.getEndDate();
            } else {
                period += "없음";
            }

            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(period);

            int row = 5;
            for (int i = 1; i <= highFrequencyList.size(); i++) {

                HighFrequencyStudentRes highFrequencyStudent = highFrequencyList.get(i - 1);

                Row currentRow = sheet.getRow(row);
                if (currentRow == null) {
                    currentRow = sheet.createRow(row);
                }

                // 윗 행 셀 스타일 복사 (입력 첫 행 제외)
                if (row > 5) {
                    for (int j = 0; j <= 6; j++) {
                        currentRow.getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellStyle(sheet.getRow(row - 1)
                                .getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .getCellStyle());
                    }
                }

                // No
                currentRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(i);

                // 개인번호
//                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
//                    .setCellValue(highFrequencyStudent.getStdIdfyNo());

                // 학년-반
                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    highFrequencyStudent.getGrade() != null
                        && highFrequencyStudent.getClassName() != null ?
                        highFrequencyStudent.getGrade() + " - "
                            + highFrequencyStudent.getClassName() : "");

                // 이름/성별
                String nameGender = highFrequencyStudent.getName();
                if (highFrequencyStudent.getGender() != null) {
                    nameGender += "/" + (highFrequencyStudent.getGender().equals("M") ? "남성"
                        : highFrequencyStudent.getGender().equals("F") ? "여성" : "기타");
                }

                currentRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(nameGender);

                // 요보호
                currentRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    highFrequencyStudent.getTocareYn() != null
                        && highFrequencyStudent.getTocareYn() == YN.Y ? "해당" : "해당없음");

                // 요보호
                currentRow.getCell(4, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    highFrequencyStudent.getSpecialYn() != null
                        && highFrequencyStudent.getSpecialYn() == YN.Y ? "해당" : "해당없음");

                // 이용횟수
                currentRow.getCell(5, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(highFrequencyStudent.getCount());

                row++;
            }

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    // 병원이송현황
    public List<HospitalTransferStudentRes> findHospitalTransferList(
        HospitalTransferStudentReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        // 학교 조회
        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        // 학교 급 목록
        List<String> subList =
            school.getType() != null && !school.getType().equals("A") ? List.of(school.getType())
                : Arrays.stream(school.getSchoolSub().split(",")).toList();

        // 학교 급 유효성 체크
        if (request.getSchoolSub() != null) {
            if (!subList.contains(request.getSchoolSub().name())) {
                log.error("학교 급 데이터 오류 - 학교oid: {}, 요청 sub: {}", school.getOid(),
                    request.getSchoolSub());
                throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
            }
        }

        if (request.getSchoolSub() == null) {
            if (school.getType().equals("A")) {
                request.setOriginSchoolSub(school.getSchoolSub());
            } else {
                request.setOriginSchoolSub(school.getType());
            }
        } else {
            request.setOriginSchoolSub(request.getSchoolSub().name());
        }

        return usageStatusMapper.selectHospitalTransferStudentList(request);
    }

    // 병원 이송 현황 입력 데이터
    public HospitalTransfer findHospitalTransfer(int oid) {
        HospitalTransfer hospitalTransfer = usageStatusMapper.selectHospitalTransferByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.HOSPITAL_TRANSFER_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(hospitalTransfer.getDiaryLogOid()));

        return hospitalTransfer;
    }

    // 건강상담 카드 입력 데이터
    public HealthConsultationCard findHealthConsultationCard(int oid, boolean modify)
        throws InvocationTargetException, NoSuchMethodException, IllegalAccessException {
        HealthConsultationCard healthConsultationCard = usageStatusMapper.selectHealthConsultationCardByOid(
                oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.HEALTH_CONSULTANT_CARD_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(healthConsultationCard.getDiaryLogOid()));

        if (healthConsultationCard.getExtendData() != null
            && !healthConsultationCard.getExtendData().isEmpty()) {
            if (healthConsultationCard.getExtendList() == null) {
                healthConsultationCard.setExtendList(new ArrayList<>());
            }
            healthConsultationCard.setExtendList(
                MapperUtils.toObject(healthConsultationCard.getExtendData(),
                    new TypeReference<List<ExtendInfo>>() {
                    }));
            // extendList가 있으면 15번부터 consultN* 형태의 동적 키로 응답에 평탄화
            for (int i = 0; i < healthConsultationCard.getExtendList().size(); i++) {
                int no = 15 + i;
                ExtendInfo ex = healthConsultationCard.getExtendList().get(i);
                healthConsultationCard.getDynamicFields()
                    .put("consult" + no + "Date", ex.getConsultDate());
                healthConsultationCard.getDynamicFields()
                    .put("consult" + no + "Content", ex.getConsultContent());
                healthConsultationCard.getDynamicFields()
                    .put("consult" + no + "Memo", ex.getConsultMemo());
            }
        }

        if (!modify) {
            setCurrentDate(healthConsultationCard);
        }

        return healthConsultationCard;
    }

    // 최근에 입력한 건강상담 카드 입력 데이터
    public HealthConsultationCard findHealthConsultationCardLast(int diaryLogOid)
        throws InvocationTargetException, NoSuchMethodException, IllegalAccessException {

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(diaryLogOid));

        HealthConsultationCard healthConsultationCard = usageStatusMapper.selectHealthConsultationCardLast(
                diaryLogOid)
            .orElse(null);

        if (healthConsultationCard == null) {

            healthConsultationCard = new HealthConsultationCard();
        }

        if (healthConsultationCard.getExtendData() != null
            && !healthConsultationCard.getExtendData().isEmpty()) {
            if (healthConsultationCard.getExtendList() == null) {
                healthConsultationCard.setExtendList(new ArrayList<>());
            }
            healthConsultationCard.setExtendList(
                MapperUtils.toObject(healthConsultationCard.getExtendData(),
                    new TypeReference<List<ExtendInfo>>() {
                    }));
            // extendList가 있으면 15번부터 consultN* 형태의 동적 키로 응답에 평탄화
            for (int i = 0; i < healthConsultationCard.getExtendList().size(); i++) {
                int no = 15 + i;
                ExtendInfo ex = healthConsultationCard.getExtendList().get(i);
                healthConsultationCard.getDynamicFields()
                    .put("consult" + no + "Date", ex.getConsultDate());
                healthConsultationCard.getDynamicFields()
                    .put("consult" + no + "Content", ex.getConsultContent());
                healthConsultationCard.getDynamicFields()
                    .put("consult" + no + "Memo", ex.getConsultMemo());
            }
        }

        setCurrentDate(healthConsultationCard);

        return healthConsultationCard;
    }

    // consultNDate를 기준으로 마지막 기입 다음 행에 현재 날짜를 자동 기입
    // 1~14를 초과하면 extendList의 다음 요소(=15부터)에 날짜만 채워 응답으로 내려준다
    private void setCurrentDate(HealthConsultationCard card)
        throws NoSuchMethodException, InvocationTargetException, IllegalAccessException {
        String today = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));

        // 1) 1~14 범위 내에서 마지막 사용 인덱스 탐색
        int lastIdx = 0;
        for (int i = 1; i <= 14; i++) {
            Method getDate = card.getClass().getMethod("getConsult" + i + "Date");
            Method getContent = card.getClass().getMethod("getConsult" + i + "Content");
            Method getMemo = card.getClass().getMethod("getConsult" + i + "Memo");
            String d = (String) getDate.invoke(card);
            String c = (String) getContent.invoke(card);
            String m = (String) getMemo.invoke(card);
            boolean used = (d != null && !d.isEmpty()) || (c != null && !c.isEmpty()) || (m != null
                && !m.isEmpty());
            if (used) {
                lastIdx = i;
            }
        }

        // 2) extendList 사용 여부를 반영해 전체 마지막 인덱스 계산
        int extendSize = card.getExtendList() == null ? 0 : card.getExtendList().size();
        if (extendSize > 0) {
            lastIdx = Math.max(lastIdx, 14 + extendSize);
        }

        // 3) 다음 행에 날짜 채우기
        int nextIdx = lastIdx + 1;
        if (nextIdx <= 14) {
            Method setDate = card.getClass()
                .getMethod("setConsult" + nextIdx + "Date", String.class);
            setDate.invoke(card, today);
            return;
        }

        // nextIdx >= 15 → extendList에 빈 행 추가(날짜만 today), 응답 동적 필드도 채워서 프론트로 전달
        HealthConsultationCard.ExtendInfo newInfo = HealthConsultationCard.ExtendInfo.builder()
            .consultDate(today)
            .consultContent(null)
            .consultMemo(null)
            .build();
        if (card.getExtendList() == null) {
            card.setExtendList(new ArrayList<>());
        }
        card.getExtendList().add(newInfo);

        // 동적 필드(consult{N}*)로도 내려가도록 세팅
        int dynamicNo = nextIdx; // 15부터
        card.getDynamicFields().put("consult" + dynamicNo + "Date", today);
        card.getDynamicFields().put("consult" + dynamicNo + "Content", null);
        card.getDynamicFields().put("consult" + dynamicNo + "Memo", null);
    }

    // 병원이송현황 목록 테이블 내용 엑셀 다운로드
    public byte[] downloadExcelByHospitalTransfer(HospitalTransferStudentReq request) {

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(school.getOid());

        List<HospitalTransferStudentRes> hospitalTransferList = findHospitalTransferList(request);

        if (hospitalTransferList.isEmpty()) {
            throw new CommonException(ExceptionCode.HOSPITAL_TRANSFER_LIST_EMPTY);
        }

        try {
            String fileName = "병원이송현황_목록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 학교명
            StringBuilder schoolInfo = new StringBuilder();
            schoolInfo.append("학교명 : ").append(school.getSchoolName());

            if (request.getSchoolSub() != null) {
                schoolInfo.append("(").append(request.getSchoolSub().getDescription()).append(")");
            }

            sheet.getRow(2).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(schoolInfo.toString());

            // 기간
            String period = "기간 : ";

            if (request.getStartDate() != null && request.getEndDate() != null
                && !request.getStartDate().isEmpty() && !request.getEndDate().isEmpty()) {
                period += request.getStartDate() + " - " + request.getEndDate();
            } else {
                period += "없음";
            }

            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(period);

            int row = 5;
            for (int i = 1; i <= hospitalTransferList.size(); i++) {

                HospitalTransferStudentRes hospitalTransfer = hospitalTransferList.get(i - 1);

                Row currentRow = sheet.getRow(row);
                if (currentRow == null) {
                    currentRow = sheet.createRow(row);
                }

                // 윗 행 셀 스타일 복사 (입력 첫 행 제외)
                if (row > 5) {
                    for (int j = 0; j <= 7; j++) {
                        currentRow.getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellStyle(sheet.getRow(row - 1)
                                .getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .getCellStyle());
                    }
                }

                // No
                currentRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(i);

                // 학년-반
                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    hospitalTransfer.getGrade() != null && hospitalTransfer.getClassName() != null ?
                        hospitalTransfer.getGrade() + " - " + hospitalTransfer.getClassName() : "");

                // 이름/성별
                String nameGender = hospitalTransfer.getName();
                if (hospitalTransfer.getGender() != null) {
                    nameGender += "/" + (hospitalTransfer.getGender().equals("M") ? "남성"
                        : hospitalTransfer.getGender().equals("F") ? "여성" : "기타");
                }

                currentRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(nameGender);

                // 요보호
                currentRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    hospitalTransfer.getTocareYn() != null && hospitalTransfer.getTocareYn()
                        .equals("Y") ? "해당" : "해당없음");

                // 특수
                currentRow.getCell(4, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    hospitalTransfer.getSpecialYn() != null && hospitalTransfer.getSpecialYn()
                        .equals("Y") ? "해당" : "해당없음");

                // 증상
                currentRow.getCell(5, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(hospitalTransfer.getSymptom());

                // 처치
                currentRow.getCell(6, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(hospitalTransfer.getTreatment());

                // 일시
                currentRow.getCell(7, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    hospitalTransfer.getDate()
                        .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")));

                row++;
            }

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    // 건강상담 이용현황
    public List<HealthConsultationStudentRes> findHealthConsultationList(
        HealthConsultationStudentReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        // 학교 조회
        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        // 학교 급 목록
        List<String> subList =
            school.getType() != null && !school.getType().equals("A") ? List.of(school.getType())
                : Arrays.stream(school.getSchoolSub().split(",")).toList();

        // 학교 급 유효성 체크
        if (request.getSchoolSub() != null) {
            if (!subList.contains(request.getSchoolSub().name())) {
                log.error("학교 급 데이터 오류 - 학교oid: {}, 요청 sub: {}", school.getOid(),
                    request.getSchoolSub());
                throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
            }
        }

        if (request.getSchoolSub() == null) {
            if (school.getType().equals("A")) {
                request.setOriginSchoolSub(school.getSchoolSub());
            } else {
                request.setOriginSchoolSub(school.getType());
            }
        } else {
            request.setOriginSchoolSub(request.getSchoolSub().name());
        }

        return usageStatusMapper.selectHealthConsultationStudentList(request);
    }

    // 건강상담 이용현황 목록 테이블 내용 엑셀 다운로드
    public byte[] downloadExcelByHealthConsultation(HealthConsultationStudentReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        List<HealthConsultationStudentRes> healthConsultationList = findHealthConsultationList(
            request);

        if (healthConsultationList.isEmpty()) {
            throw new CommonException(ExceptionCode.HEALTH_CONSULTATION_LIST_EMPTY);
        }

        try {
            String fileName = "건강상담_이용현황_목록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 학교명
            StringBuilder schoolInfo = new StringBuilder();
            schoolInfo.append("학교명 : ").append(school.getSchoolName());

            if (request.getSchoolSub() != null) {
                schoolInfo.append("(").append(request.getSchoolSub().getDescription()).append(")");
            }

            sheet.getRow(2).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(schoolInfo.toString());

            // 기간
            String period = "기간 : ";

            if (request.getStartDate() != null && request.getEndDate() != null
                && !request.getStartDate().isEmpty() && !request.getEndDate().isEmpty()) {
                period += request.getStartDate() + " - " + request.getEndDate();
            } else {
                period += "없음";
            }

            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(period);

            int row = 5;
            for (int i = 1; i <= healthConsultationList.size(); i++) {

                HealthConsultationStudentRes healthConsultation = healthConsultationList.get(i - 1);

                Row currentRow = sheet.getRow(row);
                if (currentRow == null) {
                    currentRow = sheet.createRow(row);
                }

                // 윗 행 셀 스타일 복사 (입력 첫 행 제외)
                if (row > 5) {
                    for (int j = 0; j <= 7; j++) {
                        currentRow.getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellStyle(sheet.getRow(row - 1)
                                .getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .getCellStyle());
                    }
                }

                // No
                currentRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(i);

                // 학년-반
                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    healthConsultation.getGrade() != null
                        && healthConsultation.getClassName() != null ? healthConsultation.getGrade()
                        + " - " + healthConsultation.getClassName() : "");

                // 이름/성별
                String nameGender = healthConsultation.getName();
                if (healthConsultation.getGender() != null) {
                    nameGender += "/" + (healthConsultation.getGender().equals("M") ? "남성"
                        : healthConsultation.getGender().equals("F") ? "여성" : "기타");
                }

                currentRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(nameGender);

                // 요보호
                currentRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    healthConsultation.getTocareYn() != null && healthConsultation.getTocareYn()
                        .equals("Y") ? "해당" : "해당없음");

                // 특수
                currentRow.getCell(4, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    healthConsultation.getSpecialYn() != null && healthConsultation.getSpecialYn()
                        .equals("Y") ? "해당" : "해당없음");

                // 증상
                currentRow.getCell(5, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(healthConsultation.getSymptom());

                // 처치
                currentRow.getCell(6, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(healthConsultation.getTreatment());

                // 일시
                currentRow.getCell(7, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    healthConsultation.getDate()
                        .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")));

                row++;
            }

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    // 건강관리 및 상담카드 내용 생성/수정
    @Transactional
    public HealthConsultationCard upsertHealthConsultationCard(HealthConsultationCardReq request,
        AuthenticationObject ao) throws NoSuchFieldException, IllegalAccessException {

//        diaryLogMapper.selectByOid(request.getDiaryLogOid())
//            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_LOG_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(request.getDiaryLogOid()));

        request.emptyStringToNull();

        HealthConsultationCard healthConsultationCard = request.toEntity();

        healthConsultationCard.setUpdateMemoid(ao.getMember().getOid());

        if (request.getOid() == null) {

            if (!usageStatusMapper.selectHealthConsultationCardByDiaryLogOid(
                    request.getDiaryLogOid())
                .isEmpty()) {
                throw new CommonException(
                    ExceptionCode.HEALTH_CONSULTATION_CARD_EXIST_AS_DIARY_LOG);
            }

            healthConsultationCard.setRegistMemoid(ao.getMember().getOid());

            if (request.getExtendList() != null && !request.getExtendList().isEmpty()) {
                healthConsultationCard.setExtendData(
                    MapperUtils.toJSON(request.getExtendList()));
            }

            usageStatusMapper.insertHealthConsultationCard(healthConsultationCard);
        } else {
            usageStatusMapper.selectHealthConsultationCardByOid(
                request.getOid()).orElseThrow(
                () -> new CommonException(ExceptionCode.HEALTH_CONSULTANT_CARD_NOT_FOUND));

            usageStatusMapper.updateHealthConsultationCard(healthConsultationCard);
        }

        HealthConsultationCard response = usageStatusMapper.selectHealthConsultationCardByOid(
                healthConsultationCard.getOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.HEALTH_CONSULTANT_CARD_NOT_FOUND));

        // 엑셀 만들어서 PDF 파일 저장하기
        byte[] excelBytes = downloadHealthConsultationExcel(response.getOid());

//        byte[] pdfBytes = ExcelUtils.convertExcelBytesToPdfBytes(excelBytes);
        byte[] pdfBytes = libreOfficeConverter.convertToPdf(excelBytes, "건강상담");

        // 기존 파일 있으면 삭제
//        List<File> fileList = fileMapper.selectByParentDomainOid(
//            FileDomain.HEALTH_CONSULTATION_CARD.getParentColumn(),
//            FileDomain.HEALTH_CONSULTATION_CARD.getTable(), response.getOid());
//
//        for (File file : fileList) {
//            fileService.removeFile(FileDomain.HEALTH_CONSULTATION_CARD, file.getOid());
//        }

        if (request.getOid() == null) {
            fileService.saveFile(
                FileSaveReq.builder().fileDomain(FileDomain.HEALTH_CONSULTATION_CARD)
                    .fileType(FileType.PDF).parentDomainOid(response.getOid()).build(), List.of(
                    new MockMultipartFile("건강상담_카드_" + response.getOid() + ".pdf",// form field name
                        "건강상담_카드_" + response.getOid() + ".pdf",              // original file name
                        "application/pdf",           // MIME type
                        pdfBytes             // file bytes
                    )));
        } else {
            File file = fileMapper.selectByParentDomainOid(
                FileDomain.HEALTH_CONSULTATION_CARD.getParentColumn(),
                FileDomain.HEALTH_CONSULTATION_CARD.getTable(), response.getOid()).getFirst();

            fileService.modifyFile(
                FileModifyReq.builder().fileDomain(FileDomain.HEALTH_CONSULTATION_CARD)
                    .fileOid(file.getOid())
                    .fileType(FileType.PDF).parentDomainOid(response.getOid()).build(),
                new MockMultipartFile("건강상담_카드_" + response.getOid() + ".pdf",// form field name
                    "건강상담_카드_" + response.getOid() + ".pdf",              // original file name
                    "application/pdf",           // MIME type
                    pdfBytes             // file bytes
                ));
        }

        return response;
    }

    // 건강관리 및 상담카드 내용 엑셀 다운로드
    @Transactional
    public byte[] downloadHealthConsultationExcel(int oid) {

        HealthConsultationCard healthConsultationCard = usageStatusMapper.selectHealthConsultationCardByOid(
                oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.HEALTH_CONSULTANT_CARD_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(healthConsultationCard.getDiaryLogOid()));

        // extendData 역직렬화 → extendList 구성
        if (healthConsultationCard.getExtendData() != null
            && !healthConsultationCard.getExtendData().isEmpty()) {
            if (healthConsultationCard.getExtendList() == null) {
                healthConsultationCard.setExtendList(new ArrayList<>());
            }
            healthConsultationCard.setExtendList(
                MapperUtils.toObject(healthConsultationCard.getExtendData(),
                    new TypeReference<List<HealthConsultationCard.ExtendInfo>>() {
                    }));
        }

        try {
            String fileName = "건강상담_및_상담카드.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 문서 번호
//            sheet.getRow(0)
//                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
//                .setCellValue("NO. " + healthConsultationCard.getNumber());

            // 학생명
            sheet.getRow(2)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getStudentName());

            // 학생 번호
            sheet.getRow(2)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getStudentNumber());

            // 학년반
            sheet.getRow(2)
                .getCell(ExcelUtils.getColumnIndex("F"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getGradeClass());

            // 성별
            sheet.getRow(3)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getGender());

            // 비고
            sheet.getRow(3)
                .getCell(ExcelUtils.getColumnIndex("F"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getMemo());

            // 보호자1 성명
            sheet.getRow(4)
                .getCell(ExcelUtils.getColumnIndex("E"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getGuardian1Name());

            // 보호자1 연락처
            sheet.getRow(4)
                .getCell(ExcelUtils.getColumnIndex("H"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getGuardian1Tel());

            // 보호자2 성명
            sheet.getRow(5)
                .getCell(ExcelUtils.getColumnIndex("E"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getGuardian1Name());

            // 보호자2 연락처
            sheet.getRow(5)
                .getCell(ExcelUtils.getColumnIndex("H"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getGuardian1Tel());

            // 병명
            sheet.getRow(7)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getDiseaseName());

            // 병력
            sheet.getRow(8)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getDiseaseHistory());

            // 진료 의료기관 - 병원명/해당과
            String hospital = healthConsultationCard.getHospitalName() != null
                && !healthConsultationCard.getHospitalName().isEmpty() ? "☑병원명: "
                + healthConsultationCard.getHospitalName() : "□병원명:";
            hospital += "\n";
            hospital += healthConsultationCard.getHospitalDepartment() != null
                && !healthConsultationCard.getHospitalDepartment().isEmpty() ? "☑해당과: "
                + healthConsultationCard.getHospitalDepartment() : "□해당과:";

            sheet.getRow(9)
                .getCell(ExcelUtils.getColumnIndex("E"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospital);

            // 치료 내용
            sheet.getRow(10)
                .getCell(ExcelUtils.getColumnIndex("E"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getTreatment());

            // 현재 건강상태
            sheet.getRow(11)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getHealthMemo());

            // 하드코딩 주의
            // 현재 건강상태
            sheet.getRow(12)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getCaution());

            // 건상 상담 내용 리스트 (1~5)
            sheet.getRow(15) // 날짜
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult1Date());
            sheet.getRow(15) // 내용
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult1Content());
            sheet.getRow(15) // 비고
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult1Memo());

            sheet.getRow(16)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult2Date());
            sheet.getRow(16)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult2Content());
            sheet.getRow(16)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult2Memo());

            sheet.getRow(17)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult3Date());
            sheet.getRow(17)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult3Content());
            sheet.getRow(17)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult3Memo());

            sheet.getRow(18)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult4Date());
            sheet.getRow(18)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult4Content());
            sheet.getRow(18)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult4Memo());

            sheet.getRow(19)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult5Date());
            sheet.getRow(19)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult5Content());
            sheet.getRow(19)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult5Memo());

            // 하드코딩 주의
            // 건상 상담 내용 리스트 (6~14)
            sheet.getRow(25) // 날짜
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult6Date());
            sheet.getRow(25) // 내용
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult6Content());
            sheet.getRow(25) // 비고
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult6Memo());

            sheet.getRow(26)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult7Date());
            sheet.getRow(26)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult7Content());
            sheet.getRow(26)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult7Memo());

            sheet.getRow(27)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult8Date());
            sheet.getRow(27)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult8Content());
            sheet.getRow(27)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult8Memo());

            sheet.getRow(28)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult9Date());
            sheet.getRow(28)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult9Content());
            sheet.getRow(28)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult9Memo());

            sheet.getRow(29)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult10Date());
            sheet.getRow(29)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult10Content());
            sheet.getRow(29)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult10Memo());

            sheet.getRow(30)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult11Date());
            sheet.getRow(30)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult11Content());
            sheet.getRow(30)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult11Memo());

            sheet.getRow(31)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult12Date());
            sheet.getRow(31)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult12Content());
            sheet.getRow(31)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult12Memo());

            sheet.getRow(32)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult13Date());
            sheet.getRow(32)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult13Content());
            sheet.getRow(32)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult13Memo());

            sheet.getRow(33)
                .getCell(ExcelUtils.getColumnIndex("B"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult14Date());
            sheet.getRow(33)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult14Content());
            sheet.getRow(33)
                .getCell(ExcelUtils.getColumnIndex("K"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(healthConsultationCard.getConsult14Memo());

            int consultationLastRow = 33;

            // 14행을 초과하는 경우 9개 단위 섹션을 계속 추가 (섹션 간 4줄 간격, 템플릿과 동일 높이/스타일/머지 복사)
            if (healthConsultationCard.getExtendList() != null
                && !healthConsultationCard.getExtendList().isEmpty()) {

                int gapTemplateStart = 20;    // 섹션 사이 공백 템플릿 시작
                int gapRows = 4;              // 공백 4줄
                int headerTemplateRow = 24;   // 섹션 헤더 템플릿
                int bodyTemplateStart = 25;   // 섹션 바디 시작 템플릿
                int bodyRowsPerBlock = 9;     // 섹션당 9행

                // 다음 추가 시작 위치: 템플릿 마지막(33) 바로 다음 행부터
                int writeRow = 34;

                int cursor = 0;
                int total = healthConsultationCard.getExtendList().size();
                while (cursor < total) {
                    // 블록 시작: 4줄 공백 + 헤더 1줄
                    for (int g = 0; g < gapRows; g++) {
                        copyRowWithMerges(sheet, gapTemplateStart, writeRow,
                            ExcelUtils.getColumnIndex("L"));
                        writeRow++;
                    }
                    copyRowWithMerges(sheet, headerTemplateRow, writeRow,
                        ExcelUtils.getColumnIndex("L"));
                    writeRow++;

                    // 고정 9행 구성: 남은 데이터 없으면 빈 행으로 채움
                    for (int r = 0; r < bodyRowsPerBlock; r++) {
                        int templateBodyRow = bodyTemplateStart + r;
                        copyRowWithMerges(sheet, templateBodyRow, writeRow,
                            ExcelUtils.getColumnIndex("L"));
                        Row dstBody = sheet.getRow(writeRow);
                        if (cursor < total) {
                            HealthConsultationCard.ExtendInfo ex =
                                healthConsultationCard.getExtendList().get(cursor);
                            dstBody.getCell(ExcelUtils.getColumnIndex("B"),
                                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .setCellValue(
                                    ex.getConsultDate() == null ? "" : ex.getConsultDate());
                            dstBody.getCell(ExcelUtils.getColumnIndex("D"),
                                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .setCellValue(
                                    ex.getConsultContent() == null ? "" : ex.getConsultContent());
                            // 비고(K)는 템플릿에 숫자가 있어도 항상 메모 값만 표시(없으면 공백)
                            dstBody.getCell(ExcelUtils.getColumnIndex("K"),
                                    Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .setCellValue(
                                    ex.getConsultMemo() == null ? "" : ex.getConsultMemo());
                            cursor++;
                        } else {
                            // 남은 데이터가 없으면 템플릿의 번호, 값 등을 모두 비우기
                            dstBody.getCell(ExcelUtils.getColumnIndex("B"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue("");
                            dstBody.getCell(ExcelUtils.getColumnIndex("D"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue("");
                            dstBody.getCell(ExcelUtils.getColumnIndex("K"),
                                Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue("");
                        }
                        writeRow++;
                    }
                }
                consultationLastRow = writeRow - 1;
            }

            // 긴 상담/비고 텍스트가 PDF 변환 시 잘리지 않도록 줄바꿈 + 행 높이 보정
            for (int rowIdx = 15; rowIdx <= consultationLastRow; rowIdx++) {
                applyWrappedRowHeight(
                    sheet,
                    rowIdx,
                    ExcelUtils.getColumnIndex("D"), // 상담 내용
                    ExcelUtils.getColumnIndex("K") // 비고
                );
            }

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    // 병원이송 기록 내용 생성/수정
    @Transactional
    public HospitalTransfer upsertHospitalTransfer(HospitalTransferReq request,
        AuthenticationObject ao) {

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(request.getDiaryLogOid()));

        HospitalTransfer hospitalTransfer = request.toEntity();

        hospitalTransfer.setUpdateMemoid(ao.getMember().getOid());

        if (request.getOid() == null) {
            if (!usageStatusMapper.selectHospitalTransferByDiaryLogOid(request.getDiaryLogOid())
                .isEmpty()) {
                throw new CommonException(ExceptionCode.HOSPITAL_TRANSFER_EXIST_AS_DIARY_LOG);
            }

            hospitalTransfer.setRegistMemoid(ao.getMember().getOid());
            usageStatusMapper.insertHospitalTransfer(hospitalTransfer);
        } else {
            usageStatusMapper.selectHospitalTransferByOid(request.getOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.HOSPITAL_TRANSFER_NOT_FOUND));

            usageStatusMapper.updateHospitalTransfer(hospitalTransfer);
        }

        HospitalTransfer response = usageStatusMapper.selectHospitalTransferByOid(
                hospitalTransfer.getOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.HOSPITAL_TRANSFER_NOT_FOUND));

        // 엑셀 만들어서 PDF 파일 저장하기
        byte[] excelBytes = downloadHospitalTransferExcel(response.getOid());

//        byte[] pdfBytes = ExcelUtils.convertExcelBytesToPdfBytes(excelBytes);
        byte[] pdfBytes = libreOfficeConverter.convertToPdf(excelBytes, "병원이송 카드");

        // 기존 파일 있으면 삭제
        List<File> fileList = fileMapper.selectByParentDomainOid(
            FileDomain.HOSPITAL_TRANSFER.getParentColumn(),
            FileDomain.HOSPITAL_TRANSFER.getTable(), response.getOid());

        for (File file : fileList) {
            fileService.removeFile(FileDomain.HOSPITAL_TRANSFER, file.getOid());
        }

        fileService.saveFile(FileSaveReq.builder().fileDomain(FileDomain.HOSPITAL_TRANSFER)
            .fileType(FileType.PDF).parentDomainOid(response.getOid()).build(), List.of(
            new MockMultipartFile("병원기송_기록_" + response.getOid() + ".pdf",// form field name
                "병원기송_기록_" + response.getOid() + ".pdf",              // original file name
                "application/pdf",           // MIME type
                pdfBytes             // file bytes
            )));

        return response;
    }

    // 병원이송 내용 엑셀 다운로드
    @Transactional
    public byte[] downloadHospitalTransferExcel(int oid) {

        HospitalTransfer hospitalTransfer = usageStatusMapper.selectHospitalTransferByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.HOSPITAL_TRANSFER_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(
            diaryLogMapper.selectSchoolOidByOid(hospitalTransfer.getDiaryLogOid()));

        try {
            String fileName = "병원이송.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 날짜
            sheet.getRow(4)
                .getCell(ExcelUtils.getColumnIndex("G"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue("날짜 :  " + DateUtils.toKoreanDateText(hospitalTransfer.getDate()));

            // 학년반
            sheet.getRow(8)
                .getCell(ExcelUtils.getColumnIndex("A"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getGradeClass());

            // 학생명
            sheet.getRow(8)
                .getCell(ExcelUtils.getColumnIndex("C"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getStudentName());

            // 성별
            sheet.getRow(8)
                .getCell(ExcelUtils.getColumnIndex("E"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getGender());

            // 보호자 전화번호
            sheet.getRow(8)
                .getCell(ExcelUtils.getColumnIndex("F"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getGuardianTel());

            // 담임 교사
            sheet.getRow(8)
                .getCell(ExcelUtils.getColumnIndex("H"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getTeacher());

            // 주증상
            sheet.getRow(9)
                .getCell(ExcelUtils.getColumnIndex("C"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getSymptom());

            StringBuilder sb = new StringBuilder();

            // 환자상태 - 근골격계
            sb.setLength(0);

            sb.append(
                hospitalTransfer.getMuscul1Yn() != null && hospitalTransfer.getMuscul1Yn() == YN.Y
                    ? "☑부종" : "□부종");
            sb.append(
                hospitalTransfer.getMuscul2Yn() != null && hospitalTransfer.getMuscul2Yn() == YN.Y
                    ? "     ☑통증" : "     □통증");
            sb.append(
                hospitalTransfer.getMuscul3Yn() != null && hospitalTransfer.getMuscul3Yn() == YN.Y
                    ? "     ☑열상" : "     □열상");
            sb.append(
                hospitalTransfer.getMuscul4Yn() != null && hospitalTransfer.getMuscul4Yn() == YN.Y
                    ? "     ☑자상" : "     □자상");
            sb.append(
                hospitalTransfer.getMuscul5Yn() != null && hospitalTransfer.getMuscul5Yn() == YN.Y
                    ? "     ☑멍" : "     □멍");
            sb.append(
                hospitalTransfer.getMuscul6Yn() != null && hospitalTransfer.getMuscul6Yn() == YN.Y
                    ? "\n☑기타 : " : "\n□기타 : ");
            sb.append(hospitalTransfer.getMuscul6Content() == null ? ""
                : hospitalTransfer.getMuscul6Content());

            sheet.getRow(10)
                .getCell(ExcelUtils.getColumnIndex("C"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(sb.toString());

            // 환자상태 - 순환기계
            sb.setLength(0);

            sb.append(
                hospitalTransfer.getCircul1Yn() != null && hospitalTransfer.getCircul1Yn() == YN.Y
                    ? "☑흉통" : "□흉통");
            sb.append(
                hospitalTransfer.getCircul2Yn() != null && hospitalTransfer.getCircul2Yn() == YN.Y
                    ? "     ☑부정맥" : "     □부정맥");
            sb.append(
                hospitalTransfer.getCircul3Yn() != null && hospitalTransfer.getCircul3Yn() == YN.Y
                    ? "     ☑심계항진" : "     □심계항진");
            sb.append(
                hospitalTransfer.getMuscul4Yn() != null && hospitalTransfer.getMuscul4Yn() == YN.Y
                    ? "\n☑기타 : " : "\n□기타 : ");
            sb.append(hospitalTransfer.getCircul4Content() == null ? ""
                : hospitalTransfer.getCircul4Content());

            sheet.getRow(11)
                .getCell(ExcelUtils.getColumnIndex("C"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(sb.toString());

            // 환자상태 - 호흡기계
            sb.setLength(0);

            sb.append(
                hospitalTransfer.getBreath1Yn() != null && hospitalTransfer.getBreath1Yn() == YN.Y
                    ? "☑호흡곤란" : "□호흡곤란");
            sb.append(
                hospitalTransfer.getBreath2Yn() != null && hospitalTransfer.getBreath2Yn() == YN.Y
                    ? "     ☑청색증" : "□청색증");
            sb.append(
                hospitalTransfer.getBreath3Yn() != null && hospitalTransfer.getBreath3Yn() == YN.Y
                    ? "\n☑기타" : "\n□기타");
            sb.append(hospitalTransfer.getBreath3Content() == null ? ""
                : hospitalTransfer.getBreath3Content());

            sheet.getRow(12)
                .getCell(ExcelUtils.getColumnIndex("C"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(sb.toString());

            // 환자상태 - 신경계
            sb.setLength(0);

            sb.append(
                hospitalTransfer.getNeural1Yn() != null && hospitalTransfer.getNeural1Yn() == YN.Y ?
                    "☑시력장애(" + StringProcessingUtils.center(
                        hospitalTransfer.getNeural1Content() == null ? ""
                            : hospitalTransfer.getNeural1Content(), 12) + ")"
                    : "□시력장애(            )");
            sb.append(
                hospitalTransfer.getNeural2Yn() != null && hospitalTransfer.getNeural2Yn() == YN.Y ?
                    " ☑청력장애(" + StringProcessingUtils.center(
                        hospitalTransfer.getNeural2Content() == null ? ""
                            : hospitalTransfer.getNeural2Content(), 12) + ")"
                    : " □청력장애(            )");
            sb.append(
                hospitalTransfer.getNeural3Yn() != null && hospitalTransfer.getNeural3Yn() == YN.Y
                    ? "\n☑마비(부위 : " + StringProcessingUtils.center(
                    hospitalTransfer.getNeural3Content() == null ? ""
                        : hospitalTransfer.getNeural3Content(), 8) + ")"
                    : "\n□마비(부위 :         )");
            sb.append(
                hospitalTransfer.getNeural4Yn() != null
                    && hospitalTransfer.getNeural4Yn() == YN.Y
                    ? " ☑경련" : " □경련");

            sheet.getRow(13)
                .getCell(ExcelUtils.getColumnIndex("C"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(sb.toString());

            // 환자상태 - 소화기계
            sb.setLength(0);

            sb.append(
                hospitalTransfer.getDigest1Yn() != null && hospitalTransfer.getDigest1Yn() == YN.Y ?
                    "☑오심"
                    : "□오심");
            sb.append(
                hospitalTransfer.getDigest2Yn() != null && hospitalTransfer.getDigest2Yn() == YN.Y ?
                    "       ☑구토"
                    : "       □구토");
            sb.append(
                hospitalTransfer.getDigest3Yn() != null && hospitalTransfer.getDigest3Yn() == YN.Y ?
                    "       ☑토혈"
                    : "       □토혈");
            sb.append(
                hospitalTransfer.getDigest4Yn() != null && hospitalTransfer.getDigest4Yn() == YN.Y ?
                    "       ☑복부통증"
                    : "       □복부통증");
            sb.append(
                hospitalTransfer.getDigest5Yn() != null && hospitalTransfer.getDigest5Yn() == YN.Y ?
                    "\n☑기타 : "
                    : "\n□기타 : ");
            sb.append(hospitalTransfer.getDigest5Content() == null ? ""
                : hospitalTransfer.getDigest5Content());

            sheet.getRow(15)
                .getCell(ExcelUtils.getColumnIndex("C"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(sb.toString());

            // 환자상태 - 의식상태
            sb.setLength(0);

            sb.append(
                hospitalTransfer.getConscious1Yn() != null
                    && hospitalTransfer.getConscious1Yn() == YN.Y ?
                    "☑정상(A)"
                    : "□정상(A)");
            sb.append(
                hospitalTransfer.getConscious2Yn() != null
                    && hospitalTransfer.getConscious2Yn() == YN.Y ?
                    "      ☑언어반응(V)"
                    : "      □언어반응(V)");
            sb.append(
                hospitalTransfer.getConscious3Yn() != null
                    && hospitalTransfer.getConscious3Yn() == YN.Y ?
                    "      ☑통증반응(P)"
                    : "      □통증반응(P)");
            sb.append(
                hospitalTransfer.getConscious4Yn() != null
                    && hospitalTransfer.getConscious4Yn() == YN.Y ?
                    "\n☑반응없음(U)"
                    : "\n□반응없음(U)");

            sheet.getRow(16)
                .getCell(ExcelUtils.getColumnIndex("C"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(sb.toString());

            // 발생 장소
            sheet.getRow(17)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getOccurPlace());

            // 최초 목격자
            sheet.getRow(18)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getOccurFirstWitness());

            // 최초 발견 시간
            sheet.getRow(20)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(
                    hospitalTransfer.getOccurFirstFoundTime() == null ? "(AM / PM)       시    분"
                        : TimeUtils.toKoreanAmPm(hospitalTransfer.getOccurFirstFoundTime()));

            // 보건 교사 확인 시간
            sheet.getRow(22)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(
                    hospitalTransfer.getOccurTeacherTime() == null ? "(AM / PM)       시    분"
                        : TimeUtils.toKoreanAmPm(hospitalTransfer.getOccurTeacherTime()));

            // 활력 징후 - 측정 시간
            sheet.getRow(17)
                .getCell(ExcelUtils.getColumnIndex("H"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getVsCheckTime() == null ? "시      분"
                    : TimeUtils.toKoreanAmPm(hospitalTransfer.getVsCheckTime()));

            // 활력 징후 - 혈압
            sheet.getRow(18)
                .getCell(ExcelUtils.getColumnIndex("H"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getVsBloodPressure() == null ? "/ mmHg"
                    : hospitalTransfer.getVsBloodPressure() + " / mmHg");

            // 활력 징후 - 맥박
            sheet.getRow(19)
                .getCell(ExcelUtils.getColumnIndex("H"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getVsPulse() == null ? "/ min"
                    : hospitalTransfer.getVsPulse() + " / min");

            // 활력 징후 - 호흡
            sheet.getRow(20)
                .getCell(ExcelUtils.getColumnIndex("H"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getVsBreath() == null ? "/ min"
                    : hospitalTransfer.getVsBreath() + " / min");

            // 활력 징후 - 체온
            sheet.getRow(21)
                .getCell(ExcelUtils.getColumnIndex("H"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getVsBodyTemperature() == null ? "/ ℃"
                    : hospitalTransfer.getVsBodyTemperature() + " / ℃");

            // 활력 징후 - Sp02
            sheet.getRow(22)
                .getCell(ExcelUtils.getColumnIndex("H"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getVsSp02() == null ? "%"
                    : hospitalTransfer.getVsSp02() + " %");

            // 활력 징후 - 기타
            sheet.getRow(23)
                .getCell(ExcelUtils.getColumnIndex("H"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getVsEtc() == null ? null
                    : hospitalTransfer.getVsEtc());

            // 사고 개요
            sheet.getRow(24)
                .getCell(ExcelUtils.getColumnIndex("C"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getAccidentOverview());

            // 환자 상태 및 응급 처치 내용 - 시간
            sheet.getRow(26)
                .getCell(ExcelUtils.getColumnIndex("C"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getTransferTime() == null ? null
                    : TimeUtils.toKoreanAmPm(hospitalTransfer.getTransferTime()));

            // 환자 상태 및 응급 처치 내용 - 내용
            sheet.getRow(26)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getTreatContent());

            // 이송 시간
            sheet.getRow(27)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getTransferTime() == null ? "       시      분"
                    : TimeUtils.toKoreanAmPm(hospitalTransfer.getTransferTime()));

            // 이송 차량
            sb.setLength(0);

            sb.append(
                hospitalTransfer.getTransferCar1Yn() != null
                    && hospitalTransfer.getTransferCar1Yn() == YN.Y ?
                    "☑구급차"
                    : "□구급차");
            sb.append(
                hospitalTransfer.getTransferCar2Yn() != null
                    && hospitalTransfer.getTransferCar2Yn() == YN.Y ?
                    "       ☑일반차량"
                    : "       □일반차량");
            sb.append(
                hospitalTransfer.getTransferCar3Yn() != null
                    && hospitalTransfer.getTransferCar3Yn() == YN.Y ?
                    "       ☑기타"
                    : "       □기타");
            sb.append(
                hospitalTransfer.getTransferCar3Content() != null ?
                    "(" + StringProcessingUtils.center(hospitalTransfer.getTransferCar3Content(),
                        12) + ")"
                    : "(            )");

            sheet.getRow(28)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(sb.toString());

            // 이송자
            sb.setLength(0);

            sb.append(
                hospitalTransfer.getTransferPerson1Yn() != null
                    && hospitalTransfer.getTransferPerson1Yn() == YN.Y ?
                    "☑119대원"
                    : "□119대원");
            sb.append(
                hospitalTransfer.getTransferPerson2Yn() != null
                    && hospitalTransfer.getTransferPerson2Yn() == YN.Y ?
                    "    ☑보건교사"
                    : "    □보건교사");
            sb.append(
                hospitalTransfer.getTransferPerson3Yn() != null
                    && hospitalTransfer.getTransferPerson3Yn() == YN.Y ?
                    "    ☑담임"
                    : "    □담임");
            sb.append(
                hospitalTransfer.getTransferPerson4Yn() != null
                    && hospitalTransfer.getTransferPerson4Yn() == YN.Y ?
                    "    ☑학부모"
                    : "    □학부모");
            sb.append(
                hospitalTransfer.getTransferPerson5Yn() != null
                    && hospitalTransfer.getTransferPerson5Yn() == YN.Y ?
                    "    ☑기타"
                    : "    □기타");
            sb.append(
                hospitalTransfer.getTransferPerson5Content() != null ?
                    "(" + StringProcessingUtils.center(hospitalTransfer.getTransferPerson5Content(),
                        12) + ")"
                    : "(            )");

            sheet.getRow(29)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(sb.toString());

            // 이송 병원
            sheet.getRow(30)
                .getCell(ExcelUtils.getColumnIndex("D"), Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(hospitalTransfer.getTransferHospital());

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    /**
     * 템플릿의 한 행을 스타일/값/병합/행높이까지 그대로 복제한다.
     */
    private static void copyRowWithMerges(
        org.apache.poi.ss.usermodel.Sheet sheet, int srcRowIdx, int dstRowIdx, int lastCol) {
        org.apache.poi.ss.usermodel.Row src = sheet.getRow(srcRowIdx);
        org.apache.poi.ss.usermodel.Row dst = sheet.getRow(dstRowIdx);
        if (dst == null) {
            dst = sheet.createRow(dstRowIdx);
        }
        if (src == null) {
            return;
        }

        dst.setHeight(src.getHeight());
        for (int col = 0; col <= lastCol; col++) {
            org.apache.poi.ss.usermodel.Cell sc =
                src.getCell(col,
                    org.apache.poi.ss.usermodel.Row.MissingCellPolicy.CREATE_NULL_AS_BLANK);
            org.apache.poi.ss.usermodel.Cell dc =
                dst.getCell(col,
                    org.apache.poi.ss.usermodel.Row.MissingCellPolicy.CREATE_NULL_AS_BLANK);
            // 스타일 복사(배경/테두리 등)
            dc.setCellStyle(sc.getCellStyle());
            // 값 복사
            switch (sc.getCellType()) {
                case STRING -> dc.setCellValue(sc.getStringCellValue());
                case NUMERIC -> dc.setCellValue(sc.getNumericCellValue());
                case BOOLEAN -> dc.setCellValue(sc.getBooleanCellValue());
                case FORMULA -> {
                    dc.setCellFormula(sc.getCellFormula());
                }
                default -> {
                    // BLANK 등은 그대로 둔다
                }
            }
        }
        // 단일 행 병합 복제
        java.util.List<org.apache.poi.ss.util.CellRangeAddress> merged = sheet.getMergedRegions();
        for (org.apache.poi.ss.util.CellRangeAddress region : merged) {
            if (region.getFirstRow() == srcRowIdx && region.getLastRow() == srcRowIdx) {
                org.apache.poi.ss.util.CellRangeAddress newRegion =
                    new org.apache.poi.ss.util.CellRangeAddress(
                        dstRowIdx, dstRowIdx, region.getFirstColumn(), region.getLastColumn());
                sheet.addMergedRegion(newRegion);
            }
        }
    }

    private static void applyWrappedRowHeight(
        Sheet sheet,
        int rowIdx,
        int contentColIdx,
        int memoColIdx
    ) {
        Row row = sheet.getRow(rowIdx);
        if (row == null) {
            return;
        }

        Cell contentCell = row.getCell(contentColIdx, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK);
        Cell memoCell = row.getCell(memoColIdx, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK);

        float currentHeight = row.getHeightInPoints();
        float baseHeight = currentHeight > 0 ? currentHeight : 18f;

        int maxLen = Math.max(
            safeLength(contentCell.getStringCellValue()),
            safeLength(memoCell.getStringCellValue())
        );

        // 기본 크기 유지, 125자 초과 시에만 확대
        if (maxLen <= 125) {
            applyWrapAndShrinkToRange(row, ExcelUtils.getColumnIndex("D"), ExcelUtils.getColumnIndex("J"), false);
            applyWrapAndShrinkToRange(row, ExcelUtils.getColumnIndex("K"), ExcelUtils.getColumnIndex("L"), false);
            row.setHeightInPoints(baseHeight);
            return;
        }

        applyWrapAndShrinkToRange(row, ExcelUtils.getColumnIndex("D"), ExcelUtils.getColumnIndex("J"), true);
        applyWrapAndShrinkToRange(row, ExcelUtils.getColumnIndex("K"), ExcelUtils.getColumnIndex("L"), true);

        // 첫 장(템플릿 첫 상담 구간: 15~19행)은 1.5배, 나머지는 1.15배
        float expandRatio = (rowIdx >= 15 && rowIdx <= 19) ? 1.5f : 1.15f;
        float expandedHeight = baseHeight * expandRatio;
        row.setHeightInPoints(expandedHeight);
    }

    private static void applyWrapAndShrinkToRange(Row row, int startCol, int endCol, boolean wrap) {
        for (int col = startCol; col <= endCol; col++) {
            Cell cell = row.getCell(col, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK);
            CellStyle original = cell.getCellStyle();
            if (original != null && original.getWrapText() == wrap && !original.getShrinkToFit()) {
                continue;
            }

            Workbook workbook = row.getSheet().getWorkbook();
            CellStyle style = workbook.createCellStyle();
            if (original != null) {
                style.cloneStyleFrom(original);
            }
            style.setWrapText(wrap);
            style.setShrinkToFit(false);
            cell.setCellStyle(style);
        }
    }

    private static int safeLength(String value) {
        return value == null ? 0 : value.replace("\r", "").replace("\n", "").length();
    }
}
