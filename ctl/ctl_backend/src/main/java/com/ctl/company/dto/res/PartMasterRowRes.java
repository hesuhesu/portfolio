package com.ctl.company.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PartMasterRowRes {

    @Schema(description = "part_master_row PK")
    private Long id;

    @Schema(description = "파트마스터 PK")
    private Long partMasterId;

    @Schema(description = "등록 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "컬럼별 값 목록")
    private List<PartMasterRowValueRes> values;
}
