package com.material.purchase.service;

import com.material.common.parser.CategoryParser;
import com.material.common.util.ExcelWriter;
import com.material.purchase.dto.res.GetPurchaseRequestDataExcelRes;
import com.material.purchase.dto.res.GetPurchaseRequestDataRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Row;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class PurchaseFileDownloadService {

    public byte[] exportPurchaseRequestList(List<GetPurchaseRequestDataRes> getPurchaseRequestDataResList) {
        // 헤더 정의
        String[] headers = {"요청일자", "납기일자", "품목", "수량", "금액", "요청팀", "요청자", "상태", "메모"};
        getPurchaseRequestDataResList.forEach(res ->
                res.setProduct(
                        CategoryParser.buildCategoryPipe(res.getCategory1(), res.getCategory2(), res.getCategory3())
                ));
        return ExcelWriter.toXlsx(
                "구매 요청 목록",
                headers,
                getPurchaseRequestDataResList,
                (sheet, wb) -> {
                    Row summaryRow = sheet.createRow(0);
                    Cell summaryCell = summaryRow.createCell(0);
                    summaryCell.setCellValue("자재구매 요청 현황 다운로드");
                    return 1;
                },
                (row, res, wb) -> {
                    row.createCell(0).setCellValue(res.getRequestDate() == null ? "" : res.getRequestDate().toString());
                    row.createCell(1).setCellValue(res.getDueDate() == null ? "" : res.getDueDate().toString());
                    row.createCell(2).setCellValue(res.getProduct() == null ? "" : res.getProduct());
                    row.createCell(3).setCellValue(res.getQuantity() == null ? "" : res.getQuantity());
                    row.createCell(4).setCellValue(res.getAmount() == null ? "" : res.getAmount());
                    row.createCell(5).setCellValue(res.getRequestTeam() == null ? "" : res.getRequestTeam());
                    row.createCell(6).setCellValue(res.getRequester() == null ? "" : res.getRequester());
                    row.createCell(7).setCellValue(res.getStatus() == null ? "" : res.getStatus());
                    row.createCell(8).setCellValue(res.getDescription() == null ? "" : res.getDescription());
                }
        );
    }
}
