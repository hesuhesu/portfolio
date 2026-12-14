package com.ctl.progress.comparison.verifier;

import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.progress.comparison.domain.ComparisonRow;
import com.ctl.progress.comparison.domain.OriginDataComparisonOutcome;
import com.ctl.progress.comparison.domain.OriginDataSources;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.support.OriginDataComparisonType;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** B/L ↔ P/L 검증 */
@Component
@RequiredArgsConstructor
public class BlPlOriginDataVerifier implements OriginDataVerifier {

    private final FieldEquivalencePolicy fieldEquivalencePolicy;

    @Override
    public OriginDataComparisonType supports() {
        return OriginDataComparisonType.BL_PL;
    }

    @Override
    public OriginDataComparisonOutcome verify(OriginDataSources sources) {
        BillOfLandingOcr billOfLanding = sources.getBillOfLanding();
        String blPieces = billOfLanding != null ? billOfLanding.getPieces() : null;
        String plPiecesSum = fieldEquivalencePolicy.formatDecimal(sources.sumPackingListPieces());

        ComparisonRow row = ComparisonRow.builder()
                .fieldKey("pieces")
                .fieldLabel("Pieces")
                .matched(fieldEquivalencePolicy.equivalentNumeric(blPieces, plPiecesSum))
                .leftValue(blPieces)
                .rightFieldLabel("P/L (합산)")
                .rightValue(plPiecesSum)
                .build();

        return OriginDataComparisonOutcome.builder()
                .items(List.of(row))
                .build();
    }
}
