package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Data;

@Data
public class CustomerTermsAgreement {


	private Long customerTermsAgreementId;

	@Schema(description = "고객 id")
	private Long customerId;

	@Schema(description = "동의일시")
	private LocalDateTime agreedAt;

	@Schema(description = "동의 구분 / 1.오프라인 서명 , 2.문자 링크 동의")
	private String agreeType;

	@Schema(description = "필수 동의 Y/N")
	private String requireAgree;

	@Schema(description = "선택동의1(수집·활용) Y/N")
	private String optional1Agree;

	@Schema(description = "선택동의2(제3자 제공) Y/N")
	private String optional2Agree;

}
