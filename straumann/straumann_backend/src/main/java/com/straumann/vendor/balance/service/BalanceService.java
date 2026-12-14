package com.straumann.vendor.balance.service;

import com.straumann.common.PaginationRes;
import com.straumann.common.file.excel.ExcelUtil;
import com.straumann.common.exception.CommonExceptions;
import com.straumann.common.file.validator.FileValidator;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.enums.Role;
import com.straumann.user.auth.mapper.AuthMapper;
import com.straumann.user.auth.service.VendorScopeService;
import com.straumann.vendor.balance.dto.req.DeleteBalancePerKeyReq;
import com.straumann.vendor.balance.dto.req.DeleteBalanceReq;
import com.straumann.vendor.balance.dto.req.GetBalanceReq;
import com.straumann.vendor.balance.dto.req.UploadBalanceReq;
import com.straumann.vendor.balance.dto.res.DeleteBalanceRes;
import com.straumann.vendor.balance.dto.res.GetBalanceRes;
import com.straumann.vendor.balance.mapper.BalanceMapper;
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
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import static com.straumann.common.exception.enums.ExceptionEnum.*;
import static com.straumann.common.file.eums.Type.BALANCE;
import static com.straumann.common.file.eums.Type.TRANSACTION_BALANCE;

@Service
@RequiredArgsConstructor
@Slf4j
public class BalanceService {
    private final AuthMapper authMapper;
    private final VendorScopeService vendorScopeService;
    private final BalanceMapper balanceMapper;
    private final FileValidator fileValidator;
    private final ExcelUtil excelUtil;
    @Transactional
    public Void readAndUpdate(MultipartFile file, LoginRes user) throws Exception {
        fileValidator.validateExcelFile(file, user);
        List<UploadBalanceReq> uploadBalanceReqList = new ArrayList<>();

        String identifyNum = String.format(
                "%s_%s_%s_%s",
                user.getUid(),
                TRANSACTION_BALANCE.name(),
                file.getOriginalFilename(),
                LocalDateTime.now()
        );

        try(InputStream is = file.getInputStream(); Workbook workbook = new XSSFWorkbook(is)) {
            Sheet sheet = workbook.getSheetAt(0);
            if(sheet == null) {
                log.warn("readAndUpdate 에러 - 에러메시지 : {}, 시간 : {}, user : {}", "시트가없습니다.", LocalDateTime.now(), user.getUid());
                throw new CommonExceptions(NO_SHEET);
            }

            uploadBalanceReqList = excelUtil.readSheet(sheet, ctx -> {
                Row row = ctx.getRow();
                int r = ctx.getRowIndex();

                String code = excelUtil.getString(row.getCell(0));

                if (code == null || code.isBlank()) {
                    return null;
                }

                return UploadBalanceReq.builder()
                        .excelRowNum(r + 1)
                        .code(excelUtil.getString(row.getCell(0)))
                        .totalBalance(excelUtil.getInteger(row.getCell(4)))
                        .withIn90Days(excelUtil.getInteger(row.getCell(5)))
                        .days91_120Balance(excelUtil.getInteger(row.getCell(6)))
                        .days121_150Balance(excelUtil.getInteger(row.getCell(7)))
                        .days151_180Balance(excelUtil.getInteger(row.getCell(8)))
                        .days181_210Balance(excelUtil.getInteger(row.getCell(9)))
                        .over211DaysBalance(excelUtil.getInteger(row.getCell(10)))
                        .baseDate(excelUtil.getDateTime(row.getCell(11)))
                        .identifyKey(identifyNum)
                        .address(excelUtil.getString(row.getCell(1)))
                        .country(excelUtil.getString(row.getCell(2)))
                        .currency(excelUtil.getString(row.getCell(3)))
                        .build();
            });
            uploadBalanceReqList = uploadBalanceReqList.stream()
                    .filter(Objects::nonNull)
                    .toList();

            balanceMapper.insertBalanceList(uploadBalanceReqList);
        }
        return null;
    }

    @Transactional(readOnly = true)
    public PaginationRes<GetBalanceRes> getBalance(LoginRes user, GetBalanceReq req) {
        if (!req.getCode().isBlank() && !vendorScopeService.canAccessVendor(user, req.getCode())) {
            log.warn("[getBalance] 접근 권한 없음 - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        if(Objects.equals(user.getRole(), Role.VENDOR.getRoleCode())) {
            req.setCode(user.getUid());
        }
        long totalCount = balanceMapper.selectBalanceWithCodeCount(req, user);
        int totalPage = (int) Math.ceil((double) totalCount / req.getSize());
        List<GetBalanceRes> getBalanceResList = balanceMapper.selectBalanceWithCode(req, user);
        return PaginationRes.<GetBalanceRes>builder()
                .list(getBalanceResList)
                .page(req.getPage())
                .size(req.getSize())
                .totalCount(totalCount)
                .totalPage(totalPage)
                .build();
    }

    @Transactional
    public DeleteBalanceRes deleteBalance(LoginRes user, DeleteBalanceReq req) {
        int deleteCount = balanceMapper.deleteBalance(req);
        if(deleteCount <= 0) {
            log.warn("[deleteBalance] 해당 잔액 데이터가 삭제되지 않음 - user : {}, req : {}, deleteCount : {}", user.getUid(), req, deleteCount);
            throw new CommonExceptions(DELETE_FAIL);
        }
        return DeleteBalanceRes.builder()
                .deleteCount(deleteCount)
                .build();
    }

    @Transactional
    public DeleteBalanceRes deleteBalancePerIdentifyKey(LoginRes user, DeleteBalancePerKeyReq req) {
        int deleteCount = balanceMapper.deleteBalancePerKey(req);
        if(deleteCount <= 0) {
            log.warn("[deleteBalancePerIdentifyKey] 해당 잔액 데이터가 삭제되지 않음 - user : {}, req : {}, deleteCount : {}", user.getUid(), req, deleteCount);
            throw new CommonExceptions(DELETE_FAIL);
        }
        return DeleteBalanceRes.builder()
                .deleteCount(deleteCount)
                .build();
    }
}
