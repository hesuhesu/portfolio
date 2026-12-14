package com.straumann.vendor.balance.dto.res;

import com.straumann.common.TimeRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class GetBalanceRes extends TimeRes {
    @Schema(description = "잔액 pk값")
    private Long id;
    @Schema(description = "전체 잔액")
    private Integer totalBalance;
    @Schema(description = "90일 이내")
    private Integer withIn90Days;
    @Schema(description = "91일 ~ 120일")
    private Integer days91_120Balance;
    @Schema(description = "121일 ~ 150일")
    private Integer days121_150Balance;
    @Schema(description = "151일 ~ 180일")
    private Integer days151_180Balance;
    @Schema(description = "181일 ~ 210일")
    private Integer days181_210Balance;
    @Schema(description = "211일 ~ ")
    private Integer over211DaysBalance;
    @Schema(description = "기준일")
    private LocalDateTime baseDate;
    @Schema(description = "identifyKey")
    private String identifyKey;
}
