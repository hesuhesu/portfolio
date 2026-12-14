package com.healingsam.angeljournal.user.statistics.wait.dto.res;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.healingsam.angeljournal.user.statistics.wait.dto.row.WaitStatusRow;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 대기 현황 행 응답 DTO
 *
 * medical_survey 테이블의 문진표 기록을 응답하는 DTO
 * 학생 + 교직원 포함 (UNION ALL 결과)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WaitStatusRowRes {

    @Schema(description = "문진표 OID", example = "1")
    private Long oid;

    @Schema(description = "대기 일시 (YYYY.MM.DD HH:MM)", example = "2025.11.21 12:00")
    @JsonProperty("일시")
    private String waitDate;

    @Schema(description = "학년/반 (예: 1-1, 교직원은 null)", example = "1-1")
    @JsonProperty("학년반")
    private String gradeClass;

    @Schema(description = "학생 번호 (교직원은 null)", example = "01")
    @JsonProperty("번호")
    private String studentNumber;

    @Schema(description = "학생/교직원 이름", example = "홍길동")
    @JsonProperty("이름")
    private String studentName;

    @Schema(description = "성별 (M/F)", example = "M")
    @JsonProperty("성별")
    private String gender;

    @Schema(description = "진행상태 (대기/진료중/완료)", example = "대기")
    @JsonProperty("진행상태")
    private String status;

    @Schema(description = "요보호 여부 (Y/N, 교직원은 Y/N)", example = "Y")
    @JsonProperty("요보호")
    private String tocareYn;

    @Schema(description = "특수 여부 (Y/N, 교직원은 항상 null)", example = "N")
    @JsonProperty("특수")
    private String specialYn;

    @Schema(description = "대상 구분 (학생/교직원)", example = "학생")
    @JsonProperty("대상")
    private String patientType;

    /**
     * WaitStatusRow로부터 응답 DTO 생성
     *
     * @param row DB 조회 결과 (medical_survey + student/worker UNION)
     * @return 응답 DTO
     */
    public static WaitStatusRowRes from(WaitStatusRow row) {
        // 학생: gradeClass 생성, 교직원: null
        String gradeClass = null;
        if ("S".equals(row.getPatientType()) && row.getGrade() != null && row.getClassNum() != null) {
            gradeClass = row.getGrade() + "-" + row.getClassNum();
        }

        // 학생: studentNumber 사용, 교직원: null
        String studentNumber = null;
        if ("S".equals(row.getPatientType()) && row.getStudentNumber() != null) {
            studentNumber = row.getStudentNumber();
        }

        // 진료상태 코드 변환
        String statusLabel = convertStatusCode(row.getStatus());

        // 대상 구분 변환
        String patientTypeLabel = "S".equals(row.getPatientType()) ? "학생" : "교직원";

        return WaitStatusRowRes.builder()
                .oid(row.getOid())
                .waitDate(row.getWaitDate())
                .gradeClass(gradeClass)
                .studentNumber(studentNumber)
                .studentName(row.getStudentName())
                .gender(row.getGender())
                .status(statusLabel)
                .tocareYn(row.getTocareYn())
                .specialYn(row.getSpecialYn())
                .patientType(patientTypeLabel)
                .build();
    }

    /**
     * 진료상태 코드를 문자열로 변환
     *
     * @param code 상태 코드 (0/1/2)
     * @return 상태 문자열 (대기/진료중/완료)
     */
    private static String convertStatusCode(String code) {
        if (code == null) return "대기";

        return switch (code) {
            case "0" -> "대기";
            case "1" -> "진료중";
            case "2" -> "완료";
            default -> "대기";
        };
    }
}
