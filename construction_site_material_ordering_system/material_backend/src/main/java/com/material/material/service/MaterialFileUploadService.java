package com.material.material.service;

import com.material.common.parser.CategoryNormUtil;
import com.material.common.parser.CategoryParser;
import com.material.material.dto.MaterialCategoryMeta;
import com.material.common.validation.CategoryValidater;
import com.material.material.dto.UploadMaterialDataDto;
import com.material.material.dto.UploadResultStatistics;
import com.material.material.dto.res.UploadMaterialDataRes;
import com.material.material.mapper.MaterialMapper;
import com.material.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import com.material.common.util.XlsbWorkbookLoader;
import org.apache.poi.ss.usermodel.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.IntStream;

@Service
@RequiredArgsConstructor
@Slf4j
public class MaterialFileUploadService {
    private final MaterialMapper materialMapper;
    private final DataFormatter formatter = new DataFormatter();


    @Transactional
    public UploadMaterialDataRes readAndUpdate(MultipartFile file, Long siteId, LoginRes user) throws Exception {
        validateExcelFile(file, siteId, user);
        long successCount = 0;
        long failCount = 0;
        List<UploadMaterialDataDto> uploadMaterialDataDtoList = new ArrayList<>();
        try (Workbook workbook = openWorkbook(file)) {
            Sheet sheet = workbook.getSheetAt(0);
            if (sheet == null) {
                log.warn("readAndUpdate 에러 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}", "시트가없습니다.", LocalDateTime.now(), siteId, user);
                throw new Exception("시트가 없습니다.");
            }

            for (int r = 1; r <= sheet.getLastRowNum(); r++) {
                Row row = sheet.getRow(r);
                if (row == null || isRowEmpty(row)) continue;
                try {
                    String typeName = getString(row.getCell(0)); // 자재구분
                    String supplyName = getString(row.getCell(1)); // 지급구분
                    String category1 = getString(row.getCell(2)); // 카테고리1
                    String category2 = getString(row.getCell(3)); // 카테고리2
                    String category3 = getString(row.getCell(4)); // 카테고리3
                    String productName = getString(row.getCell(5)); // 품명
                    MaterialCategoryMeta categoryMeta = CategoryNormUtil.buildMeta(
                            siteId, category1, category2, category3
                    );
                    String product = categoryMeta.getProduct();
                    String spec = getString(row.getCell(6)); // 재질, 규격
                    String spec1 = getString(row.getCell(7)); // 스펙1
                    String spec2 = getString(row.getCell(8)); // 스펙2
                    String spec3 = getString(row.getCell(9)); // 스펙3
                    String size = getString(row.getCell(10)); // 사이즈
                    String unit = getString(row.getCell(11)); // 단위
                    Integer initialQty = getInteger(row.getCell(12)); // 초기수량
                    Integer unitPrice = getInteger(row.getCell(13)); // 단가
                    String vendors = getString(row.getCell(14)); // 거래처
                    Boolean isSuccess = false; // 성공여부

                    // 업로드 할 파라미터 세팅
                    UploadMaterialDataDto uploadMaterialDataDto = UploadMaterialDataDto.builder()
                            .category1(category1)
                            .category2(category2)
                            .category3(category3)
                            .productName(productName)
                            .product(product)
                            .spec(spec)
                            .specDetail1(spec1)
                            .specDetail2(spec2)
                            .specDetail3(spec3)
                            .size(size)
                            .unit(unit)
                            .initialQty(initialQty)
                            .unitPrice(unitPrice)
                            .vendors(vendors)
                            .isSuccess(isSuccess)
                            .category1Norm(categoryMeta.getCategory1Norm())
                            .category2Norm(categoryMeta.getCategory2Norm())
                            .category3Norm(categoryMeta.getCategory3Norm())
                            .productNorm(categoryMeta.getProductNorm())
                            .categoryHash(categoryMeta.getCategoryHash())
                            .build();


                    // 유효성 검사
                    // 엑셀_다운로드_관련_1117(답변)에 근거하여 자재구분에서 "주자재"가 아닌 문자열은 "소모자재, 기타"로 처리한다.
                    if (typeName == null || typeName.isBlank()) {
                        typeName = "주자재";
                    }
                    typeName = typeName.strip(); // 공백이 포함되어있는데 주자재로 바뀌어버리면 좀 그러니...
                    if(!typeName.equals("주자재") && !typeName.equals("소모자재,기타")) {
                        typeName = "소모자재,기타";
                    }
                    // 자재구분 id 매핑
                    int typeId;
                    if(typeName.equals("주자재")) {
                        typeId = 1;
                    }
                    else if(typeName.equals("소모자재,기타")){
                        typeId = 2;
                    }
                    else {
                        log.warn("readAndUpdate 업로드 실패 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}, 자재명 : {}", "자재구분 오류", LocalDateTime.now(), siteId, user, typeName);
                        addFailedRow(uploadMaterialDataDtoList, uploadMaterialDataDto, "자재구분 오류 (주자재 또는 소모자재,기타만 가능)");
                        continue;
                    }
                    uploadMaterialDataDto.setTypeId(typeId);
                    uploadMaterialDataDto.setTypeName(typeName);

                    // 지급구분은 필수
                    if (supplyName == null || supplyName.isBlank()) {
                        log.warn("readAndUpdate 업로드 실패 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}, 지급구분 : {}", "지급구분 데이터 없음", LocalDateTime.now(), siteId, user, supplyName);
                        addFailedRow(uploadMaterialDataDtoList, uploadMaterialDataDto, "'지급구분'열에 데이터가 없습니다.");
                        continue;
                    }
                    // 지급구분 id 매핑
                    int supplyId;
                    if(supplyName.equals("지급")) {
                        supplyId = 1;
                    }
                    else if(supplyName.equals("미지급")) {
                        supplyId = 2;
                    }
                    else {
                        log.warn("readAndUpdate 업로드 실패 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}, supplyName : {}", "지급구분 판단 불가", LocalDateTime.now(), siteId, user, supplyName);
                        addFailedRow(
                                uploadMaterialDataDtoList,
                                uploadMaterialDataDto,
                                "'지급구분'열은 '지급' 또는 '미지급'만 입력 가능합니다."
                        );
                        continue;
                    }
                    uploadMaterialDataDto.setSupplyId(supplyId);
                    uploadMaterialDataDto.setSupplyName(supplyName);

                    // 품명 필수 — 없으면 해당 행만 실패, 정상 행은 계속 업로드
                    if (productName == null || productName.isBlank()) {
                        log.warn("readAndUpdate 업로드 실패 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}, row : {}",
                                "품명란에 데이터가 없습니다", LocalDateTime.now(), siteId, user, r + 1);
                        addFailedRow(
                                uploadMaterialDataDtoList,
                                uploadMaterialDataDto,
                                "'품명'열에 데이터가 없습니다."
                        );
                        continue;
                    }

                    // 카테고리 중괄호 문법 검사 (중첩·짝 없는 괄호만 fail, {유사어} 그룹 여러 개는 허용)
                    if(!(CategoryValidater.validate(category1) && CategoryValidater.validate(category2) && CategoryValidater.validate(category3))) {
                        log.warn("readAndUpdate 업로드 실패 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}, category1 : {}, category2 : {}, category3 : {}", "카테고리 중괄호 문법 오류", LocalDateTime.now(), siteId, user, category1, category2, category3);
                        addFailedRow(
                                uploadMaterialDataDtoList,
                                uploadMaterialDataDto,
                                "중괄호 문법 오류 : 중첩 또는 짝이 없는 괄호"
                        );
                        continue;
                    }

                    // 중복검사 (엑셀 내 — 정규 카테고리1·2·3 기준, 원문이 달라도 동일 정규면 중복)
                    String n1 = categoryMeta.getCategory1Norm();
                    String n2 = categoryMeta.getCategory2Norm();
                    String n3 = categoryMeta.getCategory3Norm();
                    int index = IntStream.range(0, uploadMaterialDataDtoList.size())
                            .filter(i -> {
                                UploadMaterialDataDto prev = uploadMaterialDataDtoList.get(i);
                                return Objects.equals(prev.getCategory1Norm(), n1)
                                        && Objects.equals(prev.getCategory2Norm(), n2)
                                        && Objects.equals(prev.getCategory3Norm(), n3);
                            })
                            .findFirst()
                            .orElse(-1);
                    if(index != -1) {
                        log.warn("readAndUpdate 업로드 실패 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}, category1 : {}, category2 : {}, category3 : {}", "카테고리 중복[엑셀에 이미 있음]", LocalDateTime.now(), siteId, user, category1, category2, category3);
                        addFailedRow(
                                uploadMaterialDataDtoList,
                                uploadMaterialDataDto,
                                "엑셀 파일 내 카테고리1·2·3 중복"
                        );
                        continue;
                    }

                    // 정규 카테고리 일치 품목 → 업로드 원문·데이터로 갱신 (신규 행 금지)
                    Long existingMaterialId = materialMapper.getMaterialIdByCategoryNorm(n1, n2, n3, siteId);
                    if (existingMaterialId != null) {
                        uploadMaterialDataDto.setMaterialId(existingMaterialId);
                        uploadMaterialDataDto.setIsUpdate(true);
                        uploadMaterialDataDto.setIsSuccess(true);
                        uploadMaterialDataDtoList.add(uploadMaterialDataDto);
                        continue;
                    }

                    uploadMaterialDataDto.setIsSuccess(true);
                    uploadMaterialDataDto.setIsUpdate(false);
                    uploadMaterialDataDtoList.add(uploadMaterialDataDto);
                } catch (Exception e) {
                    // 행 단위 파싱/처리 오류는 전체 업로드를 중단하지 않고 실패 행으로 기록
                    log.warn("readAndUpdate 업로드 실패 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}, row : {}",
                            e.getMessage(), LocalDateTime.now(), siteId, user, r + 1, e);
                    uploadMaterialDataDtoList.add(buildFailedRow(row, "알 수 없는 오류, 잠시 후 다시 업로드해 주세요."));
                }
            }
            successCount = uploadMaterialDataDtoList.stream()
                    .filter(UploadMaterialDataDto::getIsSuccess)
                    .count();
            failCount = uploadMaterialDataDtoList.size() - successCount;
            List<UploadMaterialDataDto> successList =
                    uploadMaterialDataDtoList.stream()
                            .filter(UploadMaterialDataDto::getIsSuccess)
                            .toList();
            List<UploadMaterialDataDto> insertList = successList.stream()
                    .filter(dto -> dto.getMaterialId() == null)
                    .toList();
            List<UploadMaterialDataDto> updateList = successList.stream()
                    .filter(dto -> dto.getMaterialId() != null)
                    .toList();
            if (!insertList.isEmpty()) {
                materialMapper.insertBatchMaterial(insertList, siteId, user.getUid());
            }
            for (UploadMaterialDataDto updateRow : updateList) {
                materialMapper.updateMaterialFromUpload(updateRow, siteId, user.getUid());
            }
        }

        UploadResultStatistics uploadResultStatistics = UploadResultStatistics.builder()
                .successCount(successCount)
                .failCount(failCount)
                .build();
        return UploadMaterialDataRes.builder()
                .uploadMaterialDataRowList(uploadMaterialDataDtoList)
                .uploadResultStatistics(uploadResultStatistics)
                .build();
    }

