package com.healingsam.angeljournal.user.symptom.log.dto.req;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.symptom.dto.req.SymptomInfoReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SymptomLogModifyReq {

    @Schema(hidden = true)
    private Integer symptomLogOid;

    @Schema(description = "증상 내용")
    @NotBlank(message = "증상 내용을 입력해주세요.")
    private String symptom;
}
