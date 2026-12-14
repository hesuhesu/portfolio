package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.admin.health.management.method.dto.res.HealthMethodRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class AdminHealthManagementMethod {

    private Integer oid;

    @Schema(description = "주증상")
    private String mainSymptom;

    @Schema(description = "제목")
    private String title;

    @Schema(description = "내용")
    private String content;

    @Schema(description = "최종 수정자 member oid")
    private Integer memberOid;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(hidden = true, description = "수정자 이름")
    private String memberName;

    public HealthMethodRes toDTO() {
        return HealthMethodRes.builder().oid(this.oid).mainSymptom(this.mainSymptom)
            .title(this.title).content(this.content).memberOid(this.memberOid).memberName(this.memberName)
            .registDt(this.registDt).updateDt(this.updateDt).schoolOid(this.schoolOid).build();
    }
}