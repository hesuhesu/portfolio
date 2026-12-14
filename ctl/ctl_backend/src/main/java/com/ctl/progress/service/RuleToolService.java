package com.ctl.progress.service;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.common.entity.Notification;
import com.ctl.common.entity.enums.NotificationType;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.notification.service.NotificationService;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.dto.ImportDeclarationCompareSource;
import com.ctl.progress.dto.req.BlPlPiecesCompareReq;
import com.ctl.progress.dto.req.CompanyNameLookupReq;
import com.ctl.progress.dto.req.DeclDrCompareReq;
import com.ctl.progress.dto.req.DeclPmHsCompareReq;
import com.ctl.progress.dto.req.InvDeclCompareReq;
import com.ctl.progress.dto.req.InvDrCompareReq;
import com.ctl.progress.dto.req.InvDrHtsCompareReq;
// import com.ctl.progress.dto.req.InvPmHsCompareReq;
import com.ctl.progress.dto.req.MaterialNoExistenceReq;
import com.ctl.progress.dto.req.OrderNoPrefixCheckReq;
import com.ctl.progress.dto.req.RuleToolSelfNotificationReq;
import com.ctl.progress.dto.res.BlPlPiecesCompareRes;
import com.ctl.progress.dto.res.CompanyNameLookupRes;
import com.ctl.progress.dto.res.DeclDrCompareRes;
import com.ctl.progress.dto.res.DeclPmHsCompareRes;
import com.ctl.progress.dto.res.InvDeclCompareRes;
import com.ctl.progress.dto.res.InvDrCompareRes;
import com.ctl.progress.dto.res.InvDrHtsCompareRes;
// import com.ctl.progress.dto.res.InvPmHsCompareRes;
import com.ctl.progress.dto.res.MaterialNoExistenceRes;
import com.ctl.progress.dto.res.OrderNoPrefixCheckRes;
import com.ctl.progress.dto.PartMasterHsCompareSource;
import com.ctl.progress.mapper.DeclDrCompareResponseMapper;
import com.ctl.progress.mapper.DeclPmHsCompareResponseMapper;
import com.ctl.progress.mapper.InvDeclCompareResponseMapper;
import com.ctl.progress.mapper.InvDrCompareResponseMapper;
// import com.ctl.progress.mapper.InvPmHsCompareResponseMapper;
import com.ctl.progress.mapper.RuleToolMapper;
import com.ctl.sse.service.SseService;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;
import static com.ctl.common.exception.enums.ExceptionEnum.MISSING_REQUIRED_FIELD;

@Service
@RequiredArgsConstructor
public class RuleToolService {

    private final SseService sseService;
    private final NotificationService notificationService;
    private final RuleToolMapper ruleToolMapper;
    private final InvDrCompareResponseMapper invDrCompareResponseMapper;
    private final InvDeclCompareResponseMapper invDeclCompareResponseMapper;
    private final DeclDrCompareResponseMapper declDrCompareResponseMapper;
    private final DeclPmHsCompareResponseMapper declPmHsCompareResponseMapper;
    // TODO: 신규 EAV part_master 스키마 전환 후 재활성화
    // private final InvPmHsCompareResponseMapper invPmHsCompareResponseMapper;
    private final FieldEquivalencePolicy fieldEquivalencePolicy;

    public void notifySelf(Member member, RuleToolSelfNotificationReq req) {
        notifySelf(member, req, null);
    }

    public void notifySelf(Member member, RuleToolSelfNotificationReq req, Long progressStatusId) {
        if (member == null || member.getId() == null) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [member]");
        }
        Map<String, Object> payload = new HashMap<>();
        payload.put("type", req.getType().trim());
        payload.put("message", req.getMessage().trim());
        payload.put("receiverUserId", member.getId());
        if (progressStatusId != null) {
            payload.put("progressStatusId", progressStatusId);
        }
        sseService.send(member.getId(), payload);

