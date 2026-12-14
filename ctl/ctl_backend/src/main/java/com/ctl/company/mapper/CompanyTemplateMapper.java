package com.ctl.company.mapper;

import com.ctl.common.entity.OcrColumn;
import com.ctl.common.entity.Template;
import com.ctl.company.dto.res.OcrColumnRes;
import com.ctl.company.dto.res.TemplateDetailRes;
import com.ctl.company.dto.res.TemplateListItemRes;
import com.ctl.company.dto.res.TemplateTypeCountRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface CompanyTemplateMapper {

    boolean existsCompanyById(@Param("companyId") Long companyId);

    int countTemplatesByCompanyId(@Param("companyId") Long companyId);

    TemplateTypeCountRes countTemplatesByDocumentType();

    List<TemplateListItemRes> findTemplatesByCompanyId(
            @Param("companyId") Long companyId,
            @Param("orderBy") String orderBy,
            @Param("offset") int offset,
            @Param("size") int size
    );

    Optional<TemplateDetailRes> findTemplateDetailById(@Param("templateId") Long templateId);

    Optional<Template> findTemplateById(@Param("templateId") Long templateId);

    void insertTemplate(Template template);

    void updateTemplate(Template template);

    void deleteOcrColumnsByTemplateId(@Param("templateId") Long templateId);

    void deleteTemplateById(@Param("templateId") Long templateId);

    List<OcrColumnRes> findOcrColumnsByTemplateId(@Param("templateId") Long templateId);

    Optional<OcrColumn> findOcrColumnById(@Param("ocrColumnId") Long ocrColumnId);

    Optional<OcrColumnRes> findOcrColumnResById(@Param("ocrColumnId") Long ocrColumnId);

    int findMaxOrderByTemplateId(@Param("templateId") Long templateId);

    void insertOcrColumn(OcrColumn ocrColumn);

    void updateOcrColumn(OcrColumn ocrColumn);

    void updateOcrColumnOrder(
            @Param("ocrColumnId") Long ocrColumnId,
            @Param("order") int order
    );

    void deleteOcrColumnById(@Param("ocrColumnId") Long ocrColumnId);
}
