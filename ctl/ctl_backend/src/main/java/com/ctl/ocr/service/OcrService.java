package com.ctl.ocr.service;

import com.ctl.common.ai.OpenAiClient;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.ocr.dto.req.OcrExtractTemplateIds;
import com.ctl.ocr.dto.res.InvoiceOcrRes;
import com.ctl.ocr.dto.res.OcrExtractItemRes;
import com.ctl.ocr.dto.res.OcrExtractRes;
import com.ctl.ocr.support.DocumentContent;
import com.ctl.ocr.support.DocumentContentResolver;
import com.ctl.ocr.support.OcrColumnPromptHint;
import com.ctl.ocr.support.OcrResultParser;
import com.ctl.ocr.support.OcrTemplateContext;
import com.ctl.ocr.support.OcrTemplatePromptLoader;
import com.ctl.ocr.support.OcrTemplatePromptLoader.LoadedOcrTemplate;
import com.ctl.ocr.support.ShippingDocumentFileNameSupport;
import com.ctl.ocr.support.ShippingDocumentType;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CompletionException;
import java.util.concurrent.Executor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import static com.ctl.common.exception.enums.ExceptionEnum.BLANK_FILE;
import static com.ctl.common.exception.enums.ExceptionEnum.FILE_READ_ERROR;

@Service
@Slf4j
public class OcrService {

    private final DocumentContentResolver documentContentResolver;
    private final ShippingDocumentFileNameSupport shippingDocumentFileNameSupport;
    private final OcrResultParser ocrResultParser;
    private final OcrTemplatePromptLoader ocrTemplatePromptLoader;
    private final OcrMarkdownService ocrMarkdownService;
    private final OcrExtractionService ocrExtractionService;
    private final OcrMaterialVerifyService ocrMaterialVerifyService;
    private final OpenAiClient openAiClient;
    private final Executor ocrExtractExecutor;

    public OcrService(
            DocumentContentResolver documentContentResolver,
            ShippingDocumentFileNameSupport shippingDocumentFileNameSupport,
            OcrResultParser ocrResultParser,
            OcrTemplatePromptLoader ocrTemplatePromptLoader,
            OcrMarkdownService ocrMarkdownService,
            OcrExtractionService ocrExtractionService,
            OcrMaterialVerifyService ocrMaterialVerifyService,
            OpenAiClient openAiClient,
            @Qualifier("ocrExtractExecutor") Executor ocrExtractExecutor
    ) {
        this.documentContentResolver = documentContentResolver;
        this.shippingDocumentFileNameSupport = shippingDocumentFileNameSupport;
        this.ocrResultParser = ocrResultParser;
        this.ocrTemplatePromptLoader = ocrTemplatePromptLoader;
        this.ocrMarkdownService = ocrMarkdownService;
        this.ocrExtractionService = ocrExtractionService;
        this.ocrMaterialVerifyService = ocrMaterialVerifyService;
        this.openAiClient = openAiClient;
        this.ocrExtractExecutor = ocrExtractExecutor;
    }

    public OcrExtractRes extract(List<MultipartFile> files, OcrExtractTemplateIds templateIds) {
        if (files == null || files.isEmpty()) {
            throw new CommonExceptions(BLANK_FILE);
        }

        // MultipartFile은 요청 스레드에서 먼저 로컬 temp로 복사한 뒤 병렬 처리한다.
        List<PreparedOcrFile> prepared = new ArrayList<>(files.size());
        for (MultipartFile file : files) {
            if (file == null || file.isEmpty()) {
                throw new CommonExceptions(BLANK_FILE);
            }
            String fileName = file.getOriginalFilename();
            prepared.add(new PreparedOcrFile(createTempFile(file, fileName), fileName));
        }

        try {
            if (prepared.size() == 1) {
                return OcrExtractRes.builder()
                        .results(List.of(extractPrepared(prepared.get(0), templateIds)))
                        .processedCount(1)
                        .build();
            }

            List<CompletableFuture<OcrExtractItemRes>> futures = prepared.stream()
                    .map(item -> CompletableFuture.supplyAsync(
                            () -> extractPrepared(item, templateIds),
                            ocrExtractExecutor
                    ))
                    .toList();

            try {
                CompletableFuture.allOf(futures.toArray(CompletableFuture[]::new)).join();
            } catch (CompletionException ex) {
                throw unwrapCompletionException(ex);
            }

            List<OcrExtractItemRes> results = new ArrayList<>(futures.size());
            for (CompletableFuture<OcrExtractItemRes> future : futures) {
                results.add(future.join());
            }

            return OcrExtractRes.builder()
                    .results(results)
                    .processedCount(results.size())
                    .build();
        } finally {
            for (PreparedOcrFile item : prepared) {
                deleteTempFile(item.tempPath());
            }
        }
    }

