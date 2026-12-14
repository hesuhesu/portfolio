package com.hanahearing.board.dto.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.hanahearing.board.enums.NoticeCategory;
import com.hanahearing.board.enums.NoticeTargetBrand;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class BoardData {

	/// 게시판이라는 형태의 객체 추상화
	@Schema(description = "공지사항 ID")
	private Integer noticesId;

	@Schema(description = "자료실 ID")
	private Integer resourcesId;

	@Schema(description = "1대1문의 ID")
	private Integer inquiryId;

	@Schema(description = "작성자 ID")
	private Integer authorId;

	@JsonInclude(JsonInclude.Include.ALWAYS)
	@Schema(description = "작성자 이름")
	private String authorName;

	@JsonInclude(JsonInclude.Include.ALWAYS)
	@Schema(description = "조회수")
	private Integer viewCount;

	@Schema(description = "댓글 개수")
	private Integer commentCount;

	@JsonInclude(JsonInclude.Include.ALWAYS)
	@Schema(description = "제목")
	private String title;

	@JsonInclude(JsonInclude.Include.ALWAYS)
	@Schema(description = "내용")
	private String content;

	@JsonInclude(JsonInclude.Include.ALWAYS)
	@Schema(description = "생성 일시")
	private LocalDateTime createdAt;

	@Schema(description = "수정 일시")
	private LocalDateTime updatedAt;

	@Schema(description = "확인한 가맹점 수 (본부용)")
	private Integer confirmedCount;

	@Schema(description = "미확인 가맹점 수 (본부용)")
	private Integer unconfirmedCount;

	@Schema(description = "가맹점 직원(role=3) 제외 여부")
	private Boolean excludeStaff;

	@Schema(description = "카테고리")
	private NoticeCategory category;

	@Schema(description = "공지 대상 가맹구분: HANA / CARE / ALL")
	private NoticeTargetBrand targetBrand;
}
