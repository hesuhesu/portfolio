package com.ctl.progress.comparison.domain;

import java.util.Collections;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** INV ↔ DR material 라인 단위 비교 결과 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InvDrMaterialLineComparison {

    private String lineNo;
    private String materialNo;
    private List<ComparisonRow> items;

    public List<ComparisonRow> items() {
        return items != null ? items : Collections.emptyList();
    }
}
