package com.hanahearing.board.dto.res;

import com.hanahearing.board.dto.model.BoardData;
import com.hanahearing.board.dto.model.FranchiseConfirmationData;
import com.hanahearing.domain.CommonFiles;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class GetBoardDetailRes {

	@Schema(description = "게시글 객체 데이터", example = "")
	private BoardData boardData;

	@Schema(description = "파일 리스트", example = "")
	private List<CommonFiles> commonFilesList;

	@Schema(description = "확인한 가맹점 목록 (본부용)")
	private List<FranchiseConfirmationData> confirmedFranchiseList;

	@Schema(description = "미확인 가맹점 목록 (본부용)")
	private List<FranchiseConfirmationData> unconfirmedFranchiseList;

	public static GetBoardDetailRes fromData(BoardData boardData, List<CommonFiles> commonFilesList) {
		return GetBoardDetailRes.builder()
				.boardData(boardData)
				.commonFilesList(commonFilesList)
				.build();
	}

	public static GetBoardDetailRes fromData(BoardData boardData, List<CommonFiles> commonFilesList,
			List<FranchiseConfirmationData> confirmedFranchiseList,
			List<FranchiseConfirmationData> unconfirmedFranchiseList) {
		return GetBoardDetailRes.builder()
				.boardData(boardData)
				.commonFilesList(commonFilesList)
				.confirmedFranchiseList(confirmedFranchiseList)
				.unconfirmedFranchiseList(unconfirmedFranchiseList)
				.build();
	}
}
