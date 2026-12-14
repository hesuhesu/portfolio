package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.health.management.method.dto.res.HealthManagementMethodRes;
import com.healingsam.angeljournal.user.health.room.pass.dto.res.HealthRoomPassRes;
import java.time.LocalDateTime;
import java.time.LocalTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HealthManagementMethod {

    private Integer oid;

    private Integer diaryLogOid;

    private String grade;

    private String className;

    private String name;

    private String symptom;

    private String treatment;

    private String method;

    private String teacherName;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    public HealthManagementMethodRes toDto() {
        return HealthManagementMethodRes.builder()
            .oid(this.oid)
            .diaryLogOid(this.diaryLogOid)
            .grade(this.grade)
            .className(this.className)
            .name(this.name)
            .symptom(this.symptom)
            .treatment(this.treatment)
            .method(this.method)
            .teacherName(this.teacherName)
            .registDt(this.registDt)
            .updateDt(this.updateDt)
            .build();
    }
}
