package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class DiaryClosing {
    private Integer idx;

    private Integer schoolOid;

    private String year;

    private String isclosed;

    private LocalDateTime registDt;

    private Integer registMemoid;

    private String updateDt;

    private Integer updateMemoid;

}