package com.ctl.company.service;

import com.ctl.common.entity.OcrColumn;
import com.ctl.common.entity.Template;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.OcrColumnCreateReq;
import com.ctl.company.dto.req.OcrColumnReorderReq;
import com.ctl.company.dto.req.OcrColumnUpdateReq;
import com.ctl.company.dto.req.TemplateCreateReq;
import com.ctl.company.dto.req.TemplateListReq;
import com.ctl.company.dto.req.TemplateUpdateReq;
import com.ctl.company.dto.res.OcrColumnRes;
import com.ctl.company.dto.res.TemplateCreateRes;
import com.ctl.company.dto.res.TemplateDetailRes;
import com.ctl.company.dto.res.TemplateListItemRes;
import com.ctl.company.dto.res.TemplateOcrColumnNamesRes;
import com.ctl.company.dto.res.TemplateTypeCountRes;
import com.ctl.company.mapper.CompanyTemplateMapper;
import com.ctl.company.support.OcrColumnNameValidator;
import com.ctl.company.support.TemplateListSortColumns;
import com.ctl.common.entity.enums.TemplateDocumentType;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;

@Service
@RequiredArgsConstructor
@Slf4j
public class CompanyTemplateService {

    private final CompanyTemplateMapper companyTemplateMapper;

    /** 전체 업체 기준 문서유형별 템플릿 총 개수 */
    @Transactional(readOnly = true)
    public TemplateTypeCountRes getTemplateTypeCounts() {
        TemplateTypeCountRes counts = companyTemplateMapper.countTemplatesByDocumentType();
        if (counts == null) {
            return TemplateTypeCountRes.builder().build();
        }
        return counts;
    }

    /** 업체별 템플릿 목록 페이징 조회 */
    @Transactional(readOnly = true)
    public PageRes<TemplateListItemRes> getTemplates(Long companyId, TemplateListReq req) {
        requireCompany(companyId);

        TemplateListReq pageReq = req != null ? req : new TemplateListReq();
        int page = Math.max(pageReq.getPage(), 1);
        int size = pageReq.getSize() > 0 ? pageReq.getSize() : 20;

        int totalCount = companyTemplateMapper.countTemplatesByCompanyId(companyId);
        String orderBy = PageSortResolver.resolveOrderBy(
                pageReq.getSortBy(),
                pageReq.getSortDirection(),
                TemplateListSortColumns.ALLOWED,
                TemplateListSortColumns.DEFAULT_SORT_BY,
                TemplateListSortColumns.DEFAULT_DIRECTION
        );
        List<TemplateListItemRes> contents = companyTemplateMapper.findTemplatesByCompanyId(
                companyId,
                orderBy,
                (page - 1) * size,
                size
        );

        return PageRes.of(contents, page, size, totalCount);
    }

    /** 템플릿 상세 조회 (OCR 컬럼 목록 포함) */
    @Transactional(readOnly = true)
    public TemplateDetailRes getTemplateDetail(Long companyId, Long templateId) {
        requireCompany(companyId);
        return requireTemplateDetailOfCompany(companyId, templateId);
    }

    /** 템플릿 PK 기준 사용 가능한 OCR 컬럼명 목록 */
    @Transactional(readOnly = true)
    public List<String> getAllowedOcrColumnNames(Long companyId, Long templateId) {
        Template template = requireTemplateOfCompany(companyId, templateId);
        return toSortedColumnNames(template.getType());
    }

    /**
     * 문서유형별 OCR 컬럼명 목록 조회.
     * type 미입력 시 B/L, INV, P/L 전체 반환.
     */
    @Transactional(readOnly = true)
    public List<TemplateOcrColumnNamesRes> getOcrColumnNamesByDocumentType(TemplateDocumentType type) {
        if (type == null) {
            return Arrays.stream(TemplateDocumentType.values())
                    .map(this::toOcrColumnNamesRes)
                    .toList();
        }

        return List.of(toOcrColumnNamesRes(type));
    }

    private TemplateOcrColumnNamesRes toOcrColumnNamesRes(TemplateDocumentType type) {
        return TemplateOcrColumnNamesRes.builder()
                .type(type)
                .columnNames(toSortedColumnNames(type))
                .build();
    }

    private List<String> toSortedColumnNames(TemplateDocumentType type) {
        return OcrColumnNameValidator.allowedColumns(type).stream().sorted().toList();
    }

    /** 템플릿 기본정보 등록 */
    @Transactional
    public TemplateCreateRes createTemplate(Long companyId, TemplateCreateReq req) {
        requireCompany(companyId);

        String name = req.getName().trim();
        String description = req.getDescription().trim();
        Long actorId = resolveCurrentMemberId();

        Template template = Template.builder()
                .name(name)
                .type(req.getType())
                .description(description)
                .companyId(companyId)
                .createdBy(actorId)
                .updatedBy(actorId)
                .build();
        companyTemplateMapper.insertTemplate(template);

        TemplateDetailRes saved = requireTemplateDetailOfCompany(companyId, template.getId());

        log.info("템플릿 등록 완료 - templateId={}, companyId={}", saved.getId(), companyId);

        return toCreateRes(saved);
    }

