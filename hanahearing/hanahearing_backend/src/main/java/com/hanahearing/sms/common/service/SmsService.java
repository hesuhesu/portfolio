package com.hanahearing.sms.common.service;

import com.hanahearing.customer.dto.CustomerListRes;
import com.hanahearing.customer.dto.SearchCustomerReq;
import com.hanahearing.customer.dto.SearchCustomerRes;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.aligo.dto.request.SmsSendReq;
import com.hanahearing.sms.aligo.dto.response.MessageSendRes;
import com.hanahearing.sms.common.dto.response.GetRemainSmsCashRes;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@Slf4j
public class SmsService {

	private final SmsUtil smsUtil;
	private final CustomerMapper customerMapper;

	public MessageSendRes sendSms(SmsSendReq req,
			MultipartFile image1,
			MultipartFile image2,
			MultipartFile image3) {
		return smsUtil.sendSmsMessage(req, image1, image2, image3);
	}

	public SearchCustomerRes getSmsCustomerList(SearchCustomerReq req) {

		req.setTypeList(List.of("1", "2", "3"));
		req.setIsActive(true);

		List<CustomerListRes> list = customerMapper.getCustomerList(req);

		int totalCount = customerMapper.getCustomerListCount(req);

		SearchCustomerRes res = new SearchCustomerRes();

		res.setList(list);
		res.setTotalCount(totalCount);

		return res;

	}

	public GetRemainSmsCashRes getRemainSmsCash(Long franchiseId) {
		return GetRemainSmsCashRes.fromData(smsUtil.getSmsRemainCash(franchiseId));
	}
}
