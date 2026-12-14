package com.hanahearing.board.enums;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

/** NoticeTargetBrand VO 변환 단위 테스트 */
class NoticeTargetBrandTest {

	@Test
	void fromFranchiseBrand_mapsCareCaseInsensitive_otherwiseHana() {
		assertThat(NoticeTargetBrand.fromFranchiseBrand("CARE")).isEqualTo(NoticeTargetBrand.CARE);
		assertThat(NoticeTargetBrand.fromFranchiseBrand("care")).isEqualTo(NoticeTargetBrand.CARE);
		assertThat(NoticeTargetBrand.fromFranchiseBrand(" Care ")).isEqualTo(NoticeTargetBrand.CARE);
		assertThat(NoticeTargetBrand.fromFranchiseBrand("HANA")).isEqualTo(NoticeTargetBrand.HANA);
		assertThat(NoticeTargetBrand.fromFranchiseBrand(null)).isEqualTo(NoticeTargetBrand.HANA);
		assertThat(NoticeTargetBrand.fromFranchiseBrand("")).isEqualTo(NoticeTargetBrand.HANA);
	}

	@Test
	void toCode_usesEnumName_nullDefaultsToAll() {
		assertThat(NoticeTargetBrand.toCode(NoticeTargetBrand.HANA)).isEqualTo("HANA");
		assertThat(NoticeTargetBrand.toCode(NoticeTargetBrand.CARE)).isEqualTo("CARE");
		assertThat(NoticeTargetBrand.toCode(NoticeTargetBrand.ALL)).isEqualTo("ALL");
		assertThat(NoticeTargetBrand.toCode(null)).isEqualTo("ALL");
		assertThat(NoticeTargetBrand.HANA.code()).isEqualTo("HANA");
	}
}
