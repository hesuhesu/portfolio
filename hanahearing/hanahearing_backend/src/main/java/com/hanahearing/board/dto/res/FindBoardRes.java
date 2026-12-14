package com.hanahearing.board.dto.res;

import com.hanahearing.board.dto.model.BoardData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class FindBoardRes {

	@Schema(description = "게시판 데이터 목록", example = "")
	private List<BoardData> boardDataList;

	@Schema(description = "개수", example = "")
	private int totalCount;

	@Schema(description = "전체 페이지 수", example = "8")
	private int totalPages;

	@Schema(description = "현재 페이지 번호 (1부터 시작)", example = "1")
	private int pageNo;

	@Schema(description = "페이지 크기", example = "10")
	private int limit;

	public static FindBoardRes fromData(List<BoardData> boardDataList, int totalCount) {
		return FindBoardRes.builder()
				.boardDataList(boardDataList)
				.totalCount(totalCount)
				.build();
	}

	public static FindBoardRes fromData(List<BoardData> boardDataList, int totalCount,
										int totalPages, int pageNo, int limit) {
		return FindBoardRes.builder()
				.boardDataList(boardDataList)
				.totalCount(totalCount)
				.totalPages(totalPages)
				.pageNo(pageNo)
				.limit(limit)
				.build();
	}
}
