package com.healingsam.angeljournal.user.health.room.pass.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.domain.HealthRoomPass;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.time.LocalTime;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HealthRoomPassModifyReq {

    @Schema(hidden = true)
    private int oid;

    private String grade;
    private String className;
    private String name;
    private String symptom;
    private String treatment;
    private String usingMonth;
    private String usingDay;

    @Pattern(regexp = RegexPatterns.HOUR_MINUTE, message = "시간 형식은 HH:MM 이어야 합니다.")
    private String usingStartTime;

    @Pattern(regexp = RegexPatterns.HOUR_MINUTE, message = "시간 형식은 HH:MM 이어야 합니다.")
    private String usingEndTime;

    public HealthRoomPass toEntity() {
        return HealthRoomPass.builder()
            .oid(this.oid)
            .grade(this.grade)
            .className(this.className)
            .name(this.name)
            .symptom(this.symptom)
            .treatment(this.treatment)
            .usingMonth(this.usingMonth)
            .usingDay(this.usingDay)
            .usingStartTime(this.usingStartTime)
            .usingEndTime(this.usingEndTime)
            .build();
    }
}
