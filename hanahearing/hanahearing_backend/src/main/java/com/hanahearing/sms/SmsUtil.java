package com.hanahearing.sms;

import static com.hanahearing.common.utils.ParsingUtils.parseJsonToObject;

import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.exception.HandleSmsException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.sms.aligo.AligoApiManager;
import com.hanahearing.sms.aligo.AligoApiUrlManager;
import com.hanahearing.sms.aligo.dto.request.SmsSendReq;
import com.hanahearing.sms.aligo.dto.response.MessageCancelRes;
import com.hanahearing.sms.aligo.dto.response.MessageDetailRes;
import com.hanahearing.sms.aligo.dto.response.MessageRemainRes;
import com.hanahearing.sms.aligo.dto.response.MessageSendRes;
import com.hanahearing.sms.common.mapper.SmsMapper;
import com.hanahearing.sms.kakao.KakaoApiInitializer;
import com.hanahearing.sms.kakao.alim.KakaoApiManager;
import com.hanahearing.sms.kakao.alim.dto.response.KakaoMessageCancelResponse;
import com.hanahearing.sms.scheduled.mapper.SmsScheduledMapper;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.MediaType;
import org.springframework.http.client.MultipartBodyBuilder;
import org.springframework.stereotype.Component;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.WebClient;

@Component
@RequiredArgsConstructor
@Slf4j
public class SmsUtil {

	private final WebClient webClient;
	private final SmsMapper smsMapper;
	private final SmsScheduledMapper smsScheduledMapper;
	private final FranchiseMapper franchiseMapper;
	private final AligoApiManager aligoApiManager;
	private final KakaoApiManager kakaoApiManager;

	/**
	 * 즉시 문자 발송
	 */
	public MessageSendRes sendSmsMessage(SmsSendReq req,
			MultipartFile image1,
			MultipartFile image2,
			MultipartFile image3) {
		String msgType = determineMsgType(req, image1, image2, image3);

		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(
				Long.valueOf(req.getFranchiseId()));

		String aligoId = franchiseAligoInfo.getAligoId();
		String aligoKey = franchiseAligoInfo.getAligoKey();

		req.setKey(aligoKey);
		req.setUserId(aligoId);

//		req.setKey(AligoApiUrlManager.getAligoApiKey());
//		req.setUserId(AligoApiUrlManager.getAligoIdentifier());
		req.setMsgType(msgType);

		boolean hasImage = msgType.equals("MMS");

		String res;

		if (hasImage) {
			// MMS 전송용 Multipart 구성
			MultipartBodyBuilder builder = new MultipartBodyBuilder();
			builder.part("key", req.getKey());
			builder.part("userid", req.getUserId());
			builder.part("sender", req.getSender());
			builder.part("receiver", req.getReceiver());
			builder.part("msg", req.getMsg());
			if (req.getMsgType() != null) {
				builder.part("msg_type", req.getMsgType());
			}
			if (req.getTitle() != null) {
				builder.part("title", req.getTitle());
			}
			if (req.getDestination() != null) {
				builder.part("destination", req.getDestination());
			}
			if (req.getRdate() != null) {
				builder.part("rdate", req.getRdate());
			}
			if (req.getRtime() != null) {
				builder.part("rtime", req.getRtime());
			}
			if (req.getTestmodeYn() != null) {
				builder.part("testmode_yn", req.getTestmodeYn());
			}

			try {
				if (image1 != null && !image1.isEmpty()) {
					builder.part("image1", new ByteArrayResource(image1.getBytes()) {
						@Override
						public String getFilename() {
							return image1.getOriginalFilename();
						}
					}).header("Content-Type", image1.getContentType());
				}
				if (image2 != null && !image2.isEmpty()) {
					builder.part("image2", new ByteArrayResource(image2.getBytes()) {
						@Override
						public String getFilename() {
							return image2.getOriginalFilename();
						}
					}).header("Content-Type", image2.getContentType());
				}
				if (image3 != null && !image3.isEmpty()) {
					builder.part("image3", new ByteArrayResource(image3.getBytes()) {
						@Override
						public String getFilename() {
							return image3.getOriginalFilename();
						}
					}).header("Content-Type", image3.getContentType());
				}
			} catch (IOException e) {
				throw new HandleSmsException(ExceptionCode.SMS_HANDLE_MULTIPARTFILE_FAILED_IN_ALIGO);
			}

			res = webClient.post()
					.uri(AligoApiUrlManager.getAligoSendUrl())
					.contentType(MediaType.MULTIPART_FORM_DATA)
					.body(BodyInserters.fromMultipartData(builder.build()))
					.retrieve()
					.bodyToMono(String.class)
					.block();
		} else {
			// SMS/LMS
			res = webClient.post()
					.uri(AligoApiUrlManager.getAligoSendUrl())
					.contentType(MediaType.APPLICATION_FORM_URLENCODED)
					.bodyValue(req.toBasicFormDataOfMSR()) // 이건 그대로 사용 가능
					.retrieve()
					.bodyToMono(String.class)
					.block();
		}

		return parseJsonToObject(res, MessageSendRes.class);
	}