        if (progressStatusId != null) {
            Notification notification = Notification.builder()
                    .progressStatusId(progressStatusId)
                    .receiverId(member.getId())
                    .senderId(member.getId())
                    .type(NotificationType.VERIFY_ALARM)
                    .description(truncateDescription(req.getMessage()))
                    .build();
            notificationService.createNotification(member.getId(), notification);
        }
    }

    private static String truncateDescription(String message) {
        if (message == null || message.isBlank()) {
            return null;
        }
        String trimmed = message.trim();
        return trimmed.length() <= 255 ? trimmed : trimmed.substring(0, 255);
    }

    @Transactional(readOnly = true)
    public InvDrCompareRes compareInvDr(InvDrCompareReq req) {
        String invoiceNo = req.getInvoiceNo().trim();

        List<InvoiceOcr> invoices = ruleToolMapper.findInvoiceOcrByInvoiceNo(invoiceNo);
        List<DailyReportData> dailyReports = ruleToolMapper.findDailyReportByDeliveryNo(invoiceNo);
        return invDrCompareResponseMapper.toRes(invoiceNo, invoices, dailyReports);
    }

    @Transactional(readOnly = true)
    public DeclDrCompareRes compareDeclDr(DeclDrCompareReq req) {
        String invoiceNo = req.getInvoiceNo().trim();

        List<ImportDeclarationCompareSource> declarations =
                ruleToolMapper.findImportDeclarationByComponent1(invoiceNo);
        List<DailyReportData> dailyReports = ruleToolMapper.findDailyReportByDeliveryNo(invoiceNo);
        return declDrCompareResponseMapper.toRes(invoiceNo, declarations, dailyReports);
    }

    @Transactional(readOnly = true)
    public InvDeclCompareRes compareInvDecl(InvDeclCompareReq req) {
        String invoiceNo = req.getInvoiceNo().trim();

        List<InvoiceOcr> invoices = ruleToolMapper.findInvoiceOcrByInvoiceNo(invoiceNo);
        List<ImportDeclarationCompareSource> declarations =
                ruleToolMapper.findImportDeclarationByComponent1(invoiceNo);
        return invDeclCompareResponseMapper.toRes(invoiceNo, invoices, declarations);
    }

    @Transactional(readOnly = true)
    public DeclPmHsCompareRes compareDeclPmHs(DeclPmHsCompareReq req) {
        String invoiceNo = req.getInvoiceNo().trim();
        Long companyId = req.getCompanyId();

        List<ImportDeclarationCompareSource> declarations =
                ruleToolMapper.findImportDeclarationByComponent1(invoiceNo);

        List<String> partNumbers = declarations.stream()
                .map(ImportDeclarationCompareSource::getMaterialNo)
                .filter(StringUtils::hasText)
                .map(String::trim)
                .distinct()
                .toList();

        List<PartMasterHsCompareSource> partMasters = partNumbers.isEmpty()
                ? List.of()
                : ruleToolMapper.findPartMasterHsByCompanyIdAndPartNumbers(
                        companyId,
                        DeclPmHsCompareResponseMapper.PART_NUMBER_LABEL,
                        DeclPmHsCompareResponseMapper.HS_CODE_LABEL,
                        partNumbers
                );

        return declPmHsCompareResponseMapper.toRes(invoiceNo, companyId, declarations, partMasters);
    }

    // TODO: 신규 EAV part_master 스키마 전환 후 재구현
    // @Transactional(readOnly = true)
    // public InvPmHsCompareRes compareInvPmHs(InvPmHsCompareReq req) {
    //     String invoiceNo = req.getInvoiceNo().trim();
    //     Long companyId = req.getCompanyId();
    //
    //     List<InvoiceOcr> invoices = ruleToolMapper.findInvoiceOcrByInvoiceNo(invoiceNo);
    //
    //     List<String> materialNumbers = invoices.stream()
    //             .map(InvoiceOcr::getMaterialNo)
    //             .filter(StringUtils::hasText)
    //             .map(String::trim)
    //             .distinct()
    //             .toList();
    //
    //     List<PartMaster> partMasters = materialNumbers.isEmpty()
    //             ? List.of()
    //             : ruleToolMapper.findPartMastersByCompanyIdAndMaterialNumbers(companyId, materialNumbers);
    //
    //     return invPmHsCompareResponseMapper.toRes(invoiceNo, companyId, invoices, partMasters);
    // }

    @Transactional(readOnly = true)
    public BlPlPiecesCompareRes compareBlPlPieces(BlPlPiecesCompareReq req) {
        String blPieces = req.getBlPieces().trim();
        String plPieces = req.getPlPieces().trim();
        return BlPlPiecesCompareRes.builder()
                .blPieces(blPieces)
                .plPieces(plPieces)
                .matched(fieldEquivalencePolicy.equivalentNumeric(blPieces, plPieces))
                .build();
    }

    @Transactional(readOnly = true)
    public CompanyNameLookupRes lookupCompanyName(CompanyNameLookupReq req) {
        String companyName = ruleToolMapper.findCompanyNameById(req.getCompanyId());
        if (!StringUtils.hasText(companyName)) {
            throw new CommonExceptions(DATA_NOT_FOUND, " [company]");
        }

        return CompanyNameLookupRes.builder()
                .companyId(req.getCompanyId())
                .companyName(companyName)
                .build();
    }

    @Transactional(readOnly = true)
    public MaterialNoExistenceRes checkMaterialNos(MaterialNoExistenceReq req) {
        Long companyId = req.getCompanyId();
        List<String> normalized = req.getMaterialNos().stream()
                .filter(StringUtils::hasText)
                .map(String::trim)
                .distinct()
                .toList();

        if (normalized.isEmpty()) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [materialNos]");
        }

        Map<String, String> seriesBaseByMaterialNo = new HashMap<>();
        for (String materialNo : normalized) {
            seriesBaseByMaterialNo.put(materialNo, extractSeriesBase(materialNo));
        }

        List<String> seriesBases = seriesBaseByMaterialNo.values().stream().distinct().toList();
        Set<String> inDeclaration = new HashSet<>(
                ruleToolMapper.findExistingSeriesBasesInImportDeclaration(seriesBases)
        );
        Set<String> inPartMaster = new HashSet<>(
                ruleToolMapper.findExistingSeriesBasesInPartMaster(
                        companyId,
                        DeclPmHsCompareResponseMapper.PART_NUMBER_LABEL,
                        seriesBases
                )
        );

        List<MaterialNoExistenceRes.Item> items = normalized.stream()
                .map(materialNo -> {
                    String seriesBase = seriesBaseByMaterialNo.get(materialNo);
                    boolean inDecl = inDeclaration.contains(seriesBase);
                    boolean inPm = inPartMaster.contains(seriesBase);
                    return MaterialNoExistenceRes.Item.builder()
                            .materialNo(materialNo)
                            .seriesBase(seriesBase)
                            .existsInDeclaration(inDecl)
                            .existsInPartMaster(inPm)
                            .exists(inDecl && inPm)
                            .build();
                })
                .toList();

        return MaterialNoExistenceRes.builder().items(items).build();
    }

    @Transactional(readOnly = true)
    public InvDrHtsCompareRes compareInvDrHtsByLine(InvDrHtsCompareReq req) {
        if (req.getPrefixLength() < 1) {
            throw new CommonExceptions(INVALID_PARAMETER, " [prefixLength]");
        }

        String invoiceNo = req.getInvoiceNo().trim();
        List<DailyReportData> dailyReports = ruleToolMapper.findDailyReportByDeliveryNo(invoiceNo);
        Map<String, DailyReportData> drByLineNo = new HashMap<>();
        for (DailyReportData row : dailyReports) {
            String key = normalizeLineNo(row.getLineNo());
            if (key != null && !drByLineNo.containsKey(key)) {
                drByLineNo.put(key, row);
            }
        }

        List<InvDrHtsCompareRes.Item> items = req.getInvLines().stream()
                .map(invLine -> {
                    String lineKey = normalizeLineNo(invLine.getLineNo());
                    DailyReportData drLine = lineKey != null ? drByLineNo.get(lineKey) : null;
                    String invHts = invLine.getHts().trim();
                    String drHts = drLine != null ? drLine.getHts() : null;
                    String invPrefix = prefix(invHts, req.getPrefixLength());
                    String drPrefix = prefix(drHts, req.getPrefixLength());
                    return InvDrHtsCompareRes.Item.builder()
                            .lineNo(invLine.getLineNo())
                            .invHts(invHts)
                            .invHtsPrefix(invPrefix)
                            .drHts(drHts)
                            .drHtsPrefix(drPrefix)
                            .matched(StringUtils.hasText(invPrefix) && invPrefix.equalsIgnoreCase(drPrefix))
                            .build();
                })
                .toList();

        return InvDrHtsCompareRes.builder()
                .invoiceNo(invoiceNo)
                .prefixLength(req.getPrefixLength())
                .items(items)
                .build();
    }

    @Transactional(readOnly = true)
    public OrderNoPrefixCheckRes checkOrderNoPrefix(OrderNoPrefixCheckReq req) {
        String invoiceNo = req.getInvoiceNo().trim();
        String prefix = req.getPrefix().trim();

        List<DailyReportData> dailyReports = ruleToolMapper.findDailyReportByDeliveryNo(invoiceNo);
        List<OrderNoPrefixCheckRes.Item> items = new ArrayList<>(dailyReports.size());
        for (int i = 0; i < dailyReports.size(); i++) {
            DailyReportData row = dailyReports.get(i);
            String orderNo = row.getOrderNo();
            String normalizedOrderNo = orderNo != null ? orderNo.trim() : "";
            boolean startsWith = StringUtils.hasText(normalizedOrderNo)
                    && normalizedOrderNo.startsWith(prefix);
            boolean endsWith = StringUtils.hasText(normalizedOrderNo)
                    && normalizedOrderNo.endsWith(prefix);
            items.add(OrderNoPrefixCheckRes.Item.builder()
                    .orderSeq(i + 1)
                    .lineNo(row.getLineNo())
                    .orderNo(orderNo)
                    .startsWithPrefix(startsWith)
                    .endsWithPrefix(endsWith)
                    .build());
        }

        boolean hasStartsWithMatch = items.stream().anyMatch(OrderNoPrefixCheckRes.Item::isStartsWithPrefix);
        boolean hasEndsWithMatch = items.stream().anyMatch(OrderNoPrefixCheckRes.Item::isEndsWithPrefix);
        String firstOrderNo = items.isEmpty() ? null : items.getFirst().getOrderNo();

        return OrderNoPrefixCheckRes.builder()
                .invoiceNo(invoiceNo)
                .prefix(prefix)
                .hasStartsWithMatch(hasStartsWithMatch)
                .hasEndsWithMatch(hasEndsWithMatch)
                .firstOrderNo(firstOrderNo)
                .items(items)
                .build();
    }

    private String prefix(String value, int length) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        String normalized = value.trim().replace(" ", "");
        return normalized.length() <= length ? normalized : normalized.substring(0, length);
    }

    private String normalizeLineNo(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        String trimmed = value.trim();
        try {
            return new BigDecimal(trimmed.replace(",", ""))
                    .stripTrailingZeros()
                    .toPlainString();
        } catch (NumberFormatException ex) {
            return trimmed;
        }
    }

    private String extractSeriesBase(String materialNo) {
        String normalized = materialNo.trim();
        if (normalized.length() <= 4) {
            return "";
        }
        return normalized.substring(0, normalized.length() - 4);
    }
}
