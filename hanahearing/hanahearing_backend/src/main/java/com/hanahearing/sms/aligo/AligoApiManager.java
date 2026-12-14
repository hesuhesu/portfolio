package com.hanahearing.sms.aligo;

import static com.hanahearing.common.utils.ParsingUtils.parseJsonToObject;

import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.sms.aligo.dto.request.MessageCancelReq;
import com.hanahearing.sms.aligo.dto.request.MessageDetailReq;
import com.hanahearing.sms.aligo.dto.request.MessageListReq;
import com.hanahearing.sms.aligo.dto.request.MessageRemainReq;
import com.hanahearing.sms.aligo.dto.request.MessageSendReq;
import com.hanahearing.sms.aligo.dto.response.MessageCancelRes;
import com.hanahearing.sms.aligo.dto.response.MessageDetailRes;
import com.hanahearing.sms.aligo.dto.response.MessageListRes;
import com.hanahearing.sms.aligo.dto.response.MessageRemainRes;
import com.hanahearing.sms.aligo.dto.response.MessageSendRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.WebClient;

@RequiredArgsConstructor
@Component
@Slf4j
public class AligoApiManager {

	private final WebClient webClient;
	private final FranchiseMapper franchiseMapper;

	// NOTE : 일반 전송 시 사용
	public MessageSendRes sendMessage(MessageSendReq messageSendReq) {
		// messageSendReq.setTestmodeYn("Y"); // NOTE : test mode

		String res = webClient.post()
				.uri(AligoApiUrlManager.getAligoSendUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(messageSendReq.toBasicFormDataOfMSR())
				.retrieve()
				.bodyToMono(String.class)
				.doOnNext(response -> System.out.println("Response: " + response))
				.doOnError(error -> System.err.println("Error 발생: " + error.getMessage()))
				.block();

		return parseJsonToObject(res, MessageSendRes.class);
	}

	// NOTE : 이미지 전송 시 사용
	public MessageSendRes sendImageMessage(MessageSendReq messageSendReq) {
		String res = webClient.post()
				.uri(AligoApiUrlManager.getAligoSendUrl())
				.contentType(MediaType.MULTIPART_FORM_DATA)
				.body(BodyInserters.fromMultipartData(messageSendReq.toMultipartFormDataOfMSR().build()))
				.retrieve()
				.bodyToMono(String.class)
				.doOnNext(response -> System.out.println("Response: " + response))
				.doOnError(error -> System.err.println("Error 발생: " + error.getMessage()))
				.block();

		return parseJsonToObject(res, MessageSendRes.class);
	}

	public MessageSendRes sendSimpleMessage(String sender, String receiver, String title,
			String msg) {
		return sendMessage(new MessageSendReq(AligoApiUrlManager.getAligoApiKey(),
				AligoApiUrlManager.getAligoIdentifier(), sender, receiver, title, msg));
	}

	public MessageSendRes sendScheduledSimpleMessage(String sender, String receiver, String title,
			String msg, String rdate, String rtime) {
		return sendMessage(new MessageSendReq(AligoApiUrlManager.getAligoApiKey(),
				AligoApiUrlManager.getAligoIdentifier(), sender, receiver, title, msg, rdate, rtime));
	}

	public MessageSendRes sendImageMessage(String sender, String receiver, String title, String msg,
			MultipartFile file1, MultipartFile file2, MultipartFile file3) {
		return sendImageMessage(new MessageSendReq(AligoApiUrlManager.getAligoApiKey(),
				AligoApiUrlManager.getAligoIdentifier(), sender, receiver, title, msg, file1, file2,
				file3));
	}

	public MessageSendRes sendScheduledImageMessage(String sender, String receiver, String title,
			String msg, String rdate, String rtime, MultipartFile file1, MultipartFile file2,
			MultipartFile file3) {
		return sendMessage(new MessageSendReq(AligoApiUrlManager.getAligoApiKey(),
				AligoApiUrlManager.getAligoIdentifier(), sender, receiver, title, msg, rdate, rtime, file1,
				file2, file3));
	}

	public MessageListRes readMessageList(MessageListReq messageListReq) {
		String res = webClient.post()
				.uri(AligoApiUrlManager.getAligoListUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(messageListReq.toBasicFormDataOfMLR())
				.retrieve()
				.bodyToMono(String.class)
				.doOnNext(response -> System.out.println("Response: " + response))
				.doOnError(error -> System.err.println("Error 발생: " + error.getMessage()))
				.block();

		return parseJsonToObject(res, MessageListRes.class);
	}

	public MessageListRes readAllMessageList() {
		return readMessageList(new MessageListReq(AligoApiUrlManager.getAligoApiKey(),
				AligoApiUrlManager.getAligoIdentifier()));
	}
//
//	public MessageListRes readPaginationMessageList(String page, String pageSize) {
//		return readMessageList(new MessageListReq(AligoApiUrlManager.getAligoApiKey(),
//				AligoApiUrlManager.getAligoIdentifier(), page, pageSize, null, null));
//	}
//
//	public MessageListRes readMessageByDate(String startDate, String limitDay) {
//		return readMessageList(new MessageListReq(AligoApiUrlManager.getAligoApiKey(),
//				AligoApiUrlManager.getAligoIdentifier(), startDate, limitDay));
//	}
//
//	public MessageListRes readPaginationMessageListByDate(String page, String pageSize,
//			String startDate, String limitDay) {
//		return readMessageList(new MessageListReq(AligoApiUrlManager.getAligoApiKey(),
//				AligoApiUrlManager.getAligoIdentifier(), page, pageSize, startDate, limitDay));
//	}

	private MessageDetailRes readMessageDetail(MessageDetailReq messageDetailReq) {
		String res = webClient.post()
				.uri(AligoApiUrlManager.getAligoSmsListUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(messageDetailReq.toBasicFormDataOfMDR())
				.retrieve()
				.bodyToMono(String.class)
				.doOnNext(response -> System.out.println("Response: " + response))
				.doOnError(error -> System.err.println("Error 발생: " + error.getMessage()))
				.block();

		return parseJsonToObject(res, MessageDetailRes.class);
	}

	public MessageDetailRes readAllMessageDetail(String mid, Long franchiseId) {

		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);

		if (franchiseAligoInfo == null) {

			throw new CommonException(ExceptionCode.NO_FRANCHISE_ALIGO_DATA);

		}

		String aligoId = franchiseAligoInfo.getAligoId();
		String aligoKey = franchiseAligoInfo.getAligoKey();

		return readMessageDetail(new MessageDetailReq(aligoKey, aligoId, mid));
	}

	public MessageDetailRes readPaginationMessageDetail(String mid, String page, String pageSize) {
		return readMessageDetail(new MessageDetailReq(AligoApiUrlManager.getAligoApiKey(),
				AligoApiUrlManager.getAligoIdentifier(), mid, page, pageSize));
	}

	public MessageRemainRes readRemainMessageData(Long franchiseId) {

		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);

		if (franchiseAligoInfo == null) {
			throw new CommonException(ExceptionCode.NO_FRANCHISE_ALIGO_DATA);
		}

		String aligoId = franchiseAligoInfo.getAligoId();
		String aligoKey = franchiseAligoInfo.getAligoKey();

		MessageRemainReq messageRemainReq = new MessageRemainReq(aligoKey, aligoId);

		String res = webClient.post()
				.uri(AligoApiUrlManager.getAligoRemainUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(messageRemainReq.toBasicFormDataOfMRR())
				.retrieve()
				.bodyToMono(String.class)
				.doOnNext(response -> System.out.println("Response: " + response))
				.doOnError(error -> System.err.println("Error 발생: " + error.getMessage()))
				.block();

		return parseJsonToObject(res, MessageRemainRes.class);
	}

	public MessageCancelRes cancelScheduledMessage(String mid, Long franchiseId) {

		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);

		if (franchiseAligoInfo == null) {
			throw new CommonException(ExceptionCode.NO_FRANCHISE_ALIGO_DATA);

		}

		String aligoId = franchiseAligoInfo.getAligoId();
		String aligoKey = franchiseAligoInfo.getAligoKey();

		MessageCancelReq messageCancelReq = new MessageCancelReq(aligoKey, aligoId, mid);

		String res = webClient.post()
				.uri(AligoApiUrlManager.getAligoCancelUrl())
				.contentType(MediaType.APPLICATION_FORM_URLENCODED)
				.bodyValue(messageCancelReq.toBasicFormDataOfMCR())
				.retrieve()
				.bodyToMono(String.class)
				.doOnNext(response -> System.out.println("Response: " + response))
				.doOnError(error -> System.err.println("Error 발생: " + error.getMessage()))
				.block();

		return parseJsonToObject(res, MessageCancelRes.class);
	}


}