	/**
	 * 예약 문자 발송
	 */
	public MessageSendRes sendSmsReserveMessage(SmsSendReq req,
			String smsType,
			Long refId) {
		MessageSendRes resultObject = sendSmsMessage(req, null, null, null);

		LocalDateTime reserveAt;
		if (req.getRdate() == null || req.getRdate().isBlank() || req.getRtime() == null
				|| req.getRtime().isBlank()) {
			reserveAt = null;
		} else {
			DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyyMMdd");
			DateTimeFormatter timeFormatter = DateTimeFormatter.ofPattern("HHmm");

			try {
				LocalDate date = LocalDate.parse(req.getRdate(), dateFormatter);   // LocalDate로 파싱
				LocalTime time = LocalTime.parse(req.getRtime(), timeFormatter);   // LocalTime으로 파싱
				reserveAt = LocalDateTime.of(date, time);                          // LocalDateTime 생성
			} catch (Exception e) {
				reserveAt = null;
			}
		}

		// 즉시 발송(rdate/rtime 없음)이어도 이력은 남겨야 함(여정 reconcile·발송 조회 등)
		if (Integer.parseInt(resultObject.getResultCode()) > 0) {
			LocalDateTime at =
					reserveAt != null ? reserveAt : LocalDateTime.now(ZoneId.of("Asia/Seoul"));
			smsMapper.insertSms(
					req.getFranchiseId(), resultObject.getMsgId(), req.getCustomerId(), at, smsType, refId);
		}

		return resultObject;
	}

	/**
	 * 예약 문자 msgId 조회
	 */
	public String getSmsReserveMessageMsgIdOne(String type, Long refId) {
		return smsMapper.getSmsReserveMessageOne(type, refId);
	}

	/**
	 * 이미 발송됐거나(미취소·발송시각 경과), 발송시각 이후에 취소된 이력이 있는지. 발송 전 취소만 있고 시각이 지나기 전이면 false → 재예약 가능.
	 */
	public boolean existsSmsAlreadyDispatchedOrPast(String type, Long refId) {
		return smsMapper.existsSmsAlreadyDispatchedOrPast(type, refId) > 0;
	}

	/**
	 * 예약 문자 msgId 리스트 조회
	 */
	public List<String> getSmsReserveMessageMsgId(String type, Long refId) {
		return smsMapper.getSmsReserveMessage(type, refId);
	}

