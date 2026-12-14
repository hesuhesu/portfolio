package com.healingsam.angeljournal.user.medical.survey.dto.res;

import com.healingsam.angeljournal.user.medical.PatientType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class MedicalSurveyWaitingListRes {

    @Schema(description = "문진표 oid")
    private Integer oid;

    @Schema(description = "진료 상태 (0: 진료 대기, 1: 진료 중, 2: 진료 종료")
    private Integer state;

    @Schema(description = "환자 정보")
    private Patient patient;

    @Data
    @NoArgsConstructor
    public static class Patient {

        @Schema(description = "환자 oid")
        private Integer patientOid;
        @Schema(description = "환자 구분 (S/W)")
        private PatientType patientType;
        @Schema(description = "학교 종류 (E: 초등학교, M: 중학교, H: 고등학교")
        private String schoolType;
        @Schema(description = "학생 - 학년")
        private String grade;
        @Schema(description = "학생 - 반")
        private String classNumber;
        @Schema(description = "학생/교직원 고유 번호")
        private String patientNumber;
        @Schema(description = "이름")
        private String name;
        @Schema(description = "학생 - 성별(M: 남, F: 여)")
        private String gender;
        @Schema(description = "학생 요보호 여부(Y: 요보호 대상, N: 대상 아님")
        private Character tocareYn;
        @Schema(description = "학생 특수 여부(Y: 특수 대상, N: 대상 아님")
        private Character specialYn;
        @Schema(description = "건상 상태")
        private String healthMemo;
        @Schema(description = "주의 사항")
        private String caution;
        @Schema(description = "교/직원 구분(E: 교원, T; 직원)")
        private String workerType;
        @Schema(description = "교직원 부서")
        private String department;
    }
}
