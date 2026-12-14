package com.hanahearing.sms.common.mapper;

import java.time.LocalDateTime;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SmsMapper {

	void insertSms(Integer franchiseId, String msgId, String customerId, LocalDateTime reserveAt,
			String type, Long refId);

	/** 발송 채널을 명시적으로 지정하는 버전. sendChannel: "S"=SMS, "K"=카카오 알림톡 */
	void insertSmsWithChannel(@Param("franchiseId") Integer franchiseId,
			@Param("msgId") String msgId,
			@Param("customerId") String customerId,
			@Param("reserveAt") LocalDateTime reserveAt,
			@Param("type") String type,
			@Param("refId") Long refId,
			@Param("sendChannel") String sendChannel);

	String getSmsReserveMessageOne(String type, Long refId);

	List<String> getSmsReserveMessage(String type, Long refId);

	/** 일반-신규상담(purpose 1·2) 예약에 연결된 예약 문자 이력 존재 — type N·R 모두 허용 */
	int existsNewConsultReserveSmsRecorded(@Param("customerId") long customerId);

	/**
	 * 발송 완료(또는 발송 시각 경과) 이력이 있으면 1.
	 * 발송 전 취소만 있으면 0(재예약 허용).
	 */
	int existsSmsAlreadyDispatchedOrPast(@Param("type") String type, @Param("refId") Long refId);

	/** msg_id로 발송 채널 조회. K=카카오 알림톡, S/null=SMS */
	String getSendChannelByMsgId(@Param("msgId") String msgId);
}
