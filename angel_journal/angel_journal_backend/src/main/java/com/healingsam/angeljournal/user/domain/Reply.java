package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Reply {
    @Schema(description = "댓글 아이디")
    private Integer oid;

    @Schema(description = "커뮤니티 원글 아이디 ")
    private Integer comId;

    @Schema(description = "부모 댓글 OID (NULL이면 원댓글, 값이 있으면 답글)")
    private Integer parentReplyOid;

    private String reply;

    private String ipaddress;

    private String id;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    @Schema(description = "S(시스템 관리자), A(학교 관리자), M(일반 회원), T(교사)")
    private String auth;

    @Schema(description = "비밀댓글 여부(1: 비밀, 0: 비밀 아님)")
    private Integer secretYn;

    @Schema(description = "첨부파일명")
    private String fname;

    @Schema(description = "파일 크기 (bytes)")
    private String fsize;

    @Schema(description = "다운로드 횟수")
    private Integer down;

}