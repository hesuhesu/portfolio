package com.straumann.user.auth.service;

import com.straumann.common.DefaultRes;
import com.straumann.common.PaginationRes;
import com.straumann.common.exception.CommonExceptions;
import com.straumann.common.file.excel.ExcelUtil;
import com.straumann.common.file.validator.FileValidator;
import com.straumann.user.auth.dto.entity.SalesUser;
import com.straumann.user.auth.dto.entity.UserAccount;
import com.straumann.user.auth.dto.entity.Vendor;
import com.straumann.user.auth.dto.req.*;
import com.straumann.user.auth.dto.res.*;
import com.straumann.user.auth.enums.InitialPassword;
import com.straumann.user.auth.enums.Role;
import com.straumann.user.auth.mapper.AuthLogMapper;
import com.straumann.user.auth.mapper.AuthMapper;
import io.swagger.v3.oas.models.security.SecurityScheme;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDateTime;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

import static com.straumann.common.DefaultRes.build;
import static com.straumann.common.exception.enums.ExceptionEnum.NO_SHEET;
import static com.straumann.user.auth.util.Generator.generatePassword;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthManagerService {
    private final AuthMapper authMapper;
    private final MailService mailService;
    private final PasswordEncoder passwordEncoder;
    private final FileValidator fileValidator;
    private final ExcelUtil excelUtil;
    private final AuthLogMapper authLogMapper;

    @Transactional
    public VendorRes createVendor(LoginRes user, CreateVendorReq req) {
        String password = generatePassword();
        CreateAccountReq accountReq = CreateAccountReq.builder()
                .uid(req.getCode())
                .password(passwordEncoder.encode(password))
                .role(Role.VENDOR.getRoleCode())
                .build();
        authMapper.insertAccount(accountReq);
        authMapper.insertVendor(req);

        mailService.sendInitialPassword(req.getUemail(), password);
        return authMapper.selectVendor(req.getCode());
    }

    @Transactional
    public SalesRes createSales(LoginRes user, CreateSalesReq req) {
        String password = InitialPassword.SALES.getPassword();
        CreateAccountReq accountReq = CreateAccountReq.builder()
                .uid(req.getSgrp())
                .password(passwordEncoder.encode(password))
                .role(Role.SALES_USER.getRoleCode())
                .build();
        authMapper.insertAccount(accountReq);
        authMapper.insertSales(req);

        return authMapper.selectSales(req.getSgrp());
    }

    @Transactional(readOnly = true)
    public PaginationRes<VendorRes> getVendorList(LoginRes user, SearchAccountReq req) {
        List<VendorRes> vendorList = authMapper.searchVendor(req);
        long totalCount = authMapper.searchVendorCount(req);
        int totalPage = (int) Math.ceil((double) totalCount / req.getSize());

        return PaginationRes.<VendorRes>builder()
                .list(vendorList)
                .page(req.getPage())
                .size(req.getSize())
                .totalCount(totalCount)
                .totalPage(totalPage)
                .build();
    }

    @Transactional
    public Void deleteVendorList(LoginRes user, List<SelectVendorReq> req) {
        authMapper.deleteVendorList(req);
        List<SelectAccountReq> selectAccountReqList = req.stream()
                .map(v -> new SelectAccountReq(v.getCode()))
                .toList();
        authMapper.deleteAccount(selectAccountReqList);
        return null;
    }

    @Transactional
    public VendorRes patchVendor(LoginRes user, PatchVendorReq req) {
        authMapper.patchVendor(req);
        return authMapper.selectVendor(req.getCode());
    }

    @Transactional(readOnly = true)
    public PaginationRes<SalesRes> getSalesList(LoginRes user, SearchAccountReq req) {
        List<SalesRes> salesResList = authMapper.searchSales(req);
        long totalCount = authMapper.searchSalesCount(req);
        int totalPage = (int) Math.ceil((double) totalCount / req.getSize());

        return PaginationRes.<SalesRes>builder()
                .list(salesResList)
                .page(req.getPage())
                .size(req.getSize())
                .totalCount(totalCount)
                .totalPage(totalPage)
                .build();
    }

    @Transactional
    public Void deleteSalesList(LoginRes user, List<SelectSalesReq> req) {
        authMapper.deleteSalesList(req);
        List<SelectAccountReq> selectAccountReqList = req.stream()
                .map(s -> new SelectAccountReq(s.getSgrp()))
                .toList();
        authMapper.deleteAccount(selectAccountReqList);
        return null;
    }

    @Transactional
    public SalesRes patchSales(LoginRes user, PatchSalesReq req) {
        authMapper.patchSales(req);
        return authMapper.selectSales(req.getSgrp());
    }

    @Transactional
    public Void initialSalesPassword(LoginRes user, List<SelectSalesReq> req) {
        authMapper.initialSalesPassword(req, passwordEncoder.encode(InitialPassword.SALES.getPassword()));
        return null;
    }

    @Transactional(readOnly = true)
    public List<VendorRes> getSalesVendors(LoginRes user, SelectSalesReq req) {
        return authMapper.getSalesVendors(req);
    }

    @Transactional
    public MasterExcelRowRes uploadMasterFile(LoginRes user, MultipartFile file) {
        fileValidator.validateExcelFile(file, user);
        List<MasterExcelRowReq> masterExcelRowReqList = parseExcel(file);
        validateRows(masterExcelRowReqList);
        validateDuplicateCustomers(masterExcelRowReqList);
        validateDuplicateSgrp(masterExcelRowReqList);

        Map<String, SalesUser> existingSalesUserMap = getExistingSalesUserMap(masterExcelRowReqList);
        Map<String, Vendor> existingVendorMap = getExistingVendorMap(masterExcelRowReqList);
        Map<String, UserAccount> existingUserAccountMap = getExistingUserAccountMap(masterExcelRowReqList);

        int salesUserInsertedCount = 0;
        int salesUserUpdatedCount = 0;
        int vendorInsertedCount = 0;
        int vendorUpdatedCount = 0;
        int userAccountInsertedCount = 0;

        String encodedSalesPassword = passwordEncoder.encode("straumann");

        Map<String, MasterExcelRowReq> uniqueSalesUsers = deduplicateSalesUsers(masterExcelRowReqList);

        for (MasterExcelRowReq row : uniqueSalesUsers.values()) {
            SalesUser existing = existingSalesUserMap.get(row.getSgrp());

            if (existing == null) {
                authMapper.insertSalesUser(row.getSgrp(), row.getPrintedOnForms());
                salesUserInsertedCount++;

                if (!existingUserAccountMap.containsKey(row.getSgrp())) {
                    authMapper.insertUserAccount(
                            row.getSgrp(),
                            encodedSalesPassword,
                            Role.SALES_USER.getRoleCode()
                    );
                    userAccountInsertedCount++;
                    existingUserAccountMap.put(row.getSgrp(), new UserAccount());
                }
                continue;
            }

            if (!Objects.equals(nullSafe(existing.getName()), nullSafe(row.getPrintedOnForms()))) {
                authMapper.updateSalesUserName(row.getSgrp(), row.getPrintedOnForms());
                salesUserUpdatedCount++;
            }
        }

        List<TemporaryPasswordMailTarget> vendorMailTargets = new ArrayList<>();

        for (MasterExcelRowReq row : masterExcelRowReqList) {
            Vendor existing = existingVendorMap.get(row.getCustomer());

            if (existing == null) {
                CreateVendorReq createVendorReq = CreateVendorReq.builder()
                        .code(row.getCustomer())
                        .name(row.getName1())
                        .managerId(row.getSgrp())
                        .representative(row.getRepresentative())
                        .personInChargeName(row.getPrintedOnForms())
                        .contact(row.getTelephone1())
                        .uemail(row.getEmailAddress())
                        .typeOfIndustry(row.getTypeOfIndustry())
                        .typeOfBusiness(row.getTypeOfBusiness())
                        .bizNumber(row.getBizNumber())
                        .city(row.getCity())
                        .street1(row.getStreet1())
                        .street2(row.getStreet2())
                        .build();
                authMapper.insertVendor(
                        createVendorReq
                );
                vendorInsertedCount++;

                if (!existingUserAccountMap.containsKey(row.getCustomer())) {
                    String temporaryPassword = generatePassword();
                    String encodedVendorPassword = passwordEncoder.encode(temporaryPassword);


                    authMapper.insertUserAccount(
                            row.getCustomer(),
                            encodedVendorPassword,
                            Role.VENDOR.getRoleCode()
                    );
                    userAccountInsertedCount++;
                    UserAccount userAccount = new UserAccount();
                    userAccount.setUid(row.getCustomer());
                    userAccount.setPassword(encodedVendorPassword);
                    userAccount.setRole(Integer.valueOf(Role.VENDOR.getRoleCode()));
                    userAccount.setIsPasswordInitialized(false);
                    existingUserAccountMap.put(row.getCustomer(), userAccount);

                    vendorMailTargets.add(
                            TemporaryPasswordMailTarget.builder()
                                    .email(row.getEmailAddress())
                                    .temporaryPassword(temporaryPassword)
                                    .build()
                    );
                }
                continue;
            }

            boolean changed = isVendorChanged(existing, row);

            if (changed) {
                authMapper.updateVendorByCode(
                        row.getCustomer(),
                        row.getName1(),
                        row.getSgrp(),
                        row.getRepresentative(),
                        row.getPrintedOnForms(),
                        row.getTelephone1(),
                        row.getEmailAddress(),
                        row.getTypeOfIndustry(),
                        row.getTypeOfBusiness(),
                        row.getBizNumber(),
                        row.getCity(),
                        row.getStreet1(),
                        row.getStreet2()
                );
                vendorUpdatedCount++;
            }
        }

        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                for (TemporaryPasswordMailTarget target : vendorMailTargets) {
                    mailService.sendInitialPassword(
                            target.getEmail(),
                            target.getTemporaryPassword()
                    );
                }
            }
        });

        return MasterExcelRowRes.builder()
                .totalRows(masterExcelRowReqList.size())
                .salesUserInsertedCount(salesUserInsertedCount)
                .salesUserUpdatedCount(salesUserUpdatedCount)
                .vendorInsertedCount(vendorInsertedCount)
                .vendorUpdatedCount(vendorUpdatedCount)
                .userAccountInsertedCount(userAccountInsertedCount)
                .build();
    }

    private Map<String, MasterExcelRowReq> deduplicateSalesUsers(List<MasterExcelRowReq> rows) {
        Map<String, MasterExcelRowReq> result = new LinkedHashMap<>();
        for (MasterExcelRowReq row : rows) {
            result.putIfAbsent(row.getSgrp(), row);
        }
        return result;
    }

    private Map<String, SalesUser> getExistingSalesUserMap(List<MasterExcelRowReq> rows) {
        List<String> sgrpCodes = rows.stream()
                .map(MasterExcelRowReq::getSgrp)
                .filter(Objects::nonNull)
                .distinct()
                .toList();

        if (sgrpCodes.isEmpty()) return new HashMap<>();

        return authMapper.findSalesUsersBySgrpCodes(sgrpCodes).stream()
                .collect(Collectors.toMap(SalesUser::getSgrpCode, Function.identity()));
    }

    private Map<String, Vendor> getExistingVendorMap(List<MasterExcelRowReq> rows) {
        List<String> codes = rows.stream()
                .map(MasterExcelRowReq::getCustomer)
                .filter(Objects::nonNull)
                .distinct()
                .toList();

        if (codes.isEmpty()) return new HashMap<>();

        return authMapper.findVendorsByCodes(codes).stream()
                .collect(Collectors.toMap(Vendor::getCode, Function.identity()));
    }

    private Map<String, UserAccount> getExistingUserAccountMap(List<MasterExcelRowReq> rows) {
        Set<String> uids = new HashSet<>();

        for (MasterExcelRowReq row : rows) {
            if (row.getCustomer() != null) {
                uids.add(row.getCustomer());
            }
            if (row.getSgrp() != null) {
                uids.add(row.getSgrp());
            }
        }

        if (uids.isEmpty()) return new HashMap<>();

        return authMapper.findByUids(new ArrayList<>(uids)).stream()
                .collect(Collectors.toMap(UserAccount::getUid, Function.identity()));
    }

    private List<MasterExcelRowReq> parseExcel(MultipartFile file) {
        try (InputStream is = file.getInputStream();
             Workbook workbook = WorkbookFactory.create(is)) {

            Sheet sheet = workbook.getSheetAt(0);
            if (sheet == null) {
                throw new IllegalArgumentException("시트가 존재하지 않습니다.");
            }

            Row headerRow = sheet.getRow(0);
            if (headerRow == null) {
                throw new IllegalArgumentException("헤더 행이 존재하지 않습니다.");
            }

            Map<String, Integer> headerMap = excelUtil.createHeaderMap(sheet);

            List<MasterExcelRowReq> rows = new ArrayList<>();

            for (int i = 1; i <= sheet.getLastRowNum(); i++) {
                Row row = sheet.getRow(i);
                if (row == null) continue;

                MasterExcelRowReq excelRow = MasterExcelRowReq.builder()
                        .excelRowNum(i + 1)
                        .customer(excelUtil.getString(row, headerMap, "Customer"))
                        .printedOnForms(excelUtil.getString(row, headerMap, "Printed on forms"))
                        .name1(excelUtil.getString(row, headerMap, "Name 1"))
                        .representative(excelUtil.getString(row, headerMap, "Name of Representative"))
                        .telephone1(excelUtil.getString(row, headerMap, "Telephone 1"))
                        .emailAddress(excelUtil.getString(row, headerMap, "E-Mail Address"))
                        .sgrp(excelUtil.getString(row, headerMap, "SGrp"))
                        .typeOfIndustry(excelUtil.getString(row, headerMap, "Type of Industry"))
                        .typeOfBusiness(excelUtil.getString(row, headerMap, "Type of Business"))
                        .bizNumber(excelUtil.getString(row, headerMap, "Tax Number 2"))
                        .city(excelUtil.getString(row, headerMap, "City"))
                        .street1(excelUtil.getString(row, headerMap, "street"))
                        .street2(excelUtil.getString(row, headerMap, "Street 2"))
                        .build();

                rows.add(excelRow);
            }

            if (rows.isEmpty()) {
                throw new IllegalArgumentException("업로드할 데이터가 없습니다.");
            }

            return rows;

        } catch (IOException e) {
            throw new RuntimeException("엑셀 파일을 읽는 중 오류가 발생했습니다.", e);
        }
    }

    private void validateRows(List<MasterExcelRowReq> rows) {
        for (MasterExcelRowReq row : rows) {
            if (row.getCustomer() == null) {
                throw new IllegalArgumentException(row.getExcelRowNum() + "행: Customer는 필수입니다.");
            }
            if (row.getName1() == null) {
                throw new IllegalArgumentException(row.getExcelRowNum() + "행: Name 1은 필수입니다.");
            }
            if (row.getSgrp() == null) {
                throw new IllegalArgumentException(row.getExcelRowNum() + "행: SGrp는 필수입니다.");
            }
            if (row.getPrintedOnForms() == null) {
                throw new IllegalArgumentException(row.getExcelRowNum() + "행: Printed on forms는 필수입니다.");
            }
        }
    }

    private void validateDuplicateCustomers(List<MasterExcelRowReq> rows) {
        Map<String, MasterExcelRowReq> map = new HashMap<>();

        for (MasterExcelRowReq row : rows) {
            MasterExcelRowReq existing = map.get(row.getCustomer());

            if (existing == null) {
                map.put(row.getCustomer(), row);
                continue;
            }

            boolean same = Objects.equals(nullSafe(existing.getName1()), nullSafe(row.getName1()))
                    && Objects.equals(nullSafe(existing.getRepresentative()), nullSafe(row.getRepresentative()))
                    && Objects.equals(nullSafe(existing.getPrintedOnForms()), nullSafe(row.getPrintedOnForms()))
                    && Objects.equals(nullSafe(existing.getTelephone1()), nullSafe(row.getTelephone1()))
                    && Objects.equals(nullSafe(existing.getEmailAddress()), nullSafe(row.getEmailAddress()))
                    && Objects.equals(nullSafe(existing.getSgrp()), nullSafe(row.getSgrp()));

            if (!same) {
                throw new IllegalArgumentException(
                        "동일 Customer에 서로 다른 값이 존재합니다. customer=" + row.getCustomer()
                );
            }
        }
    }

    private void validateDuplicateSgrp(List<MasterExcelRowReq> rows) {
        Map<String, String> sgrpNameMap = new HashMap<>();

        for (MasterExcelRowReq row : rows) {
            String existingName = sgrpNameMap.get(row.getSgrp());

            if (existingName == null) {
                sgrpNameMap.put(row.getSgrp(), row.getPrintedOnForms());
                continue;
            }

            if (!Objects.equals(nullSafe(existingName), nullSafe(row.getPrintedOnForms()))) {
                throw new IllegalArgumentException(
                        "동일 SGrp에 서로 다른 Printed on forms 값이 존재합니다. SGrp=" + row.getSgrp()
                );
            }
        }
    }

    private boolean isVendorChanged(Vendor existing, MasterExcelRowReq row) {
        return !Objects.equals(nullSafe(existing.getName()), nullSafe(row.getName1()))
                || !Objects.equals(nullSafe(existing.getManagerId()), nullSafe(row.getSgrp()))
                || !Objects.equals(nullSafe(existing.getRepresentative()), nullSafe(row.getRepresentative()))
                || !Objects.equals(nullSafe(existing.getPersonInChargeName()), nullSafe(row.getPrintedOnForms()))
                || !Objects.equals(nullSafe(existing.getContact()), nullSafe(row.getTelephone1()))
                || !Objects.equals(nullSafe(existing.getUemail()), nullSafe(row.getEmailAddress()))
                || !Objects.equals(nullSafe(existing.getTypeOfIndustry()), nullSafe(row.getTypeOfIndustry()))
                || !Objects.equals(nullSafe(existing.getTypeOfBusiness()), nullSafe(row.getTypeOfBusiness()))
                || !Objects.equals(nullSafe(existing.getBizNumber()), nullSafe(row.getBizNumber()))
                || !Objects.equals(nullSafe(existing.getCity()), nullSafe(row.getCity()))
                || !Objects.equals(nullSafe(existing.getStreet1()), nullSafe(row.getStreet1()))
                || !Objects.equals(nullSafe(existing.getStreet2()), nullSafe(row.getStreet2()));
    }

    private String nullSafe(String value) {
        return value == null ? "" : value.trim();
    }

    @Transactional(readOnly = true)
    public List<TodaySessionRes> getTodaySessionList(LoginRes user) {
        return authLogMapper.getTodaySessionList();
    }

    @Transactional(readOnly = true)
    public List<MonthlySessionRes> getMonthlySession(LoginRes user) {
        return authLogMapper.getMonthlySession();
    }
}
