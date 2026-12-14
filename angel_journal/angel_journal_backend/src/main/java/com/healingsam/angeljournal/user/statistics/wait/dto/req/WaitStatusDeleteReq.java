package com.healingsam.angeljournal.user.statistics.wait.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 대기 현황 다중 삭제 Request DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WaitStatusDeleteReq {

    @Schema(description = "삭제할 대기 OID 목록", example = "[1, 2, 3, 4, 5]", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotEmpty(message = "삭제할 대기 OID가 1개 이상 필요합니다.")
    private List<Integer> waitOids;
}
