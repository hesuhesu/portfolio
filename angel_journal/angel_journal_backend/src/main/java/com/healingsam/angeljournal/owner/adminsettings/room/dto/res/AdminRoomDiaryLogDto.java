package com.healingsam.angeljournal.owner.adminsettings.room.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * MyBatis Mapper 반환용 DTO
 * 보건실 이용현황 통계를 위한 보건일지 로그 데이터
 *
 * N+1 쿼리 최적화: 8개 Boolean 플래그로 각 행이 속한 Target 타입 표시
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "보건실 이용 기록 DTO (Mapper 반환용)")
public class AdminRoomDiaryLogDto {

    @Schema(description = "보건일지 로그 OID", example = "1")
    private Integer oid;

    @Schema(description = "성별 (M=남성, F=여성)", example = "M")
    private String gender;

    @Schema(description = "증상 카테고리 코드", example = "A")
    private String sympCatcode;

    @Schema(description = "병원이송 여부 (HOSPITAL 또는 null)", example = "HOSPITAL")
    private String hospitalTransfer;

    // ===== N+1 최적화용 Boolean 플래그 =====
    // 각 행이 속한 Target 타입을 Boolean으로 표시
    // 한 행이 여러 Target에 속할 수 있음 (예: 특수교육 초등학생 → isE=true, isSpecial=true)

    @Schema(description = "유치원 (K) 해당 여부", example = "false")
    private Boolean isK;

    @Schema(description = "초등학교 (E) 해당 여부", example = "true")
    private Boolean isE;

    @Schema(description = "중학교 (M) 해당 여부", example = "false")
    private Boolean isM;

    @Schema(description = "고등학교 (H) 해당 여부", example = "false")
    private Boolean isH;

    @Schema(description = "특수반 (SPECIAL) 해당 여부", example = "false")
    private Boolean isSpecial;

    @Schema(description = "요양호 (TOCARE) 해당 여부", example = "false")
    private Boolean isToCare;

    @Schema(description = "교직원 (W) 해당 여부", example = "false")
    private Boolean isW;

    @Schema(description = "산업체 (C) 해당 여부", example = "false")
    private Boolean isC;

    /**
     * 이 행이 속한 모든 Target 타입 반환
     *
     * 예시:
     * - 특수교육 초등학생 → ["E", "SPECIAL"]
     * - 일반 중학생 → ["M"]
     * - 교직원 → ["W"]
     *
     * @return 속한 Target 타입 리스트
     */
    public java.util.List<String> getTargetTypes() {
        java.util.List<String> targets = new java.util.ArrayList<>();
        if (Boolean.TRUE.equals(isK)) targets.add("K");
        if (Boolean.TRUE.equals(isE)) targets.add("E");
        if (Boolean.TRUE.equals(isM)) targets.add("M");
        if (Boolean.TRUE.equals(isH)) targets.add("H");
        if (Boolean.TRUE.equals(isSpecial)) targets.add("SPECIAL");
        if (Boolean.TRUE.equals(isToCare)) targets.add("TOCARE");
        if (Boolean.TRUE.equals(isW)) targets.add("W");
        if (Boolean.TRUE.equals(isC)) targets.add("C");
        return targets;
    }
}
