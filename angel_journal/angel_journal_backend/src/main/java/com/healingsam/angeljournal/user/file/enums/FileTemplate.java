package com.healingsam.angeljournal.user.file.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Getter
public enum FileTemplate {

	PRIVACY("개인정보처리_위탁계약서및서약서.pdf"),
    STUDENT("학생_일괄등록_양식.xlsx"),
    WORKER("교직원_일괄등록_양식.xlsx"),
    STUDENT_GRADE("학생_학년별_등록_양식.xlsx"),
    STUDENT_CARE("학생_요보호_등록_양식.xlsx"),
    STUDENT_SPECIAL("학생_특수반_등록_양식.xlsx");

    private final String fileName;
}
