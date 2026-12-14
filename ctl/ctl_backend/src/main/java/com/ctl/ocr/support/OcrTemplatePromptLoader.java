package com.ctl.ocr.support;

import com.ctl.common.entity.Template;
import com.ctl.common.entity.enums.OcrColumnDataType;
import com.ctl.common.entity.enums.TemplateDocumentType;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.company.dto.res.OcrColumnRes;
import com.ctl.company.mapper.CompanyTemplateMapper;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;
import static com.ctl.common.exception.enums.ExceptionEnum.MISSING_REQUIRED_FIELD;

@Component
@RequiredArgsConstructor
public class OcrTemplatePromptLoader {

    private final CompanyTemplateMapper companyTemplateMapper;

    public LoadedOcrTemplate load(Long templateId) {
        Template template = companyTemplateMapper.findTemplateById(templateId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        List<OcrColumnRes> columns = companyTemplateMapper.findOcrColumnsByTemplateId(templateId);
        List<OcrColumnPromptHint> columnHints = new ArrayList<>();
        for (OcrColumnRes column : columns) {
            columnHints.add(toColumnHint(column));
        }

        return new LoadedOcrTemplate(
                template.getType(),
                new OcrTemplateContext(columnHints)
        );
    }

    private OcrColumnPromptHint toColumnHint(OcrColumnRes column) {
        if (!StringUtils.hasText(column.getColumnName())) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [ocr_column.column_name]");
        }
        if (!StringUtils.hasText(column.getName())) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [ocr_column.name]");
        }
        if (column.getType() == null) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [ocr_column.type]");
        }

        return new OcrColumnPromptHint(
                column.getColumnName().trim(),
                OcrColumnNameSupport.toJsonKey(column.getColumnName()),
                column.getName().trim(),
                column.getType(),
                StringUtils.hasText(column.getNotes()) ? column.getNotes().trim() : null
        );
    }

    public void validateDocumentType(TemplateDocumentType templateType, ShippingDocumentType documentType) {
        if (toTemplateDocumentType(documentType) != templateType) {
            throw new CommonExceptions(INVALID_PARAMETER, " [템플릿 문서유형과 파일 유형이 일치하지 않습니다]");
        }
    }

    public static TemplateDocumentType toTemplateDocumentType(ShippingDocumentType documentType) {
        return switch (documentType) {
            case BL -> TemplateDocumentType.BL;
            case INV, IP -> TemplateDocumentType.INV;
            case PL -> TemplateDocumentType.PL;
        };
    }

    public record LoadedOcrTemplate(
            TemplateDocumentType documentType,
            OcrTemplateContext promptContext
    ) {
    }
}
