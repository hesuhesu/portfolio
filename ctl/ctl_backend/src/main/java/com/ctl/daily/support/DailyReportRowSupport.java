package com.ctl.daily.support;

import com.ctl.common.entity.DailyReportData;
import com.ctl.daily.dto.res.DailyReportDuplicateKeyRes;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public final class DailyReportRowSupport {

    private DailyReportRowSupport() {
    }

    /** Delivery No + Line No 기준 파일 내 2회 이상 등장한 키 */
    public static List<DailyReportDuplicateKeyRes> findDuplicatedKeys(List<DailyReportData> rows) {
        Set<DailyReportRowKey> seen = new HashSet<>();
        Set<DailyReportRowKey> duplicated = new LinkedHashSet<>();

        for (DailyReportData row : rows) {
            DailyReportRowKey key = DailyReportRowKey.from(row);
            if (key == null) {
                continue;
            }
            if (!seen.add(key)) {
                duplicated.add(key);
            }
        }

        return duplicated.stream().map(DailyReportRowKey::toRes).toList();
    }

    /** Delivery No + Line No 기준 파일 내 중복 시 마지막 행만 유지 */
    public static List<DailyReportData> dedupeByDeliveryNoAndLineNoKeepLast(List<DailyReportData> rows) {
        Map<DailyReportRowKey, DailyReportData> lastRowByKey = new LinkedHashMap<>();

        for (DailyReportData row : rows) {
            DailyReportRowKey key = DailyReportRowKey.from(row);
            if (key == null) {
                continue;
            }
            lastRowByKey.put(key, row);
        }

        return new ArrayList<>(lastRowByKey.values());
    }
}
