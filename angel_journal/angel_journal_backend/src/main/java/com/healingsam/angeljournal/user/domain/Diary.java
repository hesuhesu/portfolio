package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Diary {
    private Integer oid;

    private Integer schoolOid;

    private Integer memberOid;

    private String ddate;

    private String weather;

    private String schoolSub;

    private String memo1;

    private String memo2;

    private String memo3;

    private String memo4;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    private String memo1Name;

    private String memo2Name;

    private String memo3Name;

    private String memo4Name;

}