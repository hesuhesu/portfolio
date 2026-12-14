package com.healingsam.angeljournal.user.mytreatment.dto.res;

import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentSymptomSaveReq;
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
public class MyTreatmentSymptomSaveRes {

    private Integer oid;

    private Integer schoolOid;

    private Integer treatNo;

    private String symptomCategoryCode;

    private String symptom;
}
