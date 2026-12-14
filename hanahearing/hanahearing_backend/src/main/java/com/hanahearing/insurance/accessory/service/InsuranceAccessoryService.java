package com.hanahearing.insurance.accessory.service;

import com.hanahearing.common.utils.DateUtils;
import com.hanahearing.common.utils.StringProcessingUtils;
import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.*;
import com.hanahearing.domain.enums.InsuranceFileType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.filemanagement.manager.CommonFileManager;
import com.hanahearing.franchise.service.FranchiseService;
import com.hanahearing.insurance.accessory.controller.req.AuthorizationReq;
import com.hanahearing.insurance.accessory.controller.req.InsuranceAccessorySearchReq;
import com.hanahearing.insurance.accessory.controller.req.PaymentClaimReq;
import com.hanahearing.insurance.accessory.controller.req.StandardContractReq;
import com.hanahearing.insurance.accessory.controller.res.InsuranceAccessoryDetailRes;
import com.hanahearing.insurance.accessory.controller.res.InsuranceAccessoryDocumentRes;
import com.hanahearing.insurance.accessory.controller.res.InsuranceAccessorySearchRes;
import com.hanahearing.insurance.accessory.mapper.InsuranceAccessoryMapper;
import com.hanahearing.insurance.controller.req.InsuranceDocumentSearchReq;
import com.hanahearing.insurance.controller.res.InsuranceDocumentSearchRes;
import com.hanahearing.insurance.mapper.InsuranceDocumentPrintLogMapper;
import com.hanahearing.insurance.service.InsuranceDocumentService;
import com.hanahearing.product.dto.response.ProductDetailResponse;
import com.hanahearing.product.service.ProductService;
import com.hanahearing.sale.dto.model.SaleDetailItemData;
import com.hanahearing.sale.dto.response.GetSaleDetailRes;
import com.hanahearing.sale.service.SaleService;
import com.hanahearing.user.mapper.UserMapper;
import com.hanahearing.user.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.JRException;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.awt.*;
import javax.imageio.ImageIO;
import java.time.LocalDateTime;
import java.util.*;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class InsuranceAccessoryService {

    private final InsuranceAccessoryMapper insuranceAccessoryMapper;
    private final InsuranceDocumentPrintLogMapper documentPrintLogMapper;
    private final InsuranceDocumentService insuranceDocumentService;
    private final InsuranceAccessoryFileService fileService;
    private final InsuranceAccessoryPdfService pdfService;
    private final InsuranceDocumentCleaner documentCleaner;
    private final SaleService saleService;
    private final ProductService productService;
    private final FranchiseService franchiseService;
    private final CustomerService customerService;
    private final UserMapper userMapper;
    private final UserService userService;

    /**
     * 보조기기 급여지급 청구 목록 검색
     */
    @Transactional(readOnly = true)
    public InsuranceAccessorySearchRes searchInsuranceAccessories(InsuranceAccessorySearchReq req) {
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

        // InsuranceDocumentSearchRes를 InsuranceAccessorySearchRes로 변환
        List<InsuranceAccessorySearchRes.Data> dataList = result.getList().stream()
                .map(InsuranceAccessorySearchRes.Data::convertToAccessoryData)
                .collect(Collectors.toList());

        return new InsuranceAccessorySearchRes(dataList, (long) result.getTotalCount());
    }

    @Transactional
    public InsuranceAccessoryDetailRes getInsuranceAccessorySaleDetail(Long insuranceDocumentId, User user) {
        InsuranceAccessoryDetailRes res = insuranceAccessoryMapper.getDetail(insuranceDocumentId);

        if (res == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        var ctx = loadDocumentContext(res);
        var customer = ctx.customer;
        var product = ctx.product;
        var franchise = ctx.franchise;
        var sale = ctx.sale;

        if (res.getPaymentClaim() == null) {
            res.setInsurancePaymentClaim(customer, product, sale, franchise);
            insuranceAccessoryMapper.insertPaymentClaim(res.getPaymentClaim());
            log.info("급여지급청구서 정보 삽입 완료 - insuranceDocumentId: {}, claimId: {}",
                insuranceDocumentId, res.getPaymentClaim());
        }

        if (res.getStandardContract() == null) {
            Map<String, ProductDetailResponse> products = new HashMap<>();
            for (SaleDetailItemData data : sale.getItemDataList()) {
                products.put(data.getSide(),
                    data.getProductId() != product.getProductDetailData().getProductId()
                        ? productService.getProductDetailInfo(data.getProductId()) : product);
            }
            res.setInsuranceStandardContract(customer, products, sale, franchise);
            insuranceAccessoryMapper.insertStandardContract(res.getStandardContract());
        }

        // form2(판매자 서명): 직영점(hh)이면 ceo_stamp.png, 아니면 활성 계정 서명 (대표계정이 아니면 활성 계정 서명으로 대체)
        if (res.getStandardContract() != null) {
            if (franchise.getFranchiseCode() != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
                res.getStandardContract().setForm2SignFileKey("ceo_stamp");
                res.getStandardContract().setForm2SignFileUrl("insurance_accessory/");
                res.getStandardContract().setForm2SignFileOrgName("ceo_stamp.png");
            } else if (user != null && user.getUserId() != null) {
                Long signUserId = userService.resolveSignUserIdForFranchise(user, res.getFranchiseId());
                UserFile userSign = userMapper.selectUserFilesByType(signUserId, "1");
                if (userSign != null) {
                    res.getStandardContract().setForm2SignFileKey(userSign.getFileKey());
                    res.getStandardContract().setForm2SignFileUrl(userSign.getFileUrl());
                    res.getStandardContract().setForm2SignFileOrgName(userSign.getFileOrgname());
                }
            }
        }

        if (res.getAuthorization() == null) {
            res.setInsuranceAuthorization(customer, sale, franchise);
            insuranceAccessoryMapper.insertAuthorization(res.getAuthorization());
        }

        // 다건 업로드 지원을 위해 파일 타입별 목록을 함께 내려준다.
        populateFileLists(insuranceDocumentId, res);

        return res;
    }

    /**
     * 지급청구서, 표준계약서, 위임장 파일 삭제 시 데이터 초기화 로직 분리
     */
    @Transactional
    protected void initDocumentData(Long insuranceDocumentId, InsuranceFileType fileType) {
        InsuranceAccessoryDetailRes res = insuranceAccessoryMapper.getDetail(insuranceDocumentId);

        if (res == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        var ctx = loadDocumentContext(res);
        var customer = ctx.customer;
        var product = ctx.product;
        var franchise = ctx.franchise;
        var sale = ctx.sale;

        switch(fileType) {
            case InsuranceFileType.PAYMENT_CLAIM :
                log.info("급여지급청구서 데이터 초기화 시작 - insuranceDocumentId: {}, claimId: {}",
                    insuranceDocumentId, res.getPaymentClaim());
                res.setInsurancePaymentClaim(customer, product, sale, franchise);
                insuranceAccessoryMapper.insertPaymentClaim(res.getPaymentClaim());

                log.info("급여지급청구서 정보 초기화 완료 - insuranceDocumentId: {}, claimId: {}",
                    insuranceDocumentId, res.getPaymentClaim());
                break;

            case InsuranceFileType.STANDARD_CONTRACT:
                log.info("표준계약서 데이터 초기화 시작 - insuranceDocumentId: {}, claimId: {}",
                    insuranceDocumentId, res.getPaymentClaim());

                Map<String, ProductDetailResponse> products = new HashMap<>();
                for (SaleDetailItemData data : sale.getItemDataList()) {
                    products.put(data.getSide(),
                        data.getProductId() != product.getProductDetailData().getProductId()
                            ? productService.getProductDetailInfo(data.getProductId()) : product);
                }
                res.setInsuranceStandardContract(customer, products, sale, franchise);
                insuranceAccessoryMapper.insertStandardContract(res.getStandardContract());

                log.info("표준계약서 정보 초기화 완료 - insuranceDocumentId: {}, claimId: {}",
                    insuranceDocumentId, res.getPaymentClaim());
                break;
            case InsuranceFileType.AUTHORIZATION:
                log.info("위임장 데이터 초기화 시작 - insuranceDocumentId: {}, claimId: {}",
                    insuranceDocumentId, res.getPaymentClaim());

                res.setInsuranceAuthorization(customer, sale, franchise);
                insuranceAccessoryMapper.insertAuthorization(res.getAuthorization());

                log.info("위임장 정보 초기화 완료 - insuranceDocumentId: {}, claimId: {}",
                    insuranceDocumentId, res.getPaymentClaim());
                break;
            default:
                throw new CommonException(ExceptionCode.INSURANCE_FAULT_FILE_TYPE);
        }
    }

    /**
     * 보험 파일 업로드
     */
    @Transactional
    public List<InsuranceAccessoryFile> uploadFiles(Long insuranceDocumentId,
        InsuranceFileType fileType, List<MultipartFile> files, User user) {
        return fileService.uploadFiles(insuranceDocumentId, fileType, files, user);
    }

    /**
     * 보험 파일 교체
     */
    @Transactional
    public List<InsuranceAccessoryFile> replaceFiles(Long insuranceDocumentId,
        InsuranceFileType fileType, List<MultipartFile> files, User user) {
        return fileService.replaceFiles(insuranceDocumentId, fileType, files, user);
    }

    /**
     * 보험 파일 삭제
     */
    @Transactional
    public void deleteFile(Long insuranceDocumentId, InsuranceFileType fileType, String fileKey,
        User user) {
        log.info("파일 삭제 시작 - insuranceDocumentId: {}, fileType: {}", insuranceDocumentId,
            fileType);

        // 1. 기존 파일 조회
        InsuranceAccessoryFile existingFile = null;
        if (fileKey != null && !fileKey.isBlank()) {
            List<InsuranceAccessoryFile> files = insuranceAccessoryMapper.findFilesByTypeAndDocumentId(
                insuranceDocumentId, fileType);
            existingFile = files.stream()
                .filter(file -> fileKey.equals(file.getFileKey()))
                .findFirst()
                .orElse(null);
        } else {
            existingFile = insuranceAccessoryMapper.findFileByTypeAndDocumentId(
                insuranceDocumentId, fileType);
        }

        if (existingFile == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        // 2. 물리적 파일 삭제
        try {
            CommonFileManager.deleteFile(existingFile.getFileKey(), existingFile.getFileOrgName(),
                existingFile.getFileUrl());
            log.info("물리적 파일 삭제 완료 - fileKey: {}", existingFile.getFileKey());
        } catch (Exception e) {
            log.warn("물리적 파일 삭제 실패 - fileKey: {}, error: {}", existingFile.getFileKey(),
                e.getMessage());
            // 물리적 파일 삭제 실패해도 DB에서는 삭제 진행
        }

        // 3. DB에서 파일 정보 삭제
        if (fileKey != null && !fileKey.isBlank()) {
            insuranceAccessoryMapper.deleteFileByTypeAndFileKey(insuranceDocumentId, fileType, fileKey);
        } else {
            insuranceAccessoryMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId, fileType);
        }

        // 지급청구서, 표준계약서, 위임장의 경우 서명 파일 삭제 + 파일정보 null 처리 + 데이터 초기화
        if (fileType == InsuranceFileType.PAYMENT_CLAIM && (fileKey == null || fileKey.isBlank())) {
            setFileInfoNull(insuranceDocumentId, fileType);
            insuranceAccessoryMapper.deletePaymentClaim(insuranceDocumentId);
            initDocumentData(insuranceDocumentId, fileType);
        } else if (fileType == InsuranceFileType.STANDARD_CONTRACT && (fileKey == null || fileKey.isBlank())) {
            setFileInfoNull(insuranceDocumentId, fileType);
            insuranceAccessoryMapper.deleteStandardContract(insuranceDocumentId);
            initDocumentData(insuranceDocumentId, fileType);
        } else if (fileType == InsuranceFileType.AUTHORIZATION && (fileKey == null || fileKey.isBlank())) {
            setFileInfoNull(insuranceDocumentId, fileType);
            insuranceAccessoryMapper.deleteAuthorization(insuranceDocumentId);
            initDocumentData(insuranceDocumentId, fileType);
        }

        log.info("파일 삭제 완료 - insuranceDocumentId: {}, fileType: {}", insuranceDocumentId,
            fileType);
    }

    /**
     * 기존 호출부 호환용 단건 업로드
     */
    @Transactional
    public InsuranceAccessoryFile uploadFile(Long insuranceDocumentId, InsuranceFileType fileType,
        MultipartFile file, User user) {
        return fileService.uploadFile(insuranceDocumentId, fileType, file, user);
    }

    /**
     * 기존 호출부 호환용 단건 교체
     */
    @Transactional
    public InsuranceAccessoryFile replaceFile(Long insuranceDocumentId, InsuranceFileType fileType,
        MultipartFile file, User user) {
        return fileService.replaceFile(insuranceDocumentId, fileType, file, user);
    }

    /**
     * 지급청구서, 표준계약서, 위임장 파일 삭제 시, file_* 컬럼 데이터 null 처리 및 서명 파일 삭제
     */
    @Transactional
    public void setFileInfoNull(Long insuranceDocumentId, InsuranceFileType fileType) {
        documentCleaner.clearFileInfo(insuranceDocumentId, fileType);
    }

    /**
     * 급여지급청구서 정보 업데이트
     */
    @Transactional
    public InsuranceAccessoryDocumentRes updatePaymentClaim(Long insuranceDocumentId, PaymentClaimReq req, User user)
        throws JRException {
        log.info("급여지급청구서 업데이트 시작 - insuranceDocumentId: {}", insuranceDocumentId);
        verifyDocumentExists(insuranceDocumentId);

        InsurancePaymentClaim existingClaim = insuranceAccessoryMapper.findPaymentClaimByDocumentId(
            insuranceDocumentId);
        if (existingClaim == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        req.mapRequestToEntity(existingClaim);
        existingClaim.setUpdatedAt(LocalDateTime.now());

        Map<String, Object> params = new HashMap<>();
        params.put("data", existingClaim);

        // 청구인 서명 로드
        loadSignImage(insuranceDocumentId, InsuranceFileType.PAYMENT_CLAIM_CLAIMANT_SIGN, params, "claimantSign",
            signFile -> {
                existingClaim.setForm11SignFileKey(signFile.getFileKey());
                existingClaim.setForm11SignFileOrgName(signFile.getFileOrgName());
                existingClaim.setForm11SignFileUrl(signFile.getFileUrl());
                existingClaim.setForm11SignUpdatedAt(signFile.getUpdatedAt());
            });

        // 수급자 서명 로드
        loadSignImage(insuranceDocumentId, InsuranceFileType.PAYMENT_CLAIM_RECIPIENT_SIGN, params, "recipientSign",
            signFile -> {
                existingClaim.setSignFileKey(signFile.getFileKey());
                existingClaim.setSignFileOrgName(signFile.getFileOrgName());
                existingClaim.setSignFileUrl(signFile.getFileUrl());
                existingClaim.setSignUpdatedAt(signFile.getUpdatedAt());
            });

        InsuranceAccessoryFile file = generateAndReplaceDocument(insuranceDocumentId,
            InsuranceFileType.PAYMENT_CLAIM, params);
        copyFileInfoToEntity(file, existingClaim::setFileKey, existingClaim::setFileOrgName,
            existingClaim::setFileUrl, existingClaim::setUpdatedAt);

        int result = insuranceAccessoryMapper.updatePaymentClaim(existingClaim);
        if (result < 1) {
            throw new CommonException(ExceptionCode.INSURANCE_PAYMENT_CLAIM_FAILED_UPDATE);
        }
        log.info("기존 급여지급청구서 업데이트 완료 - claimId: {}",
            existingClaim.getInsurancePaymentClaimId());

        return buildDocumentResponse(insuranceDocumentId, file);
    }

    /**
     * 표준계약서 정보 업데이트
     */
    @Transactional
    public InsuranceAccessoryDocumentRes updateStandardContract(Long insuranceDocumentId, StandardContractReq req,
        User user) throws JRException {
        log.info("표준계약서 업데이트 시작 - insuranceDocumentId: {}", insuranceDocumentId);
        InsuranceDocument accessory = verifyDocumentExists(insuranceDocumentId);

        InsuranceStandardContract standardContract = insuranceAccessoryMapper.findStandardContract(
            insuranceDocumentId);
        if (standardContract == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        req.mapRequestToEntity(standardContract);
        standardContract.setUpdatedAt(LocalDateTime.now());

        Map<String, Object> params = new HashMap<>();
        params.put("data", standardContract);

        // form2(판매자 서명): 직영점(hh)이면 ceo_stamp.png, 아니면 활성 계정 서명 (대표계정이 아니면 활성 계정 서명으로 대체)
        Franchise franchise = franchiseService.getFranchiseDetail(accessory.getFranchiseId().intValue());
        if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
            try {
                Image imageFile = ImageIO.read(new ClassPathResource("reports/ceo_stamp.png").getInputStream());
                if (imageFile != null) {
                    params.put("sellerSign", imageFile);
                }
            } catch (Exception e) {
                log.warn("표준계약서 form2 - 직영점 인감 이미지 로드 실패", e);
            }
        } else if (user != null && user.getUserId() != null) {
            Long signUserId = userService.resolveSignUserIdForFranchise(user, accessory.getFranchiseId());
            UserFile userSign = userMapper.selectUserFilesByType(signUserId, "1");
            if (userSign != null) {
                try {
                    Image imageFile = CommonFileManager.getImageFile(
                        userSign.getFileKey(), userSign.getFileOrgname(), userSign.getFileUrl());
                    params.put("sellerSign", imageFile);
                } catch (Exception e) {
                    log.warn("표준계약서 form2 - 유저 서명 이미지 로드 실패 userId: {}", signUserId, e);
                }
            }
        }

        // 갑(수급자) 서명 로드
        loadSignImage(insuranceDocumentId, InsuranceFileType.STANDARD_CONTRACT_RECIPIENT_SIGN, params, "recipientSign",
            signFile -> {
                standardContract.setForm1SignFileKey(signFile.getFileKey());
                standardContract.setForm1SignFileOrgName(signFile.getFileOrgName());
                standardContract.setForm1SignFileUrl(signFile.getFileUrl());
                standardContract.setForm1SignUpdatedAt(signFile.getUpdatedAt());
            });

        // 병(대리인) 서명 로드
        loadSignImage(insuranceDocumentId, InsuranceFileType.STANDARD_CONTRACT_DEPUTY_SIGN, params, "deputySign",
            signFile -> {
                standardContract.setForm3SignFileKey(signFile.getFileKey());
                standardContract.setForm3SignFileOrgName(signFile.getFileOrgName());
                standardContract.setForm3SignFileUrl(signFile.getFileUrl());
                standardContract.setForm3SignUpdatedAt(signFile.getUpdatedAt());
            });

        InsuranceAccessoryFile file = generateAndReplaceDocument(insuranceDocumentId,
            InsuranceFileType.STANDARD_CONTRACT, params);
        copyFileInfoToEntity(file, standardContract::setFileKey, standardContract::setFileOrgName,
            standardContract::setFileUrl, standardContract::setUpdatedAt);

        int result = insuranceAccessoryMapper.updateStandardContract(standardContract);
        if (result < 1) {
            throw new CommonException(ExceptionCode.INSURANCE_STANDARD_CONTRACT_NOT_FOUND);
        }
        log.info("기존 표준계약서 업데이트 완료 - standardContractId: {}",
            standardContract.getInsuranceStandardContractId());

        return buildDocumentResponse(insuranceDocumentId, file);
    }

    /**
     * 위임장 정보 업데이트
     */
    @Transactional
    public InsuranceAccessoryDocumentRes updateAuthorization(Long insuranceDocumentId, AuthorizationReq req)
        throws JRException {
        log.info("위임장 업데이트 시작 - insuranceDocumentId: {}", insuranceDocumentId);
        verifyDocumentExists(insuranceDocumentId);

        InsuranceAuthorization authorization = insuranceAccessoryMapper.findAuthorization(
            insuranceDocumentId);
        if (authorization == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        req.mapRequestToEntity(authorization);
        authorization.setUpdatedAt(LocalDateTime.now());

        Map<String, Object> params = new HashMap<>();
        params.put("data", authorization);

        // 서명 로드
        loadSignImage(insuranceDocumentId, InsuranceFileType.AUTHORIZATION_SIGN, params, "sign",
            signFile -> {
                authorization.setSignFileKey(signFile.getFileKey());
                authorization.setSignFileOrgName(signFile.getFileOrgName());
                authorization.setSignFileUrl(signFile.getFileUrl());
                authorization.setSignUpdatedAt(signFile.getUpdatedAt());
            });

        InsuranceAccessoryFile file = generateAndReplaceDocument(insuranceDocumentId,
            InsuranceFileType.AUTHORIZATION, params);
        copyFileInfoToEntity(file, authorization::setFileKey, authorization::setFileOrgName,
            authorization::setFileUrl, authorization::setUpdatedAt);

        int result = insuranceAccessoryMapper.updateAuthorization(authorization);
        if (result < 1) {
            throw new CommonException(ExceptionCode.INSURANCE_AUTHORIZATION_NOT_FOUND);
        }
        log.info("기존 위임장 업데이트 완료 - authorizationId: {}",
            authorization.getInsuranceAuthorizationId());

        return buildDocumentResponse(insuranceDocumentId, file);
    }

    // ===== 헬퍼 메서드 =====

    /**
     * InsuranceDocument 존재 확인
     */
    private InsuranceDocument verifyDocumentExists(Long insuranceDocumentId) {
        InsuranceDocument doc = insuranceAccessoryMapper.findById(insuranceDocumentId);
        if (doc == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }
        return doc;
    }

    /**
     * 서명 파일 조회 + 엔티티 필드 세팅 + 이미지 로드를 한 번에 처리
     */
    private void loadSignImage(Long insuranceDocumentId, InsuranceFileType signType,
        Map<String, Object> params, String paramKey,
        java.util.function.Consumer<InsuranceAccessoryFile> entitySetter) {
        InsuranceAccessoryFile signFile = insuranceAccessoryMapper.findFileByTypeAndDocumentId(
            insuranceDocumentId, signType);
        if (signFile != null) {
            entitySetter.accept(signFile);
            try {
                Image imageFile = CommonFileManager.getImageFile(signFile.getFileKey(),
                    signFile.getFileOrgName(), signFile.getFileUrl());
                params.put(paramKey, imageFile);
            } catch (Exception e) {
                log.error("파일 없음 {}\n{}\n{}", signFile.getFileKey(),
                    signFile.getFileOrgName(), signFile.getFileUrl());
            }
        }
    }

    /**
     * PDF 생성 + 파일 교체 공통 처리
     */
    private InsuranceAccessoryFile generateAndReplaceDocument(Long insuranceDocumentId,
        InsuranceFileType fileType, Map<String, Object> params) throws JRException {
        byte[] bytes = pdfService.generatePdf(params, fileType);
        return fileService.replaceFile(insuranceDocumentId, fileType,
            new MockMultipartFile("file",
                DateUtils.getTodayAsYYYYMMDD() + "_" + fileType.getDescription() + ".pdf",
                "application/pdf", bytes), new User());
    }

    /**
     * 파일 정보를 엔티티에 복사
     */
    private void copyFileInfoToEntity(InsuranceAccessoryFile file,
        java.util.function.Consumer<String> setKey, java.util.function.Consumer<String> setOrgName,
        java.util.function.Consumer<String> setUrl, java.util.function.Consumer<LocalDateTime> setUpdated) {
        if (!StringProcessingUtils.isBlankOrNull(file.getFileKey())) setKey.accept(file.getFileKey());
        if (!StringProcessingUtils.isBlankOrNull(file.getFileOrgName())) setOrgName.accept(file.getFileOrgName());
        if (!StringProcessingUtils.isBlankOrNull(file.getFileUrl())) setUrl.accept(file.getFileUrl());
        if (file.getUpdatedAt() != null) setUpdated.accept(LocalDateTime.now());
    }

    /**
     * 문서 응답 객체 빌드
     */
    private InsuranceAccessoryDocumentRes buildDocumentResponse(Long insuranceDocumentId,
        InsuranceAccessoryFile file) {
        return InsuranceAccessoryDocumentRes.builder()
            .insuranceDocumentId(insuranceDocumentId)
            .insuranceDeviceFileId(file.getInsuranceAccessoryFileId())
            .fileKey(file.getFileKey())
            .fileUrl(file.getFileUrl())
            .createdAt(file.getCreatedAt())
            .updatedAt(file.getUpdatedAt())
            .fileOrgName(file.getFileOrgName())
            .build();
    }

    /**
     * 보조기기 급여 지급 청구 문서 생성 (지급 청구서, 표준계약서, 위임장)
     */
    @Transactional
    public InsuranceAccessoryDocumentRes generateDocumentFile(Long insuranceDocumentId,
        InsuranceFileType fileType) throws JRException {
        return pdfService.generateDocumentFile(insuranceDocumentId, fileType);
    }

    @Transactional
    public void saveSign(Long insuranceDocumentId, InsuranceFileType fileType,
        MultipartFile sign, User user) throws JRException {

        InsuranceDocument foundInsuranceAccessory = insuranceAccessoryMapper.findById(
            insuranceDocumentId);
        if (foundInsuranceAccessory == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        // 서명 파일 저장
        replaceFile(insuranceDocumentId, fileType, sign, user != null ? user : new User());

        if (fileType == InsuranceFileType.PAYMENT_CLAIM_RECIPIENT_SIGN
            || fileType == InsuranceFileType.PAYMENT_CLAIM_CLAIMANT_SIGN) {
            updatePaymentClaim(insuranceDocumentId, new PaymentClaimReq(), user != null ? user : new User());
        } else if (fileType == InsuranceFileType.STANDARD_CONTRACT_RECIPIENT_SIGN
            || fileType == InsuranceFileType.STANDARD_CONTRACT_SELLER_SIGN
            || fileType == InsuranceFileType.STANDARD_CONTRACT_DEPUTY_SIGN) {
            updateStandardContract(insuranceDocumentId, new StandardContractReq(), user);
        } else if (fileType == InsuranceFileType.AUTHORIZATION_SIGN) {
            updateAuthorization(insuranceDocumentId, new AuthorizationReq());
        } else {
            throw new CommonException(ExceptionCode.INSURANCE_FAULT_SIGN_TYPE);
        }
    }


    /**
     * 문서 출력일 저장/업데이트
     *
     * Usage example:
     * saveDocumentPrintLog(insuranceId, saleId, InsuranceDocumentPrintLog.DocumentType.STANDARD_CONTRACT, currentUser);
     * saveDocumentPrintLog(insuranceId, saleId, InsuranceDocumentPrintLog.DocumentType.PAYMENT_CLAIM, currentUser);
     */
    @Transactional
    public void saveDocumentPrintLog(Integer insuranceDocumentId, Long saleId,
                                    InsuranceDocumentPrintLog.DocumentType documentType,
                                    User user) {
        InsuranceDocumentPrintLog printLog = InsuranceDocumentPrintLog.builder()
            .insuranceDocumentId(insuranceDocumentId)
            .saleId(saleId)
            .documentType(documentType)
            .printedAt(LocalDateTime.now())
            .printedBy(user.getName())
            .build();

        documentPrintLogMapper.upsertPrintLog(printLog);

        log.info("문서 출력 이력 저장 성공 - insuranceId: {}, documentType: {}, user: {}",
            insuranceDocumentId, documentType, user.getName());
    }

    // ===== 문서 컨텍스트 =====

    record DocumentContext(CustomerRes customer, ProductDetailResponse product,
        Franchise franchise, GetSaleDetailRes sale) {}

    /**
     * 4개 서비스에서 관련 데이터를 로드하는 공통 헬퍼
     */
    private DocumentContext loadDocumentContext(InsuranceAccessoryDetailRes res) {
        if (res.getCustomerId() == null || res.getProductId() == null ||
            res.getFranchiseId() == null || res.getSaleId() == null) {
            throw new CommonException(ExceptionCode.INVALID_FORM);
        }

        var customer = customerService.getCustomerDetail(res.getCustomerId());
        var product = productService.getProductDetailInfo(res.getProductId());
        var franchise = franchiseService.getFranchiseDetail(res.getFranchiseId().intValue());
        var sale = saleService.getSaleDetail(res.getSaleId());

        if (customer == null || product == null || franchise == null || sale == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        return new DocumentContext(customer, product, franchise, sale);
    }

    // 단건 필드를 유지하면서 다건 목록 필드를 함께 채운다.
    private void populateFileLists(Long insuranceDocumentId, InsuranceAccessoryDetailRes res) {
        res.setPrescriptionFiles(mapFileInfos(insuranceDocumentId, InsuranceFileType.PRESCRIPTION));
        res.setPrescriptionTestFiles(
            mapFileInfos(insuranceDocumentId, InsuranceFileType.PRESCRIPTION_TEST));
        res.setPaymentReceiptFiles(
            mapFileInfos(insuranceDocumentId, InsuranceFileType.PAYMENT_RECEIPT));
        res.setTaxInvoiceFiles(mapFileInfos(insuranceDocumentId, InsuranceFileType.TAX_INVOICE));
        res.setHearingAidBarcodeFiles(
            mapFileInfos(insuranceDocumentId, InsuranceFileType.HEARING_AID_BARCODE));
        res.setIdentificationFiles(
            mapFileInfos(insuranceDocumentId, InsuranceFileType.IDENTIFICATION));
        res.setInspectionConfirmationFiles(
            mapFileInfos(insuranceDocumentId, InsuranceFileType.INSPECTION_CONFIRMATION));
        res.setInspectionConfirmationTestFiles(
            mapFileInfos(insuranceDocumentId, InsuranceFileType.INSPECTION_CONFIRMATION_TEST));
        res.setOtherDocumentsFiles(
            mapFileInfos(insuranceDocumentId, InsuranceFileType.OTHER_DOCUMENTS));
    }

    private List<InsuranceAccessoryDetailRes.FileInfo> mapFileInfos(Long insuranceDocumentId,
        InsuranceFileType fileType) {
        return insuranceAccessoryMapper.findFilesByTypeAndDocumentId(insuranceDocumentId, fileType)
            .stream()
            .map(file -> {
                InsuranceAccessoryDetailRes.FileInfo fileInfo = new InsuranceAccessoryDetailRes.FileInfo();
                fileInfo.setInsuranceDeviceFileId(file.getInsuranceAccessoryFileId());
                fileInfo.setFileKey(file.getFileKey());
                fileInfo.setFileUrl(file.getFileUrl());
                fileInfo.setFileOrgName(file.getFileOrgName());
                fileInfo.setCreatedAt(file.getCreatedAt());
                fileInfo.setUpdatedAt(file.getUpdatedAt());
                return fileInfo;
            })
            .toList();
    }
}
