package com.hanahearing_mobile.auth.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;
import lombok.Data;

/** 기기 accountList — JWT 쌍 목록 */
@Data
public class MobileAccountSummaryRequest {

	@NotEmpty
	private List<@Valid MobileAccountTokenItem> accountList;
}
