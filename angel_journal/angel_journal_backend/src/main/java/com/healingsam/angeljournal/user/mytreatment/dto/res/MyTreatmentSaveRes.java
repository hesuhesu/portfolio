package com.healingsam.angeljournal.user.mytreatment.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class MyTreatmentSaveRes {

    @Schema(description = "그룹 번호 (저장된 맞춤 처방 데이터는 모두 같은 treatNo를 가짐)")
    private int treatNo;
}
