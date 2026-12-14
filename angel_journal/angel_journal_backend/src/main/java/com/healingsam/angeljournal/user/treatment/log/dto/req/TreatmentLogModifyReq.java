package com.healingsam.angeljournal.user.treatment.log.dto.req;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentInfoRes;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentRes;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TreatmentLogModifyReq {

    @Schema(hidden = true)
    private Integer treatmentLogOid;

    @Schema(description = "처치 내용")
    @NotBlank(message = "처치 내용을 입력해주세요.")
    private String treatment;
}
