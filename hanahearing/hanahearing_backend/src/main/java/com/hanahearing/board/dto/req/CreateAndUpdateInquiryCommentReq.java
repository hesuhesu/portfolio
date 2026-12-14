package com.hanahearing.board.dto.req;

import com.hanahearing.domain.InquiryComment;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateAndUpdateInquiryCommentReq {

	@Schema(description = "가맹점 ID", example = "")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = 1, message = "가맹점 ID가 없습니다.")
	Integer franchiseId;

	@Schema(description = "문의 ID", example = "")
	@NotNull(message = "문의 ID가 없습니다.")
	@Min(value = 1, message = "문의 ID가 없습니다.")
	Integer inquiryId;

	@Schema(description = "내용", example = "")
	@NotEmpty(message = "내용을 입력해주세요")
	private String content;

	public InquiryComment toEntity(Integer inquiryId, Integer authorId) {
		return InquiryComment.builder()
				.inquiryId(inquiryId)
				.authorId(authorId)
				.content(this.content)
				.build();
	}

	public InquiryComment toEntity(InquiryComment inquiryComment) {
		return InquiryComment.builder()
				.inquiryCommentId(inquiryComment.getInquiryCommentId())
				.inquiryId(inquiryComment.getInquiryId())
				.authorId(inquiryComment.getAuthorId())
				.content(this.content)
				.createdAt(inquiryComment.getCreatedAt())
				.updatedAt(inquiryComment.getUpdatedAt())
				.isDeleted(inquiryComment.getIsDeleted())
				.deletedAt(inquiryComment.getDeletedAt())
				.build();
	}
}
