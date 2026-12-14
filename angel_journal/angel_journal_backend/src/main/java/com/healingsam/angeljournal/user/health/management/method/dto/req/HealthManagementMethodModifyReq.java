package com.healingsam.angeljournal.user.health.management.method.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.domain.HealthManagementMethod;
import com.healingsam.angeljournal.user.domain.HealthRoomPass;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Pattern;
import java.time.LocalTime;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HealthManagementMethodModifyReq {

    @Schema(hidden = true)
    private int oid;

    private String grade;
    private String className;
    private String name;
    private String symptom;
    private String treatment;

    @Schema(description = "건강관리 방법")
    private String method;

    public HealthManagementMethod toEntity() {
        return HealthManagementMethod.builder()
            .oid(this.oid)
            .grade(this.grade)
            .className(this.className)
            .name(this.name)
            .symptom(this.symptom)
            .treatment(this.treatment)
            .method(this.method)
            .build();
    }
}
