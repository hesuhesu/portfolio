package com.hanahearing.call.history.dto.res;

import com.hanahearing.domain.CustomerPhoneNumber;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CallHistoryPhoneNumberListRes {

    @Schema(description = "고객 전화번호 ID")
    private Integer customerPhoneNumberId;

    @Schema(description = "고객 정보")
    private CallHistoryCustomerInfoRes customerInfo;

    @Schema(description = "전화번호 유형 (예: mobile, dad, mom 등)")
    private String phoneType;

    @Schema(description = "전화번호")
    private String number;

    @Schema(description = "대표 여부")
    private Boolean defaultFlag;

    private Integer franchiseId;
    private String franchiseTxt;


    public void setNumberInfo(CustomerPhoneNumber customerPhoneNumber) {
        this.customerPhoneNumberId = Math.toIntExact(
            customerPhoneNumber.getCustomerPhoneNumberId());
        this.phoneType = customerPhoneNumber.getPhoneType();
        this.number = customerPhoneNumber.getNumber();
        this.defaultFlag = customerPhoneNumber.getDefaultFlag();
        this.franchiseId = customerPhoneNumber.getFranchiseId();
        this.franchiseTxt = customerPhoneNumber.getFranchiseTxt();
    }
}
