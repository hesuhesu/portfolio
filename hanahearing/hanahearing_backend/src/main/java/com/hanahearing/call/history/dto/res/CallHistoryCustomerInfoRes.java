package com.hanahearing.call.history.dto.res;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CallHistoryCustomerInfoRes {

    private Long customerId;
    private String name;
    private String customerAlias;
}
