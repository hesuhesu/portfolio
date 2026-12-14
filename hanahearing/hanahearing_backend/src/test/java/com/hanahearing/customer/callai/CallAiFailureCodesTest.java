package com.hanahearing.customer.callai;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing.customer.service.callai.CallAiClassificationException;
import com.hanahearing.customer.service.callai.CallAiFailureCodes;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import org.junit.jupiter.api.Test;

class CallAiFailureCodesTest {

	@Test
	void resolve_prefersCallAiClassificationExceptionInCauseChain() {
		var root = new CallAiClassificationException(CallAiFailureCodes.HTTP_5XX, "down");
		var wrapped = new RuntimeException(root);
		assertThat(CallAiFailureCodes.resolveFailureCode(wrapped)).isEqualTo(CallAiFailureCodes.HTTP_5XX);
	}

	@Test
	void resolve_mapsCommonExceptionInvalidRequestToValidationFailed() {
		var e = new CommonException(ExceptionCode.INVALID_REQUEST);
		assertThat(CallAiFailureCodes.resolveFailureCode(e)).isEqualTo(CallAiFailureCodes.VALIDATION_FAILED);
	}

	@Test
	void resolve_mapsNotFoundFile() {
		var e = new CommonException(ExceptionCode.NOT_FOUND_FILE);
		assertThat(CallAiFailureCodes.resolveFailureCode(e)).isEqualTo(CallAiFailureCodes.FILE_NOT_FOUND);
	}

	@Test
	void schedulerRetryable_containsTransientCodes() {
		var retryable = CallAiFailureCodes.schedulerRetryableCodesList();
		assertThat(retryable).contains(CallAiFailureCodes.TRANSIENT_NETWORK);
		assertThat(retryable).doesNotContain(
				CallAiFailureCodes.VALIDATION_FAILED,
				CallAiFailureCodes.HTTP_4XX_CLIENT,
				CallAiFailureCodes.TIMEOUT);
	}
}