    private OcrExtractItemRes extractPrepared(PreparedOcrFile prepared, OcrExtractTemplateIds templateIds) {
        String fileName = prepared.fileName();
        ShippingDocumentType documentType = shippingDocumentFileNameSupport.resolveType(fileName);
        OcrTemplateContext templateContext = resolveTemplateContext(documentType, templateIds);

        try (DocumentContent documentContent =
                     documentContentResolver.resolveLocalTempFile(prepared.tempPath(), fileName)) {
            List<String> imageFileIds = uploadImages(documentContent);
            try {
                String markdownText = ocrMarkdownService.transcribeToMarkdown(
                        fileName,
                        documentType,
                        imageFileIds
                );
                String rawResponse = ocrExtractionService.extractJsonFromMarkdown(
                        fileName,
                        documentType,
                        templateContext,
                        markdownText,
                        documentContent.getImageFiles().size()
                );
                log.info(
                        "OCR extract AI 응답 - fileName: {}, documentType: {}, responseLength: {}\n{}",
                        fileName,
                        documentType,
                        rawResponse != null ? rawResponse.length() : 0,
                        rawResponse
                );

                OcrExtractItemRes.OcrExtractItemResBuilder responseBuilder = OcrExtractItemRes.builder()
                        .fileName(fileName)
                        .documentType(documentType);

                applyParsedOcrResult(responseBuilder, documentType, rawResponse, fileName, imageFileIds);
                return responseBuilder.build();
            } finally {
                deleteUploadedImages(imageFileIds);
            }
        }
    }

    private List<String> uploadImages(DocumentContent documentContent) {
        List<String> imageFileIds = new ArrayList<>();
        if (documentContent == null || !documentContent.hasImages()) {
            return imageFileIds;
        }
        for (File imageFile : documentContent.getImageFiles()) {
            imageFileIds.add(openAiClient.uploadImageFile(imageFile));
        }
        return imageFileIds;
    }

    private void deleteUploadedImages(List<String> imageFileIds) {
        if (imageFileIds == null || imageFileIds.isEmpty()) {
            return;
        }
        for (String imageFileId : imageFileIds) {
            openAiClient.deleteUploadedFileQuietly(imageFileId);
        }
    }

    private Path createTempFile(MultipartFile file, String fileName) {
        try {
            String suffix = fileName != null && fileName.contains(".")
                    ? fileName.substring(fileName.lastIndexOf('.'))
                    : ".tmp";
            Path tempPath = Files.createTempFile("ocr-", suffix);
            file.transferTo(tempPath.toFile());
            return tempPath;
        } catch (IOException e) {
            throw new CommonExceptions(FILE_READ_ERROR);
        }
    }

    private void deleteTempFile(Path tempPath) {
        try {
            Files.deleteIfExists(tempPath);
        } catch (IOException ignored) {
            // 임시 파일 삭제 실패는 OCR 결과에 영향 없음
        }
    }

    private void applyParsedOcrResult(
            OcrExtractItemRes.OcrExtractItemResBuilder responseBuilder,
            ShippingDocumentType documentType,
            String rawResponse,
            String fileName,
            List<String> imageFileIds
    ) {
        if (documentType == ShippingDocumentType.BL) {
            responseBuilder.billOfLandingOcr(ocrResultParser.parseBillOfLanding(rawResponse));
            return;
        }
        if (documentType == ShippingDocumentType.INV) {
            responseBuilder.invoiceOcr(verifyInvoiceMaterials(
                    fileName,
                    imageFileIds,
                    ocrResultParser.parseInvoiceGroups(rawResponse)
            ));
            return;
        }
        if (documentType == ShippingDocumentType.IP) {
            responseBuilder
                    .invoiceOcr(verifyInvoiceMaterials(
                            fileName,
                            imageFileIds,
                            ocrResultParser.parseInvoiceGroups(rawResponse)
                    ))
                    .packingListOcr(ocrResultParser.parsePackingList(rawResponse));
            return;
        }
        if (documentType == ShippingDocumentType.PL) {
            responseBuilder.packingListOcr(ocrResultParser.parsePackingListOnly(rawResponse));
        }
    }

