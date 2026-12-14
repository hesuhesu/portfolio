package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class HearingAidType {

    @Schema(description = "보청기 타입 ID")
    private Long hearingAidTypeId;

    @Schema(description = "제조사 ID")
    private Integer manufacturerId;

    @Schema(description = "타입 값")
    private String typeValue;

    @Schema(description = "생성 일자")
    private LocalDate createdAt;

    @Schema(description = "수정 일자")
    private LocalDate updatedAt;

    @Schema(description = "카테고리 코드")
    private String categoryCode;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;
}
