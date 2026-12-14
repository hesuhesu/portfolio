package com.hanahearing.account.postpaid.dto.request;


import java.util.List;
import lombok.Data;

@Data
public class PostPaidReq {

			private List<Long> hqInvoiceIds;

			private  Integer franchiseId;

			private Long amount;

			private Long userId;


}
