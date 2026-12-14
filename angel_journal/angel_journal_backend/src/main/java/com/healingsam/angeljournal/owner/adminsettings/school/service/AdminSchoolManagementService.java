package com.healingsam.angeljournal.owner.adminsettings.school.service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.springframework.web.multipart.MultipartFile;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;
import java.util.Arrays;
import java.util.List;

import org.apache.commons.lang3.StringUtils;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.healingsam.angeljournal.owner.adminsettings.school.dto.req.AdminSchoolSaveReq;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.req.AdminSchoolSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.req.AdminSchoolUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.res.AdminSchoolSearchRes;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.res.AdminSchoolSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.school.mapper.AdminSchoolManagementMapper;
import com.healingsam.angeljournal.user.domain.MemberSchoolWaiting;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class AdminSchoolManagementService {

    private final AdminSchoolManagementMapper adminSchoolManagementMapper;
    private final CacheManager cacheManager;

    /**
     * 회원 검색 - 캐싱 적용
     *
     * @param request 검색 조건 및 페이지네이션 정보
     * @return 학교 검색 결과 (data + totalCount + pagination)
     */
    @Cacheable(value = "schoolList", key = "T(String).valueOf(#request.keyword != null ? #request.keyword : '') + '_' + #request.pageNo + '_' + #request.limit", unless = "#result == null || #result.data == null || #result.data.isEmpty()")
    public AdminSchoolSearchWrapperRes searchSchools(AdminSchoolSearchReq request) {
        // offset 계산
        request.setOffset();

        // 검색 결과 조회
        List<AdminSchoolSearchRes> schoolList = adminSchoolManagementMapper.searchSchools(request);
        // 전체 회원 수 조회
        int totalCount = adminSchoolManagementMapper.countSchools(request);

        // 페이지 정보 계산 (limit/pageNo 미입력 시에도 안전하게 처리)
        Integer currentPage = request.getPageNo() != null ? request.getPageNo() : 1;
        Integer totalPages = 1;
        if (request.getLimit() != null && request.getLimit() > 0) {
            totalPages = (int) Math.ceil((double) totalCount / request.getLimit());
            // 검색 결과가 0건이어도 프론트 페이지 UI가 깨지지 않도록 최소 1 보장
            totalPages = Math.max(totalPages, 1);
        }

        log.info("학교 검색 완료: totalCount={}", totalCount);

        return AdminSchoolSearchWrapperRes.builder()
            .data(schoolList)
            .totalCount(totalCount)
            .currentPage(currentPage)
            .totalPages(totalPages)
            .build();
    }

    /**
     * 학교 목록 엑셀 다운로드
     *
     * @param request 검색 조건
     * @return 엑셀 파일 바이트 배열
     */
    public byte[] downloadSchoolListExcel(AdminSchoolSearchReq request) {
        // 페이지네이션 없이 전체 데이터 조회
        request.setLimit(null);
        request.setPageNo(null);
        request.setOffset(null);

        List<AdminSchoolSearchRes> schoolList = adminSchoolManagementMapper.searchSchools(request);

        if (schoolList.isEmpty()) {
            throw new CommonException("다운로드할 학교 데이터가 없습니다.", HttpStatus.NO_CONTENT);
        }

        try (Workbook workbook = new XSSFWorkbook()) {
            Sheet sheet = workbook.createSheet("학교 관리 목록");

            // 헤더 스타일 생성
            CellStyle headerStyle = workbook.createCellStyle();
            Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerFont.setFontHeightInPoints((short) 12);
            headerStyle.setFont(headerFont);
            headerStyle.setFillForegroundColor(IndexedColors.GREY_25_PERCENT.getIndex());
            headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
            headerStyle.setBorderBottom(BorderStyle.THIN);
            headerStyle.setBorderTop(BorderStyle.THIN);
            headerStyle.setBorderRight(BorderStyle.THIN);
            headerStyle.setBorderLeft(BorderStyle.THIN);

            // 데이터 스타일 생성
            CellStyle dataStyle = workbook.createCellStyle();
            dataStyle.setBorderBottom(BorderStyle.THIN);
            dataStyle.setBorderTop(BorderStyle.THIN);
            dataStyle.setBorderRight(BorderStyle.THIN);
            dataStyle.setBorderLeft(BorderStyle.THIN);

            // 헤더 행 생성
            Row headerRow = sheet.createRow(0);
            String[] headers = {
                "번호", "학교명", "학교급", "지역", "사업자번호",
                "우편번호", "주소", "상세주소", "등록일"
            };

            for (int i = 0; i < headers.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(headers[i]);
                cell.setCellStyle(headerStyle);
            }

            // 데이터 행 생성
            for (int i = 0; i < schoolList.size(); i++) {
                AdminSchoolSearchRes school = schoolList.get(i);
                Row dataRow = sheet.createRow(i + 1);

                // 번호
                Cell cell0 = dataRow.createCell(0);
                cell0.setCellValue(i + 1);
                cell0.setCellStyle(dataStyle);

                // 학교명
                Cell cell1 = dataRow.createCell(1);
                cell1.setCellValue(school.getSchoolName() != null ? school.getSchoolName() : "");
                cell1.setCellStyle(dataStyle);

                // 학교급
                Cell cell2 = dataRow.createCell(2);
                cell2.setCellValue(school.getType() != null ? school.getType() : "");
                cell2.setCellStyle(dataStyle);

                // 지역
                Cell cell3 = dataRow.createCell(3);
                String region = "";
                if (school.getRegion01() != null) {
                    region = school.getRegion01();
                    if (school.getRegion02() != null) {
                        region += " " + school.getRegion02();
                    }
                }
                cell3.setCellValue(region);
                cell3.setCellStyle(dataStyle);

                // 사업자번호
                Cell cell4 = dataRow.createCell(4);
                cell4.setCellValue(school.getBusinessNum() != null ? school.getBusinessNum() : "");
                cell4.setCellStyle(dataStyle);

                // 우편번호
                Cell cell5 = dataRow.createCell(5);
                cell5.setCellValue(school.getZip() != null ? school.getZip() : "");
                cell5.setCellStyle(dataStyle);

                // 주소
                Cell cell6 = dataRow.createCell(6);
                cell6.setCellValue(school.getAddr1() != null ? school.getAddr1() : "");
                cell6.setCellStyle(dataStyle);

                // 상세주소
                Cell cell7 = dataRow.createCell(7);
                cell7.setCellValue(school.getAddr2() != null ? school.getAddr2() : "");
                cell7.setCellStyle(dataStyle);

                // 등록일
                Cell cell8 = dataRow.createCell(8);
                cell8.setCellValue(
                    school.getRegistDt() != null ? school.getRegistDt().toString() : "");
                cell8.setCellStyle(dataStyle);
            }

            // 컬럼 너비 자동 조정
            for (int i = 0; i < headers.length; i++) {
                sheet.autoSizeColumn(i);
                // 최대 너비 제한 (256 * 50 = 약 50자)
                if (sheet.getColumnWidth(i) > 256 * 50) {
                    sheet.setColumnWidth(i, 256 * 50);
                }
            }

            // 바이트 배열로 변환
            ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
            workbook.write(outputStream);

            log.info("학교 목록 엑셀 다운로드 완료: {}건", schoolList.size());

            return outputStream.toByteArray();

        } catch (IOException e) {
            log.error("학교 목록 엑셀 생성 실패", e);
            throw new CommonException("엑셀 파일 생성에 실패했습니다.", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * 학교 목록 엑셀 업로드
     *
     * @param file 엑셀 파일
     * @return 업로드 결과 메시지
     */
    @Transactional
    public String uploadSchoolListExcel(MultipartFile file) {
        if (file.isEmpty()) {
            throw new CommonException("업로드할 파일이 없습니다.", HttpStatus.BAD_REQUEST);
        }

        try (InputStream is = file.getInputStream();
            Workbook workbook = WorkbookFactory.create(is)) {

            Sheet sheet = workbook.getSheetAt(0);
            int totalRows = sheet.getLastRowNum();
            int successCount = 0;
            int failCount = 0;
            StringBuilder errorMessages = new StringBuilder();

            // "조사기준일" 헤더가 있는 행 찾기
            int headerRowIndex = findHeaderRow(sheet);
            if (headerRowIndex == -1) {
                throw new CommonException("엑셀 파일에서 '조사기준일' 헤더를 찾을 수 없습니다. 올바른 양식인지 확인해주세요.",
                    HttpStatus.BAD_REQUEST);
            }

            log.info("🔍 헤더 행 발견: {}행, 데이터는 {}행부터 시작", headerRowIndex + 1, headerRowIndex + 2);

            // 헤더 다음 행부터 데이터 처리
            for (int rowIndex = headerRowIndex + 1; rowIndex <= totalRows; rowIndex++) {
                Row row = sheet.getRow(rowIndex);
                if (row == null) {
                    continue;
                }

                try {
                    // 엑셀 데이터 추출 (B, C, E, I, S, T 컬럼)
                    String region01 = getCellStringValue(row.getCell(1));   // B: 시도
                    String region02 = getCellStringValue(row.getCell(2));   // C: 행정구  
                    String typeStr = getCellStringValue(row.getCell(4));    // E: 학교급
                    String schoolName = getCellStringValue(row.getCell(8)); // I: 학교명
                    String zip = getCellStringValue(row.getCell(18));       // S: 우편번호
                    String fullAddress = getCellStringValue(row.getCell(19)); // T: 주소
                    String phoneNumber = getCellStringValue(row.getCell(20)); // U: 전화번호 (필요시 사용)

                    // 디버깅 로그 (실제 엑셀 행 번호로 표시)
                    log.info(
                        "🔍 [엑셀 {}행] 데이터 읽기: 시도={}, 행정구={}, 학교급={}, 학교명={}, 우편번호={}, 주소={}, 전화번호={}",
                        rowIndex + 1, region01, region02, typeStr, schoolName, zip, fullAddress,
                        phoneNumber);

                    // 필수 필드 검증
                    if (isBlank(schoolName)) {
                        failCount++;
                        errorMessages.append(
                            String.format("[엑셀 %d행] 학교명이 누락되었습니다. (I컬럼 확인)\n", rowIndex + 1));
                        continue;
                    }
                    if (isBlank(typeStr)) {
                        failCount++;
                        errorMessages.append(
                            String.format("[엑셀 %d행] 학교급이 누락되었습니다. (E컬럼 확인)\n", rowIndex + 1));
                        continue;
                    }

                    // 학교급 변환
                    String type = convertSchoolType(typeStr);
                    if (type == null) {
                        failCount++;
                        errorMessages.append(String.format(
                            "[엑셀 %d행] 알 수 없는 학교급: '%s' (고등학교, 중학교, 초등학교, 유치원, 특수학교, 각종학교만 가능)\n",
                            rowIndex + 1, typeStr));
                        continue;
                    }

                    // 주소 파싱
                    AddressParsed addressParsed = parseAddress(fullAddress);

                    // 학교 정보 생성
                    AdminSchoolSaveReq schoolReq = AdminSchoolSaveReq.builder()
                        .schoolName(schoolName)
                        .type(type)
                        .schoolSub("") // 빈 문자열로 설정
                        .region01(region01)
                        .region02(region02)
                        .zip(zip)
                        .addr1(addressParsed.addr1)
                        .addr2(addressParsed.addr2)
                        .build();

                    // 중복 체크 (학교명 + 주소 기준)
                    if (isDuplicateSchool(schoolName, addressParsed.addr1)) {
                        failCount++;
                        errorMessages.append(
                            String.format("[엑셀 %d행] 이미 등록된 학교입니다 (학교명+주소 중복): %s\n", rowIndex + 1,
                                schoolName));
                        continue;
                    }

                    // 학교 저장
                    adminSchoolManagementMapper.saveSchool(schoolReq);
                    successCount++;

                } catch (Exception e) {
                    failCount++;
                    errorMessages.append(
                        String.format("[엑셀 %d행] 처리 중 오류: %s\n", rowIndex + 1, e.getMessage()));
                    log.error("학교 데이터 처리 오류 - 엑셀 {}행", rowIndex + 1, e);
                }
            }

            String result = String.format("업로드 완료 - 성공: %d건, 실패: %d건", successCount, failCount);
            if (errorMessages.length() > 0) {
                result += "\n\n오류 내역:\n" + errorMessages.toString();
            }

            log.info("학교 엑셀 업로드 완료: 성공={}건, 실패={}건", successCount, failCount);
            return result;

        } catch (IOException e) {
            log.error("엑셀 파일 처리 실패", e);
            throw new CommonException("엑셀 파일을 읽을 수 없습니다.", HttpStatus.BAD_REQUEST);
        }
    }

    /**
     * 셀 값을 문자열로 변환
     */
    private String getCellStringValue(Cell cell) {
        if (cell == null) {
            return "";
        }

        try {
            switch (cell.getCellType()) {
                case STRING:
                    return cell.getStringCellValue().trim();
                case NUMERIC:
                    // 숫자를 정수로 변환 (소수점 제거)
                    double numValue = cell.getNumericCellValue();
                    if (numValue == (long) numValue) {
                        return String.valueOf((long) numValue);
                    } else {
                        return String.valueOf(numValue);
                    }
                case BOOLEAN:
                    return String.valueOf(cell.getBooleanCellValue());
                case BLANK:
                    return "";
                default:
                    return "";
            }
        } catch (Exception e) {
            log.warn("셀 값 읽기 실패: {}", e.getMessage());
            return "";
        }
    }

    /**
     * 문자열이 비어있는지 확인
     */
    private boolean isBlank(String str) {
        return str == null || str.trim().isEmpty();
    }

    /**
     * 학교급 문자열을 코드로 변환
     */
    private String convertSchoolType(String typeStr) {
        if (isBlank(typeStr)) {
            return null;
        }

        switch (typeStr.trim()) {
            case "고등학교":
                return "H";
            case "중학교":
                return "M";
            case "초등학교":
                return "E";
            case "유치원":
                return "K";
            case "특수학교":
                return "S";
            case "각종학교":
                return "H";
            default:
                return null;
        }
    }

    /**
     * 주소 파싱 결과 클래스
     */
    private static class AddressParsed {

        String addr1;
        String addr2;

        AddressParsed(String addr1, String addr2) {
            this.addr1 = addr1;
            this.addr2 = addr2;
        }
    }

    /**
     * 주소 파싱 (괄호 기준으로 분리)
     */
    private AddressParsed parseAddress(String fullAddress) {
        if (isBlank(fullAddress)) {
            return new AddressParsed("", "");
        }

        // 정규식으로 괄호 부분 찾기: "주소(상세주소)"
        Pattern pattern = Pattern.compile("^(.+?)\\((.+?)\\)$");
        Matcher matcher = pattern.matcher(fullAddress.trim());

        if (matcher.find()) {
            String addr1 = matcher.group(1).trim();
            String addr2 = matcher.group(2).trim();
            return new AddressParsed(addr1, addr2);
        } else {
            // 괄호가 없으면 전체를 addr1으로
            return new AddressParsed(fullAddress.trim(), "");
        }
    }

    /**
     * "조사기준일" 헤더가 있는 행 찾기
     */
    private int findHeaderRow(Sheet sheet) {
        for (int rowIndex = 0; rowIndex <= sheet.getLastRowNum(); rowIndex++) {
            Row row = sheet.getRow(rowIndex);
            if (row == null) {
                continue;
            }

            Cell firstCell = row.getCell(0); // A열 체크
            if (firstCell != null) {
                String cellValue = getCellStringValue(firstCell);
                if ("조사기준일".equals(cellValue.trim())) {
                    return rowIndex;
                }
            }
        }
        return -1; // 헤더를 찾지 못함
    }

    /**
     * 중복 학교 체크 (학교명 + 주소 기준)
     */
    private boolean isDuplicateSchool(String schoolName, String addr1) {
        // 학교명과 주소를 trim하여 공백 제거 후 비교
        String trimmedSchoolName = schoolName != null ? schoolName.trim() : "";
        String trimmedAddr1 = addr1 != null ? addr1.trim() : "";

        if (isBlank(trimmedSchoolName)) {
            return false; // 학교명이 없으면 중복 체크 불가
        }

        int count = adminSchoolManagementMapper.countSchoolsByNameAndAddress(trimmedSchoolName,
            trimmedAddr1);
        return count > 0;
    }

    @Transactional(readOnly = false)
    public void saveSchool(AdminSchoolSaveReq request) {

        if (!request.getType().equals("A")) {
            if (StringUtils.isNotEmpty(request.getSchoolSub())) {
                throw new CommonException("E99999", "학교 구분이 잘못되었습니다.");
            } else {
                request.setSchoolSub(request.getType());
            }
        } else {
            if (request.getSchoolSub().equals("")) {
                throw new CommonException("E99999", "학교 구분이 잘못되었습니다.");
            }
        }

//        int duplicate = adminSchoolManagementMapper.selectCountBusinessNum(request.getBusinessNum(),
//            null);
//
//        if (duplicate > 0) {
//            throw new CommonException("E99999", "이미 등록된 사업자번호입니다.");
//        }

        // 검색 결과 조회
        adminSchoolManagementMapper.saveSchool(request);
        
        // 학교 목록 캐시 무효화 (기존 캐시 역직렬화 오류 방지를 위해 직접 처리)
        evictSchoolListCache();
    }

    public AdminSchoolSearchRes searchDetail(int schoolOid) {
        // 검색 결과 조회
        AdminSchoolSearchRes schoolInfo = adminSchoolManagementMapper.searchDetail(schoolOid);

        return schoolInfo;
    }

    @Transactional(readOnly = false)
    public void updateSchool(Integer schoolOid, AdminSchoolUpdateReq request)
        throws NoSuchAlgorithmException, InvalidKeySpecException {

//        int duplicate = adminSchoolManagementMapper.selectCountBusinessNum(request.getBusinessNum(),
//            schoolOid);
//
//        if (duplicate > 0) {
//            throw new CommonException("E99999", "이미 등록된 사업자번호입니다.");
//        }

        adminSchoolManagementMapper.updateSchool(schoolOid, request);

        // 학교 목록 캐시 무효화 (기존 캐시 역직렬화 오류 방지를 위해 직접 처리)
        evictSchoolListCache();

        log.info("회원정보 수정 완료: schoolOid={}", schoolOid);
    }

    // 학교 승인 대기 목록
    public List<MemberSchoolWaiting> findWaitingList(String keyword) {
        List<MemberSchoolWaiting> response = adminSchoolManagementMapper.selectWaitingList(
            keyword);

        for (MemberSchoolWaiting m : response) {
            m.setMemberId(m.getMemberId().split("_")[1]);
            m.setSchoolSubList(Arrays.asList(m.getSchoolSub().split(",")));
            m.setSchoolSub(String.join(",", m.getSchoolSub().split("")
            ));
        }

        return response;
    }

    /**
     * 학교 목록 캐시 무효화
     * 기존 캐시 역직렬화 오류 방지를 위해 CacheManager를 직접 사용
     */
    private void evictSchoolListCache() {
        try {
            var cache = cacheManager.getCache("schoolList");
            if (cache != null) {
                cache.clear();
                log.debug("학교 목록 캐시 무효화 완료");
            }
        } catch (Exception e) {
            // 캐시 무효화 실패해도 계속 진행 (기존 캐시가 없거나 오류가 있어도 무시)
            log.warn("학교 목록 캐시 무효화 중 오류 발생 (무시 가능)", e);
        }
    }

    // 학교 승인 대기 존재 여부
    public boolean findWaitingListCheck() {
        return adminSchoolManagementMapper.selectWaitingListCheck();
    }

    // 학교 승인
    @Transactional(readOnly = false)
    public void allowSchool(List<Integer> oid) {

        for (int id : oid) {
            adminSchoolManagementMapper.selectWaitingByOid(
                    id)
                .orElseThrow(
                    () -> new CommonException(ExceptionCode.ADMIN_SCHOOL_WAITING_NOT_FOUND));

            adminSchoolManagementMapper.allowSchool(id);

            // 승인 후 목록은 삭제
            adminSchoolManagementMapper.deleteWaitingByOid(id);
        }
    }

    // 학교 승인 반려
    @Transactional(readOnly = false)
    public void denySchool(List<Integer> oid) {

        for (int id : oid) {
            adminSchoolManagementMapper.selectWaitingByOid(
                    id)
                .orElseThrow(
                    () -> new CommonException(ExceptionCode.ADMIN_SCHOOL_WAITING_NOT_FOUND));

            adminSchoolManagementMapper.deleteWaitingByOid(id);
        }
    }

}
