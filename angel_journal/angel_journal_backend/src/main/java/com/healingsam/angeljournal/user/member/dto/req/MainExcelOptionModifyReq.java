package com.healingsam.angeljournal.user.member.dto.req;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class MainExcelOptionModifyReq {

    @Schema(description = "출력 인원 (CUSTOM, 20, 30, 60)")
    @NotNull
    private String personnel;

    @Schema(description = "입실시간 표시 여부")
    @NotNull
    private YN entryTimeYn;

    @Schema(description = "처치자 표시 여부")
    @NotNull
    private YN treaterYn;

    @Schema(description = "교직원 포함 여부")
    @NotNull
    private YN workerYn;

    @Schema(description = "결재란 칸 수 (0, 2, 3)")
    @NotEmpty
    private String approvalCount;

    @Schema(description = "결재자 1")
    private String approvalFirst;

    @Schema(description = "결재자 2")
    private String approvalSecond;

    @Schema(description = "결재자 3")
    private String approvalThird;
}
