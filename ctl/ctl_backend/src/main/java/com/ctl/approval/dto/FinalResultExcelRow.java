package com.ctl.approval.dto;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;
import lombok.Builder;
import lombok.Getter;

/** 최종 결과지 엑셀 1행 */
@Getter
@Builder
public class FinalResultExcelRow {

    private final String trackNumber;
    private final String lineNo;
    private final String materialNo;
    private final String description;
    private final String deliveryNo;
    private final String qty;
    private final String uom;
    private final String unitPrice;
    private final String extendedPrice;
    private final String coo;
    private final String shippingPlntStdCost;
    private final String hts2000;
    private final String incoTerm;
    private final String orderNo;
    private final String dnLineNo;
    private final String shipCntry;
    private final String sixHsk;
    private final String sixHts;
    private final String tf;
    private final String hsTf;
    private final String hsk;
    @Builder.Default
    private final Map<String, String> partMasterValues = new LinkedHashMap<>();

    public String partMasterValue(String label) {
        if (partMasterValues == null || label == null) {
            return "";
        }
        String value = partMasterValues.get(label);
        return value != null ? value : "";
    }

    public Map<String, String> getPartMasterValues() {
        return partMasterValues != null ? partMasterValues : Collections.emptyMap();
    }
}
