package com.healingsam.angeljournal.user.statistics.event.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.SchoolUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.school.mapper.MemberSchoolMapper;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.statistics.common.enums.TransferType;
import com.healingsam.angeljournal.user.statistics.event.dto.req.EventStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.event.dto.res.EventRowRes;
import com.healingsam.angeljournal.user.statistics.event.dto.res.EventStatisticsRes;
import com.healingsam.angeljournal.user.statistics.event.mapper.EventStatisticsMapper;
import com.healingsam.angeljournal.user.statistics.hospital.dto.req.HospitalTransferStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.hospital.dto.res.HospitalTransferRowRes;
import com.healingsam.angeljournal.user.statistics.hospital.dto.res.HospitalTransferStatisticsWrapperRes;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

/**
 * 행사 통계 서비스 학교행사(memo1)와 보건행사(memo2) 데이터를 조회하고 처리
 */
@Service
@RequiredArgsConstructor
public class EventStatisticsService {

    private final EventStatisticsMapper eventStatisticsMapper;
    private final MemberSchoolMapper memberSchoolMapper;
    private final AuthUtils authUtils;
    private final FileUtils fileUtils;
    private final SchoolMapper schoolMapper;

    /**
     * 행사 통계 조회
     *
     * @param req 검색 조건
     * @return 조회된 행사 통계 정보
     */
    public EventStatisticsRes getEventStatistics(EventStatisticsSearchReq req,
        JwtAuthenticationFilter.AuthenticationObject ao) {
        // 입력값 검증
        validateDateRange(req.getStartDate(), req.getEndDate());
        validateKeyword(req.getKeyword());

        // 권한 검증
        validateSchoolAccess(req.getSchoolOid(), ao);

        // 행사 통계 조회
        List<EventRowRes> events = eventStatisticsMapper.selectEventStatistics(req);

        return EventStatisticsRes.builder()
            .events(events)
            .build();
    }

    /**
     * 날짜 범위 검증 (시작일이 종료일보다 이전이어야 함)
     *
     * @param startDate 시작 날짜 (YYYYMMDD)
     * @param endDate   종료 날짜 (YYYYMMDD)
     */
    private void validateDateRange(String startDate, String endDate) {
        if (startDate.compareTo(endDate) > 0) {
            throw new CommonException(
                ExceptionCode.INVALID_VALUE,
                "시작 날짜는 종료 날짜보다 이전이어야 합니다"
            );
        }
    }

    /**
     * 키워드 검증
     *
     * @param keyword 검색 키워드
     */
    private void validateKeyword(String keyword) {
        // null은 허용 (전체 검색)
        if (keyword == null) {
            return;
        }

        // 공백만 입력된 경우 에러
        if (keyword.trim().isEmpty()) {
            throw new CommonException(
                ExceptionCode.INVALID_VALUE,
                "검색어는 공백만 입력할 수 없습니다"
            );
        }
    }

    /**
     * 학교 접근 권한 검증
     *
     * @param schoolOid 학교 OID
     */
    private void validateSchoolAccess(Integer schoolOid,
        JwtAuthenticationFilter.AuthenticationObject ao) {
        // OWNER 역할: 모든 학교 접근 가능
        if (authUtils.isOwner()) {
            return;
        }

        // ADMIN/USER 역할: 학교 선택 필수
        if (schoolOid == null) {
            throw new CommonException(
                ExceptionCode.INVALID_VALUE,
                "학교를 선택해주세요"
            );
        }

        // 사용자의 학교 소속 확인
        var memberSchoolCount = memberSchoolMapper.selectByMemberAndSchool(
            ao.getMember().getOid(),
            schoolOid,
            YN.Y
        );

        if (memberSchoolCount.isEmpty()) {
            throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
        }
    }

    // 엑셀 다운로드
    public byte[] downloadExcel(EventStatisticsSearchReq request) {

        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        try {
            String fileName = "행사_목록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0);

            School school = schoolMapper.selectByOid(request.getSchoolOid())
                .orElseThrow(() -> new CommonException(
                    ExceptionCode.SCHOOL_NOT_FOUND));

            // 학교명
            String schoolSub = SchoolUtils.convertSubToString(request.getSchoolSub());
            if (!schoolSub.isEmpty()) {
                schoolSub = "(" + schoolSub + ")";
            }

            sheet.getRow(2).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue("학교명 : " + school.getSchoolName() + schoolSub);

            // 기간
            String period = "기간 : ";

            if (request.getStartDate() != null && request.getEndDate() != null
                && !request.getStartDate().isEmpty() && !request.getEndDate().isEmpty()) {
                period += DateUtils.yyyyMMddToDash(request.getStartDate()) + " ~ "
                    + DateUtils.yyyyMMddToDash(request.getEndDate());
            } else {
                period += "없음";
            }

            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(period);

            EventStatisticsRes data = getEventStatistics(
                request, ao);

            int row = 5;
            for (int i = 0; i < data.getEvents().size(); i++) {

                EventRowRes rowData = data.getEvents().get(i);

                Row sheetRow = sheet.getRow(row) == null ? sheet.createRow(row) : sheet.getRow(row);

                // No
                sheetRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(i + 1);

                // 날짜
                sheetRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getDate());

                // 학교행사
                sheetRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getSchoolEvent());

                // 보건행사
                sheetRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getHealthEvent());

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
}
