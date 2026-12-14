package com.ctl.approval.support;

import com.ctl.approval.dto.FinalResultExcelRow;
import com.ctl.common.excel.ExcelColumn;
import com.ctl.company.dto.res.PartMasterColumnRes;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

/** 최종 결과지 엑셀 컬럼 정의 */
public final class FinalResultExcelColumns {

    public static final String SHEET_NAME = "최종결과지";
    public static final String FILE_NAME = "최종결과지.xlsx";

    public static final String PART_NUMBER_LABEL = "Part number";
    public static final String HS_CODE_LABEL = "HS CODE";
    public static final String DESCRIPTION_LABEL = "description";
    public static final String ORDER_NO_PREFIX = "S/O NO";
    public static final String STORAGE_FOLDER = "final-result";

    private static final Set<String> EXCLUDED_PART_MASTER_LABELS = Set.of(
            PART_NUMBER_LABEL,
            HS_CODE_LABEL
    );

    private FinalResultExcelColumns() {
    }

    public static List<ExcelColumn<FinalResultExcelRow>> columns(List<PartMasterColumnRes> partMasterColumns) {
        List<ExcelColumn<FinalResultExcelRow>> columns = new ArrayList<>();

        columns.add(ExcelColumn.of("TRACK_NUMBER", FinalResultExcelRow::getTrackNumber));
        columns.add(ExcelColumn.of("Line No", FinalResultExcelRow::getLineNo));
        columns.add(ExcelColumn.of("Material No", FinalResultExcelRow::getMaterialNo));
        columns.add(ExcelColumn.of("Description", FinalResultExcelRow::getDescription));
        columns.add(ExcelColumn.of("Delivery No", FinalResultExcelRow::getDeliveryNo));
        columns.add(ExcelColumn.of("Qty", FinalResultExcelRow::getQty));
        columns.add(ExcelColumn.of("UOM", FinalResultExcelRow::getUom));
        columns.add(ExcelColumn.of("UNIT_PRICE", FinalResultExcelRow::getUnitPrice));
        columns.add(ExcelColumn.of("EXTENDED_PRICE", FinalResultExcelRow::getExtendedPrice));
        columns.add(ExcelColumn.of("COO", FinalResultExcelRow::getCoo));
        columns.add(ExcelColumn.of("ShippingPlntStdCost", FinalResultExcelRow::getShippingPlntStdCost));
        columns.add(ExcelColumn.of("HTS_2000", FinalResultExcelRow::getHts2000));
        columns.add(ExcelColumn.of("Inco_Term", FinalResultExcelRow::getIncoTerm));
        columns.add(ExcelColumn.of("Order No", FinalResultExcelRow::getOrderNo));
        columns.add(ExcelColumn.of("DN_Line NO", FinalResultExcelRow::getDnLineNo));
        columns.add(ExcelColumn.of("SHIP_CNTRY", FinalResultExcelRow::getShipCntry));
        columns.add(ExcelColumn.of("6HSK", FinalResultExcelRow::getSixHsk));
        columns.add(ExcelColumn.of("6HTS", FinalResultExcelRow::getSixHts));
        columns.add(ExcelColumn.of("TF", FinalResultExcelRow::getTf));
        columns.add(ExcelColumn.of("HS TF", FinalResultExcelRow::getHsTf));
        columns.add(ExcelColumn.of("HSK", FinalResultExcelRow::getHsk));

        if (partMasterColumns != null) {
            for (PartMasterColumnRes column : partMasterColumns) {
                if (column == null || column.getLabel() == null) {
                    continue;
                }
                String label = column.getLabel();
                if (isExcludedPartMasterLabel(label)) {
                    continue;
                }
                columns.add(ExcelColumn.of(label, row -> row.partMasterValue(label)));
            }
        }

        return columns;
    }

    public static boolean isExcludedPartMasterLabel(String label) {
        if (label == null) {
            return false;
        }
        if (EXCLUDED_PART_MASTER_LABELS.contains(label)) {
            return true;
        }
        return DESCRIPTION_LABEL.equalsIgnoreCase(label);
    }
}
