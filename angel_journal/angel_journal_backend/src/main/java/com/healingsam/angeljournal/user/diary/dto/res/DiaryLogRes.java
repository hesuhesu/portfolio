package com.healingsam.angeljournal.user.diary.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "일지 로그 응답 DTO")
public class DiaryLogRes {

    @Schema(description = "일지 로그 oid")
    private Integer oid;

    @Schema(description = "일지 oid")
    private Integer diaryOid;

    @Schema(description = "대상 구분 (S: 학생, W: 교직원)")
    private String flag;

    @Schema(description = "대상 oid (학생 or 교직원)")
    private Integer patientOid;

    @Schema(description = "진료 시간")
    private String lTime;

    @Schema(description = "진료자")
    private String treater;

    @Schema(description = "학년 (학생만 해당)")
    private String grade;

    @Schema(description = "학생 반 정보")
    private String studentClass;

    @Schema(description = "반 or 교직원 구분")
    private String classOrCategory;

    @Schema(description = "이름 (복호화된)")
    private String name;

    @Schema(description = "성별")
    private String gender;

    @Schema(description = "돌봄 여부 (Y/N)")
    private String tocareYn;

    @Schema(description = "특이사항 여부 (학생만 해당, 교직원은 항상 'N')")
    private String specialYn;
}
