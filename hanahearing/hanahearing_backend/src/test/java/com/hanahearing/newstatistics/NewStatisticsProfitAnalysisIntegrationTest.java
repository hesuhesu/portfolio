package com.hanahearing.newstatistics;

import com.hanahearing.newstatistics.dto.model.ProfitAnalysisRawItem;
import com.hanahearing.newstatistics.dto.request.GetProfitAnalysisReq;
import com.hanahearing.newstatistics.mapper.NewStatisticsMapper;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Tab6 손익분석 SQL 집계 통합테스트
 *
 * 실제 DB에 존재하는 원본 데이터를 직접 조회하여,
 * selectProfitAnalysis SQL의 CTE 집계 결과와 일치하는지 교차 검증.
 *
 * 전제 조건: DB에 franchise_code='H', 'HH'인 가맹점과
 *           해당 가맹점의 new_statistics 비용 데이터가 존재해야 함.
 *           데이터가 없으면 테스트가 건너뜀(skipped) 처리됨.
 */
@SpringBootTest
@ActiveProfiles("test")
@Transactional
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
@DisplayName("Tab6 손익분석 SQL 집계 통합테스트")
public class NewStatisticsProfitAnalysisIntegrationTest {

    @Autowired
    private NewStatisticsMapper newStatisticsMapper;

    @Autowired
    private JdbcTemplate jdbc;

    /** 실제 DB에서 발견된 데이터가 있는 연월 (yyyy-MM) */
    private static String existingMonth;

    /**
     * DB에 실제 데이터가 있는 연월을 탐색.
     * franchise_code IN ('H','HH')의 new_statistics 레코드가 있는 가장 최근 연월을 사용.
     */
    @BeforeAll
    void discoverExistingMonth() {
        existingMonth = jdbc.queryForObject("""
                SELECT TO_CHAR(ns.base_at, 'YYYY-MM')
                FROM new_statistics ns
                JOIN franchise f ON ns.franchise_id = f.franchise_id
                WHERE ns.deleted_at IS NULL
                  AND f.franchise_code IN ('H', 'HH')
                ORDER BY ns.base_at DESC
                LIMIT 1
                """, String.class);

        if (existingMonth == null) {
            System.out.println("[SKIP] franchise_code='H' 또는 'HH'인 "
                    + "new_statistics 데이터가 없어 테스트를 건너뜁니다.");
        } else {
            System.out.println("[INFO] 테스트 대상 연월: " + existingMonth);
        }
    }

    /** 데이터가 없으면 전체 테스트 스킵 */
    boolean hasData() {
        return existingMonth != null;
    }

    /**
     * 결과가 0행이어도 예외 없이 0을 반환하는 안전한 Long 쿼리.
     * SUM 집계 함수가 없는 쿼리(단순 필드 합)에서 빈 결과 처리용.
     */
    Long queryLong(String sql, Object... params) {
        return jdbc.query(sql, rs -> {
            if (rs.next()) return rs.getLong(1);
            return 0L;
        }, params);
    }

    /**
     * 공통: SQL 집계 결과 vs 원본 테이블 직접 조회 결과 비교 헬퍼.
     * selectProfitAnalysis의 CTE와 동일한 로직으로 원본 테이블을 직접 쿼리하여
     * 두 결과가 일치하는지 검증.
     */
    @Nested
    @DisplayName("월간(Monthly) 원본 데이터 교차 검증")
    class MonthlyCrossValidationTest {

