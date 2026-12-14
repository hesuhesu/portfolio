package com.healingsam.angeljournal.owner.adminsettings.medicine.request.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicineRequestManagementRes {

    @Schema(description = " oid")
    private Integer oid;

    @Schema(description = "등록 요청 유저 oid")
    private Integer memberOid;

    @Schema(description = "제조사")
    private String company;

    @Schema(description = "정식 약품명")
    private String name;

    @Schema(description = "진행 상황(0: 접수, 1: 확인 중, 2: 등록 완료, 3: 반려)")
    private Byte state;

    @Schema(description = "비고")
    private String note;

    @Schema(description = "포장 단위 수량")
    private String packageUnit;

    @Schema(description = "참고 링크")
    private String link;

    @Schema(description = "등록 일시")
    private String registDt;

    @Schema(description = "수정 일시")
    private String updateDt;

    @Schema(description = "요청자 이름")
    private String memberName;

    @Schema(description = "소속 학교명")
    private String schoolName;
}
