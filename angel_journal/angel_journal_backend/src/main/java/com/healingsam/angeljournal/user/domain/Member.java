package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Member {

    @Schema(description = "oid(pk)")
    private Integer oid;

    @Schema(description = "천사방 유저(g5_member) pk")
    private Integer bang1004MemberOid;

    @Schema(description = "천사방 연동 게정 여부(Y/N)")
    private String integrateYn;

//    @Schema(description = "보건실 연락처")
//    private String roomTel;

    @Schema(description = "관리자(정/부) 여부 (Y/N)")
    private String adminYn;

    @Schema(description = "회원 아이디")
    private String memberId;

    private String memberPassEnc;

    @Schema(description = "성명")
    private String memberName;

    private Integer schoolOid;

    @Schema(description = "슈퍼관리자, 관리자, 일반회원 (S,A,M)")
    private String authLevel;

    @Schema(description = "보건교사, 보건겸임, RN, 일반교사, 기타")
    private String job;

    private String zip;

    private String addr1;

    private String addr2;

    private String email;

    private String tel;

    private String approvedYn;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    private Integer level;

    private Integer point;

    private Integer loginCnt;

    private String adminMemo;

    private LocalDateTime loginDt;

    private LocalDateTime logoutDt;

    private LocalDateTime lastviewDt;

    private String loginsts;

    private String dbsts;

    @Schema(description = "비밀번호")
    private String memberPass;

    private String memberNameBak;

    private String telBak;

    private String optionExcel;

    private String teflag;

    private String optionAppr;

    private String optionEtc;

    private String passComplex;

    private LocalDateTime quitDt;

    private LocalDateTime eraseScheduleDt;

    private LocalDateTime eraseDt;

    private YN privacyAgreeYn;

    private String usingMenu;

}