package com.hanahearing.insurance.controller.req;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.LocalDate;

/**
 * 보험서류 검색 요청 DTO
 */
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class InsuranceDocumentSearchReq {
    private Integer franchiseId;
    private Integer manufacturerId;
    private Integer productId;
    private Integer status=0;
    private LocalDate startDt;
    private LocalDate endDt;
    private Integer page = 1;
    private Integer size = 10;

    @Schema(description = "정렬 컬럼 키(FE camelCase). 도메인 화이트리스트만 허용")
    private String sortBy;

    @Schema(description = "정렬 방향", example = "asc", allowableValues = {"asc", "desc"})
    private String sortDir;

    @Schema(hidden = true)
    @JsonIgnore
    private String orderBy;
}