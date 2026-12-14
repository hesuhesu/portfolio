package com.hanahearing.franchiseprintauthority.dto.model;

import com.fasterxml.jackson.annotation.JsonValue;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.util.Arrays;
import java.util.stream.Collectors;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum FranchisePrintAuthorityEnum {

	PDF("PDF", "PDF"),
	EXCEL("EXCEL", "엑셀");

	@JsonValue
	private final String code;
	private final String description; // 어떤 권한인지만 표시하는 필드, 실질적으로 사용 안함

	/**
	 * 유효한 권한명인지 확인 (유효하지 않으면 에러 발생)
	 */
	public static void isValidCode(String code) {
		Arrays.stream(values())
				.filter(type -> type.getCode().equals(code))
				.findFirst()
				.orElseThrow(() -> new CommonException(ExceptionCode.FRANCHISE_INVALID_PRINT_AUTHORITY,
						"(" + code + ")"));
	}

	/**
	 * 권한 Enum에 어떤 항목이 있는지 표시
	 */
	public static String getEnumDescription() {
		return Arrays.stream(FranchisePrintAuthorityEnum.values())
				.map(e -> "- " + e.getCode() + ": " + e.getDescription())
				.collect(Collectors.joining("\n"));
	}
}
