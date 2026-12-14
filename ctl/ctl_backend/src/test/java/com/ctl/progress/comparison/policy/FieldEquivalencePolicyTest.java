package com.ctl.progress.comparison.policy;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("FieldEquivalencePolicy")
class FieldEquivalencePolicyTest {

    private final FieldEquivalencePolicy policy = new FieldEquivalencePolicy();

    @Test
    @DisplayName("문자열 trim·대소문자 무시 비교")
    void equivalentText_ignoresCaseAndWhitespace() {
        assertThat(policy.equivalentText(" ABC ", "abc")).isTrue();
        assertThat(policy.equivalentText("a", "b")).isFalse();
        assertThat(policy.equivalentText(null, null)).isFalse();
        assertThat(policy.equivalentText("a", null)).isFalse();
    }

    @Test
    @DisplayName("금액 문자열을 BigDecimal로 비교한다")
    void equivalentNumeric_comparesDecimalValues() {
        assertThat(policy.equivalentNumeric("1,000.00", "1000")).isTrue();
        assertThat(policy.equivalentNumeric("$100", "200")).isFalse();
        assertThat(policy.equivalentNumeric(null, null)).isFalse();
        assertThat(policy.equivalentNumeric("", "")).isFalse();
    }
}
