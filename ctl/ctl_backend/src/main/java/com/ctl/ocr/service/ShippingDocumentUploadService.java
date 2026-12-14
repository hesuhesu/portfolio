package com.ctl.ocr.service;

import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.common.entity.InvoiceOcrMaterial;
import com.ctl.common.entity.PackingListOcr;
import com.ctl.common.entity.ShippingDocuments;
import com.ctl.common.entity.enums.BillOfLandingType;
import com.ctl.common.entity.enums.OcrProcessStatus;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.storage.FileStorageService;
import com.ctl.common.storage.FileStorageService.StoredFile;
import com.ctl.notification.service.NotificationService;
import com.ctl.ocr.dto.req.ShippingDocumentUploadOcrReq;
import com.ctl.ocr.dto.res.InvoiceOcrRes;
import com.ctl.ocr.dto.res.ShippingDocumentRuleEvaluationRes;
import com.ctl.ocr.dto.res.ShippingDocumentUploadItemRes;
import com.ctl.ocr.dto.res.ShippingDocumentUploadRes;
import com.ctl.ocr.mapper.BillOfLandingOcrMapper;
import com.ctl.ocr.mapper.InvoiceOcrMapper;
import com.ctl.ocr.mapper.InvoiceOcrMaterialMapper;
import com.ctl.ocr.mapper.PackingListOcrMapper;
import com.ctl.ocr.mapper.ShippingDocumentMapper;
import com.ctl.ocr.support.DocumentPageCountSupport;
import com.ctl.ocr.support.InvoiceOcrConverter;
import com.ctl.ocr.support.ShippingDocumentFileNameSupport;
import com.ctl.ocr.support.ShippingDocumentType;
import com.ctl.ocr.support.ShippingDocumentUploadInvoiceNoSupport;
import com.ctl.progress.mapper.ProgressStatusMapper;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.function.Function;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import static com.ctl.common.exception.enums.ExceptionEnum.ALREADY_APPROVE_DATA;
import static com.ctl.common.exception.enums.ExceptionEnum.BLANK_FILE;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;
import static com.ctl.common.exception.enums.ExceptionEnum.MISSING_REQUIRED_FIELD;
import static com.ctl.common.exception.enums.ExceptionEnum.OCR_INVOICE_NO_REQUIRED;

@Service
@RequiredArgsConstructor
public class ShippingDocumentUploadService {

    private final FileStorageService fileStorageService;
    private final ShippingDocumentFileNameSupport shippingDocumentFileNameSupport;
    private final DocumentPageCountSupport documentPageCountSupport;
    private final ShippingDocumentMapper shippingDocumentMapper;
    private final BillOfLandingOcrMapper billOfLandingOcrMapper;
    private final InvoiceOcrMapper invoiceOcrMapper;
    private final InvoiceOcrMaterialMapper invoiceOcrMaterialMapper;
    private final PackingListOcrMapper packingListOcrMapper;
    private final ProgressStatusMapper progressStatusMapper;
    private final ShippingDocumentValidationService shippingDocumentValidationService;
    private final NotificationService notificationService;

    @Transactional
    public ShippingDocumentUploadRes upload(
            MultipartFile blFile,
            MultipartFile invFile,
            MultipartFile ipFile,
            MultipartFile plFile,
            Long companyId,
            ShippingDocumentUploadOcrReq ocrResults,
            Member member
    ) {
        notificationService.beginDeferredNotifications();
        if (ocrResults == null) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [ocrResults]");
        }

        validateInvoiceNos(ocrResults);
        validateNoDuplicateInvoiceNos(ocrResults);
        validateNotAlreadyApproved(ocrResults);

        ResolvedUploadFiles files = resolveUploadFiles(blFile, invFile, ipFile, plFile);
        if (!files.hasBl() && !files.hasInv() && !files.hasIp() && !files.hasPl()) {
            throw new CommonExceptions(
                    INVALID_PARAMETER,
                    " [blFile, invFile, ipFile, plFile 중 최소 1개는 필수입니다]"
            );
        }

        validateFileOcrPairs(files, ocrResults);

        Long uploaderMemberId = requireUploaderMemberId(member);

