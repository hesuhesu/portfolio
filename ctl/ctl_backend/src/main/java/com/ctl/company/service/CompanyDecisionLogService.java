package com.ctl.company.service;

import com.ctl.common.entity.DecisionLog;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.excel.ExcelExportRequest;
import com.ctl.common.excel.ExcelExporter;
import com.ctl.common.model.Member;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.company.dto.req.DecisionLogCreateReq;
import com.ctl.company.dto.req.DecisionLogExportReq;
import com.ctl.company.dto.req.DecisionLogListReq;
import com.ctl.company.dto.req.DecisionLogUpdateReq;
import com.ctl.company.dto.res.DecisionLogDetailRes;
import com.ctl.company.dto.res.DecisionLogListItemRes;
import com.ctl.company.mapper.CompanyDecisionLogMapper;
import com.ctl.company.support.CompanyDecisionLogListExcelColumns;
import com.ctl.company.support.DecisionLogListSortColumns;
import com.ctl.special.support.DecisionLogListSearchColumns;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.DECISION_LOG_ID_DUPLICATE;

@Service
@RequiredArgsConstructor
@Slf4j
public class CompanyDecisionLogService {

    private final CompanyDecisionLogMapper companyDecisionLogMapper;
    private final ExcelExporter excelExporter;
    private final SearchFieldParser searchFieldParser;

    /** 업체별 판단로그 목록 페이징 조회 */
    @Transactional(readOnly = true)
    public PageRes<DecisionLogListItemRes> getDecisionLogs(Long companyId, DecisionLogListReq req) {
        requireCompany(companyId);

        DecisionLogListReq pageReq = req != null ? req : new DecisionLogListReq();
        int page = Math.max(pageReq.getPage(), 1);
        int size = pageReq.getSize() > 0 ? pageReq.getSize() : 20;

        String searchKeyword = normalizeSearchKeyword(pageReq.getSearchKeyword());
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(pageReq.getSearchField(), DecisionLogListSearchColumns.ALLOWED);
        String orderBy = PageSortResolver.resolveOrderBy(
                pageReq.getSortBy(),
                pageReq.getSortDirection(),
                DecisionLogListSortColumns.ALLOWED,
                DecisionLogListSortColumns.DEFAULT_SORT_BY,
                DecisionLogListSortColumns.DEFAULT_DIRECTION
        );

        int totalCount = companyDecisionLogMapper.countDecisionLogs(
                companyId,
                pageReq.getStartDate(),
                pageReq.getEndDate(),
                searchKeyword,
                searchFields
        );
        List<DecisionLogListItemRes> contents = companyDecisionLogMapper.findDecisionLogs(
                companyId,
                pageReq.getStartDate(),
                pageReq.getEndDate(),
                searchKeyword,
                searchFields,
                orderBy,
                (page - 1) * size,
                size
        );

        return PageRes.of(contents, page, size, totalCount);
    }

    /** 업체별 판단로그 목록 엑셀 추출 (목록 조회와 동일 필터, 페이징 없음) */
    @Transactional(readOnly = true)
    public byte[] exportDecisionLogs(Long companyId, DecisionLogExportReq req) {
        requireCompany(companyId);

        DecisionLogExportReq exportReq = req != null ? req : new DecisionLogExportReq();
        String searchKeyword = normalizeSearchKeyword(exportReq.getSearchKeyword());
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(exportReq.getSearchField(), DecisionLogListSearchColumns.ALLOWED);
        String orderBy = PageSortResolver.resolveOrderBy(
                exportReq.getSortBy(),
                exportReq.getSortDirection(),
                DecisionLogListSortColumns.ALLOWED,
                DecisionLogListSortColumns.DEFAULT_SORT_BY,
                DecisionLogListSortColumns.DEFAULT_DIRECTION
        );

        List<DecisionLogListItemRes> rows = companyDecisionLogMapper.findAllDecisionLogs(
                companyId,
                exportReq.getStartDate(),
                exportReq.getEndDate(),
                searchKeyword,
                searchFields,
                orderBy
        );

        return excelExporter.export(
                ExcelExportRequest.<DecisionLogListItemRes>builder()
                        .sheetName(CompanyDecisionLogListExcelColumns.SHEET_NAME)
                        .fileName(CompanyDecisionLogListExcelColumns.FILE_NAME)
                        .columns(CompanyDecisionLogListExcelColumns.columns())
                        .rows(rows)
                        .build()
        );
    }

    /** 판단로그 단일 상세 조회 */
    @Transactional(readOnly = true)
    public DecisionLogDetailRes getDecisionLogDetail(Long companyId, Long decisionLogId) {
        requireCompany(companyId);
        return requireDecisionLogDetailOfCompany(companyId, decisionLogId);
    }

