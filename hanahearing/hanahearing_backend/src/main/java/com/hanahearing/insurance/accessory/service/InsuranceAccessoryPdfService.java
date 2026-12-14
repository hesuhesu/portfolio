package com.hanahearing.insurance.accessory.service;

import com.hanahearing.common.utils.DateUtils;
import com.hanahearing.domain.*;
import com.hanahearing.domain.enums.InsuranceFileType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.insurance.accessory.controller.res.InsuranceAccessoryDocumentRes;
import com.hanahearing.insurance.accessory.mapper.InsuranceAccessoryMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;
import net.sf.jasperreports.pdf.JRPdfExporter;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class InsuranceAccessoryPdfService {

    private final InsuranceAccessoryMapper insuranceAccessoryMapper;
    private final InsuranceAccessoryFileService fileService;

    /**
     * 문서 타입별 JasperReport 템플릿 매핑
     */
    private static final Map<InsuranceFileType, List<String>> TEMPLATE_MAP = Map.of(
        InsuranceFileType.PAYMENT_CLAIM, List.of(
            "reports/지급청구서-1페이지.jrxml",
            "reports/지급청구서-2페이지.jrxml",
            "reports/지급청구서-3페이지.jrxml"
        ),
        InsuranceFileType.STANDARD_CONTRACT, List.of(
            "reports/표준계약서(앞쪽).jrxml",
            "reports/표준계약서(뒷쪽).jrxml"
        ),
        InsuranceFileType.AUTHORIZATION, List.of(
            "reports/위임장(앞쪽).jrxml",
            "reports/위임장(뒷쪽).jrxml"
        )
    );

    /**
     * PAYMENT_CLAIM은 첫 번째 페이지만 params 전달, 나머지는 null (현행 동작 유지)
     */
    private static final Set<InsuranceFileType> FIRST_PAGE_ONLY_PARAMS = Set.of(
        InsuranceFileType.PAYMENT_CLAIM
    );

    /**
     * 보조기기 급여 지급 청구 문서 생성 (지급 청구서, 표준계약서, 위임장)
     */
    @Transactional
    public InsuranceAccessoryDocumentRes generateDocumentFile(Long insuranceDocumentId,
        InsuranceFileType fileType) throws JRException {

        Map<String, Object> params = new HashMap<>();

        // 지급청구서
        if (fileType == InsuranceFileType.PAYMENT_CLAIM) {
            InsurancePaymentClaim existingClaim = insuranceAccessoryMapper.findPaymentClaimByDocumentId(
                insuranceDocumentId);
            if (existingClaim == null) {
                throw new CommonException(ExceptionCode.INSURANCE_PAYMENT_CLAIM_NOT_FOUND);
            }
            params.put("data", existingClaim);

        // 표준계약서
        } else if (fileType == InsuranceFileType.STANDARD_CONTRACT) {
            InsuranceStandardContract standardContract = insuranceAccessoryMapper.findStandardContract(
                insuranceDocumentId);
            if (standardContract == null) {
                throw new CommonException(ExceptionCode.INSURANCE_STANDARD_CONTRACT_NOT_FOUND);
            }
            params.put("data", standardContract);

        // 위임장
        } else if (fileType == InsuranceFileType.AUTHORIZATION) {
            InsuranceAuthorization authorization = insuranceAccessoryMapper.findAuthorization(
                insuranceDocumentId);
            if (authorization == null) {
                throw new CommonException(ExceptionCode.INSURANCE_AUTHORIZATION_NOT_FOUND);
            }
            params.put("data", authorization);

        } else {
            throw new CommonException(ExceptionCode.INSURANCE_FAULT_GENERATE_FILE_TYPE);
        }

        // PDF 생성
        byte[] bytes = generatePdf(params, fileType);
        InsuranceAccessoryFile resultFile = fileService.uploadFile(insuranceDocumentId, fileType,
            new MockMultipartFile("file",
                DateUtils.getTodayAsYYYYMMDD() + "_" + fileType.getDescription() + ".pdf",
                "application/pdf",
                bytes), new User());

        // 문서 엔티티에 file 정보 추가
        LocalDateTime now = LocalDateTime.now();
        if (fileType == InsuranceFileType.PAYMENT_CLAIM) {
            InsurancePaymentClaim entity = (InsurancePaymentClaim) params.get("data");
            entity.setFileKey(resultFile.getFileKey());
            entity.setFileUrl(resultFile.getFileUrl());
            entity.setFileOrgName(resultFile.getFileOrgName());
            entity.setFileUpdatedAt(now);
            insuranceAccessoryMapper.updatePaymentClaim(entity);
        } else if (fileType == InsuranceFileType.STANDARD_CONTRACT) {
            InsuranceStandardContract entity = (InsuranceStandardContract) params.get("data");
            entity.setFileKey(resultFile.getFileKey());
            entity.setFileUrl(resultFile.getFileUrl());
            entity.setFileOrgName(resultFile.getFileOrgName());
            entity.setFileUpdatedAt(now);
            insuranceAccessoryMapper.updateStandardContract(entity);
        } else {
            InsuranceAuthorization entity = (InsuranceAuthorization) params.get("data");
            entity.setFileKey(resultFile.getFileKey());
            entity.setFileUrl(resultFile.getFileUrl());
            entity.setFileOrgName(resultFile.getFileOrgName());
            entity.setFileUpdatedAt(now);
            insuranceAccessoryMapper.updateAuthorization(entity);
        }

        return InsuranceAccessoryDocumentRes.builder()
            .insuranceDocumentId(insuranceDocumentId)
            .insuranceDeviceFileId(resultFile.getInsuranceAccessoryFileId())
            .fileKey(resultFile.getFileKey())
            .fileUrl(resultFile.getFileUrl())
            .createdAt(resultFile.getCreatedAt())
            .updatedAt(resultFile.getUpdatedAt())
            .fileOrgName(resultFile.getFileOrgName())
            .build();
    }

    /**
     * JasperReports를 사용한 PDF 생성
     * TEMPLATE_MAP 기반으로 switch/case 제거
     */
    public byte[] generatePdf(Map<String, Object> params, InsuranceFileType fileType)
        throws JRException {

        List<String> templates = TEMPLATE_MAP.get(fileType);
        if (templates == null) {
            throw new CommonException(ExceptionCode.INSURANCE_FAULT_GENERATE_FILE_TYPE);
        }

        boolean firstPageOnly = FIRST_PAGE_ONLY_PARAMS.contains(fileType);

        try {
            List<JasperPrint> jasperPrints = new ArrayList<>();

            for (int i = 0; i < templates.size(); i++) {
                Map<String, Object> pageParams = (firstPageOnly && i > 0) ? null : params;
                jasperPrints.add(
                    JasperFillManager.fillReport(
                        JasperCompileManager.compileReport(
                            new ClassPathResource(templates.get(i)).getInputStream()),
                        pageParams,
                        new JRBeanCollectionDataSource(Collections.singletonList(1))));
            }

            JRPdfExporter exporter = new JRPdfExporter();
            exporter.setExporterInput(SimpleExporterInput.getInstance(jasperPrints));

            ByteArrayOutputStream stream = new ByteArrayOutputStream();
            exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(stream));
            exporter.exportReport();

            return stream.toByteArray();
        } catch (IOException | JRException e) {
            e.printStackTrace();
            throw new CommonException(ExceptionCode.INSURANCE_FAILED_GENERATE_DOCUMENT);
        }
    }
}
