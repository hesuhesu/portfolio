package com.hanahearing.user.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class FindAccountReq extends PaginationReq {
    @Schema(description = "가맹점 ID, 검색조건 없으면 디폴트 0", example = "1")
    @NotNull(message = "")
    private Integer franchiseId;

    @JsonIgnore
    private String role;

    @JsonIgnore
    private String status;
}