    private List<InvoiceOcrRes> verifyInvoiceMaterials(
            String fileName,
            List<String> imageFileIds,
            List<InvoiceOcrRes> draft
    ) {
        return ocrMaterialVerifyService.verifyWithImages(fileName, imageFileIds, draft);
    }

    private OcrTemplateContext resolveTemplateContext(
            ShippingDocumentType documentType,
            OcrExtractTemplateIds templateIds
    ) {
        if (templateIds == null) {
            return new OcrTemplateContext(List.of());
        }

        if (documentType == ShippingDocumentType.BL) {
            return loadTemplateContext(templateIds.getBlTemplateId(), documentType);
        }
        if (documentType == ShippingDocumentType.INV) {
            return loadTemplateContext(templateIds.getInvTemplateId(), documentType);
        }
        if (documentType == ShippingDocumentType.PL) {
            return loadTemplateContext(templateIds.getPlTemplateId(), documentType);
        }
        if (documentType == ShippingDocumentType.IP) {
            return mergeTemplateContexts(
                    loadTemplateContext(templateIds.getInvTemplateId(), documentType),
                    loadPackingListTemplateContext(templateIds.getPlTemplateId())
            );
        }

        return new OcrTemplateContext(List.of());
    }

    private OcrTemplateContext loadTemplateContext(Long templateId, ShippingDocumentType documentType) {
        if (templateId == null) {
            return new OcrTemplateContext(List.of());
        }

        LoadedOcrTemplate loadedTemplate = ocrTemplatePromptLoader.load(templateId);
        ocrTemplatePromptLoader.validateDocumentType(loadedTemplate.documentType(), documentType);
        return loadedTemplate.promptContext();
    }

    private OcrTemplateContext loadPackingListTemplateContext(Long templateId) {
        if (templateId == null) {
            return new OcrTemplateContext(List.of());
        }

        LoadedOcrTemplate loadedTemplate = ocrTemplatePromptLoader.load(templateId);
        ocrTemplatePromptLoader.validateDocumentType(
                loadedTemplate.documentType(),
                ShippingDocumentType.PL
        );
        return loadedTemplate.promptContext();
    }

    private OcrTemplateContext mergeTemplateContexts(OcrTemplateContext primary, OcrTemplateContext secondary) {
        if (primary.columnHints().isEmpty()) {
            return secondary;
        }
        if (secondary.columnHints().isEmpty()) {
            return primary;
        }

        List<OcrColumnPromptHint> merged = new ArrayList<>();
        Set<String> existingJsonKeys = new LinkedHashSet<>();

        for (OcrColumnPromptHint hint : primary.columnHints()) {
            merged.add(withTemplateSource(hint, "INV"));
            existingJsonKeys.add(hint.jsonKey());
        }
        for (OcrColumnPromptHint hint : secondary.columnHints()) {
            if (!existingJsonKeys.contains(hint.jsonKey())) {
                merged.add(withTemplateSource(hint, "PL"));
                existingJsonKeys.add(hint.jsonKey());
                continue;
            }

            // _IP 병합 시 invoiceNo는 INV·PL 힌트를 각각 유지한다 (프롬프트에서 구분 표기).
            if ("invoiceNo".equals(hint.jsonKey())) {
                merged.add(withTemplateSource(hint, "PL"));
            }
        }

        return new OcrTemplateContext(merged);
    }

    private OcrColumnPromptHint withTemplateSource(OcrColumnPromptHint hint, String sourceTemplate) {
        String sourceNote = "Source template: " + sourceTemplate;
        String notes = hint.notes();
        if (notes == null || notes.isBlank()) {
            notes = sourceNote;
        } else if (!notes.contains(sourceNote)) {
            notes = sourceNote + " | " + notes.trim();
        }

        return new OcrColumnPromptHint(
                hint.columnName(),
                hint.jsonKey(),
                hint.name(),
                hint.type(),
                notes,
                sourceTemplate
        );
    }

    private static RuntimeException unwrapCompletionException(CompletionException ex) {
        Throwable cause = ex.getCause();
        if (cause instanceof RuntimeException runtimeException) {
            return runtimeException;
        }
        if (cause instanceof Error error) {
            throw error;
        }
        return ex;
    }

    private record PreparedOcrFile(Path tempPath, String fileName) {
    }
}
