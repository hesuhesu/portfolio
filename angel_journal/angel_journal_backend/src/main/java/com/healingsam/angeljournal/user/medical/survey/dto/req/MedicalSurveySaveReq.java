package com.healingsam.angeljournal.user.medical.survey.dto.req;

import com.healingsam.angeljournal.user.medical.PatientType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MedicalSurveySaveReq {

    @Schema(description = "환자 구분(S: 학생, W: 교직원)", example = "S", allowableValues = {"S", "W"})
    @NotNull
    private PatientType patientType;

    @Schema(description = "환자 oid")
    @NotNull
    private Integer patientOid;

    @Schema(description = "1번 질문 답변")
//    @NotBlank(message = "1번 질문 답변을 입력해주세요.")
    private String no1Answer = null;

    @Schema(description = "2번 질문 답변")
//    @NotBlank(message = "2번 질문 답변을 입력해주세요.")
    private String no2Answer = null;

    @Schema(description = "3번 질문 답변(1~10 척도)")
//    @NotNull(message = "3번 질문 답변을 선택해주세요.")
    @Min(value = 0, message = "증상 척도는 0~10 값만 가능합니다.")
    @Max(value = 10, message = "증상 척도는 0~10 값만 가능합니다.")
    private Integer no3Answer = null;

    @Schema(description = "4번 질문 답변")
    private String no4Answer;

    @Schema(description = "4번 질문 약 이름")
    private String no4MedicineName;

    @Schema(description = "4번 질문 먹은 시간")
    private String no4MealTime;

//    @Schema(description = "4번 질문 객관식 답변 (옵션 번호)")
//    private Integer no4OptionAnswer;

    @Schema(description = "5번 질문 답변")
    private String no5Answer;

    @Schema(description = "5번 질문 약 이름")
    private String no5MedicineName;

    @Schema(description = "5번 질문 음식 이름")
    private String no5FoodName;

//    @Schema(description = "5번 질문 객관식 답변 (옵션 번호)")
//    private Integer no5OptionAnswer;

    @Schema(description = "6번 질문 답변")
    private String no6Answer;

//    @Schema(description = "6번 질문 객관식 답변 (옵션 번호)")
//    private Integer no6OptionAnswer;
}
