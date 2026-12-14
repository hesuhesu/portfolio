package com.hanahearing.customer.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.CustomerListRes;
import com.hanahearing.customer.dto.CustomerRegisterRequest;
import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.customer.dto.SearchCustomerReq;
import com.hanahearing.customer.dto.SearchCustomerRes;
import com.hanahearing.customer.dto.merge.CustomerDuplicateGroup;
import com.hanahearing.customer.dto.merge.CustomerDuplicateReq;
import com.hanahearing.customer.dto.merge.CustomerDuplicateRes;
import com.hanahearing.customer.service.CustomerMergeService;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.CustomerHearingAid;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer/merge")
@Tag(name = "중복 고객 병합", description = "중복고객 병합 API")
public class CustomerMergeController {


	private final CustomerMergeService customerMergeService;


	@GetMapping("/{franchiseId}")
	@Operation(summary = "중복 고객 조회")
	public ResponseEntity<CustomerDuplicateRes> getCustomer(@PathVariable Integer franchiseId,
			@ParameterObject CustomerDuplicateReq req) {

			req.setFranchiseId(franchiseId);

		return DefaultRes.build(customerMergeService.findDuplicateCustomers(req));

	}

	@PostMapping
	@Operation(summary = "중복 고객 병합")
	public ResponseEntity<?> mergeCustomer(Long representativeId,
			@RequestBody List<Long> targetIds) {
		   customerMergeService.mergeCustomers(representativeId, targetIds);

		return DefaultRes.buildUpdateMsg();
	}


}
