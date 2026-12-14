package com.hanahearing.board.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Data;

@Data
public class FranchiseConfirmationData {

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "센터명")
	private String centerName;

	@Schema(description = "확인 일시 (첫 확인자)")
	private LocalDateTime confirmedAt;

	@Schema(description = "확인한 사용자명 (첫 확인자)")
	private String confirmedByUserName;

	@Schema(description = "점주 확인 여부")
	private Boolean isOwnerConfirmed;

	@Schema(description = "확인자 목록 (팝업용)")
	private List<ConfirmerData> confirmers;
}