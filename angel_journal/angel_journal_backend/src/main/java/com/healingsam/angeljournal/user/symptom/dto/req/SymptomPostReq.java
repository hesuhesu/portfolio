package com.healingsam.angeljournal.user.symptom.dto.req;

import com.healingsam.angeljournal.user.domain.Symptom;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SymptomPostReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "증상 계통 코드",example = "A")
    @NotBlank
    private String symptomCategoryCode;

    @Schema(description = "생성/수정 할 증상 목록")
//    @NotEmpty
    private List<@Valid SymptomList> list = new ArrayList<>();

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class SymptomList {

        @Schema(description = "증상 oid(null이면 생성)")
        private Integer oid;

        @Schema(description = "증상 순서 번호(0~)")
        @Min(value = 0, message = "순서 번호는 0 부터 가능합니다.")
        @NotNull(message = "순서 정보가 누락되었습니다.")
        private Integer orderNum;

        @Schema(description = "증상 이름")
        @NotBlank(message = "증상 이름이 누락되었습니다.")
        private String symptom;
    }
}
