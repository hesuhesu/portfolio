package com.hanahearing.customer.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class CustomerListRes {


	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "담당 센터 ID")
	private Integer franchiseId;

	@Schema(description = "고객 코드")
	private String code;

	@Schema(description = "고객명")
	private String name;

	@Schema(description = "고객 분류 (1 - 구매, 2 - 미구매, 3 - 체험착용)")
	private String type;


	@Schema(description = "대표번호")
	private String defaultNumber;

    @Schema(description = "대표주소")
	private String defaultAddress;

	@Schema(description = "생년월일")
	private LocalDate birth;

//	@Schema(description = "성별 (M - 남성, F - 여성)")
//	private String gender;

//	@Schema(description = "가입 경로 (visit - 방문유입, call - 전화유입, etc - 기타)")
//	private String referralSource;
//
//	@Schema(description = "유입경로 기타 선택시 상세 내용")
//	private String referralSourceDetail;
//
//	@Schema(description = "장애 정도 (0 - 없음, 1 - 경증, 2 - 중증)")
//	private Integer disability;
//
//	@Schema(description = "수급자 여부")
//	private Boolean isBeneficiary;

	@Schema(description = "참고사항")
	private String remarks;

	@Schema(description = "활성 여부 (true - 활성, false - 비활성)")
	private Boolean isActive;

	@Schema(description = "센터 이름")
	private String centerName;

	@Schema(description = "별칭")
	private String alias;

	@Schema(description = "고객 분류명")
	private String typeName;

    @Schema(description = "수급자여부")
	private Boolean isBeneficiary;

    private String productInUse;
    private String productInHold;
	private String agreeType;

	@Schema(description = "모바일 앱코드 발급 여부")
	private Boolean hasMoAppCode;
}
