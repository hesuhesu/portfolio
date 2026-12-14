package com.hanahearing.board.dto.res;

import com.hanahearing.board.dto.model.BoardData;
import com.hanahearing.board.dto.model.CommentData;
import com.hanahearing.domain.CommonFiles;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class GetInquiryDetailRes {

	@Schema(description = "게시글 객체 데이터", example = "")
	private BoardData boardData;

	@Schema(description = "파일 리스트", example = "")
	private List<CommonFiles> commonFilesList;

	@Schema(description = "댓글 리스트", example = "")
	private List<CommentData> commentList;

	public static GetInquiryDetailRes fromData(BoardData boardData, List<CommonFiles> commonFilesList,
			List<CommentData> commentList) {
		return GetInquiryDetailRes.builder()
				.boardData(boardData)
				.commonFilesList(commonFilesList)
				.commentList(commentList)
				.build();
	}
}
