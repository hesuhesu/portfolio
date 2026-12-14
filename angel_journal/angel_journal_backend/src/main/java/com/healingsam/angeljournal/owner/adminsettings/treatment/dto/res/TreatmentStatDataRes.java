package com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.LinkedHashMap;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 처치 통계 데이터 (각 행)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TreatmentStatDataRes {

    @Schema(description = "분류 (BASIC=기본처치, DRUG=의약품, QUASI=의약외품)", example = "BASIC")
    private String category;

    @Schema(description = "처치명/약품명", example = "드레싱")
    private String name;

    @Schema(description = "처치코드 (기본처치인 경우만)", example = "A")
    private String treatmentCode;

    @Schema(description = "약품 OID (의약품인 경우만)", example = "123")
    private Integer medicineOid;

    @Schema(description = "학교급별 통계 (K, E, M, H, S, W)")
    private Map<String, SchoolSubStatRes> schoolSubStats;

    /**
     * 기본 처치 정적 팩토리 메서드
     */
    public static TreatmentStatDataRes forBasicTreatment(
            String treatmentCode,
            String treatmentName,
            Map<String, SchoolSubStatRes> schoolSubStats) {
        return TreatmentStatDataRes.builder()
                .category("BASIC")
                .name(treatmentName)
                .treatmentCode(treatmentCode)
                .schoolSubStats(new LinkedHashMap<>(schoolSubStats))
                .build();
    }

    /**
     * 의약품 정적 팩토리 메서드
     */
    public static TreatmentStatDataRes forMedicine(
            String category,
            MedicineInfoDto medicineInfo,
            Map<String, SchoolSubStatRes> schoolSubStats) {
        return TreatmentStatDataRes.builder()
                .category(category)
                .name(medicineInfo.getDrugName())
                .medicineOid(medicineInfo.getOid())
                .schoolSubStats(new LinkedHashMap<>(schoolSubStats))
                .build();
    }
}
