package com.hanahearing.sms.scheduled.dto.request;


import java.util.List;
import lombok.Data;

@Data
public class CancelScheduleReq {


	List<String>  msgIdList;

	private Long franchiseId;
}
