package com.ctl.progress.comparison.policy;

import java.math.BigDecimal;
import org.springframework.stereotype.Component;

/** 필드 일치 여부 판단 — 문자열·금액 공통 규칙 */
@Component
public class FieldEquivalencePolicy {

    /** 문자열 동등 (trim, 대소문자 무시). null이면 불일치 */
    public boolean equivalentText(String left, String right) {
        if (left == null || right == null) {
            return false;
        }
        return left.trim().equalsIgnoreCase(right.trim());
    }

    /** 금액·수량 동등 (BigDecimal 비교). null·파싱 불가면 불일치 */
    public boolean equivalentNumeric(String left, String right) {
        BigDecimal leftDecimal = parseDecimal(left);
        BigDecimal rightDecimal = parseDecimal(right);
        if (leftDecimal == null || rightDecimal == null) {
            return false;
        }
        return leftDecimal.compareTo(rightDecimal) == 0;
    }

    public BigDecimal parseDecimal(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        try {
            return new BigDecimal(value.trim().replace(",", "").replace("$", ""));
        } catch (NumberFormatException ex) {
            return null;
        }
    }

    public String formatDecimal(BigDecimal value) {
        if (value == null) {
            return null;
        }
        return value.stripTrailingZeros().toPlainString();
    }
}
