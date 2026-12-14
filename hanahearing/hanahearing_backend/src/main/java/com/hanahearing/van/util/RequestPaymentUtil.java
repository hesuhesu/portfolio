package com.hanahearing.van.util;

import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.van.dto.model.RequestPaymentReceiveData;
import lombok.extern.slf4j.Slf4j;

@Slf4j
public class RequestPaymentUtil {

	public static void requestPaymentStatusCodeChecker(RequestPaymentReceiveData data) {
		switch (data.getStatusCode()) {
			case "", "1", "A":
				break;
			case "B":
				throw new CommonException("E900000", data.getRejectMessage1() + data.getRejectMessage2());
			case "0":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_TIMEOUT);
			case "-1":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_PORT_OPEN_FAILED);
			case "-2":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_PORT_ALREADY_OPEN);
			case "-3":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_RECEIVE_ACK_FAILED);
			case "-4":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_LRC_ERROR_OR_CANCEL);
			case "-14":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_NOT_PCAT_TYPE);
			case "-99":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_GET_METHOD_DISABLED);
			case "-100":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_INVALID_RECEIVE_DATA);
			default:
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_BY_UNKNOWN_ERROR);
		}
	}

	public static void cancelPaymentStatusCodeChecker(RequestPaymentReceiveData data) {
		switch (data.getStatusCode()) {
			case "", "1", "A":
				break;
			case "B":
				throw new CommonException("E900000", data.getRejectMessage1() + data.getRejectMessage2());
			case "0":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_TIMEOUT);
			case "-1":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_PORT_OPEN_FAILED);
			case "-2":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_PORT_ALREADY_OPEN);
			case "-3":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_RECEIVE_ACK_FAILED);
			case "-4":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_LRC_ERROR_OR_CANCEL);
			case "-14":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_NOT_PCAT_TYPE);
			case "-99":
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_GET_METHOD_DISABLED);
			case "-100":
				throw new CommonException(
						ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_INVALID_RECEIVE_DATA);
			default:
				throw new CommonException(ExceptionCode.NICE_VAN_FAILED_CANCEL_BY_UNKNOWN_ERROR);
		}
	}
}