        List<ShippingDocumentUploadItemRes> billOfLanding = null;
        if (files.hasBl()) {
            billOfLanding = uploadBlPerInvoiceNo(
                    files.blFile(),
                    ocrResults.getBillOfLanding(),
                    uploaderMemberId
            );
        }

        List<ShippingDocumentUploadItemRes> invoice = null;
        if (files.hasInv()) {
            invoice = uploadInvPerInvoiceNo(
                    files.invFile(),
                    InvoiceOcrConverter.flatten(ocrResults.getInvoice()),
                    uploaderMemberId
            );
        }

        List<ShippingDocumentUploadItemRes> invoicePl = null;
        if (files.hasIp()) {
            invoicePl = uploadIpPerInvoiceNo(
                    files.ipFile(),
                    InvoiceOcrConverter.flatten(ocrResults.getInvoice()),
                    ocrResults.getPackingList(),
                    uploaderMemberId
            );
        }

        List<ShippingDocumentUploadItemRes> packingList = null;
        if (files.hasPl()) {
            packingList = uploadPlPerInvoiceNo(
                    files.plFile(),
                    ocrResults.getPackingList(),
                    uploaderMemberId
            );
        }

        int uploadedCount = (files.hasBl() ? 1 : 0)
                + (files.hasInv() ? 1 : 0)
                + (files.hasIp() ? 1 : 0)
                + (files.hasPl() ? 1 : 0);
        int documentCount = sizeOf(billOfLanding) + sizeOf(invoice) + sizeOf(invoicePl) + sizeOf(packingList);

        List<ShippingDocumentRuleEvaluationRes> ruleEvaluations =
                shippingDocumentValidationService.validateAfterUpload(ocrResults, companyId, member);

