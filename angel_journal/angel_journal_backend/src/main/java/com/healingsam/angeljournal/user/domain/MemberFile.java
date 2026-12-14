package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class MemberFile {
    @Schema(description = "회원정보 관련 파일 oid")
    private Integer oid;

    @Schema(description = "회원정보 oid")
    private Integer memberOid;

    @Schema(description = "파일 이름(UUID)")
    private String name;

    @Schema(description = "파일 원본 이름")
    private String originName;

    @Schema(description = "파일 경로")
    private String path;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "파일 종류(SIGN: 서명)")
    private String type;

}