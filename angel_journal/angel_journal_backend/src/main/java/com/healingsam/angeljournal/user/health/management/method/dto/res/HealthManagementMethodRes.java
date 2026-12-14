package com.healingsam.angeljournal.user.health.management.method.dto.res;

import com.healingsam.angeljournal.user.file.enums.FileType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.time.LocalTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HealthManagementMethodRes {

    @Schema(description = "보건실 이용 확인증 OID (PK)")
    private Integer oid;

    @Schema(description = "일지 기록 OID")
    private Integer diaryLogOid;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반")
    private String className;

    @Schema(description = "학생 이름")
    private String name;

    @Schema(description = "증상 및 보건실 방문 이유")
    private String symptom;

    @Schema(description = "처치 및 처방")
    private String treatment;

    @Schema(description = "건강관리 방법")
    private String method;

    @Schema(description = "교사 이름")
    private String teacherName;

    @Schema(description = "등록 일시 (생성일)", example = "2025-10-23T09:30:00")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시", example = "2025-10-23T11:00:00")
    private LocalDateTime updateDt;

    @Schema(description = "서명 파일 pk")
    private Integer signFileOid;

    @Schema(description = "서명 파일 유형(SIGN)")
    private FileType signFileType;
}
