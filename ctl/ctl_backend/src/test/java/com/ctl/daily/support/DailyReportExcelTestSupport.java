package com.ctl.daily.support;

import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

public final class DailyReportExcelTestSupport {

    private DailyReportExcelTestSupport() {
    }

    public static Sheet createSampleSheet() {
        XSSFWorkbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Daily Report");

        Row header = sheet.createRow(0);
        header.createCell(0).setCellValue("Delivery No");
        header.createCell(1).setCellValue("Line No");
        header.createCell(2).setCellValue("Order No");
        header.createCell(3).setCellValue("Material No");
        header.createCell(4).setCellValue("Description");
        header.createCell(5).setCellValue("Qty");
        header.createCell(6).setCellValue("UOM");
        header.createCell(7).setCellValue("UNIT_PRICE");
        header.createCell(8).setCellValue("EXTENDED_PRICE");
        header.createCell(9).setCellValue("COO");
        header.createCell(10).setCellValue("HTS");
        header.createCell(11).setCellValue("TRACK_NUMBER");

        Row separator = sheet.createRow(1);
        separator.createCell(0).setCellValue("----------");

        addDataRow(sheet, 2, "815864458", "10", "3511122079", "857-200768-001",
                "KIT,GAS LINES", 2, "EA", 21650.84, 43301.68, "US", "8486902040", "4730222362");
        addDataRow(sheet, 3, "815864458", "10", "3511122080", "857-200768-002",
                "KIT,UPDATED", 3, "EA", 10000.00, 30000.00, "US", "8486902041", "4730222363");
        addDataRow(sheet, 4, "815833347", "10", "3511122099", "857-200768-003",
                "PART A", 1, "EA", 5000.00, 5000.00, "KR", "8486902042", "4730222364");

        return sheet;
    }

    private static void addDataRow(
            Sheet sheet,
            int rowIndex,
            String deliveryNo,
            String lineNo,
            String orderNo,
            String materialNo,
            String description,
            int qty,
            String uom,
            double unitPrice,
            double extendedPrice,
            String coo,
            String hts,
            String trackNumber
    ) {
        Row row = sheet.createRow(rowIndex);
        row.createCell(0).setCellValue(deliveryNo);
        row.createCell(1).setCellValue(lineNo);
        row.createCell(2).setCellValue(orderNo);
        row.createCell(3).setCellValue(materialNo);
        row.createCell(4).setCellValue(description);
        row.createCell(5).setCellValue(qty);
        row.createCell(6).setCellValue(uom);
        row.createCell(7).setCellValue(unitPrice);
        row.createCell(8).setCellValue(extendedPrice);
        row.createCell(9).setCellValue(coo);
        row.createCell(10).setCellValue(hts);
        row.createCell(11).setCellValue(trackNumber);
    }
}
