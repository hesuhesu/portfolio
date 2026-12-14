package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CompanyListReq {

    @Schema(description = "페이지 번호", example = "1", defaultValue = "1")
    private int page = 1;

    @Schema(description = "페이지 크기", example = "20", defaultValue = "20")
    private int size = 20;

    @Schema(description = "검색 키워드 (업체명, 업체코드, 담당자)", example = "첼투피아")
    private String searchKeyword;

    @Schema(hidden = true)
    public int getOffset() {
        return (page - 1) * size;
    }
}
