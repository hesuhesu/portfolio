package com.healingsam.angeljournal.user.statistics.common.dto.row;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 통계 카테고리 공통 Row DTO
 *
 * SymptomCategoryRow와 TransferReasonRow의 공통 기본 클래스입니다.
 * 모든 통계 모듈에서 카테고리/사유 정보를 이 구조로 사용합니다.
 *
 * Usage:
 * - grade: selectSymptomCategories → SymptomCategoryRow (상속 권장)
 * - hospital: selectTransferReasons → TransferReasonRow (상속 권장)
 * - all: selectSymptomCategories → SymptomCategoryRow (상속 권장)
 *
 * @author Claude (Code Generation)
 * @since 2025-11-20
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryRow {

    @Schema(description = "카테고리 코드 (증상/이송 코드)")
    private String code;

    @Schema(description = "카테고리명 (증상/이송 사유명)")
    private String name;
}
