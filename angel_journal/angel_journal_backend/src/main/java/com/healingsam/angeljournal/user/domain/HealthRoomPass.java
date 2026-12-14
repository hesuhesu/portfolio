package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.health.room.pass.dto.res.HealthRoomPassRes;
import lombok.*;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HealthRoomPass {

    private Integer oid;

    private Integer diaryLogOid;

    private String grade;

    private String className;

    private String name;

    private String symptom;

    private String treatment;

    private String usingMonth;

    private String usingDay;

    private String usingStartTime;

    private String usingEndTime;

    private String teacherName;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    public HealthRoomPassRes toDto() {
        return HealthRoomPassRes.builder()
            .oid(this.oid)
            .diaryLogOid(this.diaryLogOid)
            .grade(this.grade)
            .className(this.className)
            .name(this.name)
            .symptom(this.symptom)
            .treatment(this.treatment)
            .usingMonth(this.usingMonth)
            .usingDay(this.usingDay)
            .usingStartTime(this.usingStartTime)
            .usingEndTime(this.usingEndTime)
            .teacherName(this.teacherName)
            .registDt(this.registDt)
            .updateDt(this.updateDt)
            .build();
    }
}