    private void validateExcelFile (MultipartFile file, Long siteId, LoginRes user) {
        if (file == null || file.isEmpty()) {
            log.error("readAndUpdate 에러 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}", "파일이 비어있습니다.", LocalDateTime.now(), siteId, user);
            throw new IllegalArgumentException("파일이 비어있습니다.");
        }

        String name = Optional.ofNullable(file.getOriginalFilename()).orElse("").toLowerCase(Locale.ROOT);
        if (!(name.endsWith(".xlsx") || name.endsWith(".xls") || name.endsWith(".xlsb"))) {
            log.error("readAndUpdate 에러 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}", ".xlsx, .xls, .xlsb 파일만 지원합니다.", LocalDateTime.now(), siteId, user);
            throw new IllegalArgumentException(".xlsx, .xls, .xlsb 파일만 지원합니다.");
        }
    }

    /** 확장자에 따라 xlsx/xls(WorkbookFactory) 또는 xlsb(XSSFBReader)로 Workbook 오픈 */
    private Workbook openWorkbook(MultipartFile file) throws Exception {
        String name = Optional.ofNullable(file.getOriginalFilename()).orElse("").toLowerCase(Locale.ROOT);
        try (InputStream is = file.getInputStream()) {
            if (name.endsWith(".xlsb")) {
                return XlsbWorkbookLoader.loadFirstSheetAsWorkbook(is);
            }
            return WorkbookFactory.create(is);
        }
    }

