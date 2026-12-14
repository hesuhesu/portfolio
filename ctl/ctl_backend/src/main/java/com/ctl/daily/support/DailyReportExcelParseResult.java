package com.ctl.daily.support;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import lombok.Builder;
import lombok.Getter;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;

import com.ctl.common.entity.DailyReportData;
import com.ctl.daily.dto.res.DailyReportDuplicateKeyRes;

import static com.ctl.common.excel.ExcelCellSupport.findColumnIndex;
import static com.ctl.common.excel.ExcelCellSupport.getStringCellValue;
import static com.ctl.common.excel.ExcelCellSupport.isRowBlank;
import static com.ctl.common.excel.ExcelCellSupport.mapHeaderColumns;
import static com.ctl.common.excel.ExcelCellSupport.normalizeHeader;
import static com.ctl.daily.support.DailyReportExcelLayout.DATA_HEADERS;
import static com.ctl.daily.support.DailyReportExcelLayout.DATA_START_ROW_INDEX;
import static com.ctl.daily.support.DailyReportExcelLayout.DELIVERY_NO_HEADER;
import static com.ctl.daily.support.DailyReportExcelLayout.HEADER_ROW_INDEX;

@Getter
@Builder
public class DailyReportExcelParseResult {

    private final String deliveryNo;
    private final int totalDataRows;
    private final List<String> deliveryNos;
    private final List<DailyReportDuplicateKeyRes> duplicatedInFile;
    private final List<DailyReportData> rows;

    public static DailyReportExcelParseResult parse(Sheet sheet) {
        Row headerRow = sheet.getRow(HEADER_ROW_INDEX);
        if (headerRow == null || findColumnIndex(headerRow, DELIVERY_NO_HEADER).isEmpty()) {
            return emptyResult();
        }

        Map<String, Integer> columns = mapHeaderColumns(headerRow, DATA_HEADERS);

        List<DailyReportData> rows = new ArrayList<>();
        List<String> deliveryNos = new ArrayList<>();

        for (int rowIndex = DATA_START_ROW_INDEX; rowIndex <= sheet.getLastRowNum(); rowIndex++) {
            Row row = sheet.getRow(rowIndex);
            if (isRowBlank(row)) {
                continue;
            }

            String deliveryNo = getMappedString(row, columns, DELIVERY_NO_HEADER);
            if (deliveryNo == null || isSeparatorValue(deliveryNo)) {
                continue;
            }

            rows.add(buildDataRow(row, columns, deliveryNo));
            deliveryNos.add(deliveryNo);
        }

        List<DailyReportDuplicateKeyRes> duplicatedInFile = DailyReportRowSupport.findDuplicatedKeys(rows);
        String firstDeliveryNo = deliveryNos.isEmpty() ? "" : deliveryNos.getFirst();

        return DailyReportExcelParseResult.builder()
                .deliveryNo(firstDeliveryNo)
                .totalDataRows(rows.size())
                .deliveryNos(deliveryNos)
                .duplicatedInFile(duplicatedInFile)
                .rows(rows)
                .build();
    }

