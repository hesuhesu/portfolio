package com.hanahearing.config;


import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springdoc.core.models.GroupedOpenApi;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@Configuration
@Profile({"local", "dev"})
@OpenAPIDefinition(
		info = @Info(
				title = "Hanahearing API",
				version = "1.0.0",
				description = "Hanahearing ERP/CRM"
		),
		security = @SecurityRequirement(name = "Authorization")
)
@SecurityScheme(
		name = "Authorization",
		type = SecuritySchemeType.HTTP,
		scheme = "bearer",
		bearerFormat = "JWT"
)
public class SwaggerConfig {

	@Bean
	public GroupedOpenApi mainApi() {
		// 빈 그룹 - 아무 컨트롤러도 스캔하지 않음
		return GroupedOpenApi.builder()
				.group("Swagger 메인")
				.pathsToMatch("/__dummy__") // 존재하지 않는 경로로 설정
				.build();
	}

	@Bean
	public GroupedOpenApi productApi() {
		return GroupedOpenApi.builder()
				.group("상품 관리")
				.packagesToScan("com.hanahearing.product")
				.build();
	}

	@Bean
	public GroupedOpenApi inventoryApi() {
		return GroupedOpenApi.builder()
				.group("재고 관리")
				.packagesToScan("com.hanahearing.inventory")
				.build();
	}

	@Bean
	public GroupedOpenApi franchiseApi() {
		return GroupedOpenApi.builder()
				.group("가맹점 관리")
				.packagesToScan("com.hanahearing.franchise")
				.build();
	}

	@Bean
	public GroupedOpenApi franchisePrintAuthorityApi() {
		return GroupedOpenApi.builder()
				.group("가맹점 인쇄 권한 관리")
				.packagesToScan("com.hanahearing.franchiseprintauthority")
				.build();
	}

	@Bean
	public GroupedOpenApi authenticationApi() {
		return GroupedOpenApi.builder()
				.group("로그인")
				.packagesToScan("com.hanahearing.authentication")
				.build();
	}

	@Bean
	public GroupedOpenApi userApi() {
		return GroupedOpenApi.builder()
				.group("사용자")
				.packagesToScan("com.hanahearing.user")
				.build();
	}

	@Bean
	public GroupedOpenApi IncomingApi() {
		return GroupedOpenApi.builder()
				.group("입고 관리")
				.packagesToScan("com.hanahearing.incoming")
				.build();
	}

	@Bean
	public GroupedOpenApi depositApi() {
		return GroupedOpenApi.builder()
				.group("예치금 관리")
				.packagesToScan("com.hanahearing.account.deposit")
				.build();
	}

	@Bean
	public GroupedOpenApi postpaidApi() {
		return GroupedOpenApi.builder()
				.group("후입금 관리")
				.packagesToScan("com.hanahearing.account.postpaid")
				.build();
	}

	@Bean
	public GroupedOpenApi staticsApi() {
		return GroupedOpenApi.builder()
				.group("통계")
				.packagesToScan("com.hanahearing.statics")
				.build();
	}

	@Bean
	public GroupedOpenApi TempTestApi() {
		return GroupedOpenApi.builder()
				.group("기술조사 테스트용")
				.packagesToScan("com.hanahearing.technicaltest")
				.build();
	}

	@Bean
	public GroupedOpenApi OrdersApi() {
		return GroupedOpenApi.builder()
				.group("주문관리")
				.packagesToScan("com.hanahearing.orders")
				.build();
	}

	@Bean
	public GroupedOpenApi BoardApi() {
		return GroupedOpenApi.builder()
				.group("게시판")
				.packagesToScan("com.hanahearing.board")
				.build();
	}

	@Bean
	public GroupedOpenApi SystemSettingApi() {
		return GroupedOpenApi.builder()
				.group("설정 관리")
				.packagesToScan("com.hanahearing.systemsetting")
				.build();
	}

	@Bean
	public GroupedOpenApi SurveyApi() {
		return GroupedOpenApi.builder()
				.group("설문 조사")
				.packagesToScan("com.hanahearing.survey")
				.build();
	}

	@Bean
	public GroupedOpenApi SmsApi() {
		return GroupedOpenApi.builder()
				.group("문자 SMS")
				.packagesToScan("com.hanahearing.sms")
				.build();
	}

