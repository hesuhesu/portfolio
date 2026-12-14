package com.healingsam.angeljournal.user.community.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "QnA 목록 조회 응답")
public class QnaListWrapperRes {

    @Schema(description = "QnA 목록 데이터")
    private List<QnaListRes> data;

    @Schema(description = "검색 결과 총 건수", example = "125")
    private Integer totalCount;

    @Schema(description = "현재 페이지", example = "1")
    private Integer currentPage;

    @Schema(description = "총 페이지 수", example = "7")
    private Integer totalPages;
}

