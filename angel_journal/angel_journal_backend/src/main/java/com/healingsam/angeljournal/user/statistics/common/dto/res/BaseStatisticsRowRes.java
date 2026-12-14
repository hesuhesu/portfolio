package com.healingsam.angeljournal.user.statistics.common.dto.res;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.util.Map;

/**
 * 통계 테이블 행 공통 기본 클래스 (Generic)
 *
 * grade, hospital 모듈의 Row Response DTO가 상속하는 기본 클래스입니다.
 * 동적 컬럼 구조를 가지며, @JsonAnyGetter로 counts 맵을 JSON에 펼칩니다.
 *
 * 사용법:
 * 1. counts 타입이 단순 Integer인 경우:
 *    public class GradeClassRowRes extends BaseStatisticsRowRes<Integer> { }
 *    public class HospitalTransferRowRes extends BaseStatisticsRowRes<Integer> { }
 *
 * 2. counts 타입이 복잡한 경우 (예: CategorizedCount):
 *    public class StatisticRowRes extends BaseStatisticsRowRes<CategorizedCount> { }
 *
 * @param <T> counts 맵의 value 타입
 *           - Integer: 단순 개수 (grade, hospital)
 *           - CategorizedCount: 개수 + 수기입력 플래그 (all)
 *           - 기타: 커스텀 데이터 구조
 *
 * @author Claude (Code Generation)
 * @since 2025-11-20
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@JsonPropertyOrder({"rowKey", "rowLabel", "total"})
public abstract class BaseStatisticsRowRes<T> {

    @Schema(description = "행 키 (기준별로 다름: '1' or '1-1' or '2024-03')")
    protected String rowKey;

    @Schema(description = "행 라벨 (표시용: '1학년' or '1학년 1반' or '2024년 3월')")
    protected String rowLabel;

    @Schema(description = "행 합계 (모든 counts의 합)")
    protected Integer total;

    @Schema(
        description = "동적 컬럼 맵 (key: 카테고리/사유 코드, value: T 타입 데이터)"
    )
    @JsonAnyGetter
    protected Map<String, T> counts;
}
