package com.healingsam.angeljournal.user.medical.survey.dto.res;

import com.healingsam.angeljournal.user.admin.medical.survey.dto.res.AdminMedicalSurveyOptionRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class MedicalSurveyDetailRes {

    @Schema(description = "문진표 oid")
    private Integer oid;

    @Schema(description = "학생 oid")
    private Integer patientOid;

//    @Schema(description = "1번 질문 내용")
//    private String no1Question;

    @Schema(description = "1번 질문 답변")
    private String no1Answer;

//    @Schema(description = "2번 질문 내용")
//    private String no2Question;

    @Schema(description = "2번 질문 답변")
    private String no2Answer;

//    @Schema(description = "3번 질문 내용")
//    private String no3Question;

    @Schema(description = "3번 질문 답변(1~10 척도)")
    private Integer no3Answer;

//    @Schema(description = "4번 질문 내용")
//    private String no4Question;

    @Schema(description = "4번 질문 주관식 답변")
    private String no4Answer;

    @Schema(description = "4번 질문 약 이름")
    private String no4MedicineName;

    @Schema(description = "4번 질문 먹은 시간")
    private String no4MealTime;

//    @Schema(description = "4번 질문 옵션 목록(json)")
//    private List<AdminMedicalSurveyOptionRes> no4Options;

//    @Schema(description = "4번 질문 객관식 답변")
//    private Integer no4OptionAnswer;

//    @Schema(description = "5번 질문 내용")
//    private String no5Question;

    @Schema(description = "5번 질문 답변")
    private String no5Answer;

    @Schema(description = "5번 질문 약 이름")
    private String no5MedicineName;

    @Schema(description = "5번 질문 음식 이름")
    private String no5FoodName;

//    @Schema(description = "5번 질문 옵션 목록(json)")
//    private List<AdminMedicalSurveyOptionRes> no5Options;

//    @Schema(description = "5번 질문 객관식 답변")
//    private Integer no5OptionAnswer;

//    @Schema(description = "6번 질문 내용")
//    private String no6Question;

    @Schema(description = "6번 질문 답변")
    private String no6Answer;

//    @Schema(description = "6번 질문 옵션 목록(json)")
//    private List<AdminMedicalSurveyOptionRes> no6Options;

//    @Schema(description = "6번 질문 객관식 답변")
//    private Integer no6OptionAnswer;

    @Schema(description = "진료 상태(0: 진료 대기, 1: 진료 중, 2: 진료 종료)")
    private Integer state;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;
}
