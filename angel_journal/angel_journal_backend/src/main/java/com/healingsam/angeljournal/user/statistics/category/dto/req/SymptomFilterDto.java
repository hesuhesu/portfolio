package com.healingsam.angeljournal.user.statistics.category.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 증상 필터 DTO
 * 프론트엔드에서 체크박스로 선택한 증상 정보
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SymptomFilterDto {

    @Schema(description = "공통코드 OID", example = "16")
    private Integer commcodeOid;

    @Schema(description = "증상 OID", example = "1927144")
    private Long oid;

    @Schema(description = "학교 OID", example = "5975")
    private Integer schoolOid;

    @Schema(description = "증상 카테고리 코드", example = "A")
    private String symptomCategoryCode;

    @Schema(description = "증상명", example = "감기")
    private String symptom;
}