    /** 판단로그 단일 등록 */
    @Transactional
    public DecisionLogDetailRes createDecisionLog(Long companyId, DecisionLogCreateReq req) {
        requireCompany(companyId);

        String logId = req.getLogId().trim();
        validateUniqueLogId(logId, companyId, null);

        Long actorId = resolveCurrentMemberId();
        DecisionLog decisionLog = DecisionLog.builder()
                .logId(logId)
                .inv(req.getInv().trim())
                .blNo(normalizeBlNo(req.getBlNo()))
                .author(req.getAuthor().trim())
                .content(normalizeContent(req.getContent()))
                .companyId(companyId)
                .createdBy(actorId)
                .updatedBy(actorId)
                .build();
        companyDecisionLogMapper.insertDecisionLog(decisionLog);

        log.info("판단로그 등록 완료 - decisionLogId={}, companyId={}", decisionLog.getId(), companyId);

        return requireDecisionLogDetailOfCompany(companyId, decisionLog.getId());
    }

    /** 판단로그 단일 수정 */
    @Transactional
    public DecisionLogDetailRes updateDecisionLog(Long companyId, DecisionLogUpdateReq req) {
        requireDecisionLogOfCompany(companyId, req.getId());

        String logId = req.getLogId().trim();
        validateUniqueLogId(logId, companyId, req.getId());

        DecisionLog decisionLog = DecisionLog.builder()
                .id(req.getId())
                .logId(logId)
                .inv(req.getInv().trim())
                .blNo(normalizeBlNo(req.getBlNo()))
                .author(req.getAuthor().trim())
                .content(normalizeContent(req.getContent()))
                .updatedBy(resolveCurrentMemberId())
                .build();
        companyDecisionLogMapper.updateDecisionLog(decisionLog);

        log.info("판단로그 수정 완료 - decisionLogId={}, companyId={}", req.getId(), companyId);

        return requireDecisionLogDetailOfCompany(companyId, req.getId());
    }

    /** 판단로그 단일 삭제 */
    @Transactional
    public void deleteDecisionLog(Long companyId, Long decisionLogId) {
        requireDecisionLogOfCompany(companyId, decisionLogId);
        companyDecisionLogMapper.deleteDecisionLogById(decisionLogId);

        log.info("판단로그 삭제 완료 - decisionLogId={}, companyId={}", decisionLogId, companyId);
    }

    private void requireCompany(Long companyId) {
        if (!companyDecisionLogMapper.existsCompanyById(companyId)) {
            log.warn("업체 조회 실패 - companyId={}", companyId);
            throw new CommonExceptions(DATA_NOT_FOUND, " [업체]");
        }
    }

    /** path companyId와 판단로그 소속 업체 일치 검증 */
    private DecisionLog requireDecisionLogOfCompany(Long companyId, Long decisionLogId) {
        DecisionLog decisionLog = companyDecisionLogMapper.findDecisionLogById(decisionLogId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (!companyId.equals(decisionLog.getCompanyId())) {
            log.warn("판단로그 업체 불일치 - decisionLogId={}, companyId={}", decisionLogId, companyId);
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        return decisionLog;
    }

    private DecisionLogDetailRes requireDecisionLogDetailOfCompany(Long companyId, Long decisionLogId) {
        DecisionLogDetailRes detail = companyDecisionLogMapper.findDecisionLogDetailById(decisionLogId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (detail.getCompany() == null || !companyId.equals(detail.getCompany().getId())) {
            log.warn("판단로그 상세 업체 불일치 - decisionLogId={}, companyId={}", decisionLogId, companyId);
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        return detail;
    }

    /** 동일 업체 내 판단로그 ID 중복 검증 */
    private void validateUniqueLogId(String logId, Long companyId, Long excludeDecisionLogId) {
        boolean duplicated = excludeDecisionLogId == null
                ? companyDecisionLogMapper.existsByLogIdAndCompanyId(logId, companyId)
                : companyDecisionLogMapper.existsByLogIdAndCompanyIdExcludingId(
                        logId, companyId, excludeDecisionLogId);

        if (duplicated) {
            log.warn("판단로그 ID 중복 - logId={}, companyId={}, excludeDecisionLogId={}",
                    logId, companyId, excludeDecisionLogId);
            throw new CommonExceptions(DECISION_LOG_ID_DUPLICATE);
        }
    }

    private Long resolveCurrentMemberId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof Member member) {
            return member.getId();
        }
        return null;
    }

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (searchKeyword == null || searchKeyword.isBlank()) {
            return null;
        }
        return searchKeyword.trim();
    }

    private static String normalizeContent(String content) {
        if (content == null || content.isBlank()) {
            return null;
        }
        return content.trim();
    }

    private static String normalizeBlNo(String blNo) {
        if (blNo == null || blNo.isBlank()) {
            return null;
        }
        return blNo.trim();
    }
}
