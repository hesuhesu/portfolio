package com.hanahearing.board.dto.req;

import com.hanahearing.board.enums.NoticeCategory;
import com.hanahearing.board.enums.NoticeTargetBrand;
import com.hanahearing.domain.Inquiry;
import com.hanahearing.domain.Notices;
import com.hanahearing.domain.Resources;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Data
public class UpdateBoardReq {
    @Schema(description = "제목", example = "")
    @NotEmpty(message = "제목을 입력해주세요")
    private String title;

    @Schema(description = "내용", example = "")
    @NotEmpty(message = "내용을 입력해주세요")
    private String content;

    @Schema(description = "첨부파일 키 목록", example = "")
//    @NotNull(message = "빈 리스트라도 필요합니다.")
    private List<String> deleteFileKeyList;

    @Schema(description = "첨부파일 목록", example = "")
//    @NotNull(message = "빈 리스트라도 필요합니다.")
    private List<MultipartFile> fileList;

    @Schema(description = "가맹점 직원(role=3) 제외 여부", example = "false")
    private Boolean excludeStaff;

    @Schema(description = "구분 필드")
    private NoticeCategory category;

    @Schema(description = "공지 대상 가맹구분: HANA / CARE / ALL", example = "ALL")
    private NoticeTargetBrand targetBrand;

    public Notices toEntity(Notices notices){
        return Notices.builder()
                .noticesId(notices.getNoticesId())
                .authorId(notices.getAuthorId())
                .createdAt(notices.getCreatedAt())
                .title(this.title)
                .content(this.content)
                .viewCount(notices.getViewCount())
                .updatedAt(notices.getUpdatedAt())
                .isDeleted(notices.getIsDeleted())
                .deletedAt(notices.getDeletedAt())
                .excludeStaff(this.excludeStaff)
                .category(this.category)
                .targetBrand(this.targetBrand != null ? this.targetBrand : notices.getTargetBrand())
                .build();
    }

    public Resources toEntity(Resources resources){
        return Resources.builder()
                .resourcesId(resources.getResourcesId())
                .authorId(resources.getAuthorId())
                .createdAt(resources.getCreatedAt())
                .title(this.title)
                .content(this.content)
                .viewCount(resources.getViewCount())
                .updatedAt(resources.getUpdatedAt())
                .isDeleted(resources.getIsDeleted())
                .deletedAt(resources.getDeletedAt())
                .build();
    }

    public Inquiry toEntity(Inquiry inquiry){
        return Inquiry.builder()
                .inquiryId(inquiry.getInquiryId())
                .authorId(inquiry.getAuthorId())
                .createdAt(inquiry.getCreatedAt())
                .title(this.title)
                .content(this.content)
                .viewCount(inquiry.getViewCount())
                .updatedAt(inquiry.getUpdatedAt())
                .isDeleted(inquiry.getIsDeleted())
                .deletedAt(inquiry.getDeletedAt())
                .franchiseId(inquiry.getFranchiseId())
                .build();
    }
}
