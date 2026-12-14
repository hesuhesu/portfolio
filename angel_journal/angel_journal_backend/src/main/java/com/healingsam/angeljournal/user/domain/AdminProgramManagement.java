package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.admin.program.management.dto.res.ProgramSettingRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class AdminProgramManagement {

    @Schema(description = "프로그램 관리")
    private Integer oid;

    @Schema(description = "유저 oid")
    private Integer memberOid;

    @Schema(description = "인체도 사용 여부(N: 사용, Y: 미사용)")
    private YN bodyMapYn;

    @Schema(description = "보건이용기록 팝업표시 여부(Y: 표시, N: 미표시)")
    private YN logPopupYn;

    private Integer entryOffsetMin;

    private Integer exitOffsetMin;

    @Schema(description = "퇴실시간 - 자동설정 사용 여부(Y: 사용, N: 미사용)")
    private YN exitOffsetYn;

    @Schema(description = "학생/요보호 등록 정렬(0: 번호순, 1: 이름순)")
    private Integer studentRegistSort;

    @Schema(description = "교직원 등록 및 현황 정렬(0: 등록순, 1: 이름순)")
    private Integer employeeRegistSort;

    @Schema(description = "퇴실시간 사용 여부")
    private YN exitTimeYn;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    public ProgramSettingRes toDTO() {
        ProgramSettingRes dto = new ProgramSettingRes();
        dto.setOid(this.oid);
        dto.setMemberOid(this.memberOid);
        dto.setBodyMapYn(this.bodyMapYn);
        dto.setLogPopupYn(this.logPopupYn);
        dto.setEntryOffsetMin(this.entryOffsetMin);
        dto.setExitOffsetMin(this.exitOffsetMin);
        dto.setExitOffsetYn(this.exitOffsetYn);
        dto.setStudentRegistSort(this.studentRegistSort);
        dto.setEmployeeRegistSort(this.employeeRegistSort);
        dto.setRegistDt(this.registDt);
        dto.setUpdateDt(this.updateDt);
        dto.setExitTimeYn(this.exitTimeYn);
        return dto;
    }
}