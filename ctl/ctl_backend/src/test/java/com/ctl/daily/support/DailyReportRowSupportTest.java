package com.ctl.daily.support;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.DailyReportData;
import com.ctl.daily.dto.res.DailyReportDuplicateKeyRes;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("데일리 리포트 행 dedupe")
class DailyReportRowSupportTest {

    @Test
    @DisplayName("Delivery No + Line No 중복 시 마지막 행만 유지한다")
    void dedupeByDeliveryNoAndLineNoKeepLast_keepsLastRow() {
        List<DailyReportData> rows = List.of(
                row("815864458", "10"),
                row("815864458", "10"),
                row("815833347", "10")
        );

        List<DailyReportData> deduped = DailyReportRowSupport.dedupeByDeliveryNoAndLineNoKeepLast(rows);

        assertThat(deduped).hasSize(2);
        assertThat(deduped.get(0).getDeliveryNo()).isEqualTo("815864458");
        assertThat(deduped.get(0).getLineNo()).isEqualTo("10");
        assertThat(deduped.get(1).getDeliveryNo()).isEqualTo("815833347");
        assertThat(deduped.get(1).getLineNo()).isEqualTo("10");
    }

    @Test
    @DisplayName("같은 Delivery No라도 Line No가 다르면 모두 유지한다")
    void dedupeByDeliveryNoAndLineNoKeepLast_keepsDifferentLineNos() {
        List<DailyReportData> rows = List.of(
                row("815864458", "10"),
                row("815864458", "20")
        );

        List<DailyReportData> deduped = DailyReportRowSupport.dedupeByDeliveryNoAndLineNoKeepLast(rows);

        assertThat(deduped).hasSize(2);
    }

    @Test
    @DisplayName("Delivery No가 비어 있으면 제외한다")
    void dedupeByDeliveryNoAndLineNoKeepLast_skipsBlankDeliveryNo() {
        List<DailyReportData> rows = List.of(
                row("815864458", "10"),
                DailyReportData.builder().deliveryNo(" ").lineNo("99").build()
        );

        List<DailyReportData> deduped = DailyReportRowSupport.dedupeByDeliveryNoAndLineNoKeepLast(rows);

        assertThat(deduped).hasSize(1);
        assertThat(deduped.getFirst().getDeliveryNo()).isEqualTo("815864458");
    }

    @Test
    @DisplayName("Delivery No + Line No가 2회 이상 등장한 키만 반환한다")
    void findDuplicatedKeys_returnsOnlyRepeatedKeys() {
        List<DailyReportData> rows = List.of(
                row("815864458", "10"),
                row("815864458", "10"),
                row("815864458", "20"),
                row("815833347", "10")
        );

        assertThat(DailyReportRowSupport.findDuplicatedKeys(rows)).containsExactly(
                DailyReportDuplicateKeyRes.builder().deliveryNo("815864458").lineNo("10").build()
        );
    }

    @Test
    @DisplayName("중복이 없으면 빈 목록을 반환한다")
    void findDuplicatedKeys_returnsEmptyWhenNoDuplicates() {
        List<DailyReportData> rows = List.of(
                row("815864458", "10"),
                row("815864458", "20")
        );

        assertThat(DailyReportRowSupport.findDuplicatedKeys(rows)).isEmpty();
    }

    private static DailyReportData row(String deliveryNo, String lineNo) {
        return DailyReportData.builder()
                .deliveryNo(deliveryNo)
                .lineNo(lineNo)
                .build();
    }
}
