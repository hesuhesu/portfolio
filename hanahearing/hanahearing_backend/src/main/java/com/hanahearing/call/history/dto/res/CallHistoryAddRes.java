package com.hanahearing.call.history.dto.res;

import com.hanahearing.domain.enums.CallStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CallHistoryAddRes {

    @Schema(description = "등록 성공: 1 실패: 0")
    private Integer status;

    @Schema(description = "통화 상태")
    private CallStatus callStatus;

    @Schema(description = "전화 번호")
    private String phoneNumber;

    @Schema(description = "통화 기록 - 고객 번호 ID")
    private Integer callHistoryCustomerPhoneNumberId;

    @Schema(description = "통화 기록 ID")
    private Integer callHistoryId;

    @Schema(description = "통화 이벤트 ID")
    private String eventId;

    @Schema(description = "고객 번호 정보")
    private List<CallHistoryPhoneNumberListRes> phoneNumberInfo;

    @Schema(description = "메모")
    private String memo;

    @Schema(description = "수신 일시")
    private LocalDateTime receivedAt;

    private Integer franchiseId;
    private String franchiseTxt;
}
