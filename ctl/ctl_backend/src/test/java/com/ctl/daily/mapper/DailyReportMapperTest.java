package com.ctl.daily.mapper;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.DailyReportData;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mybatis.spring.boot.test.autoconfigure.MybatisTest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.transaction.annotation.Transactional;

@MybatisTest
@Transactional
@ActiveProfiles("test")
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Sql(scripts = "/daily-report-data-h2.sql", executionPhase = Sql.ExecutionPhase.BEFORE_TEST_CLASS)
@DisplayName("데일리 리포트 Mapper")
class DailyReportMapperTest {

    @Autowired
    private DailyReportMapper dailyReportMapper;

    @Test
    @DisplayName("delivery_no + line_no로 기존 데이터 id를 조회한다")
    void findByDeliveryNoAndLineNos_returnsExistingIds() {
        List<DailyReportData> found = dailyReportMapper.findByDeliveryNoAndLineNos(List.of(
                DailyReportData.builder().deliveryNo("815864458").lineNo("10").build(),
                DailyReportData.builder().deliveryNo("999999999").lineNo("10").build()
        ));

        assertThat(found).hasSize(1);
        assertThat(found.getFirst().getId()).isEqualTo(1L);
        assertThat(found.getFirst().getDeliveryNo()).isEqualTo("815864458");
        assertThat(found.getFirst().getLineNo()).isEqualTo("10");
    }

    @Test
    @DisplayName("INSERT 후 UPDATE로 delivery_no + line_no 기준 데이터를 갱신한다")
    void insertAndUpdate_dailyReportData() {
        DailyReportData newRow = DailyReportData.builder()
                .uploaderId(2L)
                .deliveryNo("815900001")
                .lineNo("10")
                .orderNo("3511000001")
                .materialNo("MAT-001")
                .description("NEW ITEM")
                .qty(1)
                .uom("EA")
                .createdBy(2L)
                .updatedBy(2L)
                .build();

        dailyReportMapper.insertDailyReportData(List.of(newRow));

        DailyReportData inserted = dailyReportMapper.findByDeliveryNoAndLineNos(List.of(
                DailyReportData.builder().deliveryNo("815900001").lineNo("10").build()
        )).getFirst();
        assertThat(inserted.getId()).isNotNull();

        DailyReportData updatedRow = DailyReportData.builder()
                .id(inserted.getId())
                .uploaderId(2L)
                .deliveryNo("815900001")
                .lineNo("10")
                .orderNo("3511000002")
                .materialNo("MAT-002")
                .description("UPDATED ITEM")
                .qty(2)
                .uom("EA")
                .updatedBy(2L)
                .build();

        dailyReportMapper.updateDailyReportData(updatedRow);

        DailyReportData found = dailyReportMapper.findByDeliveryNoAndLineNos(List.of(
                DailyReportData.builder().deliveryNo("815900001").lineNo("10").build()
        )).getFirst();
        assertThat(found.getId()).isEqualTo(inserted.getId());
    }
}