	/**
	 * 예약 문자 취소. sms 테이블의 send_channel 기반으로 카카오 알림톡(K)·브랜드 메시지(B)와 SMS(S)를 분기.
	 * caller는 채널을 알 필요 없이 mid만 전달하면 됨.
	 */
	public MessageCancelRes cancelSmsReserveMessage(String mid, Long franchiseId) {
		// 1. 채널 조회 — DB 업데이트 이전에 실행해야 정확한 채널 확인 (deleted_at IS NULL 조건 때문)
		String sendChannel = smsMapper.getSendChannelByMsgId(mid);

		// 2. DB update (공통)
		smsScheduledMapper.cancelSmsScheduled(mid);

		// 3. 채널별 API 취소 호출. send_channel='K'(알림톡) 또는 'B'(브랜드 메시지) → 알리고 /akv10/cancel/ 공통 사용,
		//    그 외(null/S 레거시) → SMS 취소
		if ("K".equals(sendChannel) || "B".equals(sendChannel)) {
			return cancelKakaoReserveMessage(mid);
		}
		return aligoApiManager.cancelScheduledMessage(mid, franchiseId);
	}

	/**
	 * 카카오 알림톡 예약 취소. 인증 정보는 yml 고정 sender franchise에서 조회 (발송 시와 동일).
	 * 응답은 MessageCancelRes로 변환해서 반환 (code=1 → resultCode=1, SmsScheduledService 성공 체크와 호환).
	 */
	private MessageCancelRes cancelKakaoReserveMessage(String mid) {
		Long senderFranchiseId = KakaoApiInitializer.getSenderFranchiseId();
		FranchiseAligoInfo info = franchiseMapper.getFranchiseAligoInfo(senderFranchiseId);

		LinkedMultiValueMap<String, String> formData = new LinkedMultiValueMap<>();
		formData.add("apikey", info.getAligoKey());
		formData.add("userid", info.getAligoId());
		formData.add("mid", mid);

		KakaoMessageCancelResponse kakaoRes = kakaoApiManager.cancelKakaoMessage(formData);

		MessageCancelRes result = new MessageCancelRes();
		result.setResultCode(kakaoRes.getCode());
		result.setMessage(kakaoRes.getMessage());
		return result;
	}

	/**
	 * 잔여 발송 가능 건수 조회
	 */
	public MessageRemainRes getSmsRemainCash(Long franchiseId) {
		return aligoApiManager.readRemainMessageData(franchiseId);
	}

	/**
	 * 예약 문자 묶음 속 문자들 조회
	 */
	public MessageDetailRes getSmsMessageDetail(String msgId, Long franchiseId) {
		return aligoApiManager.readAllMessageDetail(msgId, franchiseId);
	}

	private String determineMsgType(SmsSendReq req,
			MultipartFile image1,
			MultipartFile image2,
			MultipartFile image3) {
		// 1. 이미지가 있으면 무조건 MMS
		if ((image1 != null && !image1.isEmpty()) ||
				(image2 != null && !image2.isEmpty()) ||
				(image3 != null && !image3.isEmpty())) {
			return "MMS";
		}

		// 2. 메시지 길이 체크
		int byteLength = req.getMsg().getBytes(StandardCharsets.UTF_8).length;
		if (byteLength > 90) {
			return "LMS";
		}

		return "SMS";
	}

	/**
	 * franchise_aligo_info가 없거나, aligo_id와 aligo_key가 둘 다 null·공백(trim)일 때만 자격증명 무효.
	 * 한쪽만 비어 있으면 Aligo 호출을 진행한다. 자동/예약 발송(SmsScheduledService) 사전 가드용.
	 */
	public static boolean isAligoCredentialInvalid(FranchiseAligoInfo info) {
		if (info == null) {
			return true;
		}
		String aligoId = info.getAligoId();
		String aligoKey = info.getAligoKey();
		boolean idEmpty = aligoId == null || aligoId.trim().isEmpty();
		boolean keyEmpty = aligoKey == null || aligoKey.trim().isEmpty();
		// 둘 다 비었을 때만 invalid — 한쪽만 비면 Aligo 호출 진행
		return idEmpty && keyEmpty;
	}
}
