package com.ctl.progress.comparison.domain;

import java.util.Collections;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** Verifier 비교 결과 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OriginDataComparisonOutcome {

    private List<ComparisonRow> items;
    private List<ComparisonRow> headerItems;
    private List<InvDrMaterialLineComparison> materialLines;
    private InvInternalComparison summary;

    public List<ComparisonRow> items() {
        return items != null ? items : Collections.emptyList();
    }

    public List<ComparisonRow> headerItems() {
        return headerItems != null ? headerItems : Collections.emptyList();
    }

    public List<InvDrMaterialLineComparison> materialLines() {
        return materialLines != null ? materialLines : Collections.emptyList();
    }
}
