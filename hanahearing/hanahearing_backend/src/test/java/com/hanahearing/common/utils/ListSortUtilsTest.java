package com.hanahearing.common.utils;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.Map;
import org.junit.jupiter.api.Test;

class ListSortUtilsTest {

	private static final Map<String, String> WHITELIST = Map.of(
			"productName", ListSortUtils.text("p.product_name"),
			"inventoryId", "i.inventory_id",
			"invoiceName", ListSortUtils.textThen("f.center_name", "s.statement_month"));

	@Test
	void should_ResolveProductNameAsc_WithScriptGroupAndKoreanCollation() {
		String orderBy = ListSortUtils.resolveOrderBy(
				"productName", "asc", WHITELIST, "i.inventory_id DESC");
		assertThat(orderBy).contains("^[가-힣ㄱ-ㅎㅏ-ㅣ]");
		assertThat(orderBy).contains("^[A-Za-z");
		assertThat(orderBy).contains("COLLATE \"ko-KR-x-icu\"");
		assertThat(orderBy).contains("ASC NULLS LAST");
		assertThat(orderBy).doesNotContain("@@TEXT@@");
	}

	@Test
	void should_ResolveDesc_WithNullsLast() {
		assertThat(ListSortUtils.resolveOrderBy("inventoryId", "desc", WHITELIST, "i.inventory_id DESC"))
				.isEqualTo("i.inventory_id DESC NULLS LAST");
	}

	@Test
	void should_IgnoreStringNullSortBy() {
		assertThat(ListSortUtils.resolveOrderBy("null", "asc", WHITELIST, "i.inventory_id DESC"))
				.isEqualTo("i.inventory_id DESC");
	}

	@Test
	void should_IgnoreStringNullSortDir_AsAsc() {
		String orderBy = ListSortUtils.resolveOrderBy(
				"productName", "null", WHITELIST, "i.inventory_id DESC");
		assertThat(orderBy).contains("ASC NULLS LAST");
		assertThat(orderBy).contains("COLLATE \"ko-KR-x-icu\"");
	}

	@Test
	void text_ShouldBeIdempotent() {
		String once = ListSortUtils.text("p.product_name");
		assertThat(ListSortUtils.text(once)).isEqualTo(once);
	}

	@Test
	void textThen_ShouldAppendTieBreak() {
		String orderBy = ListSortUtils.resolveOrderBy(
				"invoiceName", "asc", WHITELIST, "s.id DESC");
		assertThat(orderBy).contains("s.statement_month ASC NULLS LAST");
		assertThat(orderBy).contains("COLLATE \"ko-KR-x-icu\"");
	}

	@Test
	void textOrderBy_ShouldExpandForDefault() {
		String orderBy = ListSortUtils.textOrderBy("product_name", true);
		assertThat(orderBy).contains("^[가-힣ㄱ-ㅎㅏ-ㅣ]");
		assertThat(orderBy).contains("COLLATE \"ko-KR-x-icu\"");
		assertThat(orderBy).doesNotContain("@@TEXT@@");
	}
}
