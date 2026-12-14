package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "부서")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Department {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "부서명")
    private String name;
}
