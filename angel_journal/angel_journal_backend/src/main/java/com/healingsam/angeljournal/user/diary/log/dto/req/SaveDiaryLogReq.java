package com.healingsam.angeljournal.user.diary.log.dto.req;

import com.healingsam.angeljournal.user.diary.log.enums.DiaryLogFlagType;
import com.healingsam.angeljournal.user.diary.log.enums.RunHistoryType;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SaveDiaryLogReq {

    @Schema(description = "유저 oid")
    @NotNull
    private Integer memberOid;

    @Schema(description = "일지 로그 oid (수정 시 필수, 신규 시 null)", example = "125")
    private Integer diaryLogOid;

    @Schema(description = "학교 oid")
    @NotNull
    private Integer schoolOid;

    @Schema(description = "일지 OID", example = "87")
    @NotNull
    private Integer diaryOid;

    @Schema(description = "환자 구분 (S: 학생, W: 교직원, ES: 외부학생, EP: 기타외부인)", example = "S")
    @NotNull
    private DiaryLogFlagType flag;

    @Schema(description = "입실 시간(신규 시, null 이면 자동 입력", example = "09:00")
    private String entryTime;

    @Schema(description = "퇴실 시간", example = "09:00")
    private String exitTime;

    @Schema(description = "환자(학생) OID", example = "543")
    @NotNull
    private Integer patientOid;

    @Schema(description = "처치자 이름", example = "김보건")
    @NotNull
    private String treater;

    @Schema(description = "수정 정보 (PATIENT_UPDATE: 환자 이름 수정, ENTRY_TIME_UPDATE: 입실 시간 수정, EXIT_TIME_UPDATE: 퇴실 시간 수정, TREATER_UPDATE: 처치자 수정", allowableValues = {
        "PATIENT_UPDATE", "EXIT_TIME_UPDATE",
        "ENTRY_TIME_UPDATE", "TREATER_UPDATE"})
    private RunHistoryType type;

    @Schema(description = "문진표 oid")
    private Integer medicalSurveyOid;
}
