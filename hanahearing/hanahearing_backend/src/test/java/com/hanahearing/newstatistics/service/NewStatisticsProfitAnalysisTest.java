package com.hanahearing.newstatistics.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

import com.hanahearing.exception.InvalidFormException;
import com.hanahearing.newstatistics.dto.model.ProfitAnalysisRawItem;
import com.hanahearing.newstatistics.dto.request.GetProfitAnalysisReq;
import com.hanahearing.newstatistics.dto.response.ProfitAnalysisItem;
import com.hanahearing.newstatistics.mapper.NewStatisticsMapper;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Collections;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
@DisplayName("Tab6 손익분석 단위 테스트")
public class NewStatisticsProfitAnalysisTest {

    @Mock
    private NewStatisticsMapper newStatisticsMapper;

    @InjectMocks
    private NewStatisticsService newStatisticsService;

    // ========== 공통 raw 데이터 ==========

    /**
     * 2026-01 원시 데이터 (모든 필드에 값이 있는 정상 케이스).
     *
     * 각 필드 의미 (ProfitAnalysisRawItem):
     *   bSales          = HH 직영점 end-user 매출      (Division B 매출)
     *   aDeliveryPrice  = 가맹점 납품가 합              (Division A 매출 일부)
     *   aRoyalty        = 가맹점 로열티 합              (Division A 매출 일부)
     *   aHCost          = 가맹점 hq_price × qty 합     (Division A 비용)
     *   bHCost          = HH purchase_unit_price × qty (Division B 비용)
     *   aCost           = franchise_code='H' 비용 합   (Division A 판관비)
     *   bCost           = franchise_code='HH' 비용 합  (Division B 판관비)
     */
    private ProfitAnalysisRawItem buildRaw2026_01() {
        return ProfitAnalysisRawItem.builder()
                .period("2026-01")
                .bSales(50_000_000L)       // HH 매출: 5천만
                .aDeliveryPrice(80_000_000L) // 가맹점 납품가: 8천만
                .aRoyalty(5_000_000L)      // 가맹점 로열티: 5백만
                .aHCost(60_000_000L)       // 가맹점 H가: 6천만
                .bHCost(30_000_000L)       // HH H가: 3천만
                .aCost(20_000_000L)        // 본부 판관비: 2천만
                .bCost(10_000_000L)        // 직영 판관비: 1천만
                .build();
    }

    private ProfitAnalysisRawItem buildRaw2026_02() {
        return ProfitAnalysisRawItem.builder()
                .period("2026-02")
                .bSales(60_000_000L)
                .aDeliveryPrice(90_000_000L)
                .aRoyalty(6_000_000L)
                .aHCost(70_000_000L)
                .bHCost(35_000_000L)
                .aCost(22_000_000L)
                .bCost(12_000_000L)
                .build();
    }

    private GetProfitAnalysisReq buildReq(String division,
            String periodType, String startAt, String endAt) {
        return GetProfitAnalysisReq.builder()
                .division(division)
                .periodType(periodType)
                .startAt(startAt)
                .endAt(endAt)
                .build();
    }

    // ========== Division A (본부) ==========

    @Nested
    @DisplayName("Division A (본부) 계산")
    class DivisionATest {

        @Test
        @DisplayName("본부 총매출액 = 납품가 + 로열티")
        void divisionA_총매출액_계산() {
            // given
            ProfitAnalysisRawItem raw = buildRaw2026_01();
            // totalSales = 80_000_000 + 5_000_000 = 85_000_000

            // when
            List<ProfitAnalysisItem> result =
                    newStatisticsService.getProfitAnalysis(
                            buildReq("a", "monthly", "2026-01", "2026-01"));

            // then (mapper mock 설정 안 함 → 빈 리스트 반환)
            // → 아래에서 mapper stub과 함께 검증
        }

