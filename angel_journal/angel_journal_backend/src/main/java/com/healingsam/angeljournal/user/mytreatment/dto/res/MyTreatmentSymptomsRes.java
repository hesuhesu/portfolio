package com.healingsam.angeljournal.user.mytreatment.dto.res;

import java.util.Set;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MyTreatmentSymptomsRes {

    private int treatNo;
    private int schoolOid;

    private Set<String> symptom;

}
