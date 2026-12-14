package com.ctl.progress.comparison.query;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.comparison.domain.ProgressCase;
import com.ctl.progress.comparison.mapper.OriginDataComparisonMapper;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;

/** progress_status 및 연관 소스 테이블 로드 */
@Component
@RequiredArgsConstructor
public class OriginDataSourceLoader {

    private final OriginDataComparisonMapper originDataComparisonMapper;

    public ProgressCase loadProgressCase(Long progressStatusId) {
        ProgressCase progressCase = originDataComparisonMapper.findProgressCaseById(progressStatusId);
        if (progressCase == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        return progressCase;
    }

    public OriginDataSources load(ProgressCase progressCase) {
        String invoiceNo = progressCase.getInvoiceNo();
        String blNo = progressCase.getBillOfLandingNumber();

        return OriginDataSources.builder()
                .progressCase(progressCase)
                .invoiceLines(originDataComparisonMapper.findInvoiceOcrByInvoiceNo(invoiceNo))
                .billOfLanding(originDataComparisonMapper.findBillOfLandingOcrByBlNo(blNo))
                .packingLists(originDataComparisonMapper.findPackingListOcrByInvoiceNo(invoiceNo))
                .dailyReportLines(loadDailyReportLines(invoiceNo, blNo))
                .build();
    }

    /**
     * DR 로드: delivery_no(invoiceNo) 우선 + track_number(B/L No.) 보조.
     * 룰 판정(RuleEvaluation)은 delivery_no 기준인데, 비교만 track_number였던 불일치를 해소한다.
     */
    private List<DailyReportData> loadDailyReportLines(String invoiceNo, String blNo) {
        Map<Long, DailyReportData> merged = new LinkedHashMap<>();

        if (StringUtils.hasText(invoiceNo)) {
            for (DailyReportData row : originDataComparisonMapper.findDailyReportByDeliveryNo(invoiceNo.trim())) {
                if (row.getId() != null) {
                    merged.put(row.getId(), row);
                } else {
                    merged.put((long) merged.size(), row);
                }
            }
        }
        if (StringUtils.hasText(blNo)) {
            for (DailyReportData row : originDataComparisonMapper.findDailyReportByTrackNumber(blNo.trim())) {
                if (row.getId() != null) {
                    merged.put(row.getId(), row);
                } else {
                    merged.put((long) -merged.size() - 1, row);
                }
            }
        }

        return new ArrayList<>(merged.values());
    }
}