        @Test
        @DisplayName("bSales = sales_purchase_history HH 직영 매출 합산")
        void bSales_원본교차검증() {
            if (!hasData()) return;

            // given
            GetProfitAnalysisReq req = GetProfitAnalysisReq.builder()
                    .division("c").periodType("monthly")
                    .startAt(existingMonth).endAt(existingMonth).build();

            // when — SQL 집계
            ProfitAnalysisRawItem raw =
                    newStatisticsMapper.selectProfitAnalysis(req).get(0);

            // then — 원본 테이블 직접 조회 (CTE와 동일 조건)
            Long directBsales = jdbc.queryForObject("""
                    SELECT COALESCE(SUM(sph.total_amount), 0)
                    FROM sales_purchase_history sph
                    JOIN franchise f ON sph.franchise_id = f.franchise_id
                    LEFT JOIN experience e
                        ON sph.ref_table_name = 'experience'
                        AND e.experience_id = sph.ref_table_pk
                    WHERE sph.is_deleted = false
                      AND f.franchise_code = 'HH'
                      AND sph.occurred_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                      AND sph.occurred_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                              + INTERVAL '1 month'
                      AND (sph.ref_table_name IN ('sale', 'repair')
                           OR (sph.ref_table_name = 'experience'
                               AND e.paid_at IS NOT NULL))
                    """, Long.class, existingMonth, existingMonth);

            assertThat(raw.getBSales())
                    .isEqualTo(directBsales)
                    .as("bSales = HH 직영점 매출 합산 (원본 직접 조회)");
        }

        @Test
        @DisplayName("aDeliveryPrice = 가맹점 납품가(purchase_unit_price × qty) 합산")
        void aDeliveryPrice_원본교차검증() {
            if (!hasData()) return;

            GetProfitAnalysisReq req = GetProfitAnalysisReq.builder()
                    .division("c").periodType("monthly")
                    .startAt(existingMonth).endAt(existingMonth).build();
            ProfitAnalysisRawItem raw =
                    newStatisticsMapper.selectProfitAnalysis(req).get(0);

            Long directDelivery = jdbc.queryForObject("""
                    SELECT COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0)
                    FROM orders o
                    JOIN orders_item oi ON o.orders_id = oi.orders_id
                    JOIN franchise f ON o.franchise_id = f.franchise_id
                    WHERE o.is_deleted = false
                      AND (oi.is_deleted = false OR oi.is_deleted IS NULL)
                      AND f.franchise_code NOT IN ('H', 'HH')
                      AND o.orders_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                      AND o.orders_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                              + INTERVAL '1 month'
                    """, Long.class, existingMonth, existingMonth);

            assertThat(raw.getADeliveryPrice())
                    .isEqualTo(directDelivery)
                    .as("aDeliveryPrice = 가맹점 납품가 합산 (원본 직접 조회)");
        }

        @Test
        @DisplayName("aRoyalty = 가맹점 로열티(hearing_aid_royalty) 합산")
        void aRoyalty_원본교차검증() {
            if (!hasData()) return;

            GetProfitAnalysisReq req = GetProfitAnalysisReq.builder()
                    .division("c").periodType("monthly")
                    .startAt(existingMonth).endAt(existingMonth).build();
            ProfitAnalysisRawItem raw =
                    newStatisticsMapper.selectProfitAnalysis(req).get(0);

            Long directRoyalty = jdbc.queryForObject("""
                    SELECT COALESCE(SUM(oi.hearing_aid_royalty), 0)
                    FROM orders o
                    JOIN orders_item oi ON o.orders_id = oi.orders_id
                    JOIN franchise f ON o.franchise_id = f.franchise_id
                    WHERE o.is_deleted = false
                      AND (oi.is_deleted = false OR oi.is_deleted IS NULL)
                      AND f.franchise_code NOT IN ('H', 'HH')
                      AND o.orders_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                      AND o.orders_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                              + INTERVAL '1 month'
                    """, Long.class, existingMonth, existingMonth);

            assertThat(raw.getARoyalty())
                    .isEqualTo(directRoyalty)
                    .as("aRoyalty = 가맹점 로열티 합산 (원본 직접 조회)");
        }

