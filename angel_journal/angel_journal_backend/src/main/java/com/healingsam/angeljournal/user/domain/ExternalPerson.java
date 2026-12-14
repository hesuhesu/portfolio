package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.external.person.enums.ExternalType;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExternalPerson {

    private Integer oid;

    private String grade;

    private String year;

    private String className;

    private String name;

    private String tocareYn;

    private String specialYn;

    private String gender;

    private String healthMemo;

    private String caution;

    private String note;

    private ExternalType type;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer schoolOid;

    private SchoolSubType schoolSub;
}
