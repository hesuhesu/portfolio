package com.hanahearing.franchise.dto;


import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class UpdateFranchiseUserMainReq {

	@Positive(message = "사용자 ID가 없습니다.")
	@NotNull(message = "사용자 ID가 없습니다.")
	private Long userId;

	@Positive(message = "가맹점 ID가 없습니다.")
	@NotNull(message = "가맹점 ID가 없습니다.")
	private Long franchiseId;

}
