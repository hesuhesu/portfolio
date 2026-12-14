package com.healingsam.angeljournal.user.file.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum FileDomain {

    DIARY_LOG("일지 기록", "diary_log", "diary_log_file", "diarylog_oid", "diary/log/file/"),
    HEALTH_ROOM_PASS("보건실 입실 확인증", "health_room_pass", "health_room_pass_file",
        "health_room_pass_oid", "health/room-pass/file/"),
    HEALTH_MANAGEMENT_METHOD("건강관리쪽지", "health_management_method", "health_management_method_file",
        "health_management_method_oid", "health/management-method/file/"),
    MEMBER("유저", "member", "member_file",
        "member_oid", "member/file/"),
    COMMUNITY("공지/QnA", "community", "community_file",
        "community_oid", "community/file/"),
    REPLY("댓글", "reply", "reply_file",
        "reply_oid", "reply/file/"),
    BANNER("배너", null, "adminsettings", null, ""),
    HEALTH_CONSULTATION_CARD("건강관리 및 건강상담 카드", "health_consultation_card",
        "health_consultation_card_file", "health_consultation_card_oid",
        "health/consultation/file/"),
    HOSPITAL_TRANSFER("병원이송", "hospital_transfer",
        "hospital_transfer_file", "hospital_transfer_oid",
        "hospital/transfer/file/"),
    ;

    private final String kor;
    private final String eng; // 부모 테이블 이름 겸용
    private final String table; // 테이블 이름
    private final String parentColumn; // FK 컬럼명
    private final String basePath;
}
