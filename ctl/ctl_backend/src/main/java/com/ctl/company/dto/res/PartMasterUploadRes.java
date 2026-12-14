package com.ctl.company.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PartMasterUploadRes {

    @Schema(description = "업로드 파일명")
    private String fileName;

    @Schema(description = "파트마스터 PK")
    private Long partMasterId;

    @Schema(description = "저장된 데이터 행 수")
    private int rowCount;

    @Schema(description = "저장된 셀(value) 수")
    private int valueCount;
}
