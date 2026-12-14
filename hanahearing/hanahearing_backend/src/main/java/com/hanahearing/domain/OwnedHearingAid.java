package com.hanahearing.domain;

import lombok.Builder;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Data
@Builder
public class OwnedHearingAid {

    private Long ownedHearingAidId;
    private Long customerId;
    private Long productId;
    private String serialNumber;
    private String side;
    private String remarks;
    private boolean inUse;
    private boolean subsidyEnabled;

}