    private static DailyReportData buildDataRow(Row row, Map<String, Integer> columns, String deliveryNo) {
        return DailyReportData.builder()
                .deliveryNo(deliveryNo)
                .lineNo(getMappedString(row, columns, DailyReportExcelLayout.LINE_NO_HEADER))
                .orderNo(getMappedString(row, columns, DailyReportExcelLayout.ORDER_NO_HEADER))
                .materialNo(getMappedString(row, columns, DailyReportExcelLayout.MATERIAL_NO_HEADER))
                .description(getMappedString(row, columns, DailyReportExcelLayout.DESCRIPTION_HEADER))
                .qty(parseInteger(getMappedString(row, columns, DailyReportExcelLayout.QTY_HEADER)))
                .uom(getMappedString(row, columns, DailyReportExcelLayout.UOM_HEADER))
                .unitPrice(parseDecimal(getMappedString(row, columns, DailyReportExcelLayout.UNIT_PRICE_HEADER)))
                .extendedPrice(parseDecimal(getMappedString(row, columns, DailyReportExcelLayout.EXTENDED_PRICE_HEADER)))
                .coo(getMappedString(row, columns, DailyReportExcelLayout.COO_HEADER))
                .hts(getMappedString(row, columns, DailyReportExcelLayout.HTS_HEADER))
                .trackNumber(getMappedString(row, columns, DailyReportExcelLayout.TRACK_NUMBER_HEADER))
                .agi(getMappedString(row, columns, DailyReportExcelLayout.AGI_HEADER))
                .invDate(getMappedString(row, columns, DailyReportExcelLayout.INV_DATE_HEADER))
                .plant(getMappedString(row, columns, DailyReportExcelLayout.PLANT_HEADER))
                .shipCntry(getMappedString(row, columns, DailyReportExcelLayout.SHIP_CNTRY_HEADER))
                .sloc(getMappedString(row, columns, DailyReportExcelLayout.SLOC_HEADER))
                .shippingPoint(getMappedString(row, columns, DailyReportExcelLayout.SHIPPING_POINT_HEADER))
                .shippingPointName(getMappedString(row, columns, DailyReportExcelLayout.SHIPPING_POINT_NAME_HEADER))
                .itemNo(getMappedString(row, columns, DailyReportExcelLayout.ITEM_NO_HEADER))
                .shipToNo(getMappedString(row, columns, DailyReportExcelLayout.SHIP_TO_NO_HEADER))
                .shipToName(getMappedString(row, columns, DailyReportExcelLayout.SHIP_TO_NAME_HEADER))
                .street(getMappedString(row, columns, DailyReportExcelLayout.STREET_HEADER))
                .incoTerm(getMappedString(row, columns, DailyReportExcelLayout.INCO_TERM_HEADER))
                .city(getMappedString(row, columns, DailyReportExcelLayout.CITY_HEADER))
                .region(getMappedString(row, columns, DailyReportExcelLayout.REGION_HEADER))
                .postalCode(getMappedString(row, columns, DailyReportExcelLayout.POSTAL_CODE_HEADER))
                .country(getMappedString(row, columns, DailyReportExcelLayout.COUNTRY_HEADER))
                .carrier(getMappedString(row, columns, DailyReportExcelLayout.CARRIER_HEADER))
                .reportRegion(getMappedString(row, columns, DailyReportExcelLayout.REPORT_REGION_HEADER))
                .shippingPlntStdCost(parseDecimal(getMappedString(row, columns, DailyReportExcelLayout.SHIPPING_PLNT_STD_COST_HEADER)))
                .hts2000(getMappedString(row, columns, DailyReportExcelLayout.HTS_2000_HEADER))
                .netWeight(parseDecimal(getMappedString(row, columns, DailyReportExcelLayout.NET_WEIGHT_HEADER)))
                .weightUnit(getMappedString(row, columns, DailyReportExcelLayout.WEIGHT_UNIT_HEADER))
                .eccn(getMappedString(row, columns, DailyReportExcelLayout.ECCN_HEADER))
                .dPrio(getMappedString(row, columns, DailyReportExcelLayout.D_PRIO_HEADER))
                .build();
    }

    private static DailyReportExcelParseResult emptyResult() {
        return DailyReportExcelParseResult.builder()
                .deliveryNo("")
                .totalDataRows(0)
                .deliveryNos(List.of())
                .duplicatedInFile(List.of())
                .rows(List.of())
                .build();
    }

    private static String getMappedString(Row row, Map<String, Integer> columns, String header) {
        Integer columnIndex = columns.get(normalizeHeader(header));
        if (columnIndex == null) {
            return null;
        }

        String value = getStringCellValue(row, columnIndex);
        return value.isBlank() ? null : value;
    }

    private static Integer parseInteger(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }

        try {
            return new BigDecimal(value.replace(",", ""))
                    .setScale(0, RoundingMode.DOWN)
                    .intValue();
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private static BigDecimal parseDecimal(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }

        try {
            return new BigDecimal(value.replace(",", ""));
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private static boolean isSeparatorValue(String value) {
        return value.chars().allMatch(ch -> ch == '-' || Character.isWhitespace(ch));
    }

}