        @Test
        @DisplayName("division=a 정상 계산 — 모든 지표 검증")
        void divisionA_전체지표_검증() {
            // given
            ProfitAnalysisRawItem raw = buildRaw2026_01();
            GetProfitAnalysisReq req =
                    buildReq("a", "monthly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when
            List<ProfitAnalysisItem> result =
                    newStatisticsService.getProfitAnalysis(req);

            // then
            assertThat(result).hasSize(1);
            ProfitAnalysisItem item = result.get(0);

            // totalSales = aDeliveryPrice + aRoyalty = 80M + 5M = 85M
            long expectedTotalSales = 80_000_000L + 5_000_000L;
            // totalCost = aHCost + aCost = 60M + 20M = 80M
            long expectedTotalCost = 60_000_000L + 20_000_000L;
            // netProfit = totalSales - totalCost = 85M - 80M = 5M
            long expectedNetProfit = expectedTotalSales - expectedTotalCost;
            // grossProfit = totalSales - aHCost = 85M - 60M = 25M
            long expectedGrossProfit = expectedTotalSales - 60_000_000L;
            // sgaExpense = aCost = 20M
            long expectedSgaExpense = 20_000_000L;

            assertThat(item.getPeriod()).isEqualTo("2026-01");
            assertThat(item.getTotalSales()).isEqualTo(expectedTotalSales);
            assertThat(item.getTotalCost()).isEqualTo(expectedTotalCost);
            assertThat(item.getNetProfit()).isEqualTo(expectedNetProfit);
            assertThat(item.getGrossProfit()).isEqualTo(expectedGrossProfit);
            assertThat(item.getSgaExpense()).isEqualTo(expectedSgaExpense);

            // profitRate = (5M / 85M) × 100 = 5.882... → 5.9 (HALF_UP, 소수점 1자리)
            BigDecimal expectedRate = BigDecimal.valueOf(expectedNetProfit)
                    .multiply(BigDecimal.valueOf(100))
                    .divide(BigDecimal.valueOf(expectedTotalSales), 1,
                            RoundingMode.HALF_UP);
            assertThat(item.getProfitRate()).isEqualByComparingTo(expectedRate);
        }

        @Test
        @DisplayName("division=a 다중 기간 — 각 period별 독립 계산")
        void divisionA_다중기간_검증() {
            // given
            ProfitAnalysisRawItem raw1 = buildRaw2026_01();
            ProfitAnalysisRawItem raw2 = buildRaw2026_02();
            GetProfitAnalysisReq req =
                    buildReq("a", "monthly", "2026-01", "2026-02");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw1, raw2));

            // when
            List<ProfitAnalysisItem> result =
                    newStatisticsService.getProfitAnalysis(req);

            // then
            assertThat(result).hasSize(2);

            // 2026-01 검증
            assertThat(result.get(0).getPeriod()).isEqualTo("2026-01");
            assertThat(result.get(0).getTotalSales())
                    .isEqualTo(85_000_000L);

            // 2026-02 검증
            assertThat(result.get(1).getPeriod()).isEqualTo("2026-02");
            assertThat(result.get(1).getTotalSales())
                    .isEqualTo(90_000_000L + 6_000_000L); // 96M
        }

        @Test
        @DisplayName("division=a 비용 > 매출 시 순손실")
        void divisionA_순손실_검증() {
            // given — 비용이 매출보다 큰 케이스
            ProfitAnalysisRawItem raw = ProfitAnalysisRawItem.builder()
                    .period("2026-01")
                    .aDeliveryPrice(10_000_000L)
                    .aRoyalty(1_000_000L)
                    .aHCost(50_000_000L)
                    .aCost(30_000_000L)
                    .bSales(0L).bHCost(0L).bCost(0L)
                    .build();
            GetProfitAnalysisReq req =
                    buildReq("a", "monthly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when
            List<ProfitAnalysisItem> result =
                    newStatisticsService.getProfitAnalysis(req);
            ProfitAnalysisItem item = result.get(0);

            // then
            // totalSales = 11M, totalCost = 80M, netProfit = -69M
            assertThat(item.getTotalSales()).isEqualTo(11_000_000L);
            assertThat(item.getTotalCost()).isEqualTo(80_000_000L);
            assertThat(item.getNetProfit()).isEqualTo(-69_000_000L);
            assertThat(item.getProfitRate()).isLessThan(BigDecimal.ZERO);
        }
    }

    // ========== Division B (직영사업부) ==========

    @Nested
    @DisplayName("Division B (직영사업부) 계산")
    class DivisionBTest {

