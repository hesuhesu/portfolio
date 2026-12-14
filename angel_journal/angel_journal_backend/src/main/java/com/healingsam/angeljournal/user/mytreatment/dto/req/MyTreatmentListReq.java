package com.healingsam.angeljournal.user.mytreatment.dto.req;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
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
public class MyTreatmentListReq {

    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "검색할 증상")
    private String symptom;

    @Schema(description = "체크된 증상계통 commcode code(A,B, 등등) 목록")
    @Builder.Default
    private List<String> symptomCategoryCodeList = new ArrayList<>();

    @Schema(hidden = true)
    private Integer treatmentNumber;
}
