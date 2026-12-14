package com.healingsam.angeljournal.user.admin.program.management.dto.req;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.admin.program.management.enums.ProgramSettingType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProgramSettingModifyReq {

    @Schema(description = "저장할 데이터 종류")
    @NotNull
    private ProgramSettingType type;

    @Schema(description = "인체도 사용 여부(N: 사용, Y: 미사용)")
    private YN bodyMapYn;

    @Schema(description = "보건이용기록 팝업표시 여부(Y: 표시, N: 미표시)")
    private YN logPopupYn;

    @Schema(description = "'입실시간 - 일시작성 시작 n분전' 에서 n값")
    @Min(0)
    private Integer entryOffsetMin;

    @Schema(description = "'퇴실시간 - 일시작성 시작 n분후' 에서 n값")
    @Min(0)
    private Integer exitOffsetMin;

    @Schema(description = "퇴실시간 - 자동설정 사용 여부(Y: 사용(미체크), N: 미사용(체크))")
    private YN exitOffsetYn;

    @Schema(description = "학생/여보소 등록 정렬(0: 번호순, 1: 이름순)")
    @Min(0)
    @Max(1)
    private Integer studentRegistSort;

    @Schema(description = "교직원 등록 및 현황 정렬(0: 등록순, 1: 이름순)")
    @Min(0)
    @Max(1)
    private Integer employeeRegistSort;

    private YN exitTimeYn;
}
