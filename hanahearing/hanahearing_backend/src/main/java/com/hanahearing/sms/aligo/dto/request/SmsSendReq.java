package com.hanahearing.sms.aligo.dto.request;


import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonSetter;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.multipart.MultipartFile;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Slf4j
public class SmsSendReq {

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

	@Schema(description = "가맹점 ID")
	@NotNull(message = "가맹점 ID는 null일 수 없습니다.")
	private Integer franchiseId;

	@JsonIgnore
	private String receiver;

	@JsonProperty("receiverList")
	@Schema(description = "수신번호 , 활용해서 1000명까지 추가 가능 파싱하는 방식 01000000000,01000000001")
	private List<String> receiverList;


	@JsonProperty("customerList")
	@Schema(description = "고객 ID, 문자 수신받는 고객의 ID(PK값) 목록")
	private List<String> customerList;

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
	@Schema(description = "%고객명% 치환용 01111111111|홍길동,01111111112|아무개 이런식으로 선택한 고객 세팅 필요")
	private String destination;

	@JsonProperty("rdate")
	@Schema(description = "예약 날짜, 20250404 같은 형식")
	private String rdate;

	@JsonProperty("rtime")
	@Schema(description = "예약 시간 2301같은 형식")
	private String rtime;

	@Schema(hidden = true)
	public String getCustomerId() {
		if (getCustomerList() == null || getCustomerList().isEmpty()) {
			return null;
		}
		if (getCustomerList().size() == 1) {
			return getCustomerList().get(0);
		}

		return String.join("|", getCustomerList());
	}

	@Schema(description = "SMS 타입 R : 예약(Reservation), D : 상담(Discussion), C : 기기점검(Check), W : "
			+ "보증만료(Warranty end)", hidden = true)
	private String smsType;

	@JsonIgnore
	private MultipartFile image1;

	@JsonIgnore
	private MultipartFile image2;

	@JsonIgnore
	private MultipartFile image3;

	//NOTE : JPG, PNG, GIF만 첨부가능

//    @JsonProperty("image1")
//    @Schema(description = "JPEG, PNG, GIF만 허용이라는데 폼데이터로 추측")
//     MultipartFile image1;
//
//    @JsonProperty("image2")
//    @Schema(description = "JPEG, PNG, GIF만 허용이라는데 폼데이터로 추측")
//     MultipartFile image2;
//
//    @JsonProperty("image3")
//    @Schema(description = "JPEG, PNG, GIF만 허용이라는데 폼데이터로 추측")
//     MultipartFile image3;

	@JsonProperty("testmode_yn")
	@Schema(description = "")
	private String testmodeYn;

	@JsonSetter("receiverList")
	public void setReceiverList(List<String> receiverList) {
		this.receiverList = receiverList;
		this.receiver = String.join(",", receiverList); // 내부 용도 세팅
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

}