    /** 템플릿 기본정보 수정 */
    @Transactional
    public TemplateDetailRes updateTemplate(Long companyId, TemplateUpdateReq req) {
        Template existing = requireTemplateOfCompany(companyId, req.getId());

        // 문서유형 변경 시 기존 OCR 컬럼명이 새 유형에서도 유효한지 검증
        if (existing.getType() != req.getType()) {
            validateOcrColumnsForDocumentType(req.getId(), req.getType());
        }

        String name = req.getName().trim();
        String description = req.getDescription().trim();

        Template template = Template.builder()
                .id(req.getId())
                .name(name)
                .type(req.getType())
                .description(description)
                .updatedBy(resolveCurrentMemberId())
                .build();
        companyTemplateMapper.updateTemplate(template);

        TemplateDetailRes saved = requireTemplateDetailOfCompany(companyId, req.getId());

        log.info("템플릿 수정 완료 - templateId={}, companyId={}", req.getId(), companyId);

        return saved;
    }

    /** 템플릿 삭제 (하위 OCR 컬럼 함께 삭제) */
    @Transactional
    public void deleteTemplate(Long companyId, Long templateId) {
        requireTemplateOfCompany(companyId, templateId);

        companyTemplateMapper.deleteOcrColumnsByTemplateId(templateId);
        companyTemplateMapper.deleteTemplateById(templateId);

        log.info("템플릿 삭제 완료 - templateId={}, companyId={}", templateId, companyId);
    }

    /** OCR 컬럼 단일 추가 */
    @Transactional
    public OcrColumnRes createOcrColumn(Long companyId, OcrColumnCreateReq req) {
        Template template = requireTemplateOfCompany(companyId, req.getTemplateId());

        String name = req.getName().trim();
        String columnName = OcrColumnNameValidator.validateAndNormalize(template.getType(), req.getColumnName());
        String notes = normalizeNotes(req.getNotes());
        Long actorId = resolveCurrentMemberId();
        int order = req.getOrder() != null && req.getOrder() > 0
                ? req.getOrder()
                : companyTemplateMapper.findMaxOrderByTemplateId(req.getTemplateId()) + 1;

        OcrColumn ocrColumn = OcrColumn.builder()
                .name(name)
                .columnName(columnName)
                .type(req.getType())
                .notes(notes)
                .order(order)
                .templateId(req.getTemplateId())
                .createdBy(actorId)
                .updatedBy(actorId)
                .build();
        companyTemplateMapper.insertOcrColumn(ocrColumn);

        OcrColumnRes saved = companyTemplateMapper.findOcrColumnResById(ocrColumn.getId())
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        log.info("OCR 컬럼 등록 완료 - ocrColumnId={}, templateId={}", saved.getId(), req.getTemplateId());

        return saved;
    }

