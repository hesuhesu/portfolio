package com.healingsam.angeljournal.user.mytreatment.dto.req;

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
public class MyTreatmentTrSaveReq {

    @NotNull
    private Integer schoolOid;

    @NotNull
    private Integer treatNo;

    @NotBlank
    private String treatment;

    private String treatmentCode;

    private Integer medicineOid;
}
