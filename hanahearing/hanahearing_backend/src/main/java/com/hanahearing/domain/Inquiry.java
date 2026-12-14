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
public class Inquiry {
    @Schema(description = "문의 ID")
    private Integer inquiryId;

    @Schema(description = "작성자 ID")
    private Integer authorId;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "문의 제목")
    private String title;

    @Schema(description = "문의 내용")
    private String content;

    @Schema(description = "조회수")
    private Integer viewCount;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "삭제 일시")
    private LocalDateTime deletedAt;

    @Schema(description = "가맹점 ID")
    private Integer franchiseId;

    public Inquiry(Integer authorId, Integer franchiseId, String title, String content){
        this.authorId = authorId;
        this.franchiseId = franchiseId;
        this.title = title;
        this.content = content;
    }
}
