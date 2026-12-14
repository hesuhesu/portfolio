package com.straumann.contract.service;

import com.straumann.common.PaginationRes;
import com.straumann.common.exception.CommonExceptions;
import com.straumann.common.file.util.FileUtil;
import com.straumann.common.file.validator.FileValidator;
import com.straumann.contract.dto.req.*;
import com.straumann.contract.dto.res.*;
import com.straumann.contract.mapper.ContractMapper;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.enums.Role;
import com.straumann.user.auth.service.VendorScopeService;
import com.straumann.vendor.transaction.dto.res.DashboardContractBase;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

import static com.straumann.common.exception.enums.ExceptionEnum.*;
import static com.straumann.common.exception.enums.ExceptionEnum.FILE_DELETE_FAIL;

@Service
@RequiredArgsConstructor
@Slf4j
public class ContractService {
    @Value("${file.uploadPath}")
    private String uploadPath;
    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
            ".png", ".jpg", ".jpeg"
    );
    private static final Set<String> ALLOWED_CONTENT_TYPES = Set.of(
            "image/png",
            "image/jpeg"
    );
    private final ContractMapper contractMapper;
    private final VendorScopeService vendorScopeService;
    private final FileValidator fileValidator;

    @Transactional
    public UploadContractReq uploadContract(LoginRes user, UploadContractReq req, MultipartFile file) {
        // 역할별 거래처 스코프(팀원·팀장·영업관리·통합관리자)
        if (!vendorScopeService.canAccessVendor(user, req.getCode())) {
            log.warn("uploadContract 에러 [담당하는 거래처가 아닙니다.] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        contractMapper.insertContract(req);
        if(file != null) {
            saveContractFile(user, req, file);
        }
        UpdateContractReq updateContractReq = UpdateContractReq.builder()
                .contractId(req.getContractId())
                .contractDate(req.getContractDate())
                .contractAmount(req.getContractAmount())
                .kindOfPackage(req.getKindOfPackage())
                .originalImageName(req.getOriginalImageName())
                .url(req.getUrl())
                .code(req.getCode())
                .build();
        contractMapper.updateContract(updateContractReq);
        return req;
    }

    private void saveContractFile(LoginRes user, UploadContractReq req, MultipartFile file) {
        try {
            fileValidator.validateFile(file, ALLOWED_EXTENSIONS, ALLOWED_CONTENT_TYPES);

            String originalName = file.getOriginalFilename();
            String extension = FileUtil.getExtension(originalName);
            String storedName = UUID.randomUUID() + extension;

            req.setUrl(storedName);
            req.setOriginalImageName(originalName);

            Path bannerDir = Paths.get(uploadPath, "Contract", String.valueOf(req.getContractId()));
            Files.createDirectories(bannerDir);
            Path targetPath = bannerDir.resolve(storedName);
            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            log.warn("계약서 파일 업로드 중 에러 발생 - user : {}, errorMessage : {}", user.getUid(), e.getMessage());
            throw new CommonExceptions(FILE_UPLOAD_FAILED);
        }
    }

    @Transactional
    public UpdateContractReq updateContract(LoginRes user, UpdateContractReq req, MultipartFile image) {
        GetContractRes getContractRes = contractMapper.getContract(req.getContractId());
        if (!vendorScopeService.canAccessVendor(user, req.getCode())
                || !vendorScopeService.canAccessVendor(user, getContractRes.getCode())) {
            log.warn("updateContract 에러 [담당하는 거래처가 아닙니다.] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        // 기존 파일 삭제
        String deleteFileUrl = getContractRes.getUrl();
        Path filePath = Paths.get(uploadPath, "Contract",
                String.valueOf(req.getContractId()),
                deleteFileUrl);
        try {
            Files.deleteIfExists(filePath);
        } catch (IOException e) {
            log.warn("updateContract 오류 발생 - user : {}, exceptionMessage : {}", user.getUid(), e.getMessage());
            throw new CommonExceptions(FILE_DELETE_FAIL);
        }

        UploadContractReq uploadContractReq = UploadContractReq.builder()
                .contractId(req.getContractId())
                .build();
        if(image != null) {
            saveContractFile(user, uploadContractReq, image);
        }
        req.setUrl(uploadContractReq.getUrl());
        req.setOriginalImageName(uploadContractReq.getOriginalImageName());

        contractMapper.updateContract(req);
        return req;
    }

    @Transactional
    public Void deleteContract(LoginRes user, Long id) {
        GetContractRes getContractRes = contractMapper.getContract(id);
        if(getContractRes == null) {
            log.warn("deleteContract 에러 [해당 하는 계약이 없습니다.] - user : {}, id : {}", user.getUid(), id);
            throw new CommonExceptions(DELETE_FAIL);
        }
        if (!vendorScopeService.canAccessVendor(user, getContractRes.getCode())) {
            log.warn("deleteContract 에러 [담당하는 거래처가 아닙니다.] - user : {}, id : {}", user.getUid(), id);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        //기존 파일 삭제
        String deleteFileUrl = getContractRes.getUrl();

        if (deleteFileUrl != null && !deleteFileUrl.isBlank()) {
            Path filePath = Paths.get(uploadPath, "Contract",
                    String.valueOf(id),
                    deleteFileUrl);
            try {
                Files.deleteIfExists(filePath);
            } catch (IOException e) {
                log.warn("deleteContract 오류 발생 - user : {}, exceptionMessage : {}", user.getUid(), e.getMessage());
                throw new com.straumann.common.exception.CommonExceptions(FILE_DELETE_FAIL);
            }
        }

// 👉 파일 없어도 무조건 DB 삭제는 진행
        contractMapper.deleteContract(id);
        return null;
    }

    @Transactional(readOnly = true)
    public GetContractRes getContract(LoginRes user, Long id) {
        GetContractRes getContractRes = contractMapper.getContract(id);
        if (getContractRes == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        if (!vendorScopeService.canAccessVendor(user, getContractRes.getCode())) {
            log.warn("getContract 에러 [접근 권한 없음] - user : {}, id : {}", user.getUid(), id);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        if(user.getRole().equals(Role.VENDOR.getRoleCode())) {
            if(!user.getUid().equals(getContractRes.getCode())) {
                log.warn("getContract 에러 [본인이외의 거래처 계약 내용은 조회가 불가능 합니다.] - user : {}, id : {}", user.getUid(), id);
                throw new CommonExceptions(ACCESS_DENIED);
            }
        }
        return getContractRes;
    }

    @Transactional(readOnly = true)
    public PaginationRes<GetContractListRes> getContractList(LoginRes user, GetContractListReq req) {
        if (!req.getCode().isBlank() && !vendorScopeService.canAccessVendor(user, req.getCode())) {
            log.warn("getContractList 에러 [접근 권한 없음] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        if(user.getRole().equals(Role.VENDOR.getRoleCode())) {
            if(!user.getUid().equals(req.getCode())) {
                req.setCode(user.getUid()); // 강제로 자기 자신껄로 변환
            }
        }
        List<GetContractListRes> pageList = contractMapper.getContractList(req, user);
        int totalCount = contractMapper.getContractListCount(req, user);

        if (pageList.isEmpty()) {
            return PaginationRes.<GetContractListRes>builder()
                    .list(Collections.emptyList())
                    .totalCount(totalCount)
                    .build();
        }

        List<String> codes = pageList.stream()
                .map(GetContractListRes::getCode)
                .filter(code -> code != null && !code.isBlank())
                .distinct()
                .toList();

        List<ContractForAllocation> allContracts = contractMapper.getContractsForAllocation(user, codes);
        List<SaleHistoryForAllocation> sales = contractMapper.getSalesForAllocation(codes);

        Map<Long, Long> usedAmountMap = calculateUsedAmountMap(allContracts, sales);

        for (GetContractListRes item : pageList) {
            long usedAmount = usedAmountMap.getOrDefault(item.getContractId(), 0L);
            long contractAmount = item.getContractAmount() == null ? 0L : item.getContractAmount();
            long availableAmount = Math.max(contractAmount - usedAmount, 0L);

            item.setUsedAmount(usedAmount);
            item.setAvailableAmount(availableAmount);
        }

        return PaginationRes.<GetContractListRes>builder()
                .list(pageList)
                .totalCount(totalCount)
                .build();
    }

    private Map<Long, Long> calculateUsedAmountMap(List<ContractForAllocation> contracts,
                                                   List<SaleHistoryForAllocation> sales) {
        Map<Long, Long> usedAmountMap = new HashMap<>();

        Map<String, List<ContractForAllocation>> contractMap = contracts.stream()
                .collect(Collectors.groupingBy(ContractForAllocation::getCode));

        Map<String, List<SaleHistoryForAllocation>> saleMap = sales.stream()
                .collect(Collectors.groupingBy(SaleHistoryForAllocation::getCode));

        for (String code : contractMap.keySet()) {
            List<ContractForAllocation> contractList = contractMap.getOrDefault(code, Collections.emptyList());
            List<SaleHistoryForAllocation> saleList = saleMap.getOrDefault(code, Collections.emptyList());

            contractList.sort(Comparator
                    .comparing(ContractForAllocation::getContractDate)
                    .thenComparing(ContractForAllocation::getContractId));

            saleList.sort(Comparator
                    .comparing(SaleHistoryForAllocation::getCreatedOn)
                    .thenComparing(SaleHistoryForAllocation::getSaleHistoryId));

            for (ContractForAllocation contract : contractList) {
                usedAmountMap.put(contract.getContractId(), 0L);
            }

            for (SaleHistoryForAllocation sale : saleList) {
                long saleAmount = sale.getNetValue() == null ? 0L : sale.getNetValue();
                LocalDate saleDate = sale.getCreatedOn().toLocalDate();

                for (ContractForAllocation contract : contractList) {
                    if (saleDate.isBefore(contract.getContractDate())) {
                        break;
                    }

                    long contractAmount = contract.getContractAmount() == null ? 0L : contract.getContractAmount();
                    long usedAmount = usedAmountMap.getOrDefault(contract.getContractId(), 0L);
                    long remainingContractAmount = contractAmount - usedAmount;

                    if (remainingContractAmount >= saleAmount) {
                        usedAmountMap.put(contract.getContractId(), usedAmount + saleAmount);
                        break;
                    }
                }
            }
        }

        return usedAmountMap;

    }

    @Transactional(readOnly = true)
    public GetTotalContractRes getTotalContract(LoginRes user, GetTotalContractReq req) {
        if (!req.getCode().isBlank() && !vendorScopeService.canAccessVendor(user, req.getCode())) {
            log.warn("getTotalContract 에러 [접근 권한 없음] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        if(user.getRole().equals(Role.VENDOR.getRoleCode())) {
            if(!user.getUid().equals(req.getCode())) {
                req.setCode(user.getUid()); // 강제로 자기 자신껄로 변환
            }
        }
        List<ContractTotalBase> contracts = contractMapper.getTotalContractBaseList(user, req);

        if (contracts.isEmpty()) {
            return GetTotalContractRes.builder()
                    .totalContractAmount(0L)
                    .totalAvailableAmount(0L)
                    .totalUsedAmount(0L)
                    .totalRemainingAmount(0L)
                    .build();
        }

        List<String> codes = contracts.stream()
                .map(ContractTotalBase::getCode)
                .filter(code -> code != null && !code.isBlank())
                .distinct()
                .toList();

        List<ContractForAllocation> allocationContracts = contracts.stream()
                .map(c -> ContractForAllocation.builder()
                        .contractId(c.getContractId())
                        .code(c.getCode())
                        .contractDate(c.getContractDate())
                        .contractAmount(c.getContractAmount())
                        .build())
                .toList();

        List<SaleHistoryForAllocation> sales = contractMapper.getSalesForAllocation(codes);

        Map<Long, Long> usedAmountMap = calculateUsedAmountMap(allocationContracts, sales);

        long totalContractAmount = 0L;
        long totalUsedAmount = 0L;
        long totalAvailableAmount = 0L;
        long totalRemainingAmount = 0L;

        for (ContractTotalBase contract : contracts) {
            long contractAmount = contract.getContractAmount() == null ? 0L : contract.getContractAmount();
            long usedAmount = usedAmountMap.getOrDefault(contract.getContractId(), 0L);
            long availableAmount = Math.max(contractAmount - usedAmount, 0L);
            long remainingAmount = contract.getRemainingAmount() == null ? 0L : contract.getRemainingAmount();

            totalContractAmount += contractAmount;
            totalUsedAmount += usedAmount;
            totalAvailableAmount += availableAmount;
            totalRemainingAmount += remainingAmount;
        }

        return GetTotalContractRes.builder()
                .totalContractAmount(totalContractAmount)
                .totalUsedAmount(totalUsedAmount)
                .totalAvailableAmount(totalAvailableAmount)
                .totalRemainingAmount(totalRemainingAmount)
                .build();
    }

    public List<com.straumann.dashboard.dto.res.GetContractRes> getDashboardContracts(LoginRes user) {
        List<DashboardContractBase> dashboardContracts = contractMapper.getDashboardContractBaseList(user);

        if (dashboardContracts.isEmpty()) {
            return Collections.emptyList();
        }

        List<String> codes = dashboardContracts.stream()
                .map(DashboardContractBase::getCode)
                .filter(code -> code != null && !code.isBlank())
                .distinct()
                .toList();

        List<ContractForAllocation> allContracts = contractMapper.getContractsForAllocation(user, codes);
        List<SaleHistoryForAllocation> sales = contractMapper.getSalesForAllocation(codes);

        Map<Long, Long> usedAmountMap = calculateUsedAmountMap(allContracts, sales);

        return dashboardContracts.stream()
                .map(item -> com.straumann.dashboard.dto.res.GetContractRes.builder()
                        .transactionDate(item.getContractDate())
                        .vendorName(item.getVendorName())
                        .contractDate(item.getContractDate())
                        .contractAmount(item.getContractAmount())
                        .personInChargeName(item.getPersonInChargeName())
                        .usedAmount(usedAmountMap.getOrDefault(item.getContractId(), 0L))
                        .build())
                .toList();
    }
}
