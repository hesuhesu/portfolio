package com.ctl.declaration.service;

import com.ctl.common.entity.ImportDeclarationFile;
import com.ctl.common.entity.ImportDeclarationHeader;
import com.ctl.common.entity.ImportDeclarationLine;
import com.ctl.common.entity.ImportDeclarationSpec;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.declaration.dto.ImportDeclarationListSearchCondition;
import com.ctl.declaration.dto.req.ImportDeclarationDeleteReq;
import com.ctl.declaration.dto.req.ImportDeclarationListReq;
import com.ctl.declaration.dto.res.ImportDeclarationListItemRes;
import com.ctl.declaration.dto.res.ImportDeclarationUploadRes;
import com.ctl.declaration.mapper.ImportDeclarationMapper;
import com.ctl.declaration.prevalidation.DeclarationPrevalidationService;
import com.ctl.declaration.support.ImportDeclarationExcelParseResult;
import com.ctl.declaration.support.ImportDeclarationExcelParser;
import com.ctl.declaration.support.ImportDeclarationExcelRow;
import com.ctl.declaration.support.ImportDeclarationListSearchColumns;
import com.ctl.declaration.support.ImportDeclarationListSortColumns;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import static com.ctl.common.exception.enums.ExceptionEnum.BLANK_FILE;
import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.DUPLICATE_KEY;
import static com.ctl.common.exception.enums.ExceptionEnum.MISSING_REQUIRED_FIELD;

/**
 * header / line / spec 은 부모-자식이 아닌 병렬 테이블.
 * 엑셀 1행 = 공통 업무키(관리번호, 란번호2, 행번호)로 header·line·spec 각 1건 INSERT.
 */
@Service
@RequiredArgsConstructor
public class ImportDeclarationService {

    private final ImportDeclarationExcelParser importDeclarationExcelParser;
    private final ImportDeclarationMapper importDeclarationMapper;
    private final DeclarationPrevalidationService declarationPrevalidationService;
    private final SearchFieldParser searchFieldParser;

    @Transactional(readOnly = true)
    public PageRes<ImportDeclarationListItemRes> getImportDeclarations(ImportDeclarationListReq req) {
        ImportDeclarationListReq listReq = req != null ? req : new ImportDeclarationListReq();
        ImportDeclarationListSearchCondition condition = resolveSearchCondition(listReq);

        int totalCount = importDeclarationMapper.countImportDeclarations(condition);
        List<ImportDeclarationListItemRes> contents = importDeclarationMapper.findImportDeclarations(
                condition,
                listReq.getOffset(),
                listReq.getSize()
        );

        return PageRes.of(contents, listReq.getPage(), listReq.getSize(), totalCount);
    }

    @Transactional
    public void deleteImportDeclaration(ImportDeclarationDeleteReq req) {
        String managementNo = requireText(req.getManagementNo(), "managementNo");
        String lineNo = requireText(req.getLineNo(), "lineNo");
        String rowNo = requireText(req.getRowNo(), "rowNo");

        ImportDeclarationSpec existing = importDeclarationMapper.findSpecByKey(managementNo, lineNo, rowNo);
        if (existing == null) {
            throw new CommonExceptions(
                    DATA_NOT_FOUND,
                    " [관리번호=" + managementNo + ", 란번호2=" + lineNo + ", 행번호=" + rowNo + "]"
            );
        }

        importDeclarationMapper.deleteSpecByKey(managementNo, lineNo, rowNo);
        importDeclarationMapper.deleteLineByKey(managementNo, lineNo, rowNo);
        importDeclarationMapper.deleteHeaderByKey(managementNo, lineNo, rowNo);
    }

    @Transactional
    public ImportDeclarationUploadRes upload(MultipartFile file, Member member) throws IOException {
        ImportDeclarationExcelParseResult parseResult = importDeclarationExcelParser.parse(file);
        return persist(file.getOriginalFilename(), parseResult, member);
    }

