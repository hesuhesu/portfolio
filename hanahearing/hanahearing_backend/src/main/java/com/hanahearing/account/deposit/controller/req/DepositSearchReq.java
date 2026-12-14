package com.hanahearing.account.deposit.controller.req;

import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;

@Getter
@Setter
public class DepositSearchReq {
    
    private Integer franchiseId;
    
    private String type;
    
    private LocalDate startDate;
    
    private LocalDate endDate;
    
    private Integer page;
    
    private Integer size;

    private String sortBy;

    private String sortDir;
}
