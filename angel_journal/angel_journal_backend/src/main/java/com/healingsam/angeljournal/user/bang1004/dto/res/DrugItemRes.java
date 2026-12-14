package com.healingsam.angeljournal.user.bang1004.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DrugItemRes {

    @Schema(description = "id (PK)")
    private String oid;

    @Schema(description = "약칭")
    private String abbrName;

    @Schema(description = "정식 약품명")
    private String name;

    @Schema(description = "규격")
    private String size;

    @Schema(description = "상세보기 URL")
    private String url;

    @Schema(description = "용법 및 용량")
    private String usage;

    @Schema(description = "효능 효과")
    private String effect;

    @Schema(description = "보관 방법")
    private String storeMethod;

    @Schema(description = "제조사")
    private String maker;

    @Schema(description = "구분")
    private String type;

    @Schema(description = "구분/형태")
    private String form;

    @Schema(description = "학교에 등록된 약품 여부")
    private Boolean isRegistered;
}
