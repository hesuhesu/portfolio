package com.healingsam.angeljournal.user.mytreatment.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MyTreatmentSymptomSaveReq {

    @NotNull
    private Integer schoolOid;

    @NotNull
    private Integer treatNo;

    @Schema(example = "A")
    @NotBlank
    private String symptomCategoryCode;

    @Schema(description = "증상 내용")
    @NotBlank
    private String symptom;
}
