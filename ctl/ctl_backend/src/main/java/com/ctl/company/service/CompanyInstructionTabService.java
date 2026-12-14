package com.ctl.company.service;

import com.ctl.common.entity.Instruction;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.company.dto.req.InstructionCreateReq;
import com.ctl.company.dto.req.InstructionListReq;
import com.ctl.company.dto.req.InstructionUpdateReq;
import com.ctl.company.dto.res.InstructionDetailRes;
import com.ctl.company.dto.res.InstructionListItemRes;
import com.ctl.company.mapper.CompanyInstructionTabMapper;
import com.ctl.company.support.InstructionListSearchColumns;
import com.ctl.company.support.InstructionListSortColumns;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.INSTRUCTION_ID_DUPLICATE;

/** 업체관리 Tab4 — 요청사항(지시사항) CRUD */
@Service
@RequiredArgsConstructor
@Slf4j
public class CompanyInstructionTabService {

    private final CompanyInstructionTabMapper companyInstructionTabMapper;
    private final SearchFieldParser searchFieldParser;

    @Transactional(readOnly = true)
    public PageRes<InstructionListItemRes> getInstructions(Long companyId, InstructionListReq req) {
        requireCompany(companyId);

        InstructionListReq pageReq = req != null ? req : new InstructionListReq();
        int page = Math.max(pageReq.getPage(), 1);
        int size = pageReq.getSize() > 0 ? pageReq.getSize() : 20;

        String searchKeyword = normalizeSearchKeyword(pageReq.getSearchKeyword());
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(pageReq.getSearchField(), InstructionListSearchColumns.ALLOWED);
        String orderBy = PageSortResolver.resolveOrderBy(
                pageReq.getSortBy(),
                pageReq.getSortDirection(),
                InstructionListSortColumns.ALLOWED,
                InstructionListSortColumns.DEFAULT_SORT_BY,
                InstructionListSortColumns.DEFAULT_DIRECTION
        );

        int totalCount = companyInstructionTabMapper.countInstructions(
                companyId,
                pageReq.getStartDate(),
                pageReq.getEndDate(),
                searchKeyword,
                searchFields
        );
        List<InstructionListItemRes> contents = companyInstructionTabMapper.findInstructions(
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

    @Transactional(readOnly = true)
    public InstructionDetailRes getInstructionDetail(Long companyId, Long instructionId) {
        requireCompany(companyId);
        return requireInstructionDetailOfCompany(companyId, instructionId);
    }

    @Transactional
    public InstructionDetailRes createInstruction(Long companyId, InstructionCreateReq req) {
        requireCompany(companyId);

        String instructionId = req.getInstructionId().trim();
        validateUniqueInstructionId(instructionId, companyId, null);

        Long actorId = resolveCurrentMemberId();
        Instruction instruction = Instruction.builder()
                .instructionId(instructionId)
                .title(req.getTitle().trim())
                .author(req.getAuthor().trim())
                .content(normalizeContent(req.getContent()))
                .companyId(companyId)
                .createdBy(actorId)
                .updatedBy(actorId)
                .build();
        companyInstructionTabMapper.insertInstruction(instruction);

        log.info("업체 지시사항 등록 완료 - instructionPk={}, companyId={}", instruction.getId(), companyId);

        return requireInstructionDetailOfCompany(companyId, instruction.getId());
    }

    @Transactional
    public InstructionDetailRes updateInstruction(Long companyId, InstructionUpdateReq req) {
        requireInstructionOfCompany(companyId, req.getId());

        String instructionId = req.getInstructionId().trim();
        validateUniqueInstructionId(instructionId, companyId, req.getId());

        Instruction instruction = Instruction.builder()
                .id(req.getId())
                .instructionId(instructionId)
                .title(req.getTitle().trim())
                .author(req.getAuthor().trim())
                .content(normalizeContent(req.getContent()))
                .updatedBy(resolveCurrentMemberId())
                .build();
        companyInstructionTabMapper.updateInstruction(instruction);

        log.info("업체 지시사항 수정 완료 - instructionPk={}, companyId={}", req.getId(), companyId);

        return requireInstructionDetailOfCompany(companyId, req.getId());
    }

    @Transactional
    public void deleteInstruction(Long companyId, Long instructionId) {
        requireInstructionOfCompany(companyId, instructionId);
        companyInstructionTabMapper.deleteInstructionById(instructionId);

        log.info("업체 지시사항 삭제 완료 - instructionPk={}, companyId={}", instructionId, companyId);
    }

    private void requireCompany(Long companyId) {
        if (!companyInstructionTabMapper.existsCompanyById(companyId)) {
            log.warn("업체 조회 실패 - companyId={}", companyId);
            throw new CommonExceptions(DATA_NOT_FOUND, " [업체]");
        }
    }

    private Instruction requireInstructionOfCompany(Long companyId, Long instructionId) {
        Instruction instruction = companyInstructionTabMapper.findInstructionById(instructionId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (!companyId.equals(instruction.getCompanyId())) {
            log.warn("지시사항 업체 불일치 - instructionPk={}, companyId={}", instructionId, companyId);
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        return instruction;
    }

    private InstructionDetailRes requireInstructionDetailOfCompany(Long companyId, Long instructionId) {
        InstructionDetailRes detail = companyInstructionTabMapper.findInstructionDetailById(instructionId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (detail.getCompany() == null || !companyId.equals(detail.getCompany().getId())) {
            log.warn("지시사항 상세 업체 불일치 - instructionPk={}, companyId={}", instructionId, companyId);
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        return detail;
    }

    private void validateUniqueInstructionId(String instructionId, Long companyId, Long excludeId) {
        boolean duplicated = excludeId == null
                ? companyInstructionTabMapper.existsByInstructionIdAndCompanyId(instructionId, companyId)
                : companyInstructionTabMapper.existsByInstructionIdAndCompanyIdExcludingId(
                        instructionId, companyId, excludeId);

        if (duplicated) {
            log.warn("지시사항 ID 중복 - instructionId={}, companyId={}, excludeId={}",
                    instructionId, companyId, excludeId);
            throw new CommonExceptions(INSTRUCTION_ID_DUPLICATE);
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
}
