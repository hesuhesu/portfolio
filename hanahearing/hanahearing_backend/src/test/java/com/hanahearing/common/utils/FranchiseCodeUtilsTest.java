package com.hanahearing.common.utils;

import static org.assertj.core.api.Assertions.assertThat;
import org.junit.jupiter.api.Test;

class FranchiseCodeUtilsTest {

	@Test
	void isDirectOwnedCenter_acceptsHAndHH_caseInsensitive() {
		assertThat(FranchiseCodeUtils.isDirectOwnedCenter("H")).isTrue();
		assertThat(FranchiseCodeUtils.isDirectOwnedCenter("hh")).isTrue();
		assertThat(FranchiseCodeUtils.isDirectOwnedCenter("HH")).isTrue();
		assertThat(FranchiseCodeUtils.isDirectOwnedCenter("G")).isFalse();
		assertThat(FranchiseCodeUtils.isDirectOwnedCenter(null)).isFalse();
	}

	@Test
	void resolveHearingAidContractReportPath_usesContract2ForDirectOwned() {
		assertThat(FranchiseCodeUtils.resolveHearingAidContractReportPath("HH"))
				.isEqualTo(FranchiseCodeUtils.HEARING_AID_CONTRACT_DIRECT_REPORT);
		assertThat(FranchiseCodeUtils.resolveHearingAidContractReportPath("G"))
				.isEqualTo(FranchiseCodeUtils.HEARING_AID_CONTRACT_REPORT);
	}

}