        return ShippingDocumentUploadRes.builder()
                .billOfLanding(billOfLanding)
                .invoice(invoice)
                .invoicePl(invoicePl)
                .packingList(packingList)
                .uploadedCount(uploadedCount)
                .documentCount(documentCount)
                .ruleEvaluations(ruleEvaluations)
                .build();
    }

    private int sizeOf(List<?> items) {
        return items == null ? 0 : items.size();
    }

    private void validateInvoiceNos(ShippingDocumentUploadOcrReq ocrResults) {
        if (hasBlankInvoiceNoInBillOfLandings(ocrResults.getBillOfLanding())
                || hasBlankInvoiceNoInGroups(ocrResults.getInvoice())
                || hasBlankInvoiceNoInPackingLists(ocrResults.getPackingList())) {
            throw new CommonExceptions(OCR_INVOICE_NO_REQUIRED);
        }
    }

    /**
     * BL/PL: 동일 invoiceNo 중복 거부.
     * INV: 같은 invoiceNo 라인은 그룹으로 합침(거부하지 않음) — {@link #groupInvoiceLinesByInvoiceNo}.
     */
    private void validateNoDuplicateInvoiceNos(ShippingDocumentUploadOcrReq ocrResults) {
        rejectDuplicateInvoiceNos(
                ocrResults.getBillOfLanding(),
                "billOfLanding",
                BillOfLandingOcr::getInvoiceNo
        );
        rejectDuplicateInvoiceNos(
                ocrResults.getPackingList(),
                "packingList",
                PackingListOcr::getInvoiceNo
        );
    }

    private <T> void rejectDuplicateInvoiceNos(
            List<T> items,
            String fieldName,
            Function<T, String> invoiceNoGetter
    ) {
        if (items == null || items.isEmpty()) {
            return;
        }
        Set<String> seen = new HashSet<>();
        for (int i = 0; i < items.size(); i++) {
            T item = items.get(i);
            if (item == null) {
                continue;
            }
            String invoiceNo = invoiceNoGetter.apply(item);
            if (invoiceNo == null) {
                continue;
            }
            if (!seen.add(invoiceNo)) {
                throw new CommonExceptions(
                        INVALID_PARAMETER,
                        " [" + fieldName + "[" + i + "].invoiceNo 중복: " + invoiceNo + "]"
                );
            }
        }
    }

    private void validateNotAlreadyApproved(ShippingDocumentUploadOcrReq ocrResults) {
        Set<String> invoiceNos = ShippingDocumentUploadInvoiceNoSupport.collectInvoiceNos(ocrResults);
        if (invoiceNos.isEmpty()) {
            return;
        }

        if (progressStatusMapper.existsCompletedByInvoiceNos(invoiceNos)) {
            throw new CommonExceptions(ALREADY_APPROVE_DATA);
        }
    }

    private boolean hasBlankInvoiceNoInGroups(List<InvoiceOcrRes> groups) {
        if (groups == null) {
            return false;
        }
        return InvoiceOcrConverter.flatten(groups).stream().anyMatch(this::hasBlankInvoiceNo);
    }

    private boolean hasBlankInvoiceNo(BillOfLandingOcr ocr) {
        return ocr != null && isBlank(ocr.getInvoiceNo());
    }

    private boolean hasBlankInvoiceNoInBillOfLandings(List<BillOfLandingOcr> billOfLandings) {
        if (billOfLandings == null) {
            return false;
        }
        return billOfLandings.stream().anyMatch(this::hasBlankInvoiceNo);
    }

    private boolean hasBlankInvoiceNo(InvoiceOcr ocr) {
        return ocr != null && isBlank(ocr.getInvoiceNo());
    }

    private boolean hasBlankInvoiceNoInPackingLists(List<PackingListOcr> packingLists) {
        if (packingLists == null) {
            return false;
        }
        return packingLists.stream().anyMatch(ocr -> ocr != null && isBlank(ocr.getInvoiceNo()));
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private ResolvedUploadFiles resolveUploadFiles(
            MultipartFile blFile,
            MultipartFile invFile,
            MultipartFile ipFile,
            MultipartFile plFile
    ) {
        boolean hasBl = hasFile(blFile);
        boolean hasPl = hasFile(plFile);
        MultipartFile resolvedInvFile = null;
        MultipartFile resolvedIpFile = hasFile(ipFile) ? ipFile : null;
        boolean hasIp = resolvedIpFile != null;

        if (hasFile(invFile)) {
            ShippingDocumentType invFileType = shippingDocumentFileNameSupport.resolveType(
                    invFile.getOriginalFilename()
            );
            if (invFileType == ShippingDocumentType.IP) {
                if (hasIp) {
                    throw new CommonExceptions(
                            INVALID_PARAMETER,
                            " [ipFile과 invFile(_IP)를 동시에 보낼 수 없습니다]"
                    );
                }
                resolvedIpFile = invFile;
                hasIp = true;
            } else if (invFileType == ShippingDocumentType.INV) {
                resolvedInvFile = invFile;
            } else {
                throw new CommonExceptions(
                        INVALID_PARAMETER,
                        " [invFile은 _INV 접미사가 필요합니다: " + invFile.getOriginalFilename() + "]"
                );
            }
        }

        return new ResolvedUploadFiles(
                blFile,
                resolvedInvFile,
                resolvedIpFile,
                plFile,
                hasBl,
                resolvedInvFile != null,
                hasIp,
                hasPl
        );
    }

    private record ResolvedUploadFiles(
            MultipartFile blFile,
            MultipartFile invFile,
            MultipartFile ipFile,
            MultipartFile plFile,
            boolean hasBl,
            boolean hasInv,
            boolean hasIp,
            boolean hasPl
    ) {
    }

    /**
     * 파일↔OCR 공통 규칙.
     * <ul>
     *   <li>파일 있음 → 해당 OCR 필수</li>
     *   <li>파일 없음 → 해당 OCR 전달 불가</li>
     *   <li>예외: ipFile만 있으면 packingList OCR은 선택</li>
     * </ul>
     */
    private void validateFileOcrPairs(ResolvedUploadFiles files, ShippingDocumentUploadOcrReq ocrResults) {
        validateRequiredPair(
                files.hasBl(),
                ocrResults.getBillOfLanding() != null && !ocrResults.getBillOfLanding().isEmpty(),
                "blFile",
                "billOfLanding"
        );

        boolean hasInvoiceFile = files.hasInv() || files.hasIp();
        boolean hasInvoiceOcr = ocrResults.getInvoice() != null && !ocrResults.getInvoice().isEmpty();
        String invoiceFilePart = files.hasInv() ? "invFile" : (files.hasIp() ? "ipFile" : "invFile 또는 ipFile");
        validateRequiredPair(hasInvoiceFile, hasInvoiceOcr, invoiceFilePart, "invoice");

        List<PackingListOcr> packingList = ocrResults.getPackingList();
        boolean hasPackingListOcr = packingList != null && !packingList.isEmpty();
        if (files.hasPl()) {
            if (!hasPackingListOcr) {
                throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [packingList]");
            }
        } else if (!files.hasIp() && hasPackingListOcr) {
            throw new CommonExceptions(
                    INVALID_PARAMETER,
                    " [plFile 또는 ipFile 없이 packingList를 전달할 수 없습니다]"
            );
        }
    }

    private void validateRequiredPair(
            boolean hasFile,
            boolean hasOcr,
            String filePartName,
            String ocrFieldName
    ) {
        if (hasFile && !hasOcr) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [" + ocrFieldName + "]");
        }
        if (!hasFile && hasOcr) {
            throw new CommonExceptions(
                    INVALID_PARAMETER,
                    " [" + filePartName + " 없이 " + ocrFieldName + "을 전달할 수 없습니다]"
            );
        }
    }

    private boolean hasFile(MultipartFile file) {
        return file != null && !file.isEmpty();
    }

    /**
     * BL: invoiceNo 건수만큼 shipping_documents 복제 저장 (파일은 첫 건 store, 이후 duplicate).
     */
    private List<ShippingDocumentUploadItemRes> uploadBlPerInvoiceNo(
            MultipartFile file,
            List<BillOfLandingOcr> billOfLandings,
            Long uploaderMemberId
    ) {
        validateFileType(file, ShippingDocumentType.BL);
        if (billOfLandings == null || billOfLandings.isEmpty()) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [billOfLanding]");
        }

        long fileSize = file.getSize();
        StoredFile master = null;
        List<ShippingDocumentUploadItemRes> results = new ArrayList<>(billOfLandings.size());

        for (BillOfLandingOcr source : billOfLandings) {
            if (source == null) {
                throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [billOfLanding]");
            }
            CreatedDocument created = storeOrDuplicateAndInsert(
                    file,
                    master,
                    ShippingDocumentType.BL,
                    ShippingDocumentType.BL,
                    fileSize,
                    uploaderMemberId
            );
            if (master == null) {
                master = created.storedFile();
            }
            upsertBillOfLandingOcr(created.document().getId(), source);
            results.add(toUploadItemRes(
                    created.document(),
                    created.storedFile(),
                    ShippingDocumentType.BL,
                    source.getInvoiceNo()
            ));
        }
        return results;
    }

    /**
     * INV: invoiceNo 그룹마다 shipping_documents 복제 저장.
     * 같은 invoiceNo 라인은 {@link #groupInvoiceLinesByInvoiceNo}로 합친다 (항목 중복 거부 없음).
     */
    private List<ShippingDocumentUploadItemRes> uploadInvPerInvoiceNo(
            MultipartFile file,
            List<InvoiceOcr> invoiceLines,
            Long uploaderMemberId
    ) {
        validateFileType(file, ShippingDocumentType.INV);
        Map<String, List<InvoiceOcr>> grouped = groupInvoiceLinesByInvoiceNo(invoiceLines);

        long fileSize = file.getSize();
        StoredFile master = null;
        List<ShippingDocumentUploadItemRes> results = new ArrayList<>(grouped.size());

        for (Map.Entry<String, List<InvoiceOcr>> entry : grouped.entrySet()) {
            CreatedDocument created = storeOrDuplicateAndInsert(
                    file,
                    master,
                    ShippingDocumentType.INV,
                    ShippingDocumentType.INV,
                    fileSize,
                    uploaderMemberId
            );
            if (master == null) {
                master = created.storedFile();
            }
            replaceInvoiceOcr(created.document().getId(), entry.getValue());
            results.add(toUploadItemRes(
                    created.document(),
                    created.storedFile(),
                    ShippingDocumentType.INV,
                    entry.getKey()
            ));
        }
        return results;
    }

    /**
     * PL: packingList 항목(invoiceNo)마다 shipping_documents 복제 저장.
     */
    private List<ShippingDocumentUploadItemRes> uploadPlPerInvoiceNo(
            MultipartFile file,
            List<PackingListOcr> packingLists,
            Long uploaderMemberId
    ) {
        validateFileType(file, ShippingDocumentType.PL);
        if (packingLists == null || packingLists.isEmpty()) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [packingList]");
        }

        long fileSize = file.getSize();
        StoredFile master = null;
        List<ShippingDocumentUploadItemRes> results = new ArrayList<>(packingLists.size());

        for (PackingListOcr source : packingLists) {
            if (source == null) {
                throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [packingList]");
            }
            CreatedDocument created = storeOrDuplicateAndInsert(
                    file,
                    master,
                    ShippingDocumentType.PL,
                    ShippingDocumentType.PL,
                    fileSize,
                    uploaderMemberId
            );
            if (master == null) {
                master = created.storedFile();
            }
            upsertPackingListOcr(created.document().getId(), source);
            results.add(toUploadItemRes(
                    created.document(),
                    created.storedFile(),
                    ShippingDocumentType.PL,
                    source.getInvoiceNo()
            ));
        }
        return results;
    }

    /**
     * IP: invoiceNo마다 INV shipping_documents 저장.
     * packingList OCR이 있는 invoiceNo만 PL shipping_documents 추가.
     * invoice OCR에 없고 packingList에만 있는 invoiceNo → PL 행만 생성.
     */
    private List<ShippingDocumentUploadItemRes> uploadIpPerInvoiceNo(
            MultipartFile file,
            List<InvoiceOcr> invoiceLines,
            List<PackingListOcr> packingLists,
            Long uploaderMemberId
    ) {
        validateFileType(file, ShippingDocumentType.IP);
        Map<String, List<InvoiceOcr>> grouped = groupInvoiceLinesByInvoiceNo(invoiceLines);
        Map<String, PackingListOcr> packingByInvoiceNo = indexPackingListByInvoiceNo(packingLists);

        long fileSize = file.getSize();
        StoredFile invMaster = null;
        List<ShippingDocumentUploadItemRes> results = new ArrayList<>();

        for (Map.Entry<String, List<InvoiceOcr>> entry : grouped.entrySet()) {
            String invoiceNo = entry.getKey();
            CreatedDocument invCreated = storeOrDuplicateAndInsert(
                    file,
                    invMaster,
                    ShippingDocumentType.INV,
                    ShippingDocumentType.INV,
                    fileSize,
                    uploaderMemberId
            );
            if (invMaster == null) {
                invMaster = invCreated.storedFile();
            }
            replaceInvoiceOcr(invCreated.document().getId(), entry.getValue());
            results.add(toUploadItemRes(
                    invCreated.document(),
                    invCreated.storedFile(),
                    ShippingDocumentType.IP,
                    invoiceNo
            ));

            PackingListOcr packingList = packingByInvoiceNo.get(invoiceNo);
            if (packingList != null) {
                CreatedDocument plCreated = duplicateAndInsert(
                        invCreated.storedFile(),
                        ShippingDocumentType.PL,
                        ShippingDocumentType.PL,
                        fileSize,
                        uploaderMemberId
                );
                upsertPackingListOcr(plCreated.document().getId(), packingList);
                results.add(toUploadItemRes(
                        plCreated.document(),
                        plCreated.storedFile(),
                        ShippingDocumentType.PL,
                        invoiceNo
                ));
            }
        }

        // invoice OCR에 없고 packingList에만 있는 invoiceNo → PL 행만 추가
        if (packingLists != null && invMaster != null) {
            for (PackingListOcr packingList : packingLists) {
                if (packingList == null) {
                    continue;
                }
                String invoiceNo = packingList.getInvoiceNo() != null ? packingList.getInvoiceNo() : "";
                if (grouped.containsKey(invoiceNo)) {
                    continue;
                }
                CreatedDocument plCreated = duplicateAndInsert(
                        invMaster,
                        ShippingDocumentType.PL,
                        ShippingDocumentType.PL,
                        fileSize,
                        uploaderMemberId
                );
                upsertPackingListOcr(plCreated.document().getId(), packingList);
                results.add(toUploadItemRes(
                        plCreated.document(),
                        plCreated.storedFile(),
                        ShippingDocumentType.PL,
                        packingList.getInvoiceNo()
                ));
            }
        }

        return results;
    }

    private void validateFileType(MultipartFile file, ShippingDocumentType expectedType) {
        if (file == null || file.isEmpty()) {
            throw new CommonExceptions(BLANK_FILE);
        }
        String fileName = file.getOriginalFilename();
        ShippingDocumentType fileType = shippingDocumentFileNameSupport.resolveType(fileName);
        if (fileType != expectedType) {
            throw new CommonExceptions(INVALID_PARAMETER, " [" + expectedType + " 파일이 아닙니다: " + fileName + "]");
        }
        if (!expectedType.isStoredInDatabase() && expectedType != ShippingDocumentType.IP) {
            throw new CommonExceptions(INVALID_PARAMETER, " [DB 저장 불가 문서유형: " + expectedType + "]");
        }
    }

    /**
     * 동일 invoiceNo 라인은 한 그룹으로 합친다 (라인 다건 → shipping_documents 1행).
     * BL/PL처럼 중복 invoiceNo를 거절하지 않는다.
     */
    private Map<String, List<InvoiceOcr>> groupInvoiceLinesByInvoiceNo(List<InvoiceOcr> invoiceLines) {
        if (invoiceLines == null || invoiceLines.isEmpty()) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [invoice]");
        }
        Map<String, List<InvoiceOcr>> grouped = new LinkedHashMap<>();
        for (InvoiceOcr source : invoiceLines) {
            if (source == null) {
                throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [invoice]");
            }
            String invoiceNo = source.getInvoiceNo() != null ? source.getInvoiceNo() : "";
            grouped.computeIfAbsent(invoiceNo, key -> new ArrayList<>()).add(source);
        }
        return grouped;
    }

    /**
     * packingList를 invoiceNo → 1건으로 인덱싱.
     * 동일 invoiceNo 중복은 업로드 초기에 이미 거절됨({@link #validateNoDuplicateInvoiceNos}).
     */
    private Map<String, PackingListOcr> indexPackingListByInvoiceNo(List<PackingListOcr> packingLists) {
        Map<String, PackingListOcr> indexed = new LinkedHashMap<>();
        if (packingLists == null) {
            return indexed;
        }
        for (PackingListOcr item : packingLists) {
            if (item == null) {
                continue;
            }
            String invoiceNo = item.getInvoiceNo() != null ? item.getInvoiceNo() : "";
            if (indexed.containsKey(invoiceNo)) {
                throw new CommonExceptions(
                        INVALID_PARAMETER,
                        " [packingList.invoiceNo 중복: " + invoiceNo + "]"
                );
            }
            indexed.put(invoiceNo, item);
        }
        return indexed;
    }

    private String newIdentifyKey() {
        return UUID.randomUUID().toString();
    }

    private Long requireUploaderMemberId(Member member) {
        if (member == null || member.getId() == null || member.getId() <= 0) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [member]");
        }
        return member.getId();
    }

    private record CreatedDocument(StoredFile storedFile, ShippingDocuments document) {
    }

    /**
     * 첫 건({@code master == null}): multipart store.
     * 이후: {@code master} 기준 duplicateToFolder.
     */
    private CreatedDocument storeOrDuplicateAndInsert(
            MultipartFile file,
            StoredFile master,
            ShippingDocumentType storageType,
            ShippingDocumentType dbType,
            long fileSize,
            Long uploaderMemberId
    ) {
        String identifyKey = newIdentifyKey();
        StoredFile storedFile = master == null
                ? fileStorageService.store(file, identifyKey, storageType.storageFolder(), uploaderMemberId)
                : fileStorageService.duplicateToFolder(
                master,
                storageType.storageFolder(),
                identifyKey,
                uploaderMemberId
        );
        ShippingDocuments document = insertShippingDocument(storedFile, dbType, fileSize, identifyKey);
        return new CreatedDocument(storedFile, document);
    }

    /** 이미 저장된 파일을 다른 폴더로 복제 후 shipping_documents INSERT. */
    private CreatedDocument duplicateAndInsert(
            StoredFile source,
            ShippingDocumentType storageType,
            ShippingDocumentType dbType,
            long fileSize,
            Long uploaderMemberId
    ) {
        String identifyKey = newIdentifyKey();
        StoredFile storedFile = fileStorageService.duplicateToFolder(
                source,
                storageType.storageFolder(),
                identifyKey,
                uploaderMemberId
        );
        ShippingDocuments document = insertShippingDocument(storedFile, dbType, fileSize, identifyKey);
        return new CreatedDocument(storedFile, document);
    }

    private ShippingDocuments insertShippingDocument(
            StoredFile storedFile,
            ShippingDocumentType storedType,
            long fileSize,
            String identifyKey
    ) {
        if (!storedType.isStoredInDatabase()) {
            throw new CommonExceptions(INVALID_PARAMETER, " [DB 저장 불가 문서유형: " + storedType + "]");
        }

        Integer pageCount = documentPageCountSupport.resolvePageCount(
                storedFile.getStoredPath(),
                storedFile.getOriginalFileName()
        );

        ShippingDocuments shippingDocument = ShippingDocuments.builder()
                .fileUrl(storedFile.getFileUrl())
                .fileName(storedFile.getOriginalFileName())
                .ocrStatus(OcrProcessStatus.COMPLETED)
                .identifyKey(identifyKey)
                .type(storedType)
                .fileSize(fileSize)
                .pageCount(pageCount)
                .isDelete(false)
                .build();
        shippingDocumentMapper.insertShippingDocument(shippingDocument);
        return shippingDocument;
    }

    private ShippingDocumentUploadItemRes toUploadItemRes(
            ShippingDocuments shippingDocument,
            StoredFile storedFile,
            ShippingDocumentType responseType,
            String invoiceNo
    ) {
        return ShippingDocumentUploadItemRes.builder()
                .shippingDocumentId(shippingDocument.getId())
                .identifyKey(shippingDocument.getIdentifyKey())
                .fileUrl(storedFile.getFileUrl())
                .fileName(storedFile.getOriginalFileName())
                .type(responseType)
                .invoiceNo(invoiceNo)
                .fileSize(shippingDocument.getFileSize())
                .pageCount(shippingDocument.getPageCount())
                .ocrStatus(OcrProcessStatus.COMPLETED)
                .build();
    }

    private void upsertBillOfLandingOcr(Long shippingDocumentsId, BillOfLandingOcr source) {
        BillOfLandingOcr entity = BillOfLandingOcr.builder()
                .invoiceNo(source.getInvoiceNo())
                .blNo(source.getBlNo())
                .weight(source.getWeight())
                .pieces(source.getPieces())
                .shipper(source.getShipper())
                .consignee(source.getConsignee())
                .type(source.getType() != null ? source.getType() : BillOfLandingType.AWB)
                .shippingDocumentsId(shippingDocumentsId)
                .build();
        saveBillOfLandingOcr(entity);
    }

    /**
     * invoice_no 단위로 헤더를 upsert하고, material은 전량 삭제 후 OCR 결과로 다시 적재한다.
     * 재업로드 시 라인 추가·삭제가 반영되도록 한다.
     */
    private void replaceInvoiceOcr(Long shippingDocumentsId, List<InvoiceOcr> lines) {
        if (lines == null || lines.isEmpty()) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [invoice]");
        }

        InvoiceOcr headerSource = mergeInvoiceHeaderSource(lines);
        InvoiceOcr header = invoiceOcrMapper.findHeaderByInvoiceNo(headerSource.getInvoiceNo());
        Long previousShippingDocumentsId = header != null ? header.getShippingDocumentsId() : null;

        if (header == null) {
            header = buildInvoiceHeader(null, shippingDocumentsId, headerSource);
            invoiceOcrMapper.insertInvoiceOcr(header);
        } else {
            invoiceOcrMapper.updateInvoiceOcrHeader(buildInvoiceHeader(
                    header.getId(),
                    shippingDocumentsId,
                    headerSource
            ));
        }

        invoiceOcrMaterialMapper.deleteByInvoiceOcrId(header.getId());

        for (InvoiceOcr line : lines) {
            if (hasInvoiceLineFields(line)) {
                invoiceOcrMaterialMapper.insertInvoiceOcrMaterial(
                        buildInvoiceMaterial(header.getId(), line)
                );
            }
        }

        deleteReplacedShippingDocument(previousShippingDocumentsId, shippingDocumentsId);
    }

    private InvoiceOcr mergeInvoiceHeaderSource(List<InvoiceOcr> lines) {
        InvoiceOcr merged = InvoiceOcr.builder()
                .invoiceNo(lines.get(0).getInvoiceNo())
                .consignee(lines.get(0).getConsignee())
                .build();

        for (InvoiceOcr line : lines) {
            if (!StringUtils.hasText(merged.getInvoiceTotal()) && StringUtils.hasText(line.getInvoiceTotal())) {
                merged.setInvoiceTotal(line.getInvoiceTotal());
            }
            if (!StringUtils.hasText(merged.getExporter()) && StringUtils.hasText(line.getExporter())) {
                merged.setExporter(line.getExporter());
            }
        }
        return merged;
    }

    private boolean hasInvoiceLineFields(InvoiceOcr line) {
        return StringUtils.hasText(line.getMaterialNo())
                || StringUtils.hasText(line.getQuantity())
                || StringUtils.hasText(line.getUom())
                || StringUtils.hasText(line.getCoo())
                || StringUtils.hasText(line.getUnitPrice())
                || StringUtils.hasText(line.getExtendedPrice())
                || StringUtils.hasText(line.getHsCode())
                || StringUtils.hasText(line.getLineNo());
    }

    private InvoiceOcr buildInvoiceHeader(Long headerId, Long shippingDocumentsId, InvoiceOcr source) {
        return InvoiceOcr.builder()
                .id(headerId)
                .invoiceNo(source.getInvoiceNo())
                .invoiceTotal(source.getInvoiceTotal())
                .exporter(source.getExporter())
                .consignee(source.getConsignee())
                .shippingDocumentsId(shippingDocumentsId)
                .build();
    }

    private InvoiceOcrMaterial buildInvoiceMaterial(Long invoiceOcrId, InvoiceOcr source) {
        return InvoiceOcrMaterial.builder()
                .invoiceOcrId(invoiceOcrId)
                .materialNo(source.getMaterialNo())
                .quantity(source.getQuantity())
                .uom(source.getUom())
                .unitPrice(source.getUnitPrice())
                .extendedPrice(source.getExtendedPrice())
                .coo(source.getCoo())
                .hsCode(source.getHsCode())
                .lineNo(source.getLineNo())
                .build();
    }

    private void upsertPackingListOcr(Long shippingDocumentsId, PackingListOcr source) {
        PackingListOcr entity = PackingListOcr.builder()
                .invoiceNo(source.getInvoiceNo())
                .pieces(source.getPieces())
                .shippingDocumentsId(shippingDocumentsId)
                .build();
        savePackingListOcr(entity);
    }

    private void saveBillOfLandingOcr(BillOfLandingOcr entity) {
        BillOfLandingOcr existing = billOfLandingOcrMapper.findByInvoiceNo(entity.getInvoiceNo());
        if (existing != null) {
            Long previousShippingDocumentsId = existing.getShippingDocumentsId();
            entity.setId(existing.getId());
            billOfLandingOcrMapper.updateBillOfLandingOcr(entity);
            deleteReplacedShippingDocument(previousShippingDocumentsId, entity.getShippingDocumentsId());
            return;
        }
        billOfLandingOcrMapper.insertBillOfLandingOcr(entity);
    }

    private void savePackingListOcr(PackingListOcr entity) {
        PackingListOcr existing = packingListOcrMapper.findByInvoiceNo(entity.getInvoiceNo());
        if (existing != null) {
            Long previousShippingDocumentsId = existing.getShippingDocumentsId();
            entity.setId(existing.getId());
            packingListOcrMapper.updatePackingListOcr(entity);
            deleteReplacedShippingDocument(previousShippingDocumentsId, entity.getShippingDocumentsId());
            return;
        }
        packingListOcrMapper.insertPackingListOcr(entity);
    }

    private void deleteReplacedShippingDocument(Long previousShippingDocumentsId, Long newShippingDocumentsId) {
        if (previousShippingDocumentsId == null
                || previousShippingDocumentsId.equals(newShippingDocumentsId)) {
            return;
        }

        if (shippingDocumentMapper.countOcrReferencesByShippingDocumentsId(previousShippingDocumentsId) > 0) {
            return;
        }

        ShippingDocuments previous = shippingDocumentMapper.findById(previousShippingDocumentsId);
        if (previous == null) {
            return;
        }

        shippingDocumentMapper.markShippingDocumentAsDeleted(previousShippingDocumentsId);
    }
}
