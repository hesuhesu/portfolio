package com.healingsam.angeljournal.user.mytreatment.dto.res;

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
public class MyTreatmentTrSaveRes {

    private Integer oid;

    @NotNull
    private Integer schoolOid;

    @NotNull
    private Integer treatNo;

    @NotBlank
    private String treatment;

    private String treatmentCode;

    private Integer medicineOid;
}
