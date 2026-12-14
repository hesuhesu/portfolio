package com.healingsam.angeljournal.owner.community.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 게시글 공개/비공개 상태 변경 요청 DTO (Owner 전용)
 * Owner만 게시글의 공개/비공개 상태를 변경할 수 있음
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "게시글 공개/비공개 상태 변경 요청 (Owner 전용)")
public class FlagModifyReq {

    @Schema(description = "게시글 OID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "게시글 OID를 입력해주세요.")
    private Integer oid;

    @Schema(description = "공개 여부 (1: 공개, 2: 비공개)", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "공개 여부를 선택해주세요.")
    @Pattern(regexp = "^[12]$", message = "flag는 1(공개) 또는 2(비공개)만 가능합니다.")
    private String flag;
}
