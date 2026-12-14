package com.ctl.daily.support;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.DailyReportData;
import com.ctl.daily.dto.res.DailyReportDuplicateKeyRes;
import java.math.BigDecimal;
import java.util.List;
import org.apache.poi.ss.usermodel.Sheet;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("데일리 리포트 엑셀 파싱")
class DailyReportExcelParseResultTest {

    @Test
    @DisplayName("1행 헤더, 2행부터 데이터를 파싱한다")
    void parse_readsRowsFromSecondLine() {
        Sheet sheet = DailyReportExcelTestSupport.createSampleSheet();

        DailyReportExcelParseResult result = DailyReportExcelParseResult.parse(sheet);

        assertThat(result.getTotalDataRows()).isEqualTo(3);
        assertThat(result.getDeliveryNo()).isEqualTo("815864458");
        assertThat(result.getDeliveryNos()).containsExactly("815864458", "815864458", "815833347");
        assertThat(result.getDuplicatedInFile()).containsExactly(
                DailyReportDuplicateKeyRes.builder().deliveryNo("815864458").lineNo("10").build()
        );

        DailyReportData firstRow = result.getRows().getFirst();
        assertThat(firstRow.getDeliveryNo()).isEqualTo("815864458");
        assertThat(firstRow.getLineNo()).isEqualTo("10");
        assertThat(firstRow.getOrderNo()).isEqualTo("3511122079");
        assertThat(firstRow.getMaterialNo()).isEqualTo("857-200768-001");
        assertThat(firstRow.getDescription()).isEqualTo("KIT,GAS LINES");
        assertThat(firstRow.getQty()).isEqualTo(2);
        assertThat(firstRow.getUom()).isEqualTo("EA");
        assertThat(firstRow.getUnitPrice()).isEqualByComparingTo(new BigDecimal("21650.84"));
        assertThat(firstRow.getExtendedPrice()).isEqualByComparingTo(new BigDecimal("43301.68"));
        assertThat(firstRow.getCoo()).isEqualTo("US");
        assertThat(firstRow.getHts()).isEqualTo("8486902040");
        assertThat(firstRow.getTrackNumber()).isEqualTo("4730222362");
    }

    @Test
    @DisplayName("Delivery No 헤더가 없으면 빈 결과를 반환한다")
    void parse_returnsEmptyWhenHeaderMissing() {
        Sheet sheet = DailyReportExcelTestSupport.createSampleSheet();
        sheet.getRow(0).getCell(0).setCellValue("Unknown");

        DailyReportExcelParseResult result = DailyReportExcelParseResult.parse(sheet);

        assertThat(result.getRows()).isEmpty();
        assertThat(result.getTotalDataRows()).isZero();
        assertThat(result.getDuplicatedInFile()).isEmpty();
    }
}
