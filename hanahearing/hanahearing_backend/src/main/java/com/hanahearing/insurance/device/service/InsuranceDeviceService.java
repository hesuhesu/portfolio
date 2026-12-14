package com.hanahearing.insurance.device.service;


import com.hanahearing.common.utils.DateUtils;
import com.hanahearing.common.utils.StringProcessingUtils;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.*;
import com.hanahearing.domain.enums.InsuranceDeviceFileType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.service.FranchiseService;
import com.hanahearing.insurance.controller.req.InsuranceDocumentSearchReq;
import com.hanahearing.insurance.controller.res.InsuranceDocumentSearchRes;
import com.hanahearing.insurance.device.controller.req.AuthorizationReq;
import com.hanahearing.insurance.device.controller.req.InsuranceDeviceSearchReq;
import com.hanahearing.insurance.device.controller.req.SuitableManagementClaimReq;
import com.hanahearing.insurance.device.controller.res.InsuranceDeviceDetailRes;
import com.hanahearing.insurance.device.controller.res.InsuranceDeviceDocumentRes;
import com.hanahearing.insurance.device.controller.res.InsuranceDeviceSearchRes;
import com.hanahearing.insurance.device.dto.InsuranceDeviceDetailDTO;
import com.hanahearing.insurance.device.mapper.InsuranceDeviceMapper;
import com.hanahearing.insurance.service.InsuranceDocumentService;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.product.service.ProductService;
import com.hanahearing.sale.service.SaleService;
import com.hanahearing.user.mapper.UserMapper;
import com.hanahearing.user.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.JRException;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class InsuranceDeviceService {

    private final InsuranceDeviceMapper insuranceDeviceMapper;
    private final InsuranceDocumentService insuranceDocumentService;
    private final SaleService saleService;
    private final ProductService productService;
    private final FranchiseService franchiseService;
    private final CustomerService customerService;
    private final OrdersMapper ordersMapper;
    private final UserMapper userMapper;
    private final UserService userService;

    // 리팩토링으로 분리된 서비스
    private final InsuranceDeviceFileService fileService;
    private final InsuranceDevicePdfService pdfService;
    private final InsuranceDeviceDocumentCleaner documentCleaner;

    // ===== degree → FileType 매핑 헬퍼 =====

    private record DegreeFileTypes(
        InsuranceDeviceFileType claimType,
        InsuranceDeviceFileType signType,
        InsuranceDeviceFileType claimantSignType
    ) {}

    private DegreeFileTypes resolveFileTypes(Integer degree) {
        return switch (degree == null ? 1 : degree) {
            case 1 -> new DegreeFileTypes(
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SIGN,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN);
            case 2 -> new DegreeFileTypes(
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND_SIGN,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_SECOND);
            case 3 -> new DegreeFileTypes(
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD_SIGN,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_THIRD);
            case 4 -> new DegreeFileTypes(
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH_SIGN,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_FOURTH);
            default -> throw new CommonException(
                ExceptionCode.INSURANCE_SUITABLE_MANAGEMENT_CLAIM_FAULT_DEGREE);
        };
    }

    private InsuranceSuitableManagementClaimBase findClaimByDegree(Long docId, Integer degree) {
        return switch (degree == null ? 1 : degree) {
            case 1 -> insuranceDeviceMapper.findSuitableManagementClaimByDocumentId(docId);
            case 2 -> insuranceDeviceMapper.findSuitableManagementClaimSecondByDocumentId(docId);
            case 3 -> insuranceDeviceMapper.findSuitableManagementClaimThirdByDocumentId(docId);
            case 4 -> insuranceDeviceMapper.findSuitableManagementClaimFourthByDocumentId(docId);
            default -> throw new CommonException(
                ExceptionCode.INSURANCE_SUITABLE_MANAGEMENT_CLAIM_FAULT_DEGREE);
        };
    }

    private void updateClaimByDegree(InsuranceSuitableManagementClaimBase claim, Integer degree) {
        int result = switch (degree == null ? 1 : degree) {
            case 1 -> insuranceDeviceMapper.updateSuitableManagementClaim(
                (InsuranceSuitableManagementClaim) claim);
            case 2 -> insuranceDeviceMapper.updateSuitableManagementClaimSecond(
                (InsuranceSuitableManagementClaimSecond) claim);
            case 3 -> insuranceDeviceMapper.updateSuitableManagementClaimThird(
                (InsuranceSuitableManagementClaimThird) claim);
            case 4 -> insuranceDeviceMapper.updateSuitableManagementClaimFourth(
                (InsuranceSuitableManagementClaimFourth) claim);
            default -> throw new CommonException(
                ExceptionCode.INSURANCE_SUITABLE_MANAGEMENT_CLAIM_FAULT_DEGREE);
        };
        if (result < 1) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }
    }

    private void updateFileInfoOnEntity(InsuranceSuitableManagementClaimBase entity, InsuranceDeviceFile file) {
        if (!StringProcessingUtils.isBlankOrNull(file.getFileUrl())) entity.setFileUrl(file.getFileUrl());
        if (!StringProcessingUtils.isBlankOrNull(file.getFileOrgName())) entity.setFileOrgName(file.getFileOrgName());
        if (!StringProcessingUtils.isBlankOrNull(file.getFileKey())) entity.setFileKey(file.getFileKey());
        if (file.getUpdatedAt() != null) entity.setFileUpdatedAt(LocalDateTime.now());
    }

    private InsuranceDeviceFile generateAndReplaceDocument(
            Long insuranceDocumentId, InsuranceDeviceFileType fileType,
            Map<String, Object> params) throws JRException {
        byte[] bytes = pdfService.generatePdf(params, fileType);
        return fileService.replaceFile(insuranceDocumentId, fileType,
            new MockMultipartFile("file",
                DateUtils.getTodayAsYYYYMMDD() + "_" + fileType.getDescription() + ".pdf",
                "application/pdf", bytes), new User());
    }

    private InsuranceDeviceDocumentRes buildDocumentResponse(Long insuranceDocumentId, InsuranceDeviceFile file) {
        return InsuranceDeviceDocumentRes.builder()
            .insuranceDocumentId(insuranceDocumentId)
            .insuranceDeviceFileId(file.getInsuranceDeviceFileId())
            .fileKey(file.getFileKey())
            .fileUrl(file.getFileUrl())
            .createdAt(file.getCreatedAt())
            .updatedAt(file.getUpdatedAt())
            .fileOrgName(file.getFileOrgName())
            .build();
    }

    // ===== Public 메서드 =====

    /**
     * 보조기기 급여지급 청구 목록 검색
     */
    @Transactional(readOnly = true)
    public InsuranceDeviceSearchRes searchInsuranceDevices(InsuranceDeviceSearchReq req) {
        // InsuranceDocumentService를 사용하여 데이터 조회
        InsuranceDocumentSearchReq searchReq = InsuranceDocumentSearchReq.builder()
            .franchiseId(req.getFranchiseId())
            .manufacturerId(req.getManufacturerId())
            .productId(req.getProductId())
            .page(req.getPage())
            .size(req.getSize())
            .sortBy(req.getSortBy())
            .sortDir(req.getSortDir())
            .build();

        InsuranceDocumentSearchRes result = insuranceDocumentService.searchInsuranceDocuments(searchReq);

        // InsuranceDocumentSearchRes를 InsuranceDeviceSearchRes로 변환
        List<InsuranceDeviceSearchRes.Data> dataList = result.getList().stream()
                .map(InsuranceDeviceSearchRes.Data::convertToDeviceData)
                .collect(Collectors.toList());

        return new InsuranceDeviceSearchRes(dataList, (long) result.getTotalCount());
    }

    @Transactional
    public InsuranceDeviceDetailRes getInsuranceDeviceSaleDetail(Long insuranceDocumentId, User user) {
        InsuranceDeviceDetailDTO res = insuranceDeviceMapper.getDetail(insuranceDocumentId);

        if (res == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        // Null 체크 및 안전한 처리
        if (res.getCustomerId() == null || res.getProductId() == null ||
            res.getFranchiseId() == null || res.getSaleId() == null) {
            throw new CommonException(ExceptionCode.INVALID_FORM);
        }

        // 사용자 서명 파일 조회 (대표계정이 아니면 해당 가맹점 활성 계정 서명으로 대체)
        UserFile userSign = null;
        if (user != null && user.getUserId() != null) {
            Long signUserId = userService.resolveSignUserIdForFranchise(user, res.getFranchiseId().longValue());
            userSign = userMapper.selectUserFilesByType(signUserId, "1");
        }

        var customer = customerService.getCustomerDetail(res.getCustomerId());
        var product = productService.getProductDetailInfo(res.getProductId());
        var franchise = franchiseService.getFranchiseDetail(res.getFranchiseId().intValue());
        var sale = saleService.getSaleDetail(res.getSaleId());

        // 서비스 호출 결과 null 체크
        if (customer == null || product == null || franchise == null || sale == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        // Sale ID로 OrdersItem 조회 (보험 청구서의 earSide 정보를 위해)
        OrdersItem ordersItem = null;
        try {
            ordersItem = ordersMapper.getOrdersItemBySaleId(res.getSaleId());
        } catch (Exception e) {
            log.warn("OrdersItem 조회 실패 - saleId: {}, error: {}", res.getSaleId(), e.getMessage());
        }

        // 추가 데이터 수집 for complete form mapping
        BankCode franchiseBankCode = null;
        try {
            franchiseBankCode = franchiseService.getFranchiseBankCode(franchise.getFranchiseId());
        } catch (Exception e) {
            log.warn("FranchiseBankCode 조회 실패 - franchiseId: {}, error: {}", franchise.getFranchiseId(), e.getMessage());
        }

        // 제조업체 사업자번호 조회 (추후 확장 시를 위해 기본값 설정)
        String manufacturerBusinessNumber = "";

        // 실제 데이터에서 금액 정보 가져오기 (null 체크 포함)
        String personalPayment = res.getMyCharge() != null ?
            res.getMyCharge().toString() : "0";
        String serviceAmount = res.getPrice() != null ?
            res.getPrice().toString() : "0";
        String claimAmount = res.getDelegateAmount() != null ?
            res.getDelegateAmount().toString() : "0";

        if (res.getSuitableManagementClaim() == null || res.getSuitableManagementClaim().getInsuranceDocumentId() == null) {
            res.setInsuranceSuitableManagementClaim(customer, product, sale, franchise, ordersItem,
                franchiseBankCode, manufacturerBusinessNumber, personalPayment, serviceAmount, claimAmount, userSign);
            insuranceDeviceMapper.insertSuitableManagementClaim(res.getSuitableManagementClaim());
            log.info("적합관리급여청구서 1차 정보 삽입 완료 - insuranceDocumentId: {}, claimId: {}",
                insuranceDocumentId, res.getSuitableManagementClaim().getInsuranceSuitableManagementClaimId());
        }

        if (res.getSuitableManagementClaimSecond() == null || res.getSuitableManagementClaimSecond().getInsuranceDocumentId() == null) {
            res.setInsuranceSuitableManagementClaimSecond(customer, product, sale, franchise, ordersItem,
                franchiseBankCode, manufacturerBusinessNumber, personalPayment, serviceAmount, claimAmount, userSign);
            insuranceDeviceMapper.insertSuitableManagementClaimSecond(res.getSuitableManagementClaimSecond());
            log.info("적합관리급여청구서 2차 정보 삽입 완료 - insuranceDocumentId: {}, claimSecondId: {}",
                insuranceDocumentId, res.getSuitableManagementClaimSecond().getInsuranceSuitableManagementClaimSecondId());
        }

        if (res.getSuitableManagementClaimThird() == null || res.getSuitableManagementClaimThird().getInsuranceDocumentId() == null) {
            res.setInsuranceSuitableManagementClaimThird(customer, product, sale, franchise, ordersItem,
                franchiseBankCode, manufacturerBusinessNumber, personalPayment, serviceAmount, claimAmount, userSign);
            insuranceDeviceMapper.insertSuitableManagementClaimThird(res.getSuitableManagementClaimThird());
            log.info("적합관리급여청구서 3차 정보 삽입 완료 - insuranceDocumentId: {}, claimThirdId: {}",
                insuranceDocumentId, res.getSuitableManagementClaimThird().getInsuranceSuitableManagementClaimThirdId());
        }

        if (res.getSuitableManagementClaimFourth() == null || res.getSuitableManagementClaimFourth().getInsuranceDocumentId() == null) {
            res.setInsuranceSuitableManagementClaimFourth(customer, product, sale, franchise, ordersItem,
                franchiseBankCode, manufacturerBusinessNumber, personalPayment, serviceAmount, claimAmount, userSign);
            insuranceDeviceMapper.insertSuitableManagementClaimFourth(res.getSuitableManagementClaimFourth());
            log.info("적합관리급여청구서 4차 정보 삽입 완료 - insuranceDocumentId: {}, claimFourthId: {}",
                insuranceDocumentId, res.getSuitableManagementClaimFourth().getInsuranceSuitableManagementClaimFourthId());
        }

        // 위임장(Authorization) 자동 생성 - SuitableManagementClaim과 동일한 패턴
        if (res.getAuthorization() == null) {
            res.setInsuranceDeviceAuthorization(customer, product, sale, franchise);
            insuranceDeviceMapper.insertAuthorization(res.getAuthorization());
            log.info("위임장 정보 삽입 완료 - insuranceDocumentId: {}, authorizationId: {}",
                insuranceDocumentId, res.getAuthorization().getInsuranceDeviceAuthorizationId());
        }

        // delegateSign2: 조회된 데이터에 항상 D모드 서명 설정 (M→D 전환 시 프론트에서 사용)
        setDelegateSign2(res.getSuitableManagementClaim(), franchise, userSign);
        setDelegateSign2(res.getSuitableManagementClaimSecond(), franchise, userSign);
        setDelegateSign2(res.getSuitableManagementClaimThird(), franchise, userSign);
        setDelegateSign2(res.getSuitableManagementClaimFourth(), franchise, userSign);

        populateAppendModeFileLists(res);

        return InsuranceDeviceDetailRes.fromDto(res);
    }

    /** append 탭 파일 타입별 insurance_device_file 전체 목록을 상세 DTO에 붙인다. */
    private void populateAppendModeFileLists(InsuranceDeviceDetailDTO dto) {
        Long docId = dto.getInsuranceDocumentId();
        dto.setHearingTestFiles(mapEntityFilesToDtoFileInfos(
            insuranceDeviceMapper.findFilesByTypeAndDocumentId(docId, InsuranceDeviceFileType.HEARING_TEST)));
        dto.setFittingReportFiles(mapEntityFilesToDtoFileInfos(
            insuranceDeviceMapper.findFilesByTypeAndDocumentId(docId, InsuranceDeviceFileType.FITTING_REPORT)));
        dto.setPaymentReceiptFiles(mapEntityFilesToDtoFileInfos(
            insuranceDeviceMapper.findFilesByTypeAndDocumentId(docId, InsuranceDeviceFileType.PAYMENT_RECEIPT)));
        dto.setTaxInvoiceFiles(mapEntityFilesToDtoFileInfos(
            insuranceDeviceMapper.findFilesByTypeAndDocumentId(docId, InsuranceDeviceFileType.TAX_INVOICE)));
        dto.setIdentificationFiles(mapEntityFilesToDtoFileInfos(
            insuranceDeviceMapper.findFilesByTypeAndDocumentId(docId, InsuranceDeviceFileType.IDENTIFICATION)));
        dto.setOtherDocumentsFiles(mapEntityFilesToDtoFileInfos(
            insuranceDeviceMapper.findFilesByTypeAndDocumentId(docId, InsuranceDeviceFileType.OTHER_DOCUMENTS)));
    }

    private List<InsuranceDeviceDetailDTO.FileInfo> mapEntityFilesToDtoFileInfos(List<InsuranceDeviceFile> files) {
        if (files == null || files.isEmpty()) {
            return List.of();
        }
        return files.stream()
            .map(f -> InsuranceDeviceDetailDTO.FileInfo.builder()
                .insuranceDeviceFileId(f.getInsuranceDeviceFileId())
                .fileKey(f.getFileKey())
                .fileUrl(f.getFileUrl())
                .fileOrgName(f.getFileOrgName())
                .createdAt(f.getCreatedAt())
                .updatedAt(f.getUpdatedAt())
                .build())
            .toList();
    }

    /**
     * 보험 파일 업로드
     */
    @Transactional
    public InsuranceDeviceFile uploadFile(Long insuranceDocumentId, InsuranceDeviceFileType fileType,
        MultipartFile file, User user) {
        return fileService.uploadFile(insuranceDocumentId, fileType, file, user);
    }

    /**
     * 보험 파일 다건 업로드
     */
    @Transactional
    public List<InsuranceDeviceFile> uploadFiles(Long insuranceDocumentId,
        InsuranceDeviceFileType fileType, List<MultipartFile> files, User user) {
        return fileService.uploadFiles(insuranceDocumentId, fileType, files, user);
    }

    /**
     * 보험 파일 교체
     */
    @Transactional
    public InsuranceDeviceFile replaceFile(Long insuranceDocumentId, InsuranceDeviceFileType fileType,
        MultipartFile file, User user) {
        return fileService.replaceFile(insuranceDocumentId, fileType, file, user);
    }

    /**
     * 보험 파일 삭제
     *
     * @param fileKey 기타서류 등 다건 타입에서 특정 건만 삭제할 때 전달
     */
    @Transactional
    public void deleteFile(Long insuranceDocumentId, InsuranceDeviceFileType fileType, String fileKey,
        User user) {
        log.info("파일 삭제 시작 - insuranceDocumentId: {}, fileType: {}", insuranceDocumentId,
            fileType);

        InsuranceDeviceFile existingFile = null;
        if (fileKey != null && !fileKey.isBlank()) {
            List<InsuranceDeviceFile> files = insuranceDeviceMapper.findFilesByTypeAndDocumentId(
                insuranceDocumentId, fileType);
            existingFile = files.stream()
                .filter(f -> fileKey.equals(f.getFileKey()))
                .findFirst()
                .orElse(null);
        } else {
            existingFile = insuranceDeviceMapper.findFileByTypeAndDocumentId(
                insuranceDocumentId, fileType);
        }

        if (existingFile == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        try {
            com.hanahearing.filemanagement.manager.CommonFileManager.deleteFile(
                existingFile.getFileKey(), existingFile.getFileOrgName(),
                existingFile.getFileUrl());
            log.info("물리적 파일 삭제 완료 - fileKey: {}", existingFile.getFileKey());
        } catch (Exception e) {
            log.warn("물리적 파일 삭제 실패 - fileKey: {}, error: {}", existingFile.getFileKey(),
                e.getMessage());
        }

        if (fileKey != null && !fileKey.isBlank()) {
            insuranceDeviceMapper.deleteFileByTypeAndFileKey(insuranceDocumentId, fileType, fileKey);
        } else {
            insuranceDeviceMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId, fileType);
        }

        // 급여청구서/위임장 파일 삭제 시: 관련 서명 파일 + DB 테이블 레코드 함께 삭제
        // 다음 상세조회 시 null 감지 → 최신 데이터로 자동 재생성
        if ((fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH
            || fileType == InsuranceDeviceFileType.AUTHORIZATION)
            && (fileKey == null || fileKey.isBlank())) {
            deleteRelatedSignFiles(insuranceDocumentId, fileType);
            deleteClaimOrAuthorizationRecord(insuranceDocumentId, fileType);
        }

        log.info("파일 삭제 완료 - insuranceDocumentId: {}, fileType: {}", insuranceDocumentId,
            fileType);
    }

    /**
     * 위임장 정보 업데이트
     */
    @Transactional
    public InsuranceDeviceDocumentRes updateAuthorization(Long insuranceDocumentId, AuthorizationReq req, User user)
        throws JRException {
        log.info("위임장 업데이트 시작 - insuranceDocumentId: {}", insuranceDocumentId);

        // 1. InsuranceDocument 존재 확인
        InsuranceDocument device = insuranceDeviceMapper.findById(insuranceDocumentId);
        if (device == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        // 2. 기존 Authorization 조회 또는 생성
        InsuranceDeviceAuthorization authorization = insuranceDeviceMapper.findAuthorization(insuranceDocumentId);
        if (authorization == null) {
            // 새로 생성
            authorization = new InsuranceDeviceAuthorization();
            authorization.setInsuranceDocumentId(insuranceDocumentId);
            authorization.setCreatedAt(LocalDateTime.now());
        }

        // 3. 요청 데이터 매핑
        req.mapRequestToEntity(authorization);
        authorization.setUpdatedAt(LocalDateTime.now());

        // 4. 서명 이미지 로드 + PDF 생성
        Map<String, Object> params = new HashMap<>();
        final InsuranceDeviceAuthorization auth = authorization;
        pdfService.loadSignImage(insuranceDocumentId, InsuranceDeviceFileType.AUTHORIZATION_SIGN, params, "sign",
            signFile -> {
                auth.setSignFileKey(signFile.getFileKey());
                auth.setSignFileOrgName(signFile.getFileOrgName());
                auth.setSignFileUrl(signFile.getFileUrl());
                auth.setSignUpdatedAt(signFile.getUpdatedAt());
            });

        params.put("data", authorization.toInsuranceAuthorization());

        byte[] bytes = pdfService.generatePdf(params, InsuranceDeviceFileType.AUTHORIZATION);

        // 5. PDF 파일 저장
        InsuranceDeviceFile file = fileService.replaceFile(insuranceDocumentId,
            InsuranceDeviceFileType.AUTHORIZATION,
            new MockMultipartFile("file",
                DateUtils.getTodayAsYYYYMMDD() + "_"
                    + InsuranceDeviceFileType.AUTHORIZATION.getDescription()
                    + ".pdf", "application/pdf", bytes), new User());

        // 6. 파일 정보 업데이트
        if (!StringProcessingUtils.isBlankOrNull(file.getFileUrl())) {
            authorization.setFileUrl(file.getFileUrl());
        }
        if (!StringProcessingUtils.isBlankOrNull(file.getFileOrgName())) {
            authorization.setFileOrgName(file.getFileOrgName());
        }
        if (!StringProcessingUtils.isBlankOrNull(file.getFileKey())) {
            authorization.setFileKey(file.getFileKey());
        }
        if (file.getUpdatedAt() != null) {
            authorization.setFileUpdatedAt(file.getUpdatedAt());
        }

        // 7. DB 저장/업데이트
        if (authorization.getInsuranceDeviceAuthorizationId() == null) {
            insuranceDeviceMapper.insertAuthorization(authorization);
            log.info("새 위임장 생성 완료 - authorizationId: {}",
                authorization.getInsuranceDeviceAuthorizationId());
        } else {
            int result = insuranceDeviceMapper.updateAuthorization(authorization);
            if (result < 1) {
                throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
            }
            log.info("기존 위임장 업데이트 완료 - authorizationId: {}",
                authorization.getInsuranceDeviceAuthorizationId());
        }

        return buildDocumentResponse(insuranceDocumentId, file);
    }

    /**
     * 적합관리급여청구서 정보 업데이트
     */
    @Transactional
    public InsuranceDeviceDocumentRes updateSuitableManagementClaim(Long insuranceDocumentId, SuitableManagementClaimReq req, User user)
        throws JRException {
        Integer degree = req.getDegree();
        DegreeFileTypes ft = resolveFileTypes(degree);

        log.info("적합관리급여청구서 {}차 업데이트 시작 - insuranceDocumentId: {}", degree == null ? "1" : degree,
            insuranceDocumentId);

        // 1. InsuranceDocument 존재 확인
        InsuranceDocument device = insuranceDeviceMapper.findById(insuranceDocumentId);
        if (device == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        // 2. 기존 청구서 조회
        InsuranceSuitableManagementClaimBase existingClaim = findClaimByDegree(insuranceDocumentId, degree);
        if (existingClaim == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        // 3. 요청 데이터 매핑
        req.mapRequestToEntity(existingClaim);
        existingClaim.setUpdatedAt(LocalDateTime.now());

        // 4. Franchise 조회 (서명용)
        Franchise franchise = null;
        if (device.getFranchiseId() != null) {
            franchise = franchiseService.getFranchiseDetail(device.getFranchiseId().intValue());
        }

        // 5. 서명 + PDF 파라미터 구성
        Map<String, Object> params = new HashMap<>();
        params.put("data", existingClaim);
        pdfService.loadAndSetSignatures(insuranceDocumentId, existingClaim,
            ft.signType(), ft.claimantSignType(), franchise, user, params);

        // 6. PDF 파일 생성 + 저장
        InsuranceDeviceFile file = generateAndReplaceDocument(insuranceDocumentId, ft.claimType(), params);

        // 7. 파일 정보 반영 + DB 업데이트
        updateFileInfoOnEntity(existingClaim, file);
        updateClaimByDegree(existingClaim, degree);

        return buildDocumentResponse(insuranceDocumentId, file);
    }

    /**
     * 보청기 장치 급여 지급 청구 문서 생성 (적합관리급여청구서, 위임장)
     */
    @Transactional
    public InsuranceDeviceDocumentRes generateDocumentFile(Long insuranceDocumentId,
        InsuranceDeviceFileType fileType, User user) throws JRException {
        return pdfService.generateDocumentFile(insuranceDocumentId, fileType, user);
    }

    @Transactional
    public void saveSign(Long insuranceDocumentId, InsuranceDeviceFileType fileType,
        MultipartFile sign, User user) throws JRException {

        InsuranceDocument foundInsuranceDevice = insuranceDeviceMapper.findById(
            insuranceDocumentId);
        if (foundInsuranceDevice == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        // 서명 파일 저장
        InsuranceDeviceFile newFile = replaceFile(insuranceDocumentId, fileType, sign, user);

        if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SIGN
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND_SIGN
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD_SIGN
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH_SIGN) {
            // 적합관리급여청구서 - 빈 Request 객체로 기존 update 메서드 호출
            SuitableManagementClaimReq req = new SuitableManagementClaimReq();

            // fileType에 따라 degree 설정
            if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SIGN) {
                req.setDegree(1);
            } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND_SIGN) {
                req.setDegree(2);
            } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD_SIGN) {
                req.setDegree(3);
            } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH_SIGN) {
                req.setDegree(4);
            }

            updateSuitableManagementClaim(insuranceDocumentId, req, user);
        } else if (fileType == InsuranceDeviceFileType.AUTHORIZATION_SIGN) {
            // 위임장 - 빈 Request 객체로 기존 update 메서드 호출
            updateAuthorization(insuranceDocumentId, new AuthorizationReq(), new User());
        } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_SECOND
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_THIRD
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_FOURTH) {
            // 본인청구 (인) 서명 - delegate:M 업데이트
            SuitableManagementClaimReq req = new SuitableManagementClaimReq();
            req.setDelegate("M");

            // fileType에 따라 degree 설정
            if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN) {
                req.setDegree(1);
            } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_SECOND) {
                req.setDegree(2);
            } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_THIRD) {
                req.setDegree(3);
            } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_FOURTH) {
                req.setDegree(4);
            }

            updateSuitableManagementClaim(insuranceDocumentId, req, user);
        } else {
            throw new CommonException(ExceptionCode.INSURANCE_FAULT_SIGN_TYPE);
        }
    }

    /**
     * 급여청구서/위임장 삭제 시 관련 서명 파일(물리 + DB) 함께 삭제
     */
    private void deleteRelatedSignFiles(Long insuranceDocumentId, InsuranceDeviceFileType fileType) {
        List<InsuranceDeviceFileType> signTypes = switch (fileType) {
            case SUITABLE_MANAGEMENT_CLAIM -> List.of(
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SIGN,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN);
            case SUITABLE_MANAGEMENT_CLAIM_SECOND -> List.of(
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND_SIGN,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_SECOND);
            case SUITABLE_MANAGEMENT_CLAIM_THIRD -> List.of(
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD_SIGN,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_THIRD);
            case SUITABLE_MANAGEMENT_CLAIM_FOURTH -> List.of(
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH_SIGN,
                InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_FOURTH);
            case AUTHORIZATION -> List.of(InsuranceDeviceFileType.AUTHORIZATION_SIGN);
            default -> List.of();
        };

        for (InsuranceDeviceFileType signType : signTypes) {
            InsuranceDeviceFile signFile = insuranceDeviceMapper.findFileByTypeAndDocumentId(
                insuranceDocumentId, signType);
            if (signFile != null) {
                try {
                    com.hanahearing.filemanagement.manager.CommonFileManager.deleteFile(
                        signFile.getFileKey(), signFile.getFileOrgName(), signFile.getFileUrl());
                } catch (Exception e) {
                    log.warn("서명 물리 파일 삭제 실패 - fileType: {}, error: {}", signType, e.getMessage());
                }
                insuranceDeviceMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId, signType);
            }
        }
    }

    /**
     * 급여청구서/위임장 DB 테이블 레코드 삭제
     */
    private void deleteClaimOrAuthorizationRecord(Long insuranceDocumentId, InsuranceDeviceFileType fileType) {
        switch (fileType) {
            case SUITABLE_MANAGEMENT_CLAIM ->
                insuranceDeviceMapper.deleteSuitableManagementClaimByDocumentId(insuranceDocumentId);
            case SUITABLE_MANAGEMENT_CLAIM_SECOND ->
                insuranceDeviceMapper.deleteSuitableManagementClaimSecondByDocumentId(insuranceDocumentId);
            case SUITABLE_MANAGEMENT_CLAIM_THIRD ->
                insuranceDeviceMapper.deleteSuitableManagementClaimThirdByDocumentId(insuranceDocumentId);
            case SUITABLE_MANAGEMENT_CLAIM_FOURTH ->
                insuranceDeviceMapper.deleteSuitableManagementClaimFourthByDocumentId(insuranceDocumentId);
            case AUTHORIZATION ->
                insuranceDeviceMapper.deleteAuthorizationByDocumentId(insuranceDocumentId);
            default -> {}
        }
        log.info("DB 레코드 삭제 완료 - insuranceDocumentId: {}, fileType: {}", insuranceDocumentId, fileType);
    }

    private void setDelegateSign2(InsuranceSuitableManagementClaimBase claim, Franchise franchise, UserFile userSign) {
        if (claim == null) return;
        if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
            claim.setDelegateSignFileKey2("ceo_stamp");
            claim.setDelegateSignFileUrl2("insurance_device/");
        } else if (userSign != null) {
            claim.setDelegateSignFileKey2(userSign.getFileKey());
            claim.setDelegateSignFileUrl2(userSign.getFileUrl());
        } else {
            claim.setDelegateSignFileKey2("");
            claim.setDelegateSignFileUrl2("");
        }
    }
}
