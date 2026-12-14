package com.healingsam.angeljournal.user.admin.program.management.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ProgramSettingType {

    BODY_MAP("인체도"), LOG_POPUP("보건이용기록"), TIME("입퇴실 시간 자동 설정"), SORT("정렬");

    private final String desc;
}
