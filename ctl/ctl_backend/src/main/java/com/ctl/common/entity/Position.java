package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "직책")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Position {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "직책명")
    private String name;
}
