package com.hanahearing.sms.aligo.dto.request;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonSetter;
import com.hanahearing.exception.HandleSmsException;
import com.hanahearing.exception.enums.ExceptionCode;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.io.IOException;
import java.util.List;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.client.MultipartBodyBuilder;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.multipart.MultipartFile;

@Data
@NoArgsConstructor
@Slf4j
public class MessageSendReq {

	// NOTE : 문자보내기 - 동일내용을 1천명에게 동시전송
	@JsonIgnore
	@JsonProperty("key")
	@Schema(description = "api-key")
	private String key;

	@JsonIgnore
	@JsonProperty("userid")
	@Schema(description = "알리고 사이트 ID")
	private String userId;

	@NotNull
	@JsonProperty("sender")
	@Schema(description = "발신자 전화번호, 알리고 아이디에 등록한 번호만 가능")
	private String sender;

	@JsonIgnore
	private String receiver;

	@JsonProperty("receiverList")
	@Schema(description = "수신번호 , 활용해서 1000명까지 추가 가능 파싱하는 방식 01000000000,01000000001")
	private List<String> receiverList;

//    @NotNull
//    @JsonProperty("receiver")
//    @Schema(description = "수신번호 , 활용해서 1000명까지 추가 가능 파싱하는 방식 01000000000,01000000001")
//    private String receiver;

	@NotNull
	@JsonProperty("msg")
	@Schema(description = "문자 내용")
	private String msg;

	@JsonProperty("msg_type")
	@Schema(description = "SMS인지 LMS인지")
	private String msgType;

	@JsonProperty("title")
	@Schema(description = "메세지 제목 장문에 적용")
	private String title;

	@JsonProperty("destination")
	@Schema(description = "%고객명% 치환용")
	private String destination;

	@JsonProperty("rdate")
	@Schema(description = "예약 날짜, 20250404 같은 형식")
	private String rdate;

	@JsonProperty("rtime")
	@Schema(description = "예약 시간 1001같은 형식")
	private String rtime;

	//NOTE : JPG, PNG, GIF만 첨부가능

	@JsonProperty("image1")
	@Schema(description = "JPEG, PNG, GIF만 허용이라는데 폼데이터로 추측")
	MultipartFile image1;

	@JsonProperty("image2")
	@Schema(description = "JPEG, PNG, GIF만 허용이라는데 폼데이터로 추측")
	MultipartFile image2;

	@JsonProperty("image3")
	@Schema(description = "JPEG, PNG, GIF만 허용이라는데 폼데이터로 추측")
	MultipartFile image3;

	@JsonProperty("testmode_yn")
	@Schema(description = "")
	private String testmodeYn;

	@JsonSetter("receiverList")
	public void setReceiverList(List<String> receiverList) {
		this.receiverList = receiverList;
		this.receiver = String.join(",", receiverList); // 내부 용도 세팅
	}

	public MessageSendReq(String key, String userId, String sender, String receiver, String title,
			String msg) {
		this.key = key;
		this.userId = userId;
		this.sender = sender;
		this.receiver = receiver;
		this.title = title;
		this.msg = msg;
	}

	public MessageSendReq(String key, String userId, String sender, String receiver, String title,
			String msg, String rdate, String rtime) {
		this.key = key;
		this.userId = userId;
		this.sender = sender;
		this.receiver = receiver;
		this.title = title;
		this.msg = msg;
		this.rdate = rdate;
		this.rtime = rtime;
	}

	public MessageSendReq(String key, String userId, String sender, String receiver, String title,
			String msg, MultipartFile image1, MultipartFile image2, MultipartFile image3) {
		this.key = key;
		this.userId = userId;
		this.sender = sender;
		this.receiver = receiver;
		this.title = title;
		this.msg = msg;
		this.msgType = "MMS";
		this.image1 = image1;
		this.image2 = image2;
		this.image3 = image3;
	}

	public MessageSendReq(String key, String userId, String sender, String receiver, String title,
			String msg, String rdate, String rtime, MultipartFile image1, MultipartFile image2,
			MultipartFile image3) {
		this.key = key;
		this.userId = userId;
		this.sender = sender;
		this.receiver = receiver;
		this.title = title;
		this.msg = msg;
		this.rdate = rdate;
		this.rtime = rtime;
		this.image1 = image1;
		this.image2 = image2;
		this.image3 = image3;
	}

	public MultiValueMap<String, String> toBasicFormDataOfMSR() {
		MultiValueMap<String, String> formData = new LinkedMultiValueMap<>();
		formData.add("key", this.key);
		formData.add("userid", this.userId);
		formData.add("sender", this.sender);
		formData.add("receiver", this.receiver);
		formData.add("msg", this.msg);
		if (this.msgType != null) {
			formData.add("msg_type", this.msgType);
		}
		if (this.title != null) {
			formData.add("title", this.title);
		}
		if (this.destination != null) {
			formData.add("destination", this.destination);
		}
		if (this.rdate != null) {
			formData.add("rdate", this.rdate);
			log.info("rdate: " + this.rdate);
		}
		if (this.rtime != null) {
			formData.add("rtime", this.rtime);
			log.info("rtime: " + this.rtime);
		}
		if (this.testmodeYn != null) {
			formData.add("testmode_yn", this.testmodeYn);
		}
		return formData;
	}

	// 굉장히 화나는 친구네?
	public MultipartBodyBuilder toMultipartFormDataOfMSR() {
		MultipartBodyBuilder builder = new MultipartBodyBuilder();

		builder.part("key", this.key);
		builder.part("userid", this.userId);
		builder.part("sender", this.sender);
		builder.part("receiver", this.receiver);
		builder.part("msg", this.msg);

		// 선택 파라미터
		if (this.msgType != null) {
			builder.part("msg_type", this.msgType);
		}
		if (this.title != null) {
			builder.part("title", this.title);
		}
		if (this.destination != null) {
			builder.part("destination", this.destination);
		}
		if (this.rdate != null) {
			builder.part("rdate", this.rdate);
		}
		if (this.rtime != null) {
			builder.part("rtime", this.rtime);
		}
		if (this.testmodeYn != null) {
			builder.part("testmode_yn", this.testmodeYn);
		}

		try {
			if (this.image1 != null && !this.image1.isEmpty()) {
				builder.part("image1", new ByteArrayResource(this.image1.getBytes()) {
							@Override
							public String getFilename() {
								return image1.getOriginalFilename();
							}
						})
						.header("Content-Disposition",
								"form-data; name=image1; filename=\"" + this.image1.getOriginalFilename() + "\"")
						.header("Content-Type", this.image1.getContentType());
			}

			if (this.image2 != null && !this.image2.isEmpty()) {
				builder.part("image2", new ByteArrayResource(this.image2.getBytes()) {
							@Override
							public String getFilename() {
								return image2.getOriginalFilename();
							}
						})
						.header("Content-Disposition",
								"form-data; name=image2; filename=\"" + this.image2.getOriginalFilename() + "\"")
						.header("Content-Type", this.image2.getContentType());
			}

			if (this.image3 != null && !this.image3.isEmpty()) {
				builder.part("image3", new ByteArrayResource(this.image3.getBytes()) {
							@Override
							public String getFilename() {
								return image3.getOriginalFilename();
							}
						})
						.header("Content-Disposition",
								"form-data; name=image3; filename=\"" + this.image3.getOriginalFilename() + "\"")
						.header("Content-Type", this.image3.getContentType());
			}
		} catch (IOException e) {
			throw new HandleSmsException(ExceptionCode.SMS_HANDLE_MULTIPARTFILE_FAILED_IN_ALIGO);
		}

		return builder;
	}

}