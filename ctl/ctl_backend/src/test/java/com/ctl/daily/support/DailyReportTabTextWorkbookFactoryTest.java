package com.ctl.daily.support;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.DailyReportData;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("데일리 리포트 탭 텍스트 Workbook 변환")
class DailyReportTabTextWorkbookFactoryTest {

    @Test
    @DisplayName("탭 구분 .xls 텍스트를 Sheet로 변환하고 구분선 행은 파싱에서 제외한다")
    void tryCreate_buildsWorkbookFromTabText() {
        String text = String.join("\n",
                String.join("\t",
                        "AGI", "INV_DATE", "PLANT", "SHIP_CNTRY", "SLOC",
                        "Shipping_Point", "Shipping_Point_Name",
                        "Delivery No", "Line No", "Order No", "Item_No",
                        "Material No", "Description", "Ship To No", "Ship To Name",
                        "Street", "Inco_Term", "City", "Region", "PostalCode", "Country",
                        "Qty", "UOM", "UNIT_PRICE", "EXTENDED_PRICE", "COO", "HTS",
                        "CARRIER", "TRACK_NUMBER", "ReportRegion", "ShippingPlntStdCost",
                        "HTS_2000", "NetWeight", "WeightUnit", "ECCN", "DPrio"
                ),
                String.join("\t",
                        "---", "--------", "-----", "----------", "----",
                        "--------------", "-------------------",
                        "-----------", "-------", "--------", "-------",
                        "-----------", "-----------", "----------", "------------",
                        "------", "---------", "----", "------", "----------", "-------",
                        "---", "---", "----------", "--------------", "---", "---",
                        "-------", "------------", "------------", "-------------------",
                        "--------", "---------", "----------", "----", "-----"
                ),
                String.join("\t",
                        "Y", "20260812", "KR01", "KR", "1000",
                        "SP1", "Shipping Point 1",
                        "815864458", "10", "3511122079", "10",
                        "857-200768-001", "KIT,GAS LINES", "100", "LAM KOREA",
                        "Street 1", "DDP", "Seoul", "11", "06236", "KR",
                        "2", "EA", "21650.84", "43301.68", "US", "8486902040",
                        "DHL", "4730222362", "KR", "100.00",
                        "8486902040", "1.5", "KG", "EAR99", "A"
                )
        );

        Workbook workbook = DailyReportTabTextWorkbookFactory.tryCreate(
                text.getBytes(StandardCharsets.UTF_8)
        );

        assertThat(workbook).isNotNull();
        Sheet sheet = workbook.getSheetAt(0);

        DailyReportExcelParseResult result = DailyReportExcelParseResult.parse(sheet);

        assertThat(result.getTotalDataRows()).isEqualTo(1);
        assertThat(result.getDeliveryNo()).isEqualTo("815864458");

        DailyReportData row = result.getRows().getFirst();
        assertThat(row.getLineNo()).isEqualTo("10");
        assertThat(row.getMaterialNo()).isEqualTo("857-200768-001");
        assertThat(row.getQty()).isEqualTo(2);
        assertThat(row.getUnitPrice()).isEqualByComparingTo(new BigDecimal("21650.84"));
        assertThat(row.getHts2000()).isEqualTo("8486902040");
        assertThat(row.getDPrio()).isEqualTo("A");
    }

    @Test
    @DisplayName("Delivery No 헤더가 없으면 null을 반환한다")
    void tryCreate_returnsNullWhenNotDailyReport() {
        byte[] content = "A\tB\tC\n1\t2\t3".getBytes(StandardCharsets.UTF_8);

        assertThat(DailyReportTabTextWorkbookFactory.tryCreate(content)).isNull();
    }
}
