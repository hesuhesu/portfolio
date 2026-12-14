package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "사용자-제조사 매핑")
public class UserManufacturer {

    @Schema(description = "매핑 ID (PK)", hidden = true)
    private Integer userManufacturerId;

    @Schema(description = "사용자 ID", example = "1")
    private Integer userId;

    @Schema(description = "제조사 ID", example = "5")
    private Integer manufacturerId;

    @Schema(description = "제조사명 (JOIN으로 가져옴)", hidden = true)
    private String manufacturerName;

    @Schema(description = "매핑 생성일", hidden = true)
    private LocalDateTime createdAt;
}
