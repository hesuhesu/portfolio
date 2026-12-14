package com.healingsam.angeljournal.user.medicine.request.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class MedicineRequestSaveRes {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "진행상황(0: 접수, 1: 확인 중, 2: 등록완료, 3: 반려")
    private Integer state;
}
