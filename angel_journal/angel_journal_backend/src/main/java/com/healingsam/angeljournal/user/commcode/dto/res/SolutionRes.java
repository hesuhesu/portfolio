package com.healingsam.angeljournal.user.commcode.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SolutionRes {

    @Schema(description = "카테고리 (보통은 'TR', 약품의 경우는 공백)", example = "TR")
    private String category;

    @Schema(description = "카테고리 이름(보통은 '처치코드', 약품의 경우 공백)", example = "처치코드")
    private String catName;

    @Schema(hidden = true)
    @JsonIgnore
    private String code;

    @Schema(hidden = true)
    @JsonIgnore
    private String codeValue;

    @Schema(description = "코드 정보 목록")
    private List<CodeInfo> codeInfoList = new ArrayList<>();

    @Schema(description = "1회 투여량(쓰일 일은 없을 듯..?), 의약품이 아니면 null")
    private String qttyDose;

    @Data
    @Builder
    public static class CodeInfo {

        @Schema(description = "고유 code값", example = "'A', '12323' 등등")
        private String code;

        @Schema(description = "결과 값(병원이송, V/S측정 등,, 의약품의 경우 약 이름)", example = "병원이송")
        private String codeValue;
    }
}
