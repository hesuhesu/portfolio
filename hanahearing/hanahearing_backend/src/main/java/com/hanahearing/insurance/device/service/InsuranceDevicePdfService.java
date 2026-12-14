package com.hanahearing.insurance.device.service;

import com.hanahearing.common.utils.DateUtils;
import com.hanahearing.domain.*;
import com.hanahearing.domain.enums.InsuranceDeviceFileType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.filemanagement.manager.CommonFileManager;
import com.hanahearing.franchise.service.FranchiseService;
import com.hanahearing.insurance.device.controller.res.InsuranceDeviceDocumentRes;
import com.hanahearing.insurance.device.dto.InsuranceDeviceDetailDTO;
import com.hanahearing.insurance.device.mapper.InsuranceDeviceMapper;
import com.hanahearing.user.mapper.UserMapper;
import com.hanahearing.user.service.UserService;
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

import javax.imageio.ImageIO;
import java.awt.*;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.*;
import java.util.List;
import java.util.function.Consumer;

@Service
@RequiredArgsConstructor
@Slf4j
public class InsuranceDevicePdfService {

    private final InsuranceDeviceMapper insuranceDeviceMapper;
    private final InsuranceDeviceFileService fileService;
    private final FranchiseService franchiseService;
    private final UserMapper userMapper;
    private final UserService userService;

    /**
     * 문서 타입별 JasperReport 템플릿 매핑
     */
    private static final Map<InsuranceDeviceFileType, List<String>> TEMPLATE_MAP = Map.of(
        InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM,
            List.of("reports/보청기적합관리급여청구서(앞쪽).jrxml", "reports/보청기적합관리급여청구서(뒷쪽).jrxml"),
        InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND,
            List.of("reports/보청기적합관리급여청구서(앞쪽).jrxml", "reports/보청기적합관리급여청구서(뒷쪽).jrxml"),
        InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD,
            List.of("reports/보청기적합관리급여청구서(앞쪽).jrxml", "reports/보청기적합관리급여청구서(뒷쪽).jrxml"),
        InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH,
            List.of("reports/보청기적합관리급여청구서(앞쪽).jrxml", "reports/보청기적합관리급여청구서(뒷쪽).jrxml"),
        InsuranceDeviceFileType.AUTHORIZATION,
            List.of("reports/위임장(앞쪽).jrxml", "reports/위임장(뒷쪽).jrxml")
    );

