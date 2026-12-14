package com.healingsam.angeljournal.user.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MemberSystemOutReq {

    @Schema(hidden = true)
    private Integer memberOid;

    @Schema(description = "피드백 내용(객관식 내용 or 직접 입력한 내용")
    @NotNull(message = "피드백을 입력해주세요.")
    private String feedback;
}
