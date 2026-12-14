package com.hanahearing.domain;

import com.hanahearing.board.enums.NoticeCategory;
import com.hanahearing.board.enums.NoticeTargetBrand;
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
public class Notices {
    @Schema(description = "공지사항 ID")
    private Integer noticesId;

    @Schema(description = "작성자 ID")
    private Integer authorId;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "공지사항 제목")
    private String title;

    @Schema(description = "공지사항 내용")
    private String content;

    @Schema(description = "조회수")
    private Integer viewCount;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "삭제 일시")
    private LocalDateTime deletedAt;

    @Schema(description = "가맹점 직원(role=3) 제외 여부")
    private Boolean excludeStaff;

    @Schema(description = "카테고리")
    private NoticeCategory category;

    @Schema(description = "공지 대상 가맹구분: HANA / CARE / ALL")
    private NoticeTargetBrand targetBrand;

    public Notices(Integer authorId, String title, String content) {
        this.authorId = authorId;
        this.title = title;
        this.content = content;
    }

    public Notices(Integer authorId, String title, String content, Boolean excludeStaff,
            NoticeCategory category, NoticeTargetBrand targetBrand) {
        this.authorId = authorId;
        this.title = title;
        this.content = content;
        this.excludeStaff = excludeStaff != null ? excludeStaff : false;
        this.category = category;
        this.targetBrand = targetBrand != null ? targetBrand : NoticeTargetBrand.ALL;
    }
}