    /**
     * JasperReports를 사용한 PDF 생성
     */
    public byte[] generatePdf(Map<String, Object> params, InsuranceDeviceFileType fileType)
        throws JRException {

        List<String> templates = TEMPLATE_MAP.get(fileType);
        if (templates == null) {
            throw new CommonException(ExceptionCode.INSURANCE_FAULT_GENERATE_FILE_TYPE);
        }

        try {
            List<JasperPrint> jasperPrints = new ArrayList<>();

            for (String template : templates) {
                jasperPrints.add(
                    JasperFillManager.fillReport(
                        JasperCompileManager.compileReport(
                            new ClassPathResource(template).getInputStream()),
                        params,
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

    /**
     * 보청기 장치 급여 지급 청구 문서 생성 (적합관리급여청구서, 위임장)
     */
    @Transactional
    public InsuranceDeviceDocumentRes generateDocumentFile(Long insuranceDocumentId,
        InsuranceDeviceFileType fileType, User user) throws JRException {

        Map<String, Object> params = new HashMap<>();
        InsuranceDeviceAuthorization authorization = null;

        // 적합관리급여청구서 1~4차
        if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM) {
            InsuranceSuitableManagementClaim existingClaim = insuranceDeviceMapper.findSuitableManagementClaimByDocumentId(
                insuranceDocumentId);
            if (existingClaim == null) {
                throw new CommonException(ExceptionCode.INSURANCE_SUITABLE_MANAGEMENT_CLAIM_NOT_FOUND);
            }
            params.put("data", existingClaim);
        } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND) {
            InsuranceSuitableManagementClaimSecond existingClaim = insuranceDeviceMapper.findSuitableManagementClaimSecondByDocumentId(
                insuranceDocumentId);
            if (existingClaim == null) {
                throw new CommonException(ExceptionCode.INSURANCE_SUITABLE_MANAGEMENT_CLAIM_SECOND_NOT_FOUND);
            }
            params.put("data", existingClaim);
        } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD) {
            InsuranceSuitableManagementClaimThird existingClaim = insuranceDeviceMapper.findSuitableManagementClaimThirdByDocumentId(
                insuranceDocumentId);
            if (existingClaim == null) {
                throw new CommonException(ExceptionCode.INSURANCE_SUITABLE_MANAGEMENT_CLAIM_THIRD_NOT_FOUND);
            }
            params.put("data", existingClaim);
        } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH) {
            InsuranceSuitableManagementClaimFourth existingClaim = insuranceDeviceMapper.findSuitableManagementClaimFourthByDocumentId(
                insuranceDocumentId);
            if (existingClaim == null) {
                throw new CommonException(ExceptionCode.INSURANCE_SUITABLE_MANAGEMENT_CLAIM_FOURTH_NOT_FOUND);
            }
            params.put("data", existingClaim);
        }

        // 적합관리급여청구서 PDF용 sign1, sign2, sign3 추가
        if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD
            || fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH) {

            // sign1: 판매자 서명
            InsuranceDeviceFileType signFileType = resolveSignType(fileType);
            InsuranceDeviceFile sign1File = insuranceDeviceMapper.findFileByTypeAndDocumentId(
                insuranceDocumentId, signFileType);
            if (sign1File != null) {
                try {
                    Image sign1Image = CommonFileManager.getImageFile(
                        sign1File.getFileKey(), sign1File.getFileOrgName(), sign1File.getFileUrl());
                    if (sign1Image != null) {
                        params.put("sign1", sign1Image);
                    }
                } catch (Exception e) {
                    log.warn("적합관리급여청구서 sign1 이미지 로드 실패", e);
                }
            }

            // sign2, sign3: 대표자/청구인 서명
            InsuranceDeviceDetailDTO detailDto = insuranceDeviceMapper.getDetail(insuranceDocumentId);
            Franchise franchise = null;
            if (detailDto != null && detailDto.getFranchiseId() != null) {
                franchise = franchiseService.getFranchiseDetail(detailDto.getFranchiseId());
            }

            InsuranceDeviceFileType claimantSignType = resolveClaimantSignType(fileType);
            putSignaturesToParams(detailDto, franchise, user, params, insuranceDocumentId, claimantSignType, fileType);

        } else if (fileType == InsuranceDeviceFileType.AUTHORIZATION) {
            // 위임장
            authorization = insuranceDeviceMapper.findAuthorization(insuranceDocumentId);
            if (authorization == null) {
                throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
            }
            InsuranceAuthorization authorizationForPdf = authorization.toInsuranceAuthorization();
            params.put("data", authorizationForPdf);
        } else {
            throw new CommonException(ExceptionCode.INSURANCE_FAULT_GENERATE_FILE_TYPE);
        }

        // PDF 생성
        byte[] bytes = generatePdf(params, fileType);
        InsuranceDeviceFile resultFile = fileService.uploadFile(insuranceDocumentId, fileType,
            new MockMultipartFile("file",
                DateUtils.getTodayAsYYYYMMDD() + "_" + fileType.getDescription() + ".pdf",
                "application/pdf",
                bytes), new User());

        // 문서 내용에 file 정보 추가
        LocalDateTime now = LocalDateTime.now();
        if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM) {
            InsuranceSuitableManagementClaim entity = (InsuranceSuitableManagementClaim) params.get("data");
            entity.setFileKey(resultFile.getFileKey());
            entity.setFileUrl(resultFile.getFileUrl());
            entity.setFileOrgName(resultFile.getFileOrgName());
            entity.setFileUpdatedAt(now);
            insuranceDeviceMapper.updateSuitableManagementClaim(entity);
        } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND) {
            InsuranceSuitableManagementClaimSecond entity = (InsuranceSuitableManagementClaimSecond) params.get("data");
            entity.setFileKey(resultFile.getFileKey());
            entity.setFileUrl(resultFile.getFileUrl());
            entity.setFileOrgName(resultFile.getFileOrgName());
            entity.setFileUpdatedAt(now);
            insuranceDeviceMapper.updateSuitableManagementClaimSecond(entity);
        } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD) {
            InsuranceSuitableManagementClaimThird entity = (InsuranceSuitableManagementClaimThird) params.get("data");
            entity.setFileKey(resultFile.getFileKey());
            entity.setFileUrl(resultFile.getFileUrl());
            entity.setFileOrgName(resultFile.getFileOrgName());
            entity.setFileUpdatedAt(now);
            insuranceDeviceMapper.updateSuitableManagementClaimThird(entity);
        } else if (fileType == InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH) {
            InsuranceSuitableManagementClaimFourth entity = (InsuranceSuitableManagementClaimFourth) params.get("data");
            entity.setFileKey(resultFile.getFileKey());
            entity.setFileUrl(resultFile.getFileUrl());
            entity.setFileOrgName(resultFile.getFileOrgName());
            entity.setFileUpdatedAt(now);
            insuranceDeviceMapper.updateSuitableManagementClaimFourth(entity);
        } else {
            authorization.setFileKey(resultFile.getFileKey());
            authorization.setFileUrl(resultFile.getFileUrl());
            authorization.setFileOrgName(resultFile.getFileOrgName());
            authorization.setFileUpdatedAt(now);
            insuranceDeviceMapper.updateAuthorization(authorization);
        }

        return InsuranceDeviceDocumentRes.builder().insuranceDocumentId(insuranceDocumentId)
            .insuranceDeviceFileId(resultFile.getInsuranceDeviceFileId())
            .fileKey(resultFile.getFileKey())
            .fileUrl(resultFile.getFileUrl())
            .createdAt(resultFile.getCreatedAt())
            .updatedAt(resultFile.getUpdatedAt())
            .fileOrgName(resultFile.getFileOrgName())
            .build();
    }

    /**
     * 청구서 PDF용 서명 3개를 params에 설정 + entity에 파일정보 반영
     */
    public void loadAndSetSignatures(
            Long insuranceDocumentId,
            InsuranceSuitableManagementClaimBase entity,
            InsuranceDeviceFileType signType,
            InsuranceDeviceFileType claimantSignType,
            Franchise franchise,
            User user,
            Map<String, Object> params) {

        // sign1: 판매자/제공자 서명 파일
        loadSignImage(insuranceDocumentId, signType, params, "sign1",
            signFile -> {
                entity.setSignFileKey1(signFile.getFileKey());
                entity.setSignFileOrgName1(signFile.getFileOrgName());
                entity.setSignFileUrl1(signFile.getFileUrl());
                entity.setSignUpdatedAt1(signFile.getUpdatedAt());
            });

        // sign2: delegate 값에 따라 분기
        String delegate = entity.getDelegate();
        if ("M".equals(delegate)) {
            // 본인청구 → CLAIMANT_SIGN 파일
            loadSignImage(insuranceDocumentId, claimantSignType, params, "sign2",
                signFile -> {
                    entity.setSignFileKey2(signFile.getFileKey());
                    entity.setSignFileOrgName2(signFile.getFileOrgName());
                    entity.setSignFileUrl2(signFile.getFileUrl());
                    entity.setSignUpdatedAt2(signFile.getUpdatedAt());
                });
        } else {
            // 위임 → 대표자 서명
            Map<String, Object> repSign = getRepresentativeSignInfo(franchise, user, "sign2");
            if (repSign != null) {
                params.put("sign2", repSign.get("image"));
                entity.setSignFileKey2((String) repSign.get("fileKey"));
                entity.setSignFileOrgName2((String) repSign.get("fileOrgName"));
                entity.setSignFileUrl2((String) repSign.get("fileUrl"));
                entity.setSignUpdatedAt2(LocalDateTime.now());
            } else {
                entity.setSignFileKey2("");
                entity.setSignFileUrl2("");
                entity.setSignFileOrgName2("");
            }
        }

        // sign3: 항상 대표자 서명
        Map<String, Object> repSign3 = getRepresentativeSignInfo(franchise, user, "sign3");
        if (repSign3 != null) {
            params.put("sign3", repSign3.get("image"));
            entity.setSignFileKey3((String) repSign3.get("fileKey"));
            entity.setSignFileOrgName3((String) repSign3.get("fileOrgName"));
            entity.setSignFileUrl3((String) repSign3.get("fileUrl"));
            entity.setSignUpdatedAt3(LocalDateTime.now());
        }
    }

    /**
     * 대표자 서명 정보 조회 (Image, fileKey, fileUrl, fileOrgName)
     */
    public Map<String, Object> getRepresentativeSignInfo(Franchise franchise, User user, String signName) {
        Map<String, Object> result = new HashMap<>();

        if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
            // 직영점 → CEO 인감도장
            try {
                Image signImage = ImageIO.read(new ClassPathResource("reports/ceo_stamp.png").getInputStream());
                if (signImage != null) {
                    result.put("image", signImage);
                    result.put("fileKey", "ceo_stamp");
                    result.put("fileUrl", "insurance_device/");
                    result.put("fileOrgName", "ceo_stamp.png");
                    return result;
                }
            } catch (Exception e) {
                log.warn("적합관리급여청구서 {} - 직영점 인감 이미지 로드 실패", signName, e);
            }
        } else if (user != null && user.getUserId() != null) {
            // 가맹점 → 활성 계정 서명 (대표계정이 아니면 활성 계정 서명으로 대체)
            Long signUserId = userService.resolveSignUserIdForFranchise(user, franchise != null ? Long.valueOf(franchise.getFranchiseId()) : null);
            UserFile userSign = userMapper.selectUserFilesByType(signUserId, "1");
            if (userSign != null) {
                try {
                    Image signImage = CommonFileManager.getImageFile(
                        userSign.getFileKey(),
                        userSign.getFileOrgname(),
                        userSign.getFileUrl()
                    );
                    if (signImage != null) {
                        result.put("image", signImage);
                        result.put("fileKey", userSign.getFileKey());
                        result.put("fileUrl", userSign.getFileUrl());
                        result.put("fileOrgName", userSign.getFileOrgname());
                        return result;
                    }
                } catch (Exception e) {
                    log.warn("적합관리급여청구서 {} - 유저 서명 이미지 로드 실패 userId: {}", signName, signUserId, e);
                }
            }
        }
        return null;
    }

    /**
     * 서명 이미지 로딩 공통 헬퍼
     */
    public void loadSignImage(Long insuranceDocumentId, InsuranceDeviceFileType signType,
            Map<String, Object> params, String paramKey,
            Consumer<InsuranceDeviceFile> entitySetter) {
        InsuranceDeviceFile signFile = insuranceDeviceMapper.findFileByTypeAndDocumentId(
            insuranceDocumentId, signType);
        if (signFile != null) {
            entitySetter.accept(signFile);
            try {
                Image imageFile = CommonFileManager.getImageFile(
                    signFile.getFileKey(), signFile.getFileOrgName(), signFile.getFileUrl());
                params.put(paramKey, imageFile);
            } catch (Exception e) {
                log.error("서명 이미지 로드 실패: {}", signType, e);
            }
        }
    }

    /**
     * generateDocumentFile용 서명 처리 (sign2, sign3)
     */
    private void putSignaturesToParams(InsuranceDeviceDetailDTO detailDto,
            Franchise franchise, User user, Map<String, Object> params,
            Long insuranceDocumentId, InsuranceDeviceFileType claimantSignType,
            InsuranceDeviceFileType claimFileType) {

        // sign2: 청구인 서명
        if ("M".equals(detailDto.getDelegate())) {
            // 본인청구: 이미 저장된 파일 사용
            InsuranceDeviceFile sign2File = insuranceDeviceMapper.findFileByTypeAndDocumentId(
                insuranceDocumentId, claimantSignType);
            if (sign2File != null) {
                try {
                    Image sign2Image = CommonFileManager.getImageFile(
                        sign2File.getFileKey(), sign2File.getFileOrgName(), sign2File.getFileUrl());
                    if (sign2Image != null) {
                        params.put("sign2", sign2Image);
                    }
                } catch (Exception e) {
                    log.warn("적합관리급여청구서 sign2 이미지 로드 실패", e);
                }
            }
        } else {
            // 위임: CEO 또는 사용자 서명
            Map<String, Object> sign2Info = getRepresentativeSignInfo(franchise, user, "sign2");
            if (sign2Info != null) {
                params.put("sign2", sign2Info.get("image"));
                InsuranceSuitableManagementClaimBase claim = getClaimFromDetailDto(detailDto, claimFileType);
                if (claim != null) {
                    claim.setSignFileKey2((String) sign2Info.get("fileKey"));
                    claim.setSignFileUrl2((String) sign2Info.get("fileUrl"));
                    claim.setSignFileOrgName2((String) sign2Info.get("fileOrgName"));
                }
            }
        }

        // sign3: 대표자 서명 (항상)
        Map<String, Object> sign3Info = getRepresentativeSignInfo(franchise, user, "sign3");
        if (sign3Info != null) {
            params.put("sign3", sign3Info.get("image"));
            InsuranceSuitableManagementClaimBase claim = getClaimFromDetailDto(detailDto, claimFileType);
            if (claim != null) {
                claim.setSignFileKey3((String) sign3Info.get("fileKey"));
                claim.setSignFileUrl3((String) sign3Info.get("fileUrl"));
                claim.setSignFileOrgName3((String) sign3Info.get("fileOrgName"));
            }
        }
    }

    private InsuranceSuitableManagementClaimBase getClaimFromDetailDto(
            InsuranceDeviceDetailDTO detailDto, InsuranceDeviceFileType fileType) {
        return switch (fileType) {
            case SUITABLE_MANAGEMENT_CLAIM -> detailDto.getSuitableManagementClaim();
            case SUITABLE_MANAGEMENT_CLAIM_SECOND -> detailDto.getSuitableManagementClaimSecond();
            case SUITABLE_MANAGEMENT_CLAIM_THIRD -> detailDto.getSuitableManagementClaimThird();
            case SUITABLE_MANAGEMENT_CLAIM_FOURTH -> detailDto.getSuitableManagementClaimFourth();
            default -> null;
        };
    }

    private InsuranceDeviceFileType resolveSignType(InsuranceDeviceFileType fileType) {
        return switch (fileType) {
            case SUITABLE_MANAGEMENT_CLAIM -> InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SIGN;
            case SUITABLE_MANAGEMENT_CLAIM_SECOND -> InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_SECOND_SIGN;
            case SUITABLE_MANAGEMENT_CLAIM_THIRD -> InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_THIRD_SIGN;
            case SUITABLE_MANAGEMENT_CLAIM_FOURTH -> InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_FOURTH_SIGN;
            default -> throw new CommonException(ExceptionCode.INSURANCE_FAULT_FILE_TYPE);
        };
    }

    private InsuranceDeviceFileType resolveClaimantSignType(InsuranceDeviceFileType fileType) {
        return switch (fileType) {
            case SUITABLE_MANAGEMENT_CLAIM -> InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN;
            case SUITABLE_MANAGEMENT_CLAIM_SECOND -> InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_SECOND;
            case SUITABLE_MANAGEMENT_CLAIM_THIRD -> InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_THIRD;
            case SUITABLE_MANAGEMENT_CLAIM_FOURTH -> InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_FOURTH;
            default -> throw new CommonException(ExceptionCode.INSURANCE_FAULT_FILE_TYPE);
        };
    }
}
