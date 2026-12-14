package com.healingsam.angeljournal.user.symptom.dto.req;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SymptomInfoReq {

    @Schema(description = "증상 commcode oid", example = "99")
    @NotNull(message = "증상 코드 정보(oid)가 누락되었습니다")
    private Integer oid;

    @Schema(description = "증상 계통 코드", example = "A")
    @NotBlank(message = "증상 계통 코드 정보가 누락되었습니다.")
    private String code;

    @Schema(description = "증상 이름")
    @NotBlank(message = "증상 이름을 선택해주세요.")
    private String name;

    @Schema(description = "수기 입력 여부 (Y/N)")
    @NotNull
    private YN handwritingYn;
}
