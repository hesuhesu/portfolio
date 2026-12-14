package com.healingsam.angeljournal.user.statistics.all.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 통계 데이터 수기입력 수정 요청
 *
 * 하나 이상의 통계 행을 수기입력으로 수정하는 배치 요청
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ManualStatUpdateReq {

    @Schema(description = "수정할 통계 데이터 목록 (1~100개)")
    @NotEmpty(message = "수정할 통계 데이터가 필요합니다.")
    @Size(min = 1, max = 100, message = "1개 이상 100개 이하의 데이터를 수정할 수 있습니다.")
    @Valid
    private List<StatUpdateItem> updateList;

    /**
     * 개별 통계 수정 항목
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class StatUpdateItem {

        @Schema(description = "학교 OID (권한 검증용)")
        @NotNull(message = "학교 OID는 필수입니다.")
        private Integer schoolOid;

        @Schema(description = "학교 구분 (K=유치원, E=초등, M=중등, H=고등, U=대학)", example = "E")
        @NotBlank(message = "학교 구분은 필수입니다.")
        @Pattern(regexp = "^(K|E|M|H|U|C|S)$")
        private String schoolSub;

        @Schema(description = "학년도 (YYYY)")
        @NotBlank(message = "학년도는 필수입니다.")
        private String year;

        @Schema(description = "월 (MM)")
        @NotBlank(message = "월은 필수입니다.")
        private String month;

        @Schema(description = "성별 (M/F/null)")
        private String gender;

        @Schema(description = "증상 카테고리 코드 (A, B, C, D...)")
        @NotBlank(message = "증상 카테고리 코드는 필수입니다.")
        private String sympCatcode;

        @Schema(description = "수정될 환자 수", example = "45")
        @NotNull(message = "환자 수는 필수입니다.")
        @Min(value = 0, message = "환자 수는 0 이상이어야 합니다.")
        private Integer statCnt;
    }
}
