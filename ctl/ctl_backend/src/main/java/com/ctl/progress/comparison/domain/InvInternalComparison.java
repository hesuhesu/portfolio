package com.ctl.progress.comparison.domain;

import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** INV 내부 검증 summary */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InvInternalComparison {

    private boolean matched;
    private String title;
    private String detailText;
    private BigDecimal lineSum;
    private BigDecimal invoiceTotal;
}
