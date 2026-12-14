package com.healingsam.angeljournal.common.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum DomainTable {

    ADMIN_HEALTH_MANAGEMENT_METHOD("admin_health_management_method"),
    ADMIN_MEDICAL_SURVEY("admin_medical_survey"),
    ADMIN_MEDICAL_SURVEY_BAK("admin_medical_survey_bak"),
    ADMIN_MEDICAL_SURVEY_OPTION("admin_medical_survey_option"),
    ADMIN_PROGRAM_MANAGEMENT("admin_program_management"),
    ADMIN_SETTINGS("adminsettings"),

    AI_DIARY_LOG_TABLE("ai_diary_log_table"),
    AI_MEDICINE_LECTURE_TABLE("ai_medicine_lecture_table"),
    AI_MEDICINE_QNA_TABLE("ai_medicine_qna_table"),

    COMMCODE("commcode"),
    COMMUNITY("community"),
    COMMUNITY_FILE("community_file"),
    CONFIG("config"),

    DIARY("diary"),
    DIARY_CLOSING("diary_closing"),
    DIARY_LOG("diary_log"),
    DIARY_LOG_FILE("diary_log_file"),
    DIARY_LOG_RUN_HISTORY("diary_log_run_history"),

    DIRECTIONS("directions"),

    EMAIL_VERIFICATION("email_verification"),
    EXTERNAL_PERSON("external_person"),

    HEALTH_CONSULTATION_CARD("health_consultation_card"),
    HEALTH_CONSULTATION_CARD_FILE("health_consultation_card_file"),
    HEALTH_MANAGEMENT_METHOD("health_management_method"),
    HEALTH_MANAGEMENT_METHOD_FILE("health_management_method_file"),
    HEALTH_ROOM_PASS("health_room_pass"),
    HEALTH_ROOM_PASS_FILE("health_room_pass_file"),

    HOSPITAL_TRANSFER("hospital_transfer"),
    HOSPITAL_TRANSFER_FILE("hospital_transfer_file"),

    LOGIN_LOG("login_log"),
    LOGIN_STAT("login_stat"),
    LOGIN_STAT_MEM("login_stat_mem"),

    MED_LINK("med_link"),
    MED_STOCK("med_stock"),
    MEDICAL_SURVEY("medical_survey"),

    MEDICINE("medicine"),
    MEDICINE_REQUEST("medicine_request"),

    MEMBER("member"),
    MEMBER_FILE("member_file"),
    MEMBER_SCHOOL("member_school"),

    MYTREATMENT("mytreatment"),

    QUIT_FEEDBACK("quit_feedback"),

    REGION_CODE("region_code"),

    REPLY("reply"),
    REPLY_FILE("reply_file"),

    SCHOOL("school"),
    SCHOOL_INFO("school_info"),
    SCHOOL_SEARCH("school_search"),

    SMS_MESSAGE_LOG("sms_message_log"),
    SMS_VERIFICATION("sms_verification"),

    STAT_SAVE("stat_save"),

    STUDENT("student"),
    STUDENT_BAK("student_bak"),

    SURVEY("survey"),
    SURVEY_ANSWER("survey_answer"),
    SURVEY_QUESTION("survey_question"),
    SURVEY_QUESTION_OPTION("survey_question_option"),

    SYMPTOM("symptom"),
    SYMPTOM_LOG("symptom_log"),
    SYMPTOM_LOG_BAK("symptom_log_bak"),

    TREATMENT_LOG("treatment_log"),
    TREATMENT_LOG_BAK("treatment_log_bak"),

    WORKER("worker");

    private final String table;
}
