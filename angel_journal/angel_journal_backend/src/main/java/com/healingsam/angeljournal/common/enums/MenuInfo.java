package com.healingsam.angeljournal.common.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum MenuInfo {

    MAIN("메인페이지", "메인페이지", "메인페이지", "/home"),

    /* =========================
     * 메뉴
     * ========================= */
    MENU_MY_INFO("메뉴 - 내 정보 확인", "메뉴", "내 정보 확인", "/menu/my-info"), MENU_USER_STATUS(
        "메뉴 - 일지 사용자 현황", "메뉴", "일지 사용자 현황", "/menu/journal-usage-status"), MENU_SETTING(
        "메뉴 - 환경 설정", "메뉴", "환경 설정", "/menu/setting"),

    /* =========================
     * 기본자료
     * ========================= */
    BASIC_STUDENT_GUARDIAN("기본자료 - 학생/요보호자 등록", "기본자료", "학생/요보호자 등록",
        "/basic-data/tab-1"), BASIC_TEACHER("기본자료 - 교직원 등록 및 현황", "기본자료", "교직원 등록 및 현황",
        "/basic-data/tab-2"), BASIC_EXTERNAL_PERSON("기본자료 - 기타 인원 등록 및 현황", "기본자료", "기타 인원 등록 및 현황",
        "/basic-data/tab-3"), BASIC_CUSTOM_PRESCRIPTION("기본자료 - 맞춤처방관리", "기본자료", "맞춤처방관리",
        "/basic-data/tab-4"),
    BASIC_DISEASE("기본자료 - 병명등록", "기본자료", "병명등록", "/basic-data/tab-5"),

    /* =========================
     * 약품관리
     * ========================= */
    MEDICINE_REGISTER("약품관리 - 약품등록","약품관리","약품등록","/medicine-management/tab-1"),MEDICINE_STATUS(
        "약품관리 - 약품 현황 및 재고","약품관리","약품 현황 및 재고","/medicine-management/tab-2"),

    /* =========================
     * 요보호/특수 관리
     * ========================= */
    SPECIAL_NURSE_ROOM_USAGE("요보호/특수 관리 - 보건실 이용현황","요보호/특수 관리","보건실 이용현황",
        "/tocare-special-management/tab-1"),

    /* =========================
     * 이용현황
     * ========================= */
    USAGE_FREQUENT_STUDENT("이용현황 - 다빈도 이용학생 현황","이용현황","다빈도 이용학생 현황",
        "/usage-status/tab-1"),USAGE_NURSE_ROOM("이용현황 - 보건실 이용현황","이용현황","보건실 이용현황",
        "/usage-status/tab-2"),

    USAGE_HOSPITAL_TRANSFER("이용현황 - 학생 병원이송 현황","이용현황","학생 병원이송 현황",
        "/usage-status/tab-3"),USAGE_HEALTH_COUNSEL("이용현황 - 학생 건강상담 현황","이용현황","학생 건강상담 현황",
        "/usage-status/tab-4"),

    USAGE_TEACHER_NURSE_ROOM("이용현황 - 교직원 보건실 이용현황","이용현황",
        "교직원 보건실 이용현황","/usage-status/tab-5"),

    /* =========================
     * 검색/집계
     * ========================= */
    STAT_ALL_CATEGORY("검색/집계 - 전체 계통 집계","검색/집계","전체 계통 집계",
        "/search-total/tab-1"),STAT_GRADE_CLASS_MONTH("검색/집계 - 학년, 반, 월별 집계","검색/집계",
        "학년, 반, 월별 집계","/search-total/tab-2"),

    STAT_HOSPITAL_TRANSFER("검색/집계 - 학생 병원이송 집계",
        "검색/집계","학생 병원이송 집계","/search-total/tab-3"),STAT_HEALTH_COUNSEL("검색/집계 - 학생 건강상담 집계",
        "검색/집계","학생 건강상담 집계","/search-total/tab-4"),

    STAT_DISEASE("검색/집계 - 질환(병명)별 집계","검색/집계",
        "질환(병명)별 집계","/search-total/tab-5"),STAT_EVENT_SEARCH("검색/집계 - 행사검색","검색/집계","행사검색",
        "/search-total/tab-6"),

    STAT_WAITING_LIST("검색/집계 - 대기자 전체 명단","검색/집계","대기자 전체 명단",
        "/search-total/tab-7"),

    /* =========================
     * 커뮤니티
     * ========================= */
    COMMUNITY_NOTICE("커뮤니티 - 공지사항","커뮤니티","공지사항","/community/tab-1"),COMMUNITY_QNA("커뮤니티 - Q&A",
        "커뮤니티","Q&A","/community/tab-2"),

    /* =========================
     * 관리자페이지
     * ========================= */
    ADMIN_REGION_USAGE("관리자페이지 - 지역별 보건실 이용현황","관리자페이지","지역별 보건실 이용현황",
        "/admin-page/tab-1"),ADMIN_MEDICINE_USAGE("관리자페이지 - 전국 약품별 이용현황","관리자페이지","전국 약품별 이용현황",
        "/admin-page/tab-2"),

    ADMIN_FREQUENT_MEDICINE("관리자페이지 - 다빈도 약품 사용현황","관리자페이지",
        "다빈도 약품 사용현황","/admin-page/tab-3"),ADMIN_ACCESS_STAT("관리자페이지 - 접속자 집계(ID별)","관리자페이지",
        "접속자 집계(ID별)","/admin-page/tab-4"),

    ADMIN_DISEASE_ACCUMULATE("관리자페이지 - 기간별 병명 누적집계",
        "관리자페이지","기간별 병명 누적집계","/admin-page/tab-5"),ADMIN_TREATMENT_ACCUMULATE(
        "관리자페이지 - 기간별 처치 누적집계","관리자페이지","기간별 처치 누적집계","/admin-page/tab-6"),

    ADMIN_MEMBER_MANAGE(
        "관리자페이지 - 회원정보 관리","관리자페이지","회원정보 관리","/admin-page/tab-7"),ADMIN_BANNER_MANAGE(
        "관리자페이지 - 배너 관리","관리자페이지","배너 관리","/admin-page/tab-8"),

    ADMIN_BALLOON_MANAGE(
        "관리자페이지 - 말풍선 관리","관리자페이지","말풍선 관리","/admin-page/tab-9"),ADMIN_MEDICINE_REQUEST(
        "관리자페이지 - 의약품 등록 요청 관리","관리자페이지","의약품 등록 요청 관리",
        "/admin-page/tab-10"),

    ADMIN_SCHOOL_MANAGE("관리자페이지 - 학교 관리","관리자페이지","학교 관리",
        "/admin-page/tab-11"),
        ;

    private final String description; // 기존 사용 중
    private final String upperMenu;    // 상위 메뉴
    private final String subMenu;
    private final String pagePath;

    }
