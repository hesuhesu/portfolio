package com.healingsam.angeljournal.user.medical;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum PatientType {
    S("학생", "student"), W("교직원", "worker");

    private final String kor;
    private final String eng;
}
