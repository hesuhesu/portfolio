package com.healingsam.angeljournal.user.member.dto.req;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemberLoginLogReq {

    @Schema(hidden = true)
    private int memberOid;

    @Schema(description = "조회 시작날짜")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String startDate;

    @Schema(description = "조회 시작날짜")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String endDate;
}
