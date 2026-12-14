package com.healingsam.angeljournal.user.auth.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class G5MemberVerifyRes {

    @Schema(description = "천사방 유저 oid")
    private Integer bang1004MemberOid;

    @Schema(description = "로그인 id")
    private String memberId;
}
