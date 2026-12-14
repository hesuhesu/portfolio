package com.hanahearing.bank.controller;

import com.hanahearing.bank.dto.req.EnrollBankReq;
import com.hanahearing.bank.dto.req.InquiryBankReq;
import com.hanahearing.bank.dto.req.TransferBankReq;
import com.hanahearing.bank.service.BankService;
import com.hanahearing.bank.service.BankUtil;
import com.hanahearing.common.DefaultRes;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/bank")
@Tag(name = "일정관리 컨트롤러", description = "")
public class BankController {

	private final BankService bankService;
	private final BankUtil bankUtil;

	@PostMapping("testTransfer")
	public ResponseEntity testTransfer(@Valid @RequestBody TransferBankReq req) {
		bankUtil.transferBank(req);

		return DefaultRes.build();
	}

	@PostMapping("testEnroll")
	public ResponseEntity testEnroll(@Valid @RequestBody EnrollBankReq req) {
		bankUtil.enrollBankAccount(req);

		return DefaultRes.build();
	}

	@PostMapping("testInquiry")
	public ResponseEntity testInquiry(@Valid @RequestBody InquiryBankReq req) {
		Map result = bankUtil.transferBankInquiry(req);

		return DefaultRes.build(result);
	}
}
