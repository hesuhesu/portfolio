package com.healingsam.angeljournal.user.statistics.hospital.dto.row;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 병원 이송 사유 카테고리 Row DTO
 * MyBatis 결과 매핑용
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransferReasonRow {

    @Schema(description = "이송 사유 코드", example = "G")
    private String reasonCode;

    @Schema(description = "이송 사유명", example = "병원이송")
    private String reasonName;
}
