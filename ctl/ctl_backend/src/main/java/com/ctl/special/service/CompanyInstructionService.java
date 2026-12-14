package com.ctl.special.service;

import com.ctl.common.entity.CompanyInstruction;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.model.MemberRole;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.special.dto.req.CompanyInstructionCreateReq;
import com.ctl.special.dto.req.CompanyInstructionListReq;
import com.ctl.special.dto.req.CompanyInstructionUpdateReq;
import com.ctl.special.dto.res.CompanyInstructionDetailRes;
import com.ctl.special.dto.res.CompanyInstructionListItemRes;
import com.ctl.special.mapper.CompanyInstructionMapper;
import com.ctl.special.support.CompanyInstructionListSearchColumns;
import com.ctl.special.support.CompanyInstructionListSortColumns;
import java.util.List;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.ACCESS_DENIED;
import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.INSTRUCTION_ID_DUPLICATE;

@Service
@RequiredArgsConstructor
@Slf4j
public class CompanyInstructionService {

    private final CompanyInstructionMapper companyInstructionMapper;
    private final SearchFieldParser searchFieldParser;

    /** 업체 지시사항 목록 페이징 조회 */
    @Transactional(readOnly = true)
    public PageRes<CompanyInstructionListItemRes> getCompanyInstructions(CompanyInstructionListReq req) {
        CompanyInstructionListReq pageReq = req != null ? req : new CompanyInstructionListReq();
        int page = Math.max(pageReq.getPage(), 1);
        int size = pageReq.getSize() > 0 ? pageReq.getSize() : 20;

        String searchKeyword = normalizeSearchKeyword(pageReq.getSearchKeyword());
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(pageReq.getSearchField(), CompanyInstructionListSearchColumns.ALLOWED);
        String orderBy = PageSortResolver.resolveOrderBy(
                pageReq.getSortBy(),
                pageReq.getSortDirection(),
                CompanyInstructionListSortColumns.ALLOWED,
                CompanyInstructionListSortColumns.DEFAULT_SORT_BY,
                CompanyInstructionListSortColumns.DEFAULT_DIRECTION
        );

        int totalCount = companyInstructionMapper.countCompanyInstructions(
                pageReq.getStartDate(),
                pageReq.getEndDate(),
                searchKeyword,
                searchFields
        );
        List<CompanyInstructionListItemRes> contents = companyInstructionMapper.findCompanyInstructions(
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

    /** 업체 지시사항 단일 등록 — 작성자는 로그인 회원(created_by)으로 저장 */
    @Transactional
    public CompanyInstructionDetailRes createCompanyInstruction(CompanyInstructionCreateReq req) {
        String instructionId = req.getInstructionId().trim();
        validateUniqueInstructionId(instructionId, null);

        Long actorId = resolveCurrentMemberId();
        CompanyInstruction instruction = CompanyInstruction.builder()
                .instructionId(instructionId)
                .title(req.getTitle().trim())
                .content(req.getContent().trim())
                .createdBy(actorId)
                .updatedBy(actorId)
                .build();
        companyInstructionMapper.insertCompanyInstruction(instruction);

        log.info("업체 지시사항 등록 완료 - id={}, instructionId={}", instruction.getId(), instructionId);

        return requireCompanyInstructionDetail(instruction.getId());
    }

    /** 업체 지시사항 단일 수정 — 작성자 본인 또는 관리자만 가능 */
    @Transactional
    public CompanyInstructionDetailRes updateCompanyInstruction(CompanyInstructionUpdateReq req) {
        CompanyInstruction existing = requireCompanyInstruction(req.getId());
        requireModifyPermission(existing);

        String instructionId = req.getInstructionId().trim();
        validateUniqueInstructionId(instructionId, req.getId());

        CompanyInstruction instruction = CompanyInstruction.builder()
                .id(req.getId())
                .instructionId(instructionId)
                .title(req.getTitle().trim())
                .content(req.getContent().trim())
                .updatedBy(resolveCurrentMemberId())
                .build();
        companyInstructionMapper.updateCompanyInstruction(instruction);

        log.info("업체 지시사항 수정 완료 - id={}, instructionId={}", req.getId(), instructionId);

        return requireCompanyInstructionDetail(req.getId());
    }

    /** 업체 지시사항 단일 삭제 — 작성자 본인 또는 관리자만 가능 */
    @Transactional
    public void deleteCompanyInstruction(Long id) {
        CompanyInstruction existing = requireCompanyInstruction(id);
        requireModifyPermission(existing);
        companyInstructionMapper.deleteCompanyInstructionById(id);

        log.info("업체 지시사항 삭제 완료 - id={}", id);
    }

    private CompanyInstruction requireCompanyInstruction(Long id) {
        return companyInstructionMapper.findCompanyInstructionById(id)
                .orElseThrow(() -> {
                    log.warn("업체 지시사항 조회 실패 - id={}", id);
                    return new CommonExceptions(DATA_NOT_FOUND);
                });
    }

    private CompanyInstructionDetailRes requireCompanyInstructionDetail(Long id) {
        return companyInstructionMapper.findCompanyInstructionDetailById(id)
                .orElseThrow(() -> {
                    log.warn("업체 지시사항 상세 조회 실패 - id={}", id);
                    return new CommonExceptions(DATA_NOT_FOUND);
                });
    }

    /** 지시사항 ID 전역 중복 검증 */
    private void validateUniqueInstructionId(String instructionId, Long excludeId) {
        boolean duplicated = excludeId == null
                ? companyInstructionMapper.existsByInstructionId(instructionId)
                : companyInstructionMapper.existsByInstructionIdExcludingId(instructionId, excludeId);

        if (duplicated) {
            log.warn("지시사항 ID 중복 - instructionId={}, excludeId={}", instructionId, excludeId);
            throw new CommonExceptions(INSTRUCTION_ID_DUPLICATE);
        }
    }

    /**
     * 수정·삭제 권한 검증.
     * - 통합관리자(role 2): 전체 허용
     * - 일반 사용자: created_by 본인만 허용
     */
    private void requireModifyPermission(CompanyInstruction instruction) {
        Member currentMember = requireCurrentMember();
        if (isAdmin(currentMember)) {
            return;
        }
        if (!Objects.equals(currentMember.getId(), instruction.getCreatedBy())) {
            log.warn("업체 지시사항 수정/삭제 권한 없음 - id={}, memberId={}, createdBy={}",
                    instruction.getId(), currentMember.getId(), instruction.getCreatedBy());
            throw new CommonExceptions(ACCESS_DENIED, " [본인이 작성한 지시사항만 수정·삭제할 수 있습니다.]");
        }
    }

    private boolean isAdmin(Member member) {
        return member.getRole() == MemberRole.ADMIN;
    }

    private Member requireCurrentMember() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof Member member) {
            return member;
        }
        throw new CommonExceptions(ACCESS_DENIED);
    }

    private Long resolveCurrentMemberId() {
        return requireCurrentMember().getId();
    }

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (searchKeyword == null || searchKeyword.isBlank()) {
            return null;
        }
        return searchKeyword.trim();
    }
}
