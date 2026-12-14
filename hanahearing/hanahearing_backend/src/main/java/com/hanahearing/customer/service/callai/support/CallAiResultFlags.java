package com.hanahearing.customer.service.callai.support;

/** GPT 분류 결과·DB result 행의 0/1 플래그 판별 */
public final class CallAiResultFlags {

	private CallAiResultFlags() {
	}

	public static boolean isYes(Integer flag) {
		return Integer.valueOf(1).equals(flag);
	}

	public static boolean hasReservationOrConsultation(Integer isReservation, Integer isConsultation) {
		return isYes(isReservation) || isYes(isConsultation);
	}
}
