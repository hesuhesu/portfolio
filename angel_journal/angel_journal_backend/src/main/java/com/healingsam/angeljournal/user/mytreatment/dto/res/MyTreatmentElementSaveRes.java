package com.healingsam.angeljournal.user.mytreatment.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MyTreatmentElementSaveRes {

    @NotNull
    private Integer schoolOid;

    @NotBlank
    private Integer treatNo;

    @Schema(description = "S: 증상, T: 처치")
    private Type type;

    private String symptom;
    private String symptomCategoryCode;

    private String treatment;
    private Integer medicineOid;
    private String treatmentCode;

    @Getter
    @RequiredArgsConstructor
    public static enum Type {
        S, T;
    }
}
