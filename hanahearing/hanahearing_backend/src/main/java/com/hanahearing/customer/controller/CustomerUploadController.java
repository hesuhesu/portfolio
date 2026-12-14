package com.hanahearing.customer.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.CustomerRegisterRequest;
import com.hanahearing.customer.dto.upload.CustomerUploadSearchReq;
import com.hanahearing.customer.dto.upload.CustomerUploadSearchRes;
import com.hanahearing.customer.dto.upload.ExcelParseResult;
import com.hanahearing.customer.dto.upload.FailureRow;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.customer.service.CustomerUploadService;
import com.hanahearing.domain.CustomerUploadHistory;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.util.StreamUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer/upload")
@Tag(name = "고객 자료 업로드", description = "고객 자료 업로드 API")
public class CustomerUploadController {

	private final CustomerUploadService customerUploadService;

	private final CustomerService customerService	;


	@GetMapping("/sample")
	@Operation(summary = "고객 업로드 샘플 엑셀 다운로드")
	public void downloadSampleExcel(HttpServletResponse response) {
		ClassPathResource resource = new ClassPathResource("sample/고객업로드양식.xlsx");

		try (InputStream inputStream = resource.getInputStream();
				OutputStream outputStream = response.getOutputStream()) {

			String fileName = URLEncoder.encode("고객업로드양식.xlsx", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");

			response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
			response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);

			// 파일 복사
			StreamUtils.copy(inputStream, outputStream);
			outputStream.flush();
		} catch (IOException e) {
			throw new RuntimeException("샘플 엑셀 다운로드 중 오류 발생", e);
		}
	}

	@GetMapping("/unmappedList")
	@Operation(summary = "고객 업로드 미배핑 고객 검색")
	public ResponseEntity<CustomerUploadSearchRes> getUnmappedHearingAidList(
			@ParameterObject CustomerUploadSearchReq req){

		return DefaultRes.build(customerUploadService.getUnmappedHearingAidList(req));
	}


	@PostMapping(value = "/excel", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "고객 엑셀 업로드")
	public ResponseEntity<?> convertExcelToJson(@AuthenticationPrincipal User user,

			@RequestParam("file") MultipartFile file) {

		ExcelParseResult parsed = customerUploadService.parseExcelToCustomerRequests(file);

		String today = LocalDate.now().format(DateTimeFormatter.BASIC_ISO_DATE);
		String fileDir = "/customer_upload_history/" + today; // 앞에 / 유지할지 프로젝트 규칙에 맞추세요
		Integer userId = user.getUserId();

		// 1) 파싱 에러가 하나라도 있으면: 바로 리포트 생성/저장 → 422 리턴
		if (!parsed.getErrors().isEmpty()) {
			CustomerUploadHistory history = customerUploadService.saveReportAndHistory(
					parsed, userId, fileDir, /*status*/ "REJECTED", /*msg*/ "유효성 오류로 업로드가 중단되었습니다.");
			return ResponseEntity.unprocessableEntity().body(DefaultRes.build(history));
		}

		// 2) 등록 수행 (failures 수집)
		for (CustomerRegisterRequest customer : parsed.getCustomers()) {
			try {
				customer.setDuplicateCheck(false);
				customer.setFromCustomerExcelUploadFlag(true);
				customerService.createCustomer(customer);
			} catch (CommonException ce) {
				parsed.getFailures().add(new FailureRow(
						customer.getSourceRowNo(), ce.getCode(), ce.getMessage(), customer.getName()
				));
			} catch (Exception e) {
				parsed.getFailures().add(new FailureRow(
						customer.getSourceRowNo(), "E110001",
						Optional.ofNullable(e.getMessage()).orElse("시스템 오류"),
						customer.getName()
				));
			}
		}

		// 3) 상태/메시지 결정
		int failureCount = parsed.getFailures().size();
		int warningCount = parsed.getWarnings().size();

		String status;
		String msg;
		if (failureCount > 0) {
			status = "PARTIAL";
			msg = "일부 등록에 실패했습니다. 실패 " + failureCount + "건, 경고 " + warningCount + "건. 리포트를 확인하세요.";
		} else if (warningCount > 0) {
			status = "OK";
			msg = "등록이 완료되었습니다. 경고 " + warningCount + "건이 있습니다.";
		} else {
			status = "OK";
			msg = "등록이 완료되었습니다. 오류/경고 없음.";
		}

		// 4) 최종 리포트 생성/저장 (이 시점의 parsed에는 failures가 채워져 있음)
		CustomerUploadHistory history = customerUploadService.saveReportAndHistory(
				parsed, userId, fileDir, status, msg);

		return ResponseEntity.ok(DefaultRes.build(history));
	}

	@GetMapping("/file/{historyId}")
	@Operation(summary = "고객 업로드 이력 전용 파일 다운로드/미리보기")
	public ResponseEntity<Resource> download(@PathVariable Long historyId) {
		return customerUploadService.serveUploadHistoryFile(historyId);
	}



}
