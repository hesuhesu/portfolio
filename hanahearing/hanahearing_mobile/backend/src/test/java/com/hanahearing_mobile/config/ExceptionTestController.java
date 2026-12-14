package com.hanahearing_mobile.config;

import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.CommonResponse;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.common.exception.failure.FieldViolation;
import com.hanahearing_mobile.common.exception.failure.ValidationFailure;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.util.List;
import lombok.Data;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** GlobalExceptionHandler 테스트용 컨트롤러 */
@RestController
@RequestMapping("/test/exception")
class ExceptionTestController {

	@GetMapping("/success")
	public org.springframework.http.ResponseEntity<CommonResponse<String>> success() {
		return CommonResponse.success("ok");
	}

	@GetMapping("/common")
	public void common() {
		throw new CommonException(CommonExceptionCode.INVALID_REQUEST);
	}

	@GetMapping("/common-with-result")
	public void commonWithResult() {
		throw new CommonException(CommonExceptionCode.INVALID_REQUEST, java.util.Map.of("field", "value"));
	}

	@GetMapping("/unauthorized")
	public void unauthorized() {
		throw new CommonException(CommonExceptionCode.INVALID_OTP);
	}

	@PostMapping("/validation")
	public void validation(@Valid @RequestBody ValidationRequest request) {
	}

	@GetMapping("/type-mismatch/{id}")
	public void typeMismatch(@PathVariable Long id) {
	}

	@GetMapping("/unexpected")
	public void unexpected() {
		throw new RuntimeException("boom");
	}

	@GetMapping("/violation-single")
	public void violationSingle() {
		throw CommonException.of(
				CommonExceptionCode.INVALID_REQUEST,
				FieldViolation.invalidFormat("giftId", "999"));
	}

	@GetMapping("/violation-multiple")
	public void violationMultiple() {
		throw CommonException.of(
				CommonExceptionCode.INVALID_REQUEST,
				new ValidationFailure(List.of(
						FieldViolation.invalidFormat("phone", "abc"),
						FieldViolation.requiredEmpty("amount"))));
	}

	@Data
	static class ValidationRequest {
		@NotBlank(message = "name은 필수입니다.")
		private String name;
	}
}
