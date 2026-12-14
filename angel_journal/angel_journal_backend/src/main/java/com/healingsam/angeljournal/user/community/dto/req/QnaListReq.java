package com.healingsam.angeljournal.user.community.dto.req;

import com.healingsam.angeljournal.user.community.enums.SearchType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Q&A 목록 조회 요청")
public class QnaListReq {

    @Schema(description = "검색 키워드", example = "검색어")
    private String keyword;

    @Schema(description = "검색 타입 (ALL: 제목+내용+댓글, TITLE: 제목, CONTENT: 내용, REPLY: 댓글, TITLE_CONTENT: 제목+내용)", example = "ALL")
    @Builder.Default
    private SearchType searchType = SearchType.ALL;

    @Schema(description = "공개 여부 (1: 공개, 2: 비공개). 일반 사용자는 공개 글만 조회 가능", example = "1", hidden = true)
    @Builder.Default
    private String flag = "";

    @Schema(description = "내 문의글만 보기 (true: 내 글만 조회, false: 전체 조회)", example = "false")
    @Builder.Default
    private Boolean showMyPostsOnly = false;
}
