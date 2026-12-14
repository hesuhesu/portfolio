package com.healingsam.angeljournal.user.diary.log.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum RunHistoryType {

    PATIENT_INSERT("환자 추가", null), PATIENT_UPDATE("환자 수정", "patient_oid"), PATIENT_DELETE(
        "환자 삭제", null), DIARY_LOG_INSERT(
        "일지 기록 생성", null), DIARY_LOG_DELETE("일지 기록 삭제", null), SYMPTOM_LOG_INSERT(
        "증상 추가", null), SYMPTOM_LOG_DELETE("증상 삭제", null), TREATMENT_LOG_INSERT(
        "처치 추가", null), TREATMENT_LOG_DELETE(
        "처치 삭제", null), MY_TREATMENT_INSERT("맞춤처방 등록", null), ENTRY_TIME_UPDATE(
        "입실 시간 수정", "l_time"), EXIT_TIME_UPDATE(
        "퇴실 시간 수정", "exit_time"), TREATER_UPDATE("처치자 수정", "treater"), DIARY_LOG_COPY("일지 기록 복사",
        null), DIARY_LOG_MOVE("일지 기록 이동", null), SYMPTOM_LOG_UPDATE("증상 수정",
        null), TREATMENT_LOG_UPDATE("처치 수정", null);;

    private final String desc;
    private final String column;
}
