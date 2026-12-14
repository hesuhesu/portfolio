package com.ctl.common.entity.global;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class BaseAudit {

    @Schema(description = "등록자 member id")
    private Long createdBy;

    @Schema(description = "수정자 member id")
    private Long updatedBy;
}
