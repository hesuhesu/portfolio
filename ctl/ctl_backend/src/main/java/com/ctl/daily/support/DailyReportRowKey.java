package com.ctl.daily.support;

import com.ctl.common.entity.DailyReportData;
import com.ctl.daily.dto.res.DailyReportDuplicateKeyRes;

public record DailyReportRowKey(String deliveryNo, String lineNo) {

    public static DailyReportRowKey from(DailyReportData row) {
        if (row == null || row.getDeliveryNo() == null || row.getDeliveryNo().isBlank()) {
            return null;
        }
        return new DailyReportRowKey(row.getDeliveryNo(), row.getLineNo());
    }

    public DailyReportDuplicateKeyRes toRes() {
        return DailyReportDuplicateKeyRes.builder()
                .deliveryNo(deliveryNo)
                .lineNo(lineNo)
                .build();
    }
}
