package com.healingsam.angeljournal.user.admin.program.management.dto.res;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProgramSettingRes {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "학교 oid")
    private Integer memberOid;

    @Schema(description = "인체도 사용 여부(N: 사용, Y: 미사용)")
    private YN bodyMapYn;

    @Schema(description = "보건이용기록 팝업표시 여부(Y: 표시, N: 미표시)")
    private YN logPopupYn;

    @Schema(description = "'입실시간 - 일시작성 시작 n분전' 에서 n값")
    private Integer entryOffsetMin;

    @Schema(description = "'퇴실시간 - 일시작성 시작 n분후' 에서 n값")
    private Integer exitOffsetMin;

    @Schema(description = "퇴실시간 - 자동설정 사용 여부(Y: 사용, N: 미사용)")
    private YN exitOffsetYn;

    @Schema(description = "학생/여보소 등록 정렬(0: 번호순, 1: 이름순)")
    private Integer studentRegistSort;

    @Schema(description = "교직원 등록 및 현황 정렬(0: 등록순, 1: 이름순)")
    private Integer employeeRegistSort;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "퇴실시간 사용 여부")
    private YN exitTimeYn;

}