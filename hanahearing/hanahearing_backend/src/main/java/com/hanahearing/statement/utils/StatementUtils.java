package com.hanahearing.statement.utils;

import com.hanahearing.statement.dto.TransactionStatementPartData;

import java.text.NumberFormat;
import java.util.List;
import java.util.Locale;

public class StatementUtils {

	public static Long calculateTotalPurchasePrice(List<TransactionStatementPartData> dataList) {
		if (dataList == null || dataList.isEmpty()) {
			return 0L;
		}

		long sum = 0L;
		for (TransactionStatementPartData data : dataList) {
			if (data != null && data.getPurchaseTotalPrice() != null) {
				sum += data.getPurchaseTotalPrice();
			}
		}

		return sum;
	}

	public static String formatWithCommas(Long totalAmount) {
		if (totalAmount == null) {
			return "0";
		}
		return NumberFormat.getNumberInstance(Locale.KOREA).format(totalAmount);
	}

	public static String convertAmountToKorean(Long amount) {
		if (amount == null || amount == 0L) {
			return "영";
		}

		boolean negative = amount < 0;
		amount = Math.abs(amount);

		final String[] numberUnits = {"", "만", "억", "조", "경"};
		final String[] digitUnits = {"", "십", "백", "천"};
		final String[] koreanNumbers = {"", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"};

		StringBuilder result = new StringBuilder();
		String numStr = String.valueOf(amount);
		int length = numStr.length();
		int unitPos = 0;

		while (length > 0) {
			int partLength = Math.min(4, length);
			String part = numStr.substring(length - partLength, length);
			int partValue = Integer.parseInt(part);

			if (partValue > 0) {
				StringBuilder partResult = new StringBuilder();
				for (int i = 0; i < part.length(); i++) {
					int digit = part.charAt(i) - '0';
					if (digit > 0) {
						partResult.append(koreanNumbers[digit])
								.append(digitUnits[part.length() - i - 1]);
					}
				}
				result.insert(0, partResult.append(numberUnits[unitPos]));
			}

			length -= partLength;
			unitPos++;
		}

		return negative ? "- " + result : result.toString();
	}
}