    /** OCR 컬럼 단일 수정 */
    @Transactional
    public OcrColumnRes updateOcrColumn(Long companyId, OcrColumnUpdateReq req) {
        OcrColumn existing = companyTemplateMapper.findOcrColumnById(req.getId())
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));
        Template template = requireTemplateOfCompany(companyId, existing.getTemplateId());

        String name = req.getName().trim();
        String columnName = OcrColumnNameValidator.validateAndNormalize(template.getType(), req.getColumnName());
        String notes = normalizeNotes(req.getNotes());
        int order = req.getOrder() != null && req.getOrder() > 0
                ? req.getOrder()
                : existing.getOrder();

        OcrColumn ocrColumn = OcrColumn.builder()
                .id(req.getId())
                .name(name)
                .columnName(columnName)
                .type(req.getType())
                .notes(notes)
                .order(order)
                .updatedBy(resolveCurrentMemberId())
                .build();
        companyTemplateMapper.updateOcrColumn(ocrColumn);

        OcrColumnRes saved = companyTemplateMapper.findOcrColumnResById(req.getId())
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        log.info("OCR 컬럼 수정 완료 - ocrColumnId={}", req.getId());

        return saved;
    }

    /** OCR 컬럼 단일 삭제 */
    @Transactional
    public void deleteOcrColumn(Long companyId, Long ocrColumnId) {
        OcrColumn existing = companyTemplateMapper.findOcrColumnById(ocrColumnId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));
        requireTemplateOfCompany(companyId, existing.getTemplateId());

        Long templateId = existing.getTemplateId();
        companyTemplateMapper.deleteOcrColumnById(ocrColumnId);
        reorderOcrColumns(templateId);

        log.info("OCR 컬럼 삭제 완료 - ocrColumnId={}, templateId={}", ocrColumnId, templateId);
    }

    /** OCR 컬럼 순서 일괄 변경 (드래그 앤 드롭) */
    @Transactional
    public List<OcrColumnRes> reorderOcrColumns(Long companyId, OcrColumnReorderReq req) {
        Long templateId = req.getTemplateId();
        requireTemplateOfCompany(companyId, templateId);

        List<Long> orderedIds = req.getOcrColumnIds();
        if (orderedIds == null || orderedIds.isEmpty()) {
            throw new CommonExceptions(INVALID_PARAMETER, " [OCR 컬럼 목록]");
        }

        Set<Long> uniqueIds = new HashSet<>(orderedIds);
        if (uniqueIds.size() != orderedIds.size()) {
            log.warn("OCR 컬럼 순서 변경 실패 - 중복 PK: templateId={}", templateId);
            throw new CommonExceptions(INVALID_PARAMETER, " [중복된 컬럼]");
        }

        List<OcrColumnRes> existingColumns = companyTemplateMapper.findOcrColumnsByTemplateId(templateId);
        Set<Long> existingIds = existingColumns.stream()
                .map(OcrColumnRes::getId)
                .collect(Collectors.toSet());

        if (existingColumns.size() != orderedIds.size() || !existingIds.equals(uniqueIds)) {
            log.warn("OCR 컬럼 순서 변경 실패 - 목록 불일치: templateId={}", templateId);
            throw new CommonExceptions(INVALID_PARAMETER, " [컬럼 목록]");
        }

        applyOcrColumnOrder(orderedIds);

        List<OcrColumnRes> reordered = companyTemplateMapper.findOcrColumnsByTemplateId(templateId);

        log.info("OCR 컬럼 순서 변경 완료 - templateId={}, count={}", templateId, reordered.size());

        return reordered;
    }

    private void applyOcrColumnOrder(List<Long> orderedIds) {
        int nextOrder = 1;
        for (Long ocrColumnId : orderedIds) {
            companyTemplateMapper.updateOcrColumnOrder(ocrColumnId, nextOrder++);
        }
    }

    private void reorderOcrColumns(Long templateId) {
        List<OcrColumnRes> columns = companyTemplateMapper.findOcrColumnsByTemplateId(templateId);
        List<Long> orderedIds = columns.stream()
                .map(OcrColumnRes::getId)
                .collect(Collectors.toList());
        applyOcrColumnOrder(orderedIds);
    }

    /**
     * 문서유형 변경 시 기존 OCR 컬럼명이 허용 목록에 있는지 검증.
     */
    private void validateOcrColumnsForDocumentType(Long templateId, TemplateDocumentType documentType) {
        for (OcrColumnRes column : companyTemplateMapper.findOcrColumnsByTemplateId(templateId)) {
            OcrColumnNameValidator.validateAndNormalize(documentType, column.getColumnName());
        }
    }

    private void requireCompany(Long companyId) {
        if (!companyTemplateMapper.existsCompanyById(companyId)) {
            log.warn("업체 조회 실패 - companyId={}", companyId);
            throw new CommonExceptions(DATA_NOT_FOUND, " [업체]");
        }
    }

    /** path companyId와 템플릿 소속 업체 일치 검증 */
    private Template requireTemplateOfCompany(Long companyId, Long templateId) {
        Template template = companyTemplateMapper.findTemplateById(templateId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (!companyId.equals(template.getCompanyId())) {
            log.warn("템플릿 업체 불일치 - templateId={}, companyId={}", templateId, companyId);
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        return template;
    }

    private TemplateDetailRes requireTemplateDetailOfCompany(Long companyId, Long templateId) {
        TemplateDetailRes detail = companyTemplateMapper.findTemplateDetailById(templateId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (detail.getCompany() == null || !companyId.equals(detail.getCompany().getId())) {
            log.warn("템플릿 상세 업체 불일치 - templateId={}, companyId={}", templateId, companyId);
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        return detail;
    }

    private static String normalizeNotes(String notes) {
        if (notes == null || notes.isBlank()) {
            return null;
        }
        return notes.trim();
    }

    private Long resolveCurrentMemberId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof Member member) {
            return member.getId();
        }
        return null;
    }

    private TemplateCreateRes toCreateRes(TemplateDetailRes detail) {
        return TemplateCreateRes.builder()
                .id(detail.getId())
                .name(detail.getName())
                .type(detail.getType())
                .description(detail.getDescription())
                .company(detail.getCompany())
                .createdAt(detail.getCreatedAt())
                .updatedAt(detail.getUpdatedAt())
                .createdBy(detail.getCreatedBy())
                .updatedBy(detail.getUpdatedBy())
                .build();
    }
}