        @Test
        @DisplayName("aHCost = 가맹점 H가(product.hq_price × qty) 합산")
        void aHCost_원본교차검증() {
            if (!hasData()) return;

            GetProfitAnalysisReq req = GetProfitAnalysisReq.builder()
                    .division("c").periodType("monthly")
                    .startAt(existingMonth).endAt(existingMonth).build();
            ProfitAnalysisRawItem raw =
                    newStatisticsMapper.selectProfitAnalysis(req).get(0);

            Long directAHCost = jdbc.queryForObject("""
                    SELECT COALESCE(SUM(p.hq_price * oi.quantity), 0)
                    FROM orders o
                    JOIN orders_item oi ON o.orders_id = oi.orders_id
                    JOIN franchise f ON o.franchise_id = f.franchise_id
                    LEFT JOIN product p ON oi.product_id = p.product_id
                    WHERE o.is_deleted = false
                      AND (oi.is_deleted = false OR oi.is_deleted IS NULL)
                      AND f.franchise_code NOT IN ('H', 'HH')
                      AND o.orders_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                      AND o.orders_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                              + INTERVAL '1 month'
                    """, Long.class, existingMonth, existingMonth);

            assertThat(raw.getAHCost())
                    .isEqualTo(directAHCost)
                    .as("aHCost = 가맹점 product.hq_price × qty 합산 (원본 직접 조회)");
        }

        @Test
        @DisplayName("bHCost = HH 직영 H가(purchase_unit_price × qty) 합산")
        void bHCost_원본교차검증() {
            if (!hasData()) return;

            GetProfitAnalysisReq req = GetProfitAnalysisReq.builder()
                    .division("c").periodType("monthly")
                    .startAt(existingMonth).endAt(existingMonth).build();
            ProfitAnalysisRawItem raw =
                    newStatisticsMapper.selectProfitAnalysis(req).get(0);

            Long directBHCost = jdbc.queryForObject("""
                    SELECT COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0)
                    FROM orders o
                    JOIN orders_item oi ON o.orders_id = oi.orders_id
                    JOIN franchise f ON o.franchise_id = f.franchise_id
                    WHERE o.is_deleted = false
                      AND (oi.is_deleted = false OR oi.is_deleted IS NULL)
                      AND f.franchise_code = 'HH'
                      AND o.orders_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                      AND o.orders_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                              + INTERVAL '1 month'
                    """, Long.class, existingMonth, existingMonth);

            assertThat(raw.getBHCost())
                    .isEqualTo(directBHCost)
                    .as("bHCost = HH 직영 purchase_unit_price × qty 합산 (원본 직접 조회)");
        }

        @Test
        @DisplayName("aCost = franchise_code='H' 비용 경비 합산")
        void aCost_원본교차검증() {
            if (!hasData()) return;

            GetProfitAnalysisReq req = GetProfitAnalysisReq.builder()
                    .division("c").periodType("monthly")
                    .startAt(existingMonth).endAt(existingMonth).build();
            ProfitAnalysisRawItem raw =
                    newStatisticsMapper.selectProfitAnalysis(req).get(0);

            Long directACost = jdbc.queryForObject("""
                    SELECT COALESCE((
                        SELECT SUM(
                            COALESCE(ns.labor1,0) + COALESCE(ns.labor2,0)
                          + COALESCE(ns.labor3,0) + COALESCE(ns.labor4,0)
                          + COALESCE(ns.labor5,0)
                          + COALESCE(ns.incentive1,0) + COALESCE(ns.incentive2,0)
                          + COALESCE(ns.incentive3,0) + COALESCE(ns.incentive4,0)
                          + COALESCE(ns.incentive5,0)
                          + COALESCE(ns.rent_expense,0)
                          + COALESCE(ns.operating_expense,0)
                          + COALESCE(ns.vehicle_expense,0)
                          + COALESCE(ns.employee_benefits_expense,0)
                          + COALESCE(ns.depreciation_expense,0)
                          + COALESCE(ns.etc,0))
                        FROM new_statistics ns
                        JOIN franchise f ON ns.franchise_id = f.franchise_id
                        WHERE f.franchise_code = 'H'
                          AND ns.deleted_at IS NULL
                          AND ns.base_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                          AND ns.base_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                                  + INTERVAL '1 month'
                    ), 0)
                    """, Long.class, existingMonth, existingMonth);

            assertThat(raw.getACost())
                    .isEqualTo(directACost)
                    .as("aCost = franchise_code='H' 경비 합산 (원본 직접 조회)");
        }