        @Test
        @DisplayName("division=b 정상 계산 — 모든 지표 검증")
        void divisionB_전체지표_검증() {
            // given
            ProfitAnalysisRawItem raw = buildRaw2026_01();
            GetProfitAnalysisReq req =
                    buildReq("b", "monthly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when
            List<ProfitAnalysisItem> result =
                    newStatisticsService.getProfitAnalysis(req);
            ProfitAnalysisItem item = result.get(0);

            // then
            // totalSales = bSales = 50M
            assertThat(item.getTotalSales()).isEqualTo(50_000_000L);
            // totalCost = bHCost + bCost = 30M + 10M = 40M
            assertThat(item.getTotalCost()).isEqualTo(40_000_000L);
            // netProfit = 50M - 40M = 10M
            assertThat(item.getNetProfit()).isEqualTo(10_000_000L);
            // grossProfit = bSales - bHCost = 50M - 30M = 20M
            assertThat(item.getGrossProfit()).isEqualTo(20_000_000L);
            // sgaExpense = bCost = 10M
            assertThat(item.getSgaExpense()).isEqualTo(10_000_000L);
        }

        @Test
        @DisplayName("division=b — A 관련 필드는 결과에 영향 없음")
        void divisionB_A필드_무관() {
            // given — aDeliveryPrice/aRoyalty/aHCost/aCost를 변경해도
            //          division=b 결과는 동일해야 함
            ProfitAnalysisRawItem raw = buildRaw2026_01();
            raw.setADeliveryPrice(999_999_999L);
            raw.setARoyalty(999_999_999L);
            raw.setAHCost(999_999_999L);
            raw.setACost(999_999_999L);

            GetProfitAnalysisReq req =
                    buildReq("b", "monthly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when
            List<ProfitAnalysisItem> result =
                    newStatisticsService.getProfitAnalysis(req);
            ProfitAnalysisItem item = result.get(0);

            // then — B 공식만 사용하므로 A 필드 변경 무관
            assertThat(item.getTotalSales()).isEqualTo(50_000_000L);
            assertThat(item.getTotalCost()).isEqualTo(40_000_000L);
            assertThat(item.getNetProfit()).isEqualTo(10_000_000L);
        }
    }

    // ========== Division C (본사 = A + B) ==========

    @Nested
    @DisplayName("Division C (본사 = A + B 합산) 계산")
    class DivisionCTest {

        @Test
        @DisplayName("division=c 정상 계산 — 모든 지표 검증")
        void divisionC_전체지표_검증() {
            // given
            ProfitAnalysisRawItem raw = buildRaw2026_01();
            GetProfitAnalysisReq req =
                    buildReq("c", "monthly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when
            List<ProfitAnalysisItem> result =
                    newStatisticsService.getProfitAnalysis(req);
            ProfitAnalysisItem item = result.get(0);

            // then
            // A: sales=85M, cost=80M (aHCost+aCost=60M+20M)
            // B: sales=50M, cost=40M (bHCost+bCost=30M+10M)
            // C: totalSales = 85M + 50M = 135M
            //    totalCost  = 80M + 40M = 120M
            //    netProfit  = 135M - 120M = 15M
            //    grossProfit = 135M - (60M + 30M) = 45M
            //    sgaExpense  = 20M + 10M = 30M
            assertThat(item.getTotalSales()).isEqualTo(135_000_000L);
            assertThat(item.getTotalCost()).isEqualTo(120_000_000L);
            assertThat(item.getNetProfit()).isEqualTo(15_000_000L);
            assertThat(item.getGrossProfit()).isEqualTo(45_000_000L);
            assertThat(item.getSgaExpense()).isEqualTo(30_000_000L);

            // profitRate = (15M / 135M) × 100 = 11.111... → 11.1
            BigDecimal expectedRate = BigDecimal.valueOf(15_000_000L)
                    .multiply(BigDecimal.valueOf(100))
                    .divide(BigDecimal.valueOf(135_000_000L), 1,
                            RoundingMode.HALF_UP);
            assertThat(item.getProfitRate()).isEqualByComparingTo(expectedRate);
        }

        @Test
        @DisplayName("division=c = division a 결과 + division b 결과 (합산 일치)")
        void divisionC_합산일치_검증() {
            // given — 동일 raw로 a, b, c 각각 조회
            ProfitAnalysisRawItem raw = buildRaw2026_01();
            GetProfitAnalysisReq reqA =
                    buildReq("a", "monthly", "2026-01", "2026-01");
            GetProfitAnalysisReq reqB =
                    buildReq("b", "monthly", "2026-01", "2026-01");
            GetProfitAnalysisReq reqC =
                    buildReq("c", "monthly", "2026-01", "2026-01");

            when(newStatisticsMapper.selectProfitAnalysis(reqA))
                    .thenReturn(List.of(raw));
            when(newStatisticsMapper.selectProfitAnalysis(reqB))
                    .thenReturn(List.of(raw));
            when(newStatisticsMapper.selectProfitAnalysis(reqC))
                    .thenReturn(List.of(raw));

            // when
            ProfitAnalysisItem itemA = newStatisticsService
                    .getProfitAnalysis(reqA).get(0);
            ProfitAnalysisItem itemB = newStatisticsService
                    .getProfitAnalysis(reqB).get(0);
            ProfitAnalysisItem itemC = newStatisticsService
                    .getProfitAnalysis(reqC).get(0);

            // then — C의 각 항목 = A + B
            assertThat(itemC.getTotalSales())
                    .isEqualTo(itemA.getTotalSales() + itemB.getTotalSales());
            assertThat(itemC.getTotalCost())
                    .isEqualTo(itemA.getTotalCost() + itemB.getTotalCost());
            assertThat(itemC.getNetProfit())
                    .isEqualTo(itemA.getNetProfit() + itemB.getNetProfit());
            assertThat(itemC.getGrossProfit())
                    .isEqualTo(itemA.getGrossProfit() + itemB.getGrossProfit());
            assertThat(itemC.getSgaExpense())
                    .isEqualTo(itemA.getSgaExpense() + itemB.getSgaExpense());
        }
    }

    // ========== 공통 시나리오 ==========

    @Nested
    @DisplayName("공통 시나리오")
    class CommonTest {

        @Test
        @DisplayName("빈 데이터 — 빈 리스트 반환")
        void 빈데이터_빈리스트_반환() {
            // given
            GetProfitAnalysisReq req =
                    buildReq("a", "monthly", "2026-01", "2026-03");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(Collections.emptyList());

            // when
            List<ProfitAnalysisItem> result =
                    newStatisticsService.getProfitAnalysis(req);

            // then
            assertThat(result).isEmpty();
        }

        @Test
        @DisplayName("잘못된 division 값 — InvalidFormException")
        void 잘못된division_예외() {
            // given
            ProfitAnalysisRawItem raw = buildRaw2026_01();
            GetProfitAnalysisReq req =
                    GetProfitAnalysisReq.builder()
                            .division("x")
                            .periodType("monthly")
                            .startAt("2026-01")
                            .endAt("2026-01")
                            .build();
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when & then
            assertThatThrownBy(
                    () -> newStatisticsService.getProfitAnalysis(req))
                    .isInstanceOf(InvalidFormException.class);
        }

        @Test
        @DisplayName("totalSales = 0 — profitRate = 0")
        void 매출제로_이익률제로() {
            // given
            ProfitAnalysisRawItem raw = ProfitAnalysisRawItem.builder()
                    .period("2026-01")
                    .bSales(0L)
                    .aDeliveryPrice(0L)
                    .aRoyalty(0L)
                    .aHCost(0L)
                    .bHCost(0L)
                    .aCost(0L)
                    .bCost(0L)
                    .build();
            GetProfitAnalysisReq req =
                    buildReq("a", "monthly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when
            List<ProfitAnalysisItem> result =
                    newStatisticsService.getProfitAnalysis(req);
            ProfitAnalysisItem item = result.get(0);

            // then
            assertThat(item.getTotalSales()).isEqualTo(0L);
            assertThat(item.getTotalCost()).isEqualTo(0L);
            assertThat(item.getNetProfit()).isEqualTo(0L);
            assertThat(item.getProfitRate())
                    .isEqualByComparingTo(BigDecimal.ZERO);
        }

        @Test
        @DisplayName("netProfit = totalSales - totalCost 항등식 검증")
        void netProfit_항등식_검증() {
            // given
            ProfitAnalysisRawItem raw = buildRaw2026_01();
            for (String div : List.of("a", "b", "c")) {
                GetProfitAnalysisReq req =
                        buildReq(div, "monthly", "2026-01", "2026-01");
                when(newStatisticsMapper.selectProfitAnalysis(req))
                        .thenReturn(List.of(raw));

                // when
                ProfitAnalysisItem item = newStatisticsService
                        .getProfitAnalysis(req).get(0);

                // then
                assertThat(item.getNetProfit())
                        .isEqualTo(item.getTotalSales() - item.getTotalCost())
                        .as("division=%s: netProfit == totalSales - totalCost",
                                div);
            }
        }
    }

    // ========== 주간(weekly) 시나리오 ==========

    @Nested
    @DisplayName("주간(weekly) periodType")
    class WeeklyTest {

        @Test
        @DisplayName("weekly — period 라벨이 YYYY-MM-Wn 형식이면 계산 동일")
        void weekly_period라벨_계산동일() {
            // given — weekly는 SQL에서 period를 '2026-01-W1' 등으로 생성
            // Service는 period 라벨만 통과시키므로 계산 로직은 monthly와 동일
            ProfitAnalysisRawItem rawW1 = ProfitAnalysisRawItem.builder()
                    .period("2026-01-W1")
                    .bSales(12_000_000L)
                    .aDeliveryPrice(20_000_000L)
                    .aRoyalty(1_000_000L)
                    .aHCost(15_000_000L)
                    .bHCost(7_000_000L)
                    .aCost(5_000_000L)
                    .bCost(2_500_000L)
                    .build();

            ProfitAnalysisRawItem rawW2 = ProfitAnalysisRawItem.builder()
                    .period("2026-01-W2")
                    .bSales(13_000_000L)
                    .aDeliveryPrice(22_000_000L)
                    .aRoyalty(1_500_000L)
                    .aHCost(16_000_000L)
                    .bHCost(8_000_000L)
                    .aCost(5_500_000L)
                    .bCost(2_800_000L)
                    .build();

            GetProfitAnalysisReq req =
                    buildReq("c", "weekly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(rawW1, rawW2));

            // when
            List<ProfitAnalysisItem> result =
                    newStatisticsService.getProfitAnalysis(req);

            // then
            assertThat(result).hasSize(2);
            assertThat(result.get(0).getPeriod()).isEqualTo("2026-01-W1");
            assertThat(result.get(1).getPeriod()).isEqualTo("2026-01-W2");

            // W1: sales=12M+21M=33M, cost=(15M+5M)+(7M+2.5M)=29.5M
            ProfitAnalysisItem w1 = result.get(0);
            assertThat(w1.getTotalSales()).isEqualTo(33_000_000L);
            assertThat(w1.getTotalCost()).isEqualTo(29_500_000L);
            assertThat(w1.getNetProfit()).isEqualTo(3_500_000L);

            // W2: sales=13M+23.5M=36.5M, cost=(16M+5.5M)+(8M+2.8M)=32.3M
            ProfitAnalysisItem w2 = result.get(1);
            assertThat(w2.getTotalSales()).isEqualTo(36_500_000L);
            assertThat(w2.getTotalCost()).isEqualTo(32_300_000L);
            assertThat(w2.getNetProfit()).isEqualTo(4_200_000L);
        }

        @Test
        @DisplayName("weekly — 비용 주간 안분배는 SQL에서 처리, Service는 그대로 사용")
        void weekly_비용안분_검증() {
            // given — SQL이 주간 안분배된 비용을 넘겨주면 Service는 그대로 계산
            // 1월 31일 기준, W1=7일 → cost × 7/31
            ProfitAnalysisRawItem raw = ProfitAnalysisRawItem.builder()
                    .period("2026-01-W1")
                    .bSales(10_000_000L)
                    .aDeliveryPrice(0L).aRoyalty(0L)
                    .aHCost(0L).bHCost(5_000_000L)
                    .aCost(4_516L)   // 20_000_000 × 7/31 = 4_516.12... → SQL CAST bigint
                    .bCost(2_258L)   // 10_000_000 × 7/31 = 2_258.06... → SQL CAST bigint
                    .build();
            GetProfitAnalysisReq req =
                    buildReq("b", "weekly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when
            ProfitAnalysisItem item = newStatisticsService
                    .getProfitAnalysis(req).get(0);

            // then — totalCost = bHCost + bCost = 5,000,000 + 2,258 = 5,002,258
            assertThat(item.getTotalSales()).isEqualTo(10_000_000L);
            assertThat(item.getTotalCost()).isEqualTo(5_002_258L);
            assertThat(item.getNetProfit()).isEqualTo(4_997_742L);
        }
    }

    // ========== 엣지 케이스 ==========

    @Nested
    @DisplayName("엣지 케이스")
    class EdgeCaseTest {

        @Test
        @DisplayName("모든 원시 필드가 0 — 모든 결과 0")
        void 모든필드_제로() {
            // given
            ProfitAnalysisRawItem raw = ProfitAnalysisRawItem.builder()
                    .period("2026-01")
                    .bSales(0L).aDeliveryPrice(0L).aRoyalty(0L)
                    .aHCost(0L).bHCost(0L).aCost(0L).bCost(0L)
                    .build();

            for (String div : List.of("a", "b", "c")) {
                GetProfitAnalysisReq req =
                        buildReq(div, "monthly", "2026-01", "2026-01");
                when(newStatisticsMapper.selectProfitAnalysis(req))
                        .thenReturn(List.of(raw));

                // when
                ProfitAnalysisItem item = newStatisticsService
                        .getProfitAnalysis(req).get(0);

                // then
                assertThat(item.getTotalSales()).isEqualTo(0L)
                        .as("division=%s totalSales", div);
                assertThat(item.getTotalCost()).isEqualTo(0L)
                        .as("division=%s totalCost", div);
                assertThat(item.getNetProfit()).isEqualTo(0L)
                        .as("division=%s netProfit", div);
                assertThat(item.getGrossProfit()).isEqualTo(0L)
                        .as("division=%s grossProfit", div);
                assertThat(item.getSgaExpense()).isEqualTo(0L)
                        .as("division=%s sgaExpense", div);
                assertThat(item.getProfitRate())
                        .isEqualByComparingTo(BigDecimal.ZERO)
                        .as("division=%s profitRate", div);
            }
        }

        @Test
        @DisplayName("큰 금액 — long 오버플로우 없이 정상 계산")
        void 큰금액_오버플로우없음() {
            // given — 100억 단위
            ProfitAnalysisRawItem raw = ProfitAnalysisRawItem.builder()
                    .period("2026-01")
                    .bSales(10_000_000_000L)
                    .aDeliveryPrice(20_000_000_000L)
                    .aRoyalty(2_000_000_000L)
                    .aHCost(15_000_000_000L)
                    .bHCost(5_000_000_000L)
                    .aCost(3_000_000_000L)
                    .bCost(2_000_000_000L)
                    .build();
            GetProfitAnalysisReq req =
                    buildReq("c", "monthly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when
            ProfitAnalysisItem item = newStatisticsService
                    .getProfitAnalysis(req).get(0);

            // then
            // C: sales=32B, cost=25B, netProfit=7B
            assertThat(item.getTotalSales()).isEqualTo(32_000_000_000L);
            assertThat(item.getTotalCost()).isEqualTo(25_000_000_000L);
            assertThat(item.getNetProfit()).isEqualTo(7_000_000_000L);
        }

        @Test
        @DisplayName("division=b에서 매출만 있고 비용이 0인 경우")
        void divisionB_비용제로() {
            // given
            ProfitAnalysisRawItem raw = ProfitAnalysisRawItem.builder()
                    .period("2026-01")
                    .bSales(50_000_000L)
                    .bHCost(0L).bCost(0L)
                    .aDeliveryPrice(0L).aRoyalty(0L)
                    .aHCost(0L).aCost(0L)
                    .build();
            GetProfitAnalysisReq req =
                    buildReq("b", "monthly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when
            ProfitAnalysisItem item = newStatisticsService
                    .getProfitAnalysis(req).get(0);

            // then
            assertThat(item.getTotalSales()).isEqualTo(50_000_000L);
            assertThat(item.getTotalCost()).isEqualTo(0L);
            assertThat(item.getNetProfit()).isEqualTo(50_000_000L);
            assertThat(item.getGrossProfit()).isEqualTo(50_000_000L);
            assertThat(item.getSgaExpense()).isEqualTo(0L);
            // profitRate = 100%
            assertThat(item.getProfitRate())
                    .isEqualByComparingTo(new BigDecimal("100.0"));
        }

        @Test
        @DisplayName("profitRate 소수점 반올림 (HALF_UP) 검증")
        void profitRate_반올림_검증() {
            // given — profitRate가 정확히 x.xx5가 되도록 설정
            // netProfit / totalSales = 1/3 → 33.333...% → 33.3
            ProfitAnalysisRawItem raw = ProfitAnalysisRawItem.builder()
                    .period("2026-01")
                    .bSales(300_000L)
                    .bHCost(0L).bCost(200_000L) // netProfit=100_000
                    .aDeliveryPrice(0L).aRoyalty(0L)
                    .aHCost(0L).aCost(0L)
                    .build();
            GetProfitAnalysisReq req =
                    buildReq("b", "monthly", "2026-01", "2026-01");
            when(newStatisticsMapper.selectProfitAnalysis(req))
                    .thenReturn(List.of(raw));

            // when
            ProfitAnalysisItem item = newStatisticsService
                    .getProfitAnalysis(req).get(0);

            // then — 100_000 / 300_000 × 100 = 33.333... → HALF_UP → 33.3
            assertThat(item.getProfitRate())
                    .isEqualByComparingTo(new BigDecimal("33.3"));
        }
    }
}
