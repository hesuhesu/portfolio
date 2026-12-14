package com.material.searchfail.service;

import com.material.common.util.ExcelWriter;
import com.material.searchfail.dto.res.GetSearchFailHistoryRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class SearchFailHistoryFileDownloadService {
    public byte[] exportSearchFailHistoryDto(List<GetSearchFailHistoryRes> getSearchFailHistoryResList) {
        // 헤더 정의
        String[] headers = {"검색 실패 문자", "검색자", "연락처", "현장코드", "검색일"};
        return ExcelWriter.toXlsx(
                "검색 실패 목록",
                headers,
                getSearchFailHistoryResList,
                (sheet, wb) -> 0,
                (row, res, wb) -> {
                    row.createCell(0).setCellValue(res.getFailKeyword() == null ? "" : res.getFailKeyword());
                    row.createCell(1).setCellValue(res.getSearcherName() == null ? "" : res.getSearcherName());
                    row.createCell(2).setCellValue(res.getSearcherPhoneNumber() == null ? "" : res.getSearcherPhoneNumber());
                    row.createCell(3).setCellValue(res.getSiteCode() == null ? "" : res.getSiteCode());
                    row.createCell(4).setCellValue(res.getSearchDateTime().toString());
                }
        );
    }
}
