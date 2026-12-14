package com.material.material.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetMaterialDataLatestUpdateHistoryRes {
    @Schema(description = "업로드/수정 여부 (1은 업로드, 2는 수정)")
    private Long status;
    @Schema(description = "업로드/수정 유저 이름")
    private String updaterName;
    @Schema(description = "업로드 일시")
    private LocalDateTime updatedAt;
}