    private boolean isRowEmpty(Row row) {
        for (int c = row.getFirstCellNum(); c < row.getLastCellNum(); c++) {
            Cell cell = row.getCell(c);
            if (cell != null && cell.getCellType() != CellType.BLANK) {
                if (cell.getCellType() != CellType.STRING || !cell.getStringCellValue().isBlank()) return false;
            }
        }
        return true;
    }

    private String getString(Cell cell) {
        if (cell == null) return null;
        return formatter.formatCellValue(cell).trim();
    }

    /**
     * 초기수량·단가 파싱.
     * 숫자 셀은 표시 서식("-" 등)과 무관하게 실제 값을 사용하고,
     * 빈값·표시용 대시·파싱 불가 문자는 0으로 처리한다.
     */
    private Integer getInteger(Cell cell) {
        if (cell == null) return 0;

        CellType type = cell.getCellType();
        if (type == CellType.FORMULA) {
            type = cell.getCachedFormulaResultType();
        }
        // 엑셀 표시 서식이 0을 " - "로 보여줘도 실제 숫자 값을 우선 사용
        if (type == CellType.NUMERIC) {
            return (int) Math.round(cell.getNumericCellValue());
        }

        String s = getString(cell);
        if (s == null || s.isBlank()) return 0;

        String normalized = s.replace(",", "").replaceAll("\\s+", "");
        // 표시용 대시·공백·숫자 아닌 문자는 0
        if (normalized.isEmpty() || normalized.equals("-") || normalized.equals("—") || normalized.equals("–")) {
            return 0;
        }
        try {
            return Integer.parseInt(normalized);
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    /** 실패 행을 결과 목록에 추가 (사유 포함) */
    private void addFailedRow(
            List<UploadMaterialDataDto> list,
            UploadMaterialDataDto dto,
            String failReason
    ) {
        dto.setIsSuccess(false);
        dto.setFailReason(failReason);
        list.add(dto);
    }

    /** 예외 발생 행을 결과지용 실패 DTO로 변환 (가능하면 원본 셀 값 유지) */
    private UploadMaterialDataDto buildFailedRow(Row row, String failReason) {
        try {
            return UploadMaterialDataDto.builder()
                    .category1(getString(row.getCell(2)))
                    .category2(getString(row.getCell(3)))
                    .category3(getString(row.getCell(4)))
                    .productName(getString(row.getCell(5)))
                    .product(CategoryParser.buildCategoryPipe(
                            getString(row.getCell(2)),
                            getString(row.getCell(3)),
                            getString(row.getCell(4))))
                    .spec(getString(row.getCell(6)))
                    .specDetail1(getString(row.getCell(7)))
                    .specDetail2(getString(row.getCell(8)))
                    .specDetail3(getString(row.getCell(9)))
                    .size(getString(row.getCell(10)))
                    .unit(getString(row.getCell(11)))
                    .vendors(getString(row.getCell(14)))
                    .isSuccess(false)
                    .failReason(failReason)
                    .build();
        } catch (Exception ignored) {
            return UploadMaterialDataDto.builder()
                    .isSuccess(false)
                    .failReason(failReason)
                    .build();
        }
    }


}