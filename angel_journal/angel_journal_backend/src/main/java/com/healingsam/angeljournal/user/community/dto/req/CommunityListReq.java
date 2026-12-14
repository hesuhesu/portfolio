package com.healingsam.angeljournal.user.community.dto.req;

import com.healingsam.angeljournal.user.community.enums.SearchType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 커뮤니티 목록 조회 요청 (Internal Use Only)
 * Mapper 쿼리 수행을 위한 내부 DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "커뮤니티 목록 조회 요청 (내부용)")
public class CommunityListReq {

    @Schema(description = "카테고리 (1: 공지사항, 2: Q&A)", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "카테고리를 선택해주세요.")
    private Integer category;

    @Schema(description = "검색 키워드", example = "검색어")
    private String keyword;

    @Schema(description = "검색 타입 (ALL: 제목+내용+댓글, TITLE: 제목, CONTENT: 내용, REPLY: 댓글, TITLE_CONTENT: 제목+내용)", example = "ALL")
    @Builder.Default
    private SearchType searchType = SearchType.ALL;

    @Schema(description = "공개 여부 (1: 공개, 2: 비공개). 일반 사용자는 공개 글만 조회 가능", example = "1", hidden = true)
    @Builder.Default
    private String flag = "1";

    @Schema(description = "내 문의글만 보기 (QNA 전용, true: 내 글만 조회, false: 전체 조회)", example = "false")
    @Builder.Default
    private Boolean showMyPostsOnly = false;

    // ========== 정적 팩토리 메서드 ==========

    /**
     * 공지사항 목록 조회용 CommunityListReq 생성
     */
    public static CommunityListReq forNoticeList(NoticeListReq request) {
        return CommunityListReq.builder()
                .category(1)  // 공지사항
                .keyword(request.getKeyword())
                .searchType(request.getSearchType())
                .flag(request.getFlag())
                .showMyPostsOnly(false)
                .build();
    }

    /**
     * QnA 목록 조회용 CommunityListReq 생성
     */
    public static CommunityListReq forQnaList(QnaListReq request) {
        return CommunityListReq.builder()
                .category(2)  // QnA
                .keyword(request.getKeyword())
                .searchType(request.getSearchType())
                .flag(request.getFlag())
                .showMyPostsOnly(request.getShowMyPostsOnly())
                .build();
    }
}
