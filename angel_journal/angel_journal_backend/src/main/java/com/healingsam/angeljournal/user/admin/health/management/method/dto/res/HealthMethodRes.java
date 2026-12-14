package com.healingsam.angeljournal.user.admin.health.management.method.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HealthMethodRes {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "주증상")
    private String mainSymptom;

    @Schema(description = "제목")
    private String title;

    @Schema(description = "내용")
    private String content;

    @Schema(description = "최종 수정자 member oid")
    private Integer memberOid;

    @Schema(description = "최정 수정자 member 이름")
    private String memberName;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "학교 oid")
    private Integer schoolOid;
}