        @Test
        @DisplayName("bCost = franchise_code='HH' 비용 경비 합산")
        void bCost_원본교차검증() {
            if (!hasData()) return;

            GetProfitAnalysisReq req = GetProfitAnalysisReq.builder()
                    .division("c").periodType("monthly")
                    .startAt(existingMonth).endAt(existingMonth).build();
            ProfitAnalysisRawItem raw =
                    newStatisticsMapper.selectProfitAnalysis(req).get(0);

            Long directBCost = jdbc.queryForObject("""
                    SELECT COALESCE((
                        SELECT SUM(
                            COALESCE(ns.labor1,0) + COALESCE(ns.labor2,0)
                          + COALESCE(ns.labor3,0) + COALESCE(ns.labor4,0)
                          + COALESCE(ns.labor5,0)
                          + COALESCE(ns.incentive1,0) + COALESCE(ns.incentive2,0)
                          + COALESCE(ns.incentive3,0) + COALESCE(ns.incentive4,0)
                          + COALESCE(ns.incentive5,0)
                          + COALESCE(ns.rent_expense,0)
                          + COALESCE(ns.operating_expense,0)
                          + COALESCE(ns.vehicle_expense,0)
                          + COALESCE(ns.employee_benefits_expense,0)
                          + COALESCE(ns.depreciation_expense,0)
                          + COALESCE(ns.etc,0))
                        FROM new_statistics ns
                        JOIN franchise f ON ns.franchise_id = f.franchise_id
                        WHERE f.franchise_code = 'HH'
                          AND ns.deleted_at IS NULL
                          AND ns.base_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                          AND ns.base_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                                  + INTERVAL '1 month'
                    ), 0)
                    """, Long.class, existingMonth, existingMonth);

            assertThat(raw.getBCost())
                    .isEqualTo(directBCost)
                    .as("bCost = franchise_code='HH' 경비 합산 (원본 직접 조회)");
        }
    }

    // ========== franchise_code 분리 정확성 ==========

    @Nested
    @DisplayName("franchise_code 분리 집계 정확성")
    class FranchiseCodeSeparationTest {

        @Test
        @DisplayName("orders_data: H/HH 가맹점 주문은 A매출에 누락 없이 제외")
        void ordersData_H_HH_제외_검증() {
            if (!hasData()) return;

            // SQL 집계
            GetProfitAnalysisReq req = GetProfitAnalysisReq.builder()
                    .division("c").periodType("monthly")
                    .startAt(existingMonth).endAt(existingMonth).build();
            ProfitAnalysisRawItem raw =
                    newStatisticsMapper.selectProfitAnalysis(req).get(0);

            // 전체 주문 합 (franchise_code 무관)
            Long allDelivery = queryLong("""
                    SELECT COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0)
                    FROM orders o
                    JOIN orders_item oi ON o.orders_id = oi.orders_id
                    WHERE o.is_deleted = false
                      AND (oi.is_deleted = false OR oi.is_deleted IS NULL)
                      AND o.orders_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                      AND o.orders_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                              + INTERVAL '1 month'
                    """, existingMonth, existingMonth);

            // H/HH 주문 합 (A에서 제외되어야 할 금액)
            Long hhDelivery = queryLong("""
                    SELECT COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0)
                    FROM orders o
                    JOIN orders_item oi ON o.orders_id = oi.orders_id
                    JOIN franchise f ON o.franchise_id = f.franchise_id
                    WHERE o.is_deleted = false
                      AND (oi.is_deleted = false OR oi.is_deleted IS NULL)
                      AND f.franchise_code IN ('H', 'HH')
                      AND o.orders_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                      AND o.orders_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                              + INTERVAL '1 month'
                    """, existingMonth, existingMonth);

            // 비-H/HH 주문 직접 합산
            Long nonHHDelivery = queryLong("""
                    SELECT COALESCE(SUM(oi.purchase_unit_price * oi.quantity), 0)
                    FROM orders o
                    JOIN orders_item oi ON o.orders_id = oi.orders_id
                    JOIN franchise f ON o.franchise_id = f.franchise_id
                    WHERE o.is_deleted = false
                      AND (oi.is_deleted = false OR oi.is_deleted IS NULL)
                      AND f.franchise_code NOT IN ('H', 'HH')
                      AND o.orders_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                      AND o.orders_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                              + INTERVAL '1 month'
                    """, existingMonth, existingMonth);

            // 검증: SQL aDeliveryPrice = 비-H/HH 직접 합산
            assertThat(raw.getADeliveryPrice())
                    .isEqualTo(nonHHDelivery)
                    .as("aDeliveryPrice = 전체 - H/HH = 비-H/HH 가맹점 납품가만");

            // 검증: H/HH 주문은 aDeliveryPrice에 포함되지 않음
            // allDelivery = aDeliveryPrice + (H 납품가) + (HH 납품가)
            assertThat(allDelivery)
                    .isGreaterThanOrEqualTo(raw.getADeliveryPrice() + hhDelivery);
        }

        @Test
        @DisplayName("sales_data: HH가 아닌 매출은 bSales에 포함되지 않음")
        void salesData_HH만_bSales_검증() {
            if (!hasData()) return;

            GetProfitAnalysisReq req = GetProfitAnalysisReq.builder()
                    .division("c").periodType("monthly")
                    .startAt(existingMonth).endAt(existingMonth).build();
            ProfitAnalysisRawItem raw =
                    newStatisticsMapper.selectProfitAnalysis(req).get(0);

            // 전체 매출 (franchise_code 무관)
            Long allSales = queryLong("""
                    SELECT COALESCE(SUM(sph.total_amount), 0)
                    FROM sales_purchase_history sph
                    JOIN franchise f ON sph.franchise_id = f.franchise_id
                    LEFT JOIN experience e
                        ON sph.ref_table_name = 'experience'
                        AND e.experience_id = sph.ref_table_pk
                    WHERE sph.is_deleted = false
                      AND sph.occurred_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                      AND sph.occurred_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                              + INTERVAL '1 month'
                      AND (sph.ref_table_name IN ('sale', 'repair')
                           OR (sph.ref_table_name = 'experience'
                               AND e.paid_at IS NOT NULL))
                    """, existingMonth, existingMonth);

            // HH 매출 직접 합산
            Long hhSales = queryLong("""
                    SELECT COALESCE(SUM(sph.total_amount), 0)
                    FROM sales_purchase_history sph
                    JOIN franchise f ON sph.franchise_id = f.franchise_id
                    LEFT JOIN experience e
                        ON sph.ref_table_name = 'experience'
                        AND e.experience_id = sph.ref_table_pk
                    WHERE sph.is_deleted = false
                      AND f.franchise_code = 'HH'
                      AND sph.occurred_at >= TO_DATE(? || '-01', 'YYYY-MM-DD')
                      AND sph.occurred_at < TO_DATE(? || '-01', 'YYYY-MM-DD')
                              + INTERVAL '1 month'
                      AND (sph.ref_table_name IN ('sale', 'repair')
                           OR (sph.ref_table_name = 'experience'
                               AND e.paid_at IS NOT NULL))
                    """, existingMonth, existingMonth);

            assertThat(raw.getBSales())
                    .isEqualTo(hhSales)
                    .as("bSales = HH 직영 매출만 (비-HH 제외)");
            assertThat(allSales)
                    .isGreaterThanOrEqualTo(raw.getBSales());
        }
    }

    // ========== 전체 일관성 ==========

    @Nested
    @DisplayName("전체 일관성 검증")
    class ConsistencyTest {

        @Test
        @DisplayName("division 무관하게 원시 데이터(raw) 값은 동일")
        void division_무관_raw동일() {
            if (!hasData()) return;

            ProfitAnalysisRawItem rawA = newStatisticsMapper.selectProfitAnalysis(
                    GetProfitAnalysisReq.builder()
                            .division("a").periodType("monthly")
                            .startAt(existingMonth).endAt(existingMonth)
                            .build()).get(0);

            ProfitAnalysisRawItem rawB = newStatisticsMapper.selectProfitAnalysis(
                    GetProfitAnalysisReq.builder()
                            .division("b").periodType("monthly")
                            .startAt(existingMonth).endAt(existingMonth)
                            .build()).get(0);

            ProfitAnalysisRawItem rawC = newStatisticsMapper.selectProfitAnalysis(
                    GetProfitAnalysisReq.builder()
                            .division("c").periodType("monthly")
                            .startAt(existingMonth).endAt(existingMonth)
                            .build()).get(0);

            // division는 Service 계층에서만 사용되므로 Mapper raw는 항상 동일
            assertThat(rawA.getBSales()).isEqualTo(rawC.getBSales());
            assertThat(rawA.getADeliveryPrice()).isEqualTo(rawC.getADeliveryPrice());
            assertThat(rawA.getARoyalty()).isEqualTo(rawC.getARoyalty());
            assertThat(rawA.getAHCost()).isEqualTo(rawC.getAHCost());
            assertThat(rawA.getACost()).isEqualTo(rawC.getACost());
            assertThat(rawB.getBHCost()).isEqualTo(rawC.getBHCost());
            assertThat(rawB.getBCost()).isEqualTo(rawC.getBCost());
            assertThat(rawB.getBSales()).isEqualTo(rawC.getBSales());
        }

        @Test
        @DisplayName("generate_series 범위 내 모든 월에 대해 1건씩 반환")
        void 기간_존재시_결과반환() {
            if (!hasData()) return;

            String minMonth = jdbc.queryForObject("""
                    SELECT MIN(TO_CHAR(ns.base_at, 'YYYY-MM'))
                    FROM new_statistics ns
                    JOIN franchise f ON ns.franchise_id = f.franchise_id
                    WHERE ns.deleted_at IS NULL
                      AND f.franchise_code IN ('H', 'HH')
                    """, String.class);

            String maxMonth = jdbc.queryForObject("""
                    SELECT MAX(TO_CHAR(ns.base_at, 'YYYY-MM'))
                    FROM new_statistics ns
                    JOIN franchise f ON ns.franchise_id = f.franchise_id
                    WHERE ns.deleted_at IS NULL
                      AND f.franchise_code IN ('H', 'HH')
                    """, String.class);

            List<ProfitAnalysisRawItem> result = newStatisticsMapper.selectProfitAnalysis(
                    GetProfitAnalysisReq.builder()
                            .division("c").periodType("monthly")
                            .startAt(minMonth).endAt(maxMonth)
                            .build());

            // generate_series는 min~max 사이의 모든 월을 생성하므로,
            // 결과 수 = (maxYear - minYear) * 12 + (maxMonth - minMonth) + 1
            int minYear = Integer.parseInt(minMonth.substring(0, 4));
            int maxYear = Integer.parseInt(maxMonth.substring(0, 4));
            int minMon = Integer.parseInt(minMonth.substring(5, 7));
            int maxMon = Integer.parseInt(maxMonth.substring(5, 7));
            int expectedCount = (maxYear - minYear) * 12
                    + (maxMon - minMon) + 1;

            assertThat(result)
                    .as("generate_series 범위 내 모든 월에 대해 1건씩 반환 (갭 포함)")
                    .hasSize(expectedCount);

            // 모든 period가 yyyy-MM 형식이고 순서대로 정렬되어 있는지 확인
            for (int i = 1; i < result.size(); i++) {
                assertThat(result.get(i).getPeriod())
                        .isGreaterThan(result.get(i - 1).getPeriod());
            }
        }
    }
}
