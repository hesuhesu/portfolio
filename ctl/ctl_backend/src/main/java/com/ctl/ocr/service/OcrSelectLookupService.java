package com.ctl.ocr.service;

import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.CompanyListReq;
import com.ctl.company.dto.req.TemplateListReq;
import com.ctl.company.dto.res.CompanyListItemRes;
import com.ctl.company.dto.res.OcrColumnRes;
import com.ctl.company.dto.res.TemplateDetailRes;
import com.ctl.company.dto.res.TemplateListItemRes;
import com.ctl.company.service.CompanyManagementService;
import com.ctl.company.service.CompanyTemplateService;
import com.ctl.ocr.dto.res.OcrTemplateSelectRes;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 선적서류 OCR — 업체·템플릿 셀렉트 조회 (업체관리 role 2 없이 role 1에서 사용)
 */
@Service
@RequiredArgsConstructor
public class OcrSelectLookupService {

    private final CompanyManagementService companyManagementService;
    private final CompanyTemplateService companyTemplateService;

    @Transactional(readOnly = true)
    public PageRes<CompanyListItemRes> getCompanies(CompanyListReq req) {
        return companyManagementService.getCompanies(req);
    }

    @Transactional(readOnly = true)
    public PageRes<OcrTemplateSelectRes> getTemplates(Long companyId, TemplateListReq req) {
        PageRes<TemplateListItemRes> page = companyTemplateService.getTemplates(companyId, req);

        List<OcrTemplateSelectRes> contents = page.getContents().stream()
                .map(item -> toOcrTemplateSelectRes(companyId, item))
                .toList();

        return PageRes.of(contents, page.getPage(), page.getSize(), page.getTotalCount());
    }

    private OcrTemplateSelectRes toOcrTemplateSelectRes(Long companyId, TemplateListItemRes item) {
        TemplateDetailRes detail = companyTemplateService.getTemplateDetail(companyId, item.getId());
        List<OcrColumnRes> ocrColumns = detail.getOcrColumns() != null
                ? detail.getOcrColumns()
                : List.of();

        return OcrTemplateSelectRes.builder()
                .id(item.getId())
                .name(item.getName())
                .type(item.getType())
                .ocrColumnCount(item.getOcrColumnCount())
                .ocrColumns(ocrColumns)
                .build();
    }
}
