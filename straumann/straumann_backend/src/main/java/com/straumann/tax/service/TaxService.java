package com.straumann.tax.service;

import com.straumann.common.PaginationRes;
import com.straumann.common.exception.CommonExceptions;
import com.straumann.common.file.excel.ExcelUtil;
import com.straumann.common.file.validator.FileValidator;
import com.straumann.tax.dto.req.DeleteTaxPerIdentifyKeyReq;
import com.straumann.tax.dto.req.DeleteTaxReq;
import com.straumann.tax.dto.req.GetTaxListReq;
import com.straumann.tax.dto.req.InsertTaxReq;
import com.straumann.tax.dto.res.GetTaxListRes;
import com.straumann.tax.mapper.TaxMapper;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.enums.Role;
import com.straumann.user.auth.mapper.AuthMapper;
import com.straumann.user.auth.service.VendorScopeService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import static com.straumann.common.exception.enums.ExceptionEnum.*;
import static com.straumann.common.file.eums.Type.TAX;

@Service
@RequiredArgsConstructor
@Slf4j
public class TaxService {
    private final TaxMapper taxMapper;
    private final AuthMapper authMapper;
    private final VendorScopeService vendorScopeService;
    private final ExcelUtil excelUtil;
    private final FileValidator fileValidator;

    @Transactional
    public Void uploadTaxFile(LoginRes user, MultipartFile taxFile) throws Exception {
        fileValidator.validateExcelFile(taxFile, user);

        String identifyNum = String.format(
                "%s_%s_%s_%s",
                user.getUid(),
                TAX.name(),
                taxFile.getOriginalFilename(),
                LocalDateTime.now()
        );


        try (InputStream is = taxFile.getInputStream(); Workbook workbook = new XSSFWorkbook(is)) {
            Sheet sheet = workbook.getSheet("Sheet1");

            if (sheet == null) {
                log.warn("uploadTaxFile 에러 - 에러메시지 : {}, 시간 : {}, user : {}", "시트가없습니다.", LocalDateTime.now(), user.getUid());
                throw new CommonExceptions(NO_SHEET);
            }

            Map<String, Integer> headerMap = excelUtil.createHeaderMap(sheet, "Tax Inv. No.");
            log.info("header Map디버깅 : {}", headerMap);
            List<InsertTaxReq> insertTaxReqList = excelUtil.readSheet(sheet, ctx -> {
                Row row = ctx.getRow();
                int r = ctx.getRowIndex();

                return InsertTaxReq.builder()
                        .excelRowNum(r + 1)
                        .code(excelUtil.getString(row, headerMap, "Customer"))
                        .invoiceDate(excelUtil.getDate(row, headerMap, "Tax Inv. Date"))
                        .docAmount(excelUtil.getInteger(row, headerMap, "Doc. Amt."))
                        .baseAmount(excelUtil.getInteger(row, headerMap, "Base Amt."))
                        .taxAmount(excelUtil.getInteger(row, headerMap, "Tax Amt."))
                        .identifyKey(identifyNum)
                        .invoiceNo(excelUtil.getString(row, headerMap, "Tax Inv. No."))
                        .crcy(excelUtil.getString(row, headerMap, "Crcy"))
                        .build();
            }, 4);

            taxMapper.insertTax(insertTaxReqList);
        }
        return null;
    }

    @Transactional(readOnly = true)
    public PaginationRes<GetTaxListRes> getTaxList(LoginRes user, GetTaxListReq req) {
        if (!req.getCode().isBlank() && !vendorScopeService.canAccessVendor(user, req.getCode())) {
            log.warn("[getTaxList] 접근 권한 없음 - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        if(Objects.equals(user.getRole(), Role.VENDOR.getRoleCode())) {
            req.setCode(user.getUid());
        }

        long totalCount = taxMapper.countTaxWithCodeAndYear(req, user);
        int totalPage = (int) Math.ceil((double) totalCount / req.getLimit());
        List<GetTaxListRes> getTaxListResList = taxMapper.selectTaxWithCodeAndYear(req, user);

        return PaginationRes.<GetTaxListRes>builder()
                .list(getTaxListResList)
                .page(req.getPage())
                .size(req.getLimit())
                .totalCount(totalCount)
                .totalPage(totalPage)
                .build();
    }

    @Transactional
    public Void deleteTax(LoginRes user, DeleteTaxReq req) {
        int deleteCount = taxMapper.deleteTax(req);
        if(deleteCount <= 0) {
            log.warn("deleteTax 에러 [삭제된 데이터가 없음] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(DELETE_FAIL);
        }
        return null;
    }

    @Transactional
    public Void deleteTaxPerIdentifyKey(LoginRes user, DeleteTaxPerIdentifyKeyReq req) {
        int deleteCount = taxMapper.deleteTaxPerIdentifyKey(req);
        if(deleteCount <= 0) {
            log.warn("deleteTaxPerIdentifyKey 에러 [삭제된 데이터가 없음] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(DELETE_FAIL);
        }
        return null;
    }
}