    private ImportDeclarationUploadRes persist(
            String fileName,
            ImportDeclarationExcelParseResult parseResult,
            Member member
    ) {
        if (parseResult.getRows().isEmpty()) {
            throw new CommonExceptions(BLANK_FILE);
        }

        for (ImportDeclarationExcelRow row : parseResult.getRows()) {
            ImportDeclarationSpec specData = row.getSpec();
            ImportDeclarationSpec existingSpec = importDeclarationMapper.findSpecByKey(
                    specData.getManagementNo(),
                    specData.getLineNo(),
                    specData.getRowNo()
            );
            if (existingSpec != null) {
                throw new CommonExceptions(
                        DUPLICATE_KEY,
                        " [이미 등록된 데이터입니다: 관리번호=" + specData.getManagementNo()
                                + ", 란번호2=" + specData.getLineNo()
                                + ", 행번호=" + specData.getRowNo() + "]"
                );
            }
        }

        LocalDateTime uploadedAt = LocalDateTime.now();
        ImportDeclarationFile declarationFile = ImportDeclarationFile.builder()
                .fileName(fileName)
                .uploadedBy(member.getId())
                .uploadedAt(uploadedAt)
                .build();
        importDeclarationMapper.insertFile(declarationFile);

        int insertedCount = 0;
        for (ImportDeclarationExcelRow row : parseResult.getRows()) {
            String managementNo = row.getSpec().getManagementNo();
            String lineNo2 = row.getSpec().getLineNo();
            String rowNo = row.getSpec().getRowNo();

            ImportDeclarationHeader header = new ImportDeclarationHeader();
            BeanUtils.copyProperties(row.getHeader(), header);
            header.setId(null);
            header.setFileId(declarationFile.getId());
            header.setManagementNo(managementNo);
            header.setLineNo(lineNo2);
            header.setRowNo(rowNo);
            importDeclarationMapper.insertHeader(header);

            ImportDeclarationLine line = new ImportDeclarationLine();
            BeanUtils.copyProperties(row.getLine(), line);
            line.setId(null);
            line.setFileId(declarationFile.getId());
            line.setManagementNo(managementNo);
            line.setLineNo(lineNo2);
            line.setRowNo(rowNo);
            importDeclarationMapper.insertLine(line);

            ImportDeclarationSpec spec = new ImportDeclarationSpec();
            BeanUtils.copyProperties(row.getSpec(), spec);
            spec.setId(null);
            spec.setFileId(declarationFile.getId());
            spec.setManagementNo(managementNo);
            spec.setLineNo(lineNo2);
            spec.setRowNo(rowNo);
            importDeclarationMapper.insertSpec(spec);

            insertedCount++;
        }

        Long fileId = declarationFile.getId();
        List<ImportDeclarationExcelRow> rows = parseResult.getRows();
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                declarationPrevalidationService.runAfterUpload(fileId, rows);
            }
        });

        return ImportDeclarationUploadRes.builder()
                .fileId(declarationFile.getId())
                .fileName(fileName)
                .headerCount(insertedCount)
                .lineCount(insertedCount)
                .insertedSpecCount(insertedCount)
                .processedCount(insertedCount)
                .uploadedAt(uploadedAt)
                .build();
    }

    private ImportDeclarationListSearchCondition resolveSearchCondition(ImportDeclarationListReq req) {
        return ImportDeclarationListSearchCondition.builder()
                .searchKeyword(normalize(req.getSearchKeyword()))
                .transactionType(normalize(req.getTransactionType()))
                .importType(normalize(req.getImportType()))
                .searchFields(searchFieldParser.resolve(
                        req.getSearchField(),
                        ImportDeclarationListSearchColumns.ALLOWED
                ))
                .orderBy(PageSortResolver.resolveOrderBy(
                        req.getSortBy(),
                        req.getSortDirection(),
                        ImportDeclarationListSortColumns.ALLOWED,
                        ImportDeclarationListSortColumns.DEFAULT_SORT_BY,
                        ImportDeclarationListSortColumns.DEFAULT_DIRECTION
                ))
                .build();
    }

    private static String normalize(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value.trim();
    }

    private static String requireText(String value, String fieldName) {
        if (!StringUtils.hasText(value)) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [" + fieldName + "]");
        }
        return value.trim();
    }
}
