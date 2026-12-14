package com.hanahearing.payment.integration;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing.van.dto.model.PaymentItemData;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import org.springframework.jdbc.core.JdbcTemplate;

public final class PaymentIntegrationTestHelper {

	private PaymentIntegrationTestHelper() {
	}

	public static int sizeOf(List<?> list) {
		return list == null ? 0 : list.size();
	}

	public static long activePaymentCount(List<PaymentItemData> items) {
		if (items == null) {
			return 0L;
		}
		return items.stream().filter(item -> item != null && !item.isPayStatus()).count();
	}

	public static double parseAmount(String value) {
		if (value == null || value.isBlank()) {
			return 0.0;
		}
		return Double.parseDouble(value);
	}

	public static List<Map<String, Object>> getSalesPurchaseHistoryRows(
			JdbcTemplate jdbcTemplate,
			String refTableName,
			Long refTablePk) {
		return jdbcTemplate.queryForList(
				"""
						SELECT sales_purchase_history_id, ref_table_name, ref_table_pk, total_amount, payment_type,
						       installment_month, no_tax_amount, tax_amount, is_deleted, occurred_at, cancelled_at
						FROM sales_purchase_history
						WHERE ref_table_name = ?
						  AND ref_table_pk = ?
						ORDER BY sales_purchase_history_id
						""",
				refTableName,
				refTablePk);
	}

	public static Map<String, Object> getSalesPurchaseHistoryById(
			JdbcTemplate jdbcTemplate,
			Long salesPurchaseHistoryId) {
		return jdbcTemplate.queryForMap(
				"""
						SELECT sales_purchase_history_id, ref_table_name, ref_table_pk, total_amount, payment_type,
						       installment_month, no_tax_amount, tax_amount, is_deleted, occurred_at, cancelled_at
						FROM sales_purchase_history
						WHERE sales_purchase_history_id = ?
						""",
				salesPurchaseHistoryId);
	}

	public static List<Map<String, Object>> getActiveSmsRows(
			JdbcTemplate jdbcTemplate,
			String type,
			Long refId) {
		return jdbcTemplate.queryForList(
				"""
						SELECT sms_id, msg_id, type, ref_id, reserve_at, deleted_at
						FROM sms
						WHERE type = ?
						  AND ref_id = ?
						  AND deleted_at IS NULL
						ORDER BY sms_id
						""",
				type,
				refId);
	}

	public static List<Map<String, Object>> getActiveSmsRowsAllColumns(
			JdbcTemplate jdbcTemplate,
			String type,
			Long refId) {
		return jdbcTemplate.queryForList(
				"""
						SELECT *
						FROM sms
						WHERE type = ?
						  AND ref_id = ?
						  AND deleted_at IS NULL
						ORDER BY sms_id
						""",
				type,
				refId);
	}

	public static List<Map<String, Object>> extractNewRows(
			List<Map<String, Object>> beforeRows,
			List<Map<String, Object>> afterRows) {
		int beforeSize = sizeOf(beforeRows);
		int afterSize = sizeOf(afterRows);
		int addedCount = Math.max(0, afterSize - beforeSize);
		if (addedCount == 0) {
			return Collections.emptyList();
		}
		int fromIndex = Math.max(0, afterSize - addedCount);
		return new ArrayList<>(afterRows.subList(fromIndex, afterSize));
	}

	public static String formatRowsForDebug(String label, List<Map<String, Object>> rows) {
		StringBuilder sb = new StringBuilder();
		sb.append(label).append(" new_rows=").append(sizeOf(rows)).append(System.lineSeparator());
		for (int i = 0; i < sizeOf(rows); i++) {
			Map<String, Object> sortedRow = new TreeMap<>(rows.get(i));
			sb.append("  [").append(i).append("] ").append(sortedRow).append(System.lineSeparator());
		}
		return sb.toString();
	}

	public static String getSaleStatus(JdbcTemplate jdbcTemplate, Long saleId) {
		return jdbcTemplate.queryForObject(
				"SELECT sale_status FROM sale WHERE sale_id = ?",
				String.class,
				saleId);
	}

	public static Map<String, Object> getExperienceStatus(JdbcTemplate jdbcTemplate, Long experienceId) {
		return jdbcTemplate.queryForMap(
				"""
						SELECT paid_at, sale_at, sale_amount
						FROM experience
						WHERE experience_id = ?
						""",
				experienceId);
	}

	public static void assertInsertedPaymentRowMatches(
			Map<String, Object> paymentRow,
			String refTableName,
			Long refTablePk,
			double expectedPaidAmount,
			int expectedPaymentType,
			String expectedInstallmentMonth,
			double expectedNoTaxAmount,
			double expectedTaxAmount) {
		assertThat(paymentRow.get("ref_table_name")).isEqualTo(refTableName);
		assertThat(asLong(paymentRow.get("ref_table_pk"))).isEqualTo(refTablePk);
		assertThat(asDouble(paymentRow.get("total_amount"))).isEqualTo(expectedPaidAmount);
		assertThat(asInt(paymentRow.get("payment_type"))).isEqualTo(expectedPaymentType);
		assertThat((String) paymentRow.get("installment_month")).isEqualTo(expectedInstallmentMonth);
		assertThat(asDouble(paymentRow.get("no_tax_amount"))).isEqualTo(expectedNoTaxAmount);
		assertThat(asDouble(paymentRow.get("tax_amount"))).isEqualTo(expectedTaxAmount);
		assertThat((Boolean) paymentRow.get("is_deleted")).isFalse();
		assertThat(paymentRow.get("occurred_at")).isNotNull();
	}

	public static LocalDate asLocalDate(Object value) {
		if (value == null) {
			return null;
		}
		if (value instanceof LocalDate localDate) {
			return localDate;
		}
		if (value instanceof LocalDateTime localDateTime) {
			return localDateTime.toLocalDate();
		}
		if (value instanceof Timestamp timestamp) {
			return timestamp.toLocalDateTime().toLocalDate();
		}
		return LocalDate.parse(value.toString());
	}

	public static double asDouble(Object value) {
		if (value == null) {
			return 0.0;
		}
		if (value instanceof BigDecimal bigDecimal) {
			return bigDecimal.doubleValue();
		}
		if (value instanceof Number number) {
			return number.doubleValue();
		}
		return Double.parseDouble(value.toString());
	}

	public static long asLong(Object value) {
		if (value == null) {
			return 0L;
		}
		if (value instanceof Number number) {
			return number.longValue();
		}
		return Long.parseLong(value.toString());
	}

	public static int asInt(Object value) {
		if (value == null) {
			return 0;
		}
		if (value instanceof Number number) {
			return number.intValue();
		}
		return Integer.parseInt(value.toString());
	}
}

