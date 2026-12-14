package com.ctl.progress.comparison;

import com.ctl.progress.comparison.domain.ComparisonRow;
import com.ctl.progress.comparison.domain.InvDrMaterialLineComparison;
import com.ctl.progress.comparison.domain.InvInternalComparison;
import com.ctl.progress.comparison.domain.OriginDataComparisonOutcome;
import com.ctl.progress.comparison.domain.OriginDataComparisonOutcomeBundle;
import com.ctl.progress.dto.res.WorkProgressInvDrComparisonRes;
import com.ctl.progress.dto.res.WorkProgressInvDrMaterialLineComparisonRes;
import com.ctl.progress.dto.res.WorkProgressOriginDataComparisonItemRes;
import com.ctl.progress.dto.res.WorkProgressOriginDataComparisonRes;
import com.ctl.progress.dto.res.WorkProgressOriginDataComparisonSummaryRes;
import com.ctl.progress.support.OriginDataComparisonType;
import java.util.List;
import org.springframework.stereotype.Component;

/** 도메인 비교 결과 → API 응답 DTO */
@Component
public class OriginDataComparisonResponseMapper {

    public WorkProgressOriginDataComparisonRes toRes(OriginDataComparisonOutcomeBundle bundle) {
        return WorkProgressOriginDataComparisonRes.builder()
                .invDr(mapInvDr(bundle.outcomeOf(OriginDataComparisonType.INV_DR)))
                .blPlItems(mapItems(bundle.outcomeOf(OriginDataComparisonType.BL_PL)))
                .invInternalSummary(mapSummary(bundle.outcomeOf(OriginDataComparisonType.INV_INTERNAL)))
                .partItems(mapItems(bundle.outcomeOf(OriginDataComparisonType.PART)))
                .build();
    }

    private WorkProgressInvDrComparisonRes mapInvDr(OriginDataComparisonOutcome outcome) {
        return WorkProgressInvDrComparisonRes.builder()
                .headerItems(mapItems(outcome.headerItems()))
                .materialLines(outcome.materialLines().stream()
                        .map(this::mapInvDrMaterialLine)
                        .toList())
                .build();
    }

    private WorkProgressInvDrMaterialLineComparisonRes mapInvDrMaterialLine(
            InvDrMaterialLineComparison materialLine
    ) {
        return WorkProgressInvDrMaterialLineComparisonRes.builder()
                .lineNo(materialLine.getLineNo())
                .materialNo(materialLine.getMaterialNo())
                .items(mapItems(materialLine.items()))
                .build();
    }

    private List<WorkProgressOriginDataComparisonItemRes> mapItems(List<ComparisonRow> rows) {
        return rows.stream()
                .map(this::mapItem)
                .toList();
    }

    private List<WorkProgressOriginDataComparisonItemRes> mapItems(OriginDataComparisonOutcome outcome) {
        return mapItems(outcome.items());
    }

    private WorkProgressOriginDataComparisonItemRes mapItem(ComparisonRow row) {
        return WorkProgressOriginDataComparisonItemRes.builder()
                .fieldKey(row.getFieldKey())
                .fieldLabel(row.getFieldLabel())
                .matched(row.isMatched())
                .leftValue(row.getLeftValue())
                .rightValue(row.getRightValue())
                .rightSourceLabel(row.getRightSourceLabel())
                .rightFieldLabel(row.getRightFieldLabel())
                .currentValue(row.getLeftValue())
                .masterFieldLabel(row.getMasterFieldLabel())
                .masterValue(row.getMasterValue())
                .masterStatus(row.getMasterStatus())
                .build();
    }

    private WorkProgressOriginDataComparisonSummaryRes mapSummary(OriginDataComparisonOutcome outcome) {
        InvInternalComparison summary = outcome.getSummary();
        if (summary == null) {
            return null;
        }
        return WorkProgressOriginDataComparisonSummaryRes.builder()
                .matched(summary.isMatched())
                .title(summary.getTitle())
                .detailText(summary.getDetailText())
                .lineSum(summary.getLineSum())
                .invoiceTotal(summary.getInvoiceTotal())
                .build();
    }
}
