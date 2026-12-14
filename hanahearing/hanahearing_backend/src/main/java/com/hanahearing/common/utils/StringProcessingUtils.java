package com.hanahearing.common.utils;

import com.hanahearing.domain.OrdersItem;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.List;
import java.util.regex.Pattern;

public class StringProcessingUtils {

	private static final Pattern TEMPLATE_PATTERN = Pattern.compile("\\{\\{(.*?)\\}\\}");

	public static String getOrdersExplain(String status) {
		if (status.equals("1")) {
			return "주문완료";
		} else if (status.equals("2")) {
			return "입고완료";
		} else {
			return "주문취소";
		}
	}

	public static String getOrdersItemExplainString(List<? extends OrdersItem> ordersItemList) {
		String result = "";
		result += ordersItemList.getFirst().getProductName();
		if (ordersItemList.size() > 1) {
			result += " 외 ";
			result += (ordersItemList.size() - 1);
			result += "건";
		}
		return result;
	}

	public static String getStackTraceAsString(Exception e) {
		StringWriter sw = new StringWriter();
		PrintWriter pw = new PrintWriter(sw);
		e.printStackTrace(pw);
		return sw.toString();
	}

	/**
	 * 공백 문자 이거나 null 인치 체크
	 *
	 * @param str
	 * @return 공백이거나 null 이면 true, 아니면 false
	 */
	public static boolean isBlankOrNull(String str) {
		return str == null || str.trim().isEmpty();
	}

	/**
	 * 전화번호 포맷팅 (다양한 자릿수 지원)
	 *
	 * @param phoneNumber 전화번호 (예: "0232889305" -> "02-3288-9305", "01012345678" -> "010-1234-5678")
	 * @return 포맷팅된 전화번호 또는 원본
	 * <p>
	 * 지원 형식: - 8자리:  XXXX-XXXX (내선, 특수번호) - 9자리:  XXX-XXX-XXX - 10자리: XX-XXXX-XXXX (지역번호 2자리: 02,
	 * 031, 032 등) - 11자리: XXX-XXXX-XXXX (휴대폰: 010~019, 지역번호 3자리: 0XX) - 12자리: XXXX-XXXX-XXXX
	 */
	public static String formatPhoneNumber(String phoneNumber) {
		if (phoneNumber == null || phoneNumber.isEmpty()) {
			return phoneNumber;
		}

		String digits = PhoneNumberUtils.normalizeDigitsOnly(phoneNumber);
		if (digits == null) {
			return phoneNumber;
		}

		// 대표번호 (1588-1234 등)
		if (digits.length() == 8) {
			return digits.substring(0, 4) + "-" + digits.substring(4);
		}

		// 서울 (02)
		if (digits.length() == 10 && digits.startsWith("02")) {
			return digits.substring(0, 2) + "-" +
					digits.substring(2, 6) + "-" +
					digits.substring(6);
		}

		// 지역번호 (031-123-4567)
		if (digits.length() == 10) {
			return digits.substring(0, 3) + "-" +
					digits.substring(3, 6) + "-" +
					digits.substring(6);
		}

		// 휴대폰 / 070
		if (digits.length() == 11) {
			return digits.substring(0, 3) + "-" +
					digits.substring(3, 7) + "-" +
					digits.substring(7);
		}

		return phoneNumber;
	}

}
