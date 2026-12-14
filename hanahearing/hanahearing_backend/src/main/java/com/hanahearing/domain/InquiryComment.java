package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InquiryComment {
    @Schema(description = "문의 댓글 ID")
    private Integer inquiryCommentId;

    @Schema(description = "문의 ID")
    private Integer inquiryId;

    @Schema(description = "작성자 ID")
    private Integer authorId;

    @Schema(description = "댓글 내용")
    private String content;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "삭제 일시")
    private LocalDateTime deletedAt;

    public InquiryComment(Integer inquiryId, Integer authorId, String content) {
        this.inquiryId = inquiryId;
        this.authorId = authorId;
        this.content = content;
    }
}
