package com.healingsam.angeljournal.user.auth.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.enums.YND;
import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SignInRes {

    @Schema(description = "유저 oid")
    private Integer oid;

    @Schema(description = "천사방 유저 oid")
    private Integer bang1004MemberOid;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "학교 정보")
    private List<SchoolInfoRes> schoolList;

    @Schema(description = "액세스 토큰")
    private String accessToken;

    @Schema(description = "JWT access token claims (발급된 accessToken 과 동일)")
    private Map<String, Object> claim;

    @JsonIgnore
    private String refreshToken;

    @Schema(hidden = true)
    @JsonIgnore
    private String schoolSub;

    @Schema(description = "계정 승인 상태(Y: 승인, N: 대기, D: 반려)")
    private YND approvedYn;

    @Schema(description = "슈퍼관리자, 관리자, 일반회원 (S,A,M)")
    private String authLevel;

    private String dbsts;

    private String encodedId;
    private String encodedPw;
}
