package com.healingsam.angeljournal.user.symptom.log.dto.res;

import com.fasterxml.jackson.annotation.JsonProperty;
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
public class SaveSymptomLogRes {

    @Schema(description = "일지 로그 OID", example = "1234")
    private Integer diaryLogOid;

    @Schema(description = "생성된 증상 목록")
    private List<SymptomInfo> symptomList = new ArrayList<>();

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SymptomInfo {

        private String name;
        private Integer oid;
        @JsonProperty(value = "symptomOid")
        private Integer symptomOid;
        private Integer symptomBaseOid;
    }
}
