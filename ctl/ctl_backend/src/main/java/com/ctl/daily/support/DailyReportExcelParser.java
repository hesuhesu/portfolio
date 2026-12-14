package com.ctl.daily.support;

import com.ctl.common.excel.ExcelWorkbookReader;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.exception.enums.ExceptionEnum;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

@Slf4j
@Component
@RequiredArgsConstructor
public class DailyReportExcelParser {

    private final ExcelWorkbookReader excelWorkbookReader;

    public DailyReportExcelParseResult parse(MultipartFile file) throws IOException {
        return parse(file.getOriginalFilename(), file.getInputStream());
    }

    public DailyReportExcelParseResult parse(String fileName, InputStream inputStream) throws IOException {
        byte[] content = inputStream.readAllBytes();

        try (Workbook workbook = openWorkbook(fileName, content)) {
            Sheet sheet = excelWorkbookReader.getFirstSheet(workbook);
            return DailyReportExcelParseResult.parse(sheet);
        }
    }

    private Workbook openWorkbook(String fileName, byte[] content) throws IOException {
        try {
            return excelWorkbookReader.open(fileName, new ByteArrayInputStream(content));
        } catch (CommonExceptions ex) {
            if (!ExceptionEnum.INVALID_FORMAT.getCode().equals(ex.getCode())) {
                throw ex;
            }

            Workbook tabTextWorkbook = DailyReportTabTextWorkbookFactory.tryCreate(content);
            if (tabTextWorkbook == null) {
                throw ex;
            }
            log.info("데일리 리포트 - 바이너리 Excel이 아니어서 탭 텍스트로 파싱합니다. fileName={}", fileName);
            return tabTextWorkbook;
        }
    }
}
