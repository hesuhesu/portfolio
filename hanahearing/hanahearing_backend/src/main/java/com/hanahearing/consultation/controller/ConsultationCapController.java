package com.hanahearing.consultation.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.consultation.dto.CapClassifyRequest;
import com.hanahearing.consultation.dto.CapClassifyResult;
import com.hanahearing.consultation.service.ConsultationCapClassificationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/consultation/cap")
@Tag(name = "상담 C/A/R/P", description = "전사문을 Complain·Action·Record·Plan으로 분류")
public class ConsultationCapController {

	private final ConsultationCapClassificationService consultationCapClassificationService;

	@PostMapping("/classify")
	@Operation(summary = "전사문 C/A/R/P 분류")
	public ResponseEntity<CapClassifyResult> classify(@Valid @RequestBody CapClassifyRequest req) {
		CapClassifyResult result = consultationCapClassificationService.classify(
				req.getTranscript(), req.getLlmProvider(), req.getFranchiseId());
		return DefaultRes.build(result);
	}
}
