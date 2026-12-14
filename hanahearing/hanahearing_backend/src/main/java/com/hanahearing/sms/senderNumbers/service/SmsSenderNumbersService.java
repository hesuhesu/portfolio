package com.hanahearing.sms.senderNumbers.service;

import com.hanahearing.domain.SenderNumbers;
import com.hanahearing.sms.senderNumbers.dto.model.SenderNumbersData;
import com.hanahearing.sms.senderNumbers.dto.request.CreateSenderNumbersReq;
import com.hanahearing.sms.senderNumbers.dto.request.DeleteSenderNumbersReq;
import com.hanahearing.sms.senderNumbers.dto.request.FindSenderNumbersReq;
import com.hanahearing.sms.senderNumbers.dto.request.UpdateSenderNumbersReq;
import com.hanahearing.sms.senderNumbers.dto.request.UpdateSenderNumbersStatusReq;
import com.hanahearing.sms.senderNumbers.dto.response.FindSenderNumbersRes;
import com.hanahearing.sms.senderNumbers.dto.response.GetSenderNumbersRes;
import com.hanahearing.sms.senderNumbers.mapper.SmsSenderNumbersMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class SmsSenderNumbersService {

	private final SmsSenderNumbersMapper smsSenderNumbersMapper;

	@Transactional(readOnly = true)
	public FindSenderNumbersRes findSenderNumbersList(FindSenderNumbersReq req) {
		List<SenderNumbersData> senderNumbers = smsSenderNumbersMapper.findSenderNumbersList(req);
		int totalCount = smsSenderNumbersMapper.findSenderNumbersCount(req);
		return FindSenderNumbersRes.fromData(req, senderNumbers, totalCount);
	}

	@Transactional(readOnly = true)
	public GetSenderNumbersRes getSenderNumbers(Integer senderNumbersId) {
		SenderNumbers senderNumbers = smsSenderNumbersMapper.getSenderNumbers(senderNumbersId);
		return GetSenderNumbersRes.fromEntity(senderNumbers);
	}

	@Transactional
	public Integer createSenderNumbers(Integer franchiseId, CreateSenderNumbersReq req) {
		SenderNumbers senderNumbers = req.toEntity(franchiseId);
		smsSenderNumbersMapper.createSenderNumbers(senderNumbers);
		return senderNumbers.getSenderNumbersId();
	}

	@Transactional
	public void updateSenderNumbers(Integer senderNumbersId, UpdateSenderNumbersReq req) {
		SenderNumbers senderNumbers = smsSenderNumbersMapper.getSenderNumbers(senderNumbersId);
		SenderNumbers newSenderNumbers = req.toEntity(senderNumbers);
		smsSenderNumbersMapper.updateSenderNumbers(newSenderNumbers);
	}

	@Transactional
	public void updateDefaultSenderNumbers(UpdateSenderNumbersStatusReq req) {


		smsSenderNumbersMapper.updateDefaultNumber(req);
	}


	@Transactional
	public void deleteSenderNumbers(Integer senderNumbersId) {
		smsSenderNumbersMapper.deleteSenderNumbers(senderNumbersId);
	}

	@Transactional
	public void deleteSenderNumbersList(DeleteSenderNumbersReq req) {
		for (Integer senderNumbersId : req.getSenderNumbersIdList()) {
			deleteSenderNumbers(senderNumbersId);
		}
	}
}
