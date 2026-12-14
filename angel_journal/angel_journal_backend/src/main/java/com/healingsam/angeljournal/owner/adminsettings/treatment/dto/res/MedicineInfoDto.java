package com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 약품 정보 (내부용 DTO)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicineInfoDto {
    private Integer oid;
    private String drugName;
    private String type;           // DRUG, QUASI
    private String unitDose;       // 용법용량 (DB: unit_dose)

}