	@Bean
	public GroupedOpenApi TaxApi() {
		return GroupedOpenApi.builder()
				.group("세금계산서")
				.packagesToScan("com.hanahearing.taxinvoice")
				.build();
	}

	@Bean
	public GroupedOpenApi FileApi() {
		return GroupedOpenApi.builder()
				.group("공통 파일 다운로드")
				.packagesToScan("com.hanahearing.filemanagement")
				.build();
	}

	@Bean
	public GroupedOpenApi StatementApi() {
		return GroupedOpenApi.builder()
				.group("거래명세서")
				.packagesToScan("com.hanahearing.tradestatement")
				.build();
	}


	@Bean
	public GroupedOpenApi CustomerApi() {
		return GroupedOpenApi.builder()
				.group("고객 관리")
				.packagesToScan("com.hanahearing.customer")
				.build();
	}

	@Bean
	public GroupedOpenApi AlertApi() {
		return GroupedOpenApi.builder()
				.group("알람")
				.packagesToScan("com.hanahearing.alert")
				.build();
	}

	@Bean
	public GroupedOpenApi saleApi() {
		return GroupedOpenApi.builder()
				.group("판매")
				.packagesToScan("com.hanahearing.sale")
				.build();
	}

	@Bean
	public GroupedOpenApi returnsApi() {
		return GroupedOpenApi.builder()
				.group("반품")
				.packagesToScan("com.hanahearing.returns")
				.build();
	}

	@Bean
	public GroupedOpenApi insuranceApi() {
		return GroupedOpenApi.builder()
				.group("의료보험 급여")
				.packagesToScan("com.hanahearing.insurance")
				.build();
	}

	@Bean
	public GroupedOpenApi reserveApi() {
		return GroupedOpenApi.builder()
				.group("예약")
				.packagesToScan("com.hanahearing.reserve")
				.build();
	}

	@Bean
	public GroupedOpenApi repairApi() {
		return GroupedOpenApi.builder()
				.group("수리")
				.packagesToScan("com.hanahearing.repair")
				.build();
	}

	@Bean
	public GroupedOpenApi scheduleApi() {
		return GroupedOpenApi.builder()
				.group("일정")
				.packagesToScan("com.hanahearing.schedule")
				.build();
	}

	@Bean
	public GroupedOpenApi experienceApi() {
		return GroupedOpenApi.builder()
				.group("체험착용")
				.packagesToScan("com.hanahearing.experience")
				.build();
	}

	@Bean
	public GroupedOpenApi mainpageApi() {
		return GroupedOpenApi.builder()
				.group("메인페이지")
				.packagesToScan("com.hanahearing.mainpage")
				.build();
	}

	@Bean
	public GroupedOpenApi callHistoryApi() {
		return GroupedOpenApi.builder()
				.group("통화 기록")
				.packagesToScan("com.hanahearing.call.history")
				.build();
	}

	@Bean
	public GroupedOpenApi hqInvoiceApi() {
		return GroupedOpenApi.builder()
				.group("청구서 관리")
				.packagesToScan("com.hanahearing.hqinvoice")
				.build();
	}

	@Bean
	public GroupedOpenApi statisticsApi() {
		return GroupedOpenApi.builder()
				.group("통계, 매출입 관리")
				.packagesToScan("com.hanahearing.statistics")
				.build();
	}

	@Bean
	public GroupedOpenApi hqProcessHistoryApi() {
		return GroupedOpenApi.builder()
				.group("본부처리내역")
				.packagesToScan("com.hanahearing.hqprocesshistory")
				.build();
	}

	@Bean
	public GroupedOpenApi incentiveApi() {
		return GroupedOpenApi.builder()
				.group("인센티브")
				.packagesToScan("com.hanahearing.incentive")
				.build();
	}

	@Bean
	public GroupedOpenApi hqInvoiceStatement() {
		return GroupedOpenApi.builder()
				.group("청구서 조회")
				.packagesToScan("com.hanahearing.hqinvoicestatement")
				.build();
	}

	@Bean
	public GroupedOpenApi newStatistics() {
		return GroupedOpenApi.builder()
				.group("신규 통계")
				.packagesToScan("com.hanahearing.newstatistics")
				.build();
	}

	public GroupedOpenApi consultationSTT() {
		return GroupedOpenApi.builder()
				.group("상담")
				.packagesToScan("com.hanahearing.consultation")
				.build();
	}
}
