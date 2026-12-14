package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@Builder
@AllArgsConstructor
public class Manufacturer {

    @Schema(description = "제조사 ID")
    private Integer manufacturerId;

    @Schema(description = "제조사 이름")
    private String manufacturerName;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "생성 일자")
    private LocalDate createdAt;

    @Schema(description = "수정 일자")
    private LocalDate updatedAt;

    @Schema(description = "카테고리 코드")
    private String categoryCode;
}