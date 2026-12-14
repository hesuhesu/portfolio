package com.material.material.service;

import com.material.common.util.ExcelWriter;
import com.material.material.dto.res.GetMaterialDataRes;
import com.material.material.dto.res.UploadMaterialDataRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.*;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class MaterialFileDownloadService {

    public byte[] downloadEmptyFileTemplate(String fileName) {
        ClassPathResource resource = new ClassPathResource(fileName);

        try (InputStream templateStream = resource.getInputStream();
             ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {

            templateStream.transferTo(outputStream);
            return outputStream.toByteArray();
        } catch (IOException e) {
            log.error("Failed to load template Excel file", e);
            throw new RuntimeException("템플릿 파일 로드 실패", e);
        }
    }

    public byte[] exportMaterialDataDto(List<GetMaterialDataRes> getMaterialDataResList) {
        // 헤더 정의
        String[] headers = {"자재구분", "지급구분", "카테고리1 First", "카테고리2 Second", "카테고리3 Third", "품명", "재질, 규격",
                "스펙1", "스펙2", "스펙3", "사이즈", "단위", "초기수량", "지급수량", "단가", "거래처", "수정자", "수정일시"};
        return ExcelWriter.toXlsx(
                "자재 DATA 목록",
                headers,
                getMaterialDataResList,
                (sheet, wb) -> 0,
                (row, res, wb) -> {
                    row.createCell(0).setCellValue(res.getTypeName() == null ? "" : res.getTypeName());
                    row.createCell(1).setCellValue(res.getSupplyName() == null ? "" : res.getSupplyName());
                    row.createCell(2).setCellValue(res.getCategory1() == null ? "" : res.getCategory1());
                    row.createCell(3).setCellValue(res.getCategory2() == null ? "" : res.getCategory2());
                    row.createCell(4).setCellValue(res.getCategory3() == null ? "" : res.getCategory3());
                    row.createCell(5).setCellValue(res.getProductName() == null ? "" : res.getProductName());
                    row.createCell(6).setCellValue(res.getSpec() == null ? "" : res.getSpec());
                    row.createCell(7).setCellValue(res.getSpecDetail1() == null ? "" : res.getSpecDetail1());
                    row.createCell(8).setCellValue(res.getSpecDetail2() == null ? "" : res.getSpecDetail2());
                    row.createCell(9).setCellValue(res.getSpecDetail3() == null ? "" : res.getSpecDetail3());
                    row.createCell(10).setCellValue(res.getSize() == null ? "" : res.getSize());
                    row.createCell(11).setCellValue(res.getUnit() == null ? "" : res.getUnit());
                    row.createCell(12).setCellValue(res.getInitialQty() == null ? "" : res.getInitialQty().toString());
                    row.createCell(13).setCellValue(res.getTotalQty() == null ? "" : res.getTotalQty().toString());
                    row.createCell(14).setCellValue(res.getUnitPrice() == null ? "" : res.getUnitPrice());
                    row.createCell(15).setCellValue(res.getVendors() == null ? "" : res.getVendors());
                    row.createCell(16).setCellValue(res.getUpdater() == null ? "" : res.getUpdater());
                    row.createCell(17).setCellValue(res.getUpdatedAt() == null ? "" : res.getUpdatedAt().toString());
                }
        );
    }

    public byte[] exportExcelUploadResult(UploadMaterialDataRes uploadMaterialDataRes) {
        String[] headers = {"결과","자재구분", "지급구분", "카테고리1 First", "카테고리2 Second", "카테고리3 Third", "품명", "재질, 규격",
                "스펙1", "스펙2", "스펙3", "사이즈", "단위", "초기수량", "단가", "거래처", "실패사유"};
        return ExcelWriter.toXlsx(
                "자재 DATA 업로드 결과",
                headers,
                uploadMaterialDataRes.getUploadMaterialDataRowList(),
                (sheet, workbook) -> {
                    Row summaryRow = sheet.createRow(0);
                    Cell summaryCell = summaryRow.createCell(0);
                    summaryCell.setCellValue("업로드 결과지 " + "(성공 " + uploadMaterialDataRes.getUploadResultStatistics().getSuccessCount() + "건"
                            + ", 실패 " + uploadMaterialDataRes.getUploadResultStatistics().getFailCount() + "건)");
                    return 1;
                },
                (row, res, wb) -> {
                    String resultLabel = "실패";
                    if (Boolean.TRUE.equals(res.getIsSuccess())) {
                        resultLabel = Boolean.TRUE.equals(res.getIsUpdate()) ? "성공(수정)" : "성공(등록)";
                    }
                    row.createCell(0).setCellValue(resultLabel);
                    row.createCell(1).setCellValue(res.getTypeName() == null ? "" : res.getTypeName());
                    row.createCell(2).setCellValue(res.getSupplyName() == null ? "" : res.getSupplyName());
                    row.createCell(3).setCellValue(res.getCategory1() == null ? "" : res.getCategory1());
                    row.createCell(4).setCellValue(res.getCategory2() == null ? "" : res.getCategory2());
                    row.createCell(5).setCellValue(res.getCategory3() == null ? "" : res.getCategory3());
                    row.createCell(6).setCellValue(res.getProductName() == null ? "" : res.getProductName());
                    row.createCell(7).setCellValue(res.getSpec() == null ? "" : res.getSpec());
                    row.createCell(8).setCellValue(res.getSpecDetail1() == null ? "" : res.getSpecDetail1());
                    row.createCell(9).setCellValue(res.getSpecDetail2() == null ? "" : res.getSpecDetail2());
                    row.createCell(10).setCellValue(res.getSpecDetail3() == null ? "" : res.getSpecDetail3());
                    row.createCell(11).setCellValue(res.getSize() == null ? "" : res.getSize());
                    row.createCell(12).setCellValue(res.getUnit() == null ? "" : res.getUnit());
                    row.createCell(13).setCellValue(res.getInitialQty() == null ? "" : res.getInitialQty().toString());
                    row.createCell(14).setCellValue(res.getUnitPrice() == null ? "" : ExcelWriter.formatNumber(res.getUnitPrice()));
                    row.createCell(15).setCellValue(res.getVendors() == null ? "" : res.getVendors());
                    row.createCell(16).setCellValue(
                            Boolean.TRUE.equals(res.getIsSuccess()) || res.getFailReason() == null
                                    ? ""
                                    : res.getFailReason()
                    );
                }
        );
    }
}
