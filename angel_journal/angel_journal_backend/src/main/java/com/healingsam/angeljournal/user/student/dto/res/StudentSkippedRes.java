package com.healingsam.angeljournal.user.student.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentSkippedRes {
    private String grade;

    private String className;

    private String stdNo;

    private String name;
}

