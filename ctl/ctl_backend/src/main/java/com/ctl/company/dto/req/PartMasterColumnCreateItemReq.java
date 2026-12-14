package com.ctl.company.dto.req;

import com.ctl.common.entity.enums.PartMasterColumnDataType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PartMasterColumnCreateItemReq {

    @NotBlank(message = "컬럼 라벨은 필수입니다.")
    @Size(max = 100, message = "컬럼 라벨은 100자 이하여야 합니다.")
    @Schema(description = "화면/엑셀 헤더", example = "품번")
    private String label;

    @Schema(description = "데이터 유형 (STRING, NUMBER). 미입력 시 STRING", example = "STRING")
    private PartMasterColumnDataType dataType;
}
