package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.medical.survey.dto.res.MedicalSurveyDetailRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
@Schema(description = "문진표")
public class MedicalSurvey {

    @Schema(description = "문진표 oid")
    private Integer oid;

    @Schema(description = "환자 oid")
    private Integer patientOid;

    private Integer diaryLogOid;

    private String dbsts;

    @Schema(description = "1번 질문 답변")
    private String no1Answer;

    @Schema(description = "2번 질문 답변")
    private String no2Answer;

    @Schema(description = "3번 질문 답변(1~10 척도)")
    private Integer no3Answer;

    @Schema(description = "4번 질문 답변")
    private String no4Answer;

    @Schema(description = "4번 질문 약 이름")
    private String no4MedicineName;

    @Schema(description = "4번 질문 먹은 시간")
    private String no4MealTime;

    @Schema(description = "5번 질문 답변")
    private String no5Answer;

    @Schema(description = "5번 질문 약 이름")
    private String no5MedicineName;

    @Schema(description = "5번 질문 음식 이름")
    private String no5FoodName;

    @Schema(description = "6번 질문 답변")
    private String no6Answer;

    @Schema(description = "진료 상태(0: 진료 대기, 1: 진료 중, 2: 진료 종료)")
    private Integer state;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    public MedicalSurveyDetailRes toDTO() {

        return MedicalSurveyDetailRes.builder().oid(this.oid).patientOid(this.patientOid)
            .no1Answer(this.no1Answer).no2Answer(this.no2Answer).no3Answer(this.no3Answer)
            .no4Answer(this.no4Answer).no4MedicineName(this.no4MedicineName)
            .no4MealTime(this.no4MealTime).no5Answer(this.no5Answer)
            .no5MedicineName(this.no5MedicineName).no5FoodName(this.no5FoodName)
            .no6Answer(this.no6Answer).state(this.state).registDt(this.registDt)
            .updateDt(this.updateDt).build();
    }


}