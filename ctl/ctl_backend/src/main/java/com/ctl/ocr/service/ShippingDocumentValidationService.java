package com.ctl.ocr.service;

import com.ctl.approval.service.FinalResultExcelService;
import com.ctl.common.ai.OpenAiClient;
import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.common.entity.Notification;
import com.ctl.common.entity.PackingListOcr;
import com.ctl.common.entity.ProgressStatus;
import com.ctl.common.entity.Rule;
import com.ctl.common.entity.RuleDecisionResult;
import com.ctl.common.entity.enums.NotificationType;
import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.RuleDecisionType;
import com.ctl.common.entity.enums.WorkProgressStatus;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.company.mapper.CompanyRuleMapper;
import com.ctl.notification.service.NotificationService;
import com.ctl.ocr.dto.req.ShippingDocumentUploadOcrReq;
import com.ctl.ocr.dto.res.InvoiceOcrLineRes;
import com.ctl.ocr.dto.res.InvoiceOcrRes;
import com.ctl.ocr.dto.res.ShippingDocumentRuleEvaluationRes;
import com.ctl.ocr.support.InvoiceOcrConverter;
import com.ctl.ocr.support.ShippingDocumentUploadInvoiceNoSupport;
import com.ctl.progress.mapper.ProgressStatusMapper;
import com.ctl.progress.mapper.RuleDecisionResultMapper;
import com.ctl.progress.mapper.RuleToolMapper;
import com.ctl.progress.dto.req.BlPlPiecesCompareReq;
import com.ctl.progress.dto.req.CompanyNameLookupReq;
import com.ctl.progress.dto.req.DeclDrCompareReq;
import com.ctl.progress.dto.req.DeclPmHsCompareReq;
import com.ctl.progress.dto.req.InvDeclCompareReq;
import com.ctl.progress.dto.req.InvDrCompareReq;
import com.ctl.progress.dto.req.InvDrHtsCompareReq;
import com.ctl.progress.dto.req.MaterialNoExistenceReq;
import com.ctl.progress.dto.req.OrderNoPrefixCheckReq;
import com.ctl.progress.rule.config.RuleValidationAiProperties;
import com.ctl.progress.rule.support.DangerDegreeResolver;
import com.ctl.progress.rule.support.RuleAiDecisionParser;
import com.ctl.progress.rule.support.RuleToolDispatcher;
import com.ctl.progress.service.RuleToolService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import static com.ctl.common.exception.enums.ExceptionEnum.MISSING_REQUIRED_FIELD;

@Service
@RequiredArgsConstructor
@Slf4j
public class ShippingDocumentValidationService {

    private final RuleToolMapper ruleToolMapper;
    private final RuleToolService ruleToolService;
    private final CompanyRuleMapper companyRuleMapper;
    private final ProgressStatusMapper progressStatusMapper;
    private final RuleDecisionResultMapper ruleDecisionResultMapper;
    private final DangerDegreeResolver dangerDegreeResolver;
    private final OpenAiClient openAiClient;
    private final ObjectMapper objectMapper;
    private final RuleToolDispatcher ruleToolDispatcher;
    private final RuleAiDecisionParser ruleAiDecisionParser;
    private final RuleValidationAiProperties ruleValidationAiProperties;
    private final NotificationService notificationService;
    private final FinalResultExcelService finalResultExcelService;

    @Transactional
    public List<ShippingDocumentRuleEvaluationRes> validateAfterUpload(
            ShippingDocumentUploadOcrReq ocrResults,
            Long companyId,
            Member member
    ) {
        requireMember(member);
        notificationService.beginDeferredNotifications();
        if (ocrResults == null) {
            return List.of();
        }

        Set<String> invoiceNos = ShippingDocumentUploadInvoiceNoSupport.collectInvoiceNos(ocrResults);
        if (invoiceNos == null || invoiceNos.isEmpty()) {
            return List.of();
        }

        log.info("선적서류 업로드 후 AI 룰 검증 시작 - memberId={}, companyId={}", member.getId(), companyId);

        List<ShippingDocumentRuleEvaluationRes> evaluations = new ArrayList<>();
        for (String rawInvoiceNo : invoiceNos) {
            String invoiceNo = normalize(rawInvoiceNo);
            if (invoiceNo == null) {
                continue;
            }

            Map<String, Object> preloadedData = buildOcrPreloadedData(invoiceNo, ocrResults);
            String companyName = normalize(resolveCompanyNameFromOcr(invoiceNo, ocrResults));
            ProgressStatus progressStatus = resolveProgressForCreate(invoiceNo, member);
            evaluations.add(evaluateAndPersist(
                    invoiceNo,
                    companyId,
                    companyName,
                    preloadedData,
                    member,
                    progressStatus
            ));
        }
        return evaluations;
    }

    /**
     * 수입신고 업로드 후 invoiceNo(component_1) 단위로 룰 검증하고
     * 이미 존재하는 progress_status 만 갱신한다. (신규 progress_status 생성 없음)
     * companyId / companyName 은 progress_status 에 저장된 값을 사용한다.
     */
    @Transactional
    public List<ShippingDocumentRuleEvaluationRes> validateAfterDeclarationUpload(
            Set<String> invoiceNos,
            Map<String, String> blNoByInvoiceNo,
            Member member
    ) {
        requireMember(member);
        notificationService.beginDeferredNotifications();
        if (invoiceNos == null || invoiceNos.isEmpty()) {
            return List.of();
        }

        log.info("신고서 업로드 후 AI 룰 검증 시작 - memberId={}, invoiceCount={}",
                member.getId(), invoiceNos.size());

        Map<String, String> blNos = blNoByInvoiceNo != null ? blNoByInvoiceNo : Map.of();

        List<ShippingDocumentRuleEvaluationRes> evaluations = new ArrayList<>();
        for (String rawInvoiceNo : invoiceNos) {
            String invoiceNo = normalize(rawInvoiceNo);
            if (invoiceNo == null) {
                continue;
            }

            Optional<ProgressStatus> existing = progressStatusMapper.findByInvoiceNo(invoiceNo);
            if (existing.isEmpty()) {
                log.info("progress_status 없음 — 신고서 룰 검증 스킵 - invoiceNo={}", invoiceNo);
                continue;
            }

            ProgressStatus progressStatus = existing.get();
            Map<String, Object> preloadedData = buildDeclarationPreloadedData(invoiceNo, blNos.get(invoiceNo));
            evaluations.add(evaluateAndPersist(
                    invoiceNo,
                    progressStatus.getCompanyId(),
                    null,
                    preloadedData,
                    member,
                    progressStatus
            ));
        }
        return evaluations;
    }

    private ShippingDocumentRuleEvaluationRes evaluateAndPersist(
            String invoiceNo,
            Long companyId,
            String companyName,
            Map<String, Object> preloadedData,
            Member member,
            ProgressStatus progressStatus
    ) {
        applyContext(progressStatus, preloadedData, companyId, companyName, member);
        if (companyId != null) {
            preloadedData.put("companyId", companyId);
        }
        Map<String, String> toolResultCache = new HashMap<>();
        preloadSharedCompareResults(invoiceNo, companyId, preloadedData, toolResultCache);

        List<Rule> rules = companyRuleMapper.findApplicableRules(companyId);
        ruleDecisionResultMapper.deleteByProgressStatusId(progressStatus.getId());

        List<RuleDecisionResult> decisionResults = new ArrayList<>();
        BigDecimal riskScoreSum = BigDecimal.ZERO;
        BigDecimal weightedScoreSum = BigDecimal.ZERO;

        for (Rule rule : rules) {
            RuleDecisionResult decisionResult = evaluateRuleWithAi(
                    rule,
                    invoiceNo,
                    companyId,
                    preloadedData,
                    member,
                    progressStatus.getId(),
                    toolResultCache
            );
            decisionResults.add(decisionResult);

            if (decisionResult.getDecision() != RuleDecisionType.OUT_OF_RANGE) {
                continue;
            }

            BigDecimal riskScore = rule.getRiskScore() != null ? rule.getRiskScore() : BigDecimal.ZERO;
            BigDecimal weight = rule.getWeight() != null ? rule.getWeight() : BigDecimal.ZERO;
            riskScoreSum = riskScoreSum.add(riskScore);
            weightedScoreSum = weightedScoreSum.add(riskScore.multiply(weight));
        }

        if (!decisionResults.isEmpty()) {
            ruleDecisionResultMapper.insertRuleDecisionResults(decisionResults);
        }

        ProgressDegree degree = dangerDegreeResolver.resolve(companyId, riskScoreSum, weightedScoreSum);
        WorkProgressStatus status = degree == ProgressDegree.D0
                ? WorkProgressStatus.AUTO
                : WorkProgressStatus.WAITING;

        applyScore(progressStatus, riskScoreSum, degree, status);
        progressStatusMapper.updateProgressStatusAfterEvaluation(progressStatus);

        if (degree == ProgressDegree.D0) {
            finalResultExcelService.createAndStore(progressStatus, member.getId());
        } else {
            sendNeedApproveNotification(member, progressStatus.getId());
        }

        int outOfRangeCount = (int) decisionResults.stream()
                .filter(result -> result.getDecision() == RuleDecisionType.OUT_OF_RANGE)
                .count();

        return ShippingDocumentRuleEvaluationRes.builder()
                .invoiceNo(invoiceNo)
                .progressStatusId(progressStatus.getId())
                .evaluatedRuleCount(rules.size())
                .outOfRangeCount(outOfRangeCount)
                .riskScore(riskScoreSum)
                .degree(degree)
                .status(status)
                .build();
    }

    /** 선적서류: 없으면 생성, 있으면 조회만 (context는 applyContext에서 1회) */
    private ProgressStatus resolveProgressForCreate(String invoiceNo, Member member) {
        Optional<ProgressStatus> existing = progressStatusMapper.findByInvoiceNo(invoiceNo);
        if (existing.isPresent()) {
            return existing.get();
        }

        ProgressStatus created = ProgressStatus.builder()
                .invoiceNo(invoiceNo)
                .riskScore(BigDecimal.ZERO)
                .degree(ProgressDegree.D0)
                .status(WorkProgressStatus.WAITING)
                .uploaderId(member.getId())
                .build();
        progressStatusMapper.insertProgressStatus(created);
        return created;
    }

    private void applyContext(
            ProgressStatus progressStatus,
            Map<String, Object> preloadedData,
            Long companyId,
            String companyName,
            Member member
    ) {
        progressStatus.setBillOfLandingNumber(resolveBlNo(preloadedData, progressStatus.getBillOfLandingNumber()));
        if (companyId != null) {
            progressStatus.setCompanyId(companyId);
        }
        if (companyName != null) {
            progressStatus.setCompanyName(companyName);
        }
        progressStatus.setUploaderId(member.getId());
    }

    private void applyScore(
            ProgressStatus progressStatus,
            BigDecimal riskScore,
            ProgressDegree degree,
            WorkProgressStatus status
    ) {
        progressStatus.setRiskScore(riskScore);
        progressStatus.setDegree(degree);
        progressStatus.setStatus(status);
        // 재평가 시 이전 승인 요청 정보 초기화
        progressStatus.setApproverId(null);
        progressStatus.setRequestDate(null);
        progressStatus.setIsEmergency(false);
    }

    /**
     * 동일 invoice 검증에서 여러 룰이 공유하는 비교 결과를 1회만 조회해 preload·tool 캐시에 넣는다.
     */
    private void preloadSharedCompareResults(
            String invoiceNo,
            Long companyId,
            Map<String, Object> preloadedData,
            Map<String, String> toolResultCache
    ) {
        List<String> materialNos = extractInvMaterialNos(preloadedData);

        preloadTool(
                "inv-dr-compare",
                invoiceNo,
                companyId,
                materialNos,
                null,
                toolResultCache,
                preloadedData,
                "invDrCompare",
                () -> {
                    InvDrCompareReq req = new InvDrCompareReq();
                    req.setInvoiceNo(invoiceNo);
                    return ruleToolService.compareInvDr(req);
                }
        );

        preloadTool(
                "inv-decl-compare",
                invoiceNo,
                companyId,
                materialNos,
                null,
                toolResultCache,
                preloadedData,
                "invDeclCompare",
                () -> {
                    InvDeclCompareReq req = new InvDeclCompareReq();
                    req.setInvoiceNo(invoiceNo);
                    return ruleToolService.compareInvDecl(req);
                }
        );

        preloadTool(
                "decl-dr-compare",
                invoiceNo,
                companyId,
                materialNos,
                null,
                toolResultCache,
                preloadedData,
                "declDrCompare",
                () -> {
                    DeclDrCompareReq req = new DeclDrCompareReq();
                    req.setInvoiceNo(invoiceNo);
                    return ruleToolService.compareDeclDr(req);
                }
        );

        if (companyId != null) {
            preloadTool(
                    "decl-pm-hs-compare",
                    invoiceNo,
                    companyId,
                    materialNos,
                    null,
                    toolResultCache,
                    preloadedData,
                    "declPmHsCompare",
                    () -> {
                        DeclPmHsCompareReq req = new DeclPmHsCompareReq();
                        req.setCompanyId(companyId);
                        req.setInvoiceNo(invoiceNo);
                        return ruleToolService.compareDeclPmHs(req);
                    }
            );

            if (!materialNos.isEmpty()) {
                preloadTool(
                        "material-no-exists",
                        invoiceNo,
                        companyId,
                        materialNos,
                        null,
                        toolResultCache,
                        preloadedData,
                        "materialNoExists",
                        () -> {
                            MaterialNoExistenceReq req = new MaterialNoExistenceReq();
                            req.setCompanyId(companyId);
                            req.setMaterialNos(materialNos);
                            return ruleToolService.checkMaterialNos(req);
                        }
                );
            }

            preloadTool(
                    "company-name-lookup",
                    invoiceNo,
                    companyId,
                    materialNos,
                    Map.of(),
                    toolResultCache,
                    preloadedData,
                    "companyNameLookup",
                    () -> {
                        CompanyNameLookupReq req = new CompanyNameLookupReq();
                        req.setCompanyId(companyId);
                        return ruleToolService.lookupCompanyName(req);
                    }
            );
        }

        String blPieces = firstPieces(preloadedData.get("billOfLanding"));
        String plPieces = firstPieces(preloadedData.get("packingList"));
        if (blPieces != null && plPieces != null) {
            preloadTool(
                    "bl-pl-pieces-compare",
                    invoiceNo,
                    companyId,
                    materialNos,
                    Map.of("blPieces", blPieces, "plPieces", plPieces),
                    toolResultCache,
                    preloadedData,
                    "blPlPiecesCompare",
                    () -> {
                        BlPlPiecesCompareReq req = new BlPlPiecesCompareReq();
                        req.setBlPieces(blPieces);
                        req.setPlPieces(plPieces);
                        return ruleToolService.compareBlPlPieces(req);
                    }
            );
        }

        Map<String, Object> orderPrefixResults = new HashMap<>();
        for (String prefix : List.of("35", "37", "45")) {
            Object result = preloadTool(
                    "order-no-prefix-check",
                    invoiceNo,
                    companyId,
                    materialNos,
                    Map.of("prefix", prefix),
                    toolResultCache,
                    null,
                    null,
                    () -> {
                        OrderNoPrefixCheckReq req = new OrderNoPrefixCheckReq();
                        req.setInvoiceNo(invoiceNo);
                        req.setPrefix(prefix);
                        return ruleToolService.checkOrderNoPrefix(req);
                    }
            );
            if (result != null) {
                orderPrefixResults.put(prefix, result);
            }
        }
        if (!orderPrefixResults.isEmpty()) {
            preloadedData.put("orderNoPrefixChecks", orderPrefixResults);
        }

        List<InvDrHtsCompareReq.InvLineHts> invHtsLines = extractInvHtsLines(preloadedData);
        if (!invHtsLines.isEmpty()) {
            int prefixLength = 6;
            preloadTool(
                    "inv-dr-hts-compare",
                    invoiceNo,
                    companyId,
                    materialNos,
                    Map.of("prefixLength", prefixLength),
                    toolResultCache,
                    preloadedData,
                    "invDrHtsCompare",
                    () -> {
                        InvDrHtsCompareReq req = new InvDrHtsCompareReq();
                        req.setInvoiceNo(invoiceNo);
                        req.setPrefixLength(prefixLength);
                        req.setInvLines(invHtsLines);
                        return ruleToolService.compareInvDrHtsByLine(req);
                    },
                    invHtsLines
            );
        }
    }

    private Object preloadTool(
            String functionName,
            String invoiceNo,
            Long companyId,
            List<String> materialNos,
            Map<String, ?> extraArgs,
            Map<String, String> toolResultCache,
            Map<String, Object> preloadedData,
            String preloadKey,
            java.util.concurrent.Callable<Object> action
    ) {
        return preloadTool(
                functionName,
                invoiceNo,
                companyId,
                materialNos,
                extraArgs,
                toolResultCache,
                preloadedData,
                preloadKey,
                action,
                null
        );
    }

    private Object preloadTool(
            String functionName,
            String invoiceNo,
            Long companyId,
            List<String> materialNos,
            Map<String, ?> extraArgs,
            Map<String, String> toolResultCache,
            Map<String, Object> preloadedData,
            String preloadKey,
            java.util.concurrent.Callable<Object> action,
            List<InvDrHtsCompareReq.InvLineHts> invHtsLines
    ) {
        try {
            Object result = action.call();
            if (preloadKey != null && preloadedData != null) {
                preloadedData.put(preloadKey, result);
            }
            if (toolResultCache != null) {
                String json = objectMapper.writeValueAsString(result);
                JsonNode argsNode = objectMapper.readTree(buildCacheArgsJson(
                        functionName,
                        invoiceNo,
                        companyId,
                        materialNos,
                        extraArgs,
                        invHtsLines
                ));
                toolResultCache.put(RuleToolDispatcher.buildResultCacheKey(functionName, argsNode), json);
            }
            return result;
        } catch (Exception ex) {
            log.warn("{} preload 실패 - invoiceNo={}, message={}", functionName, invoiceNo, ex.getMessage());
            return null;
        }
    }

    /** AI function 캐시 키와 맞추기 위해 injectContextArgs와 유사한 JSON을 만든다. */
    private String buildCacheArgsJson(
            String functionName,
            String invoiceNo,
            Long companyId,
            List<String> materialNos,
            Map<String, ?> extraArgs,
            List<InvDrHtsCompareReq.InvLineHts> invHtsLines
    ) {
        ObjectNode node = objectMapper.createObjectNode();
        if ("company-name-lookup".equals(functionName)) {
            if (companyId != null) {
                node.put("companyId", companyId);
            }
            if (invoiceNo != null) {
                node.put("invoiceNo", invoiceNo);
            }
            if (materialNos != null && !materialNos.isEmpty()) {
                ArrayNode arr = node.putArray("materialNos");
                for (String materialNo : materialNos) {
                    arr.add(materialNo);
                }
            }
            return node.toString();
        }
        if ("bl-pl-pieces-compare".equals(functionName)) {
            if (extraArgs != null) {
                for (Map.Entry<String, ?> entry : extraArgs.entrySet()) {
                    if (entry.getValue() != null) {
                        node.put(entry.getKey(), entry.getValue().toString());
                    }
                }
            }
            return node.toString();
        }
        if ("material-no-exists".equals(functionName)) {
            if (companyId != null) {
                node.put("companyId", companyId);
            }
            ArrayNode arr = node.putArray("materialNos");
            for (String materialNo : materialNos) {
                arr.add(materialNo);
            }
            if (invoiceNo != null) {
                node.put("invoiceNo", invoiceNo);
            }
            return node.toString();
        }

        if (invoiceNo != null) {
            node.put("invoiceNo", invoiceNo);
        }
        if (companyId != null) {
            node.put("companyId", companyId);
        }
        if (materialNos != null && !materialNos.isEmpty()) {
            ArrayNode arr = node.putArray("materialNos");
            for (String materialNo : materialNos) {
                arr.add(materialNo);
            }
        }
        if (extraArgs != null) {
            for (Map.Entry<String, ?> entry : extraArgs.entrySet()) {
                Object value = entry.getValue();
                if (value instanceof Integer i) {
                    node.put(entry.getKey(), i);
                } else if (value instanceof Long l) {
                    node.put(entry.getKey(), l);
                } else if (value != null) {
                    node.put(entry.getKey(), value.toString());
                }
            }
        }
        if ("inv-dr-hts-compare".equals(functionName) && invHtsLines != null) {
            ArrayNode lines = node.putArray("invLines");
            for (InvDrHtsCompareReq.InvLineHts line : invHtsLines) {
                ObjectNode lineNode = lines.addObject();
                lineNode.put("lineNo", line.getLineNo());
                lineNode.put("hts", line.getHts());
            }
        }
        return node.toString();
    }

    private String firstPieces(Object source) {
        if (!(source instanceof List<?> list) || list.isEmpty()) {
            return null;
        }
        Object first = list.get(0);
        if (first instanceof BillOfLandingOcr bl) {
            return normalize(bl.getPieces());
        }
        if (first instanceof PackingListOcr pl) {
            return normalize(pl.getPieces());
        }
        if (first instanceof Map<?, ?> map) {
            Object pieces = map.get("pieces");
            return pieces != null ? normalize(pieces.toString()) : null;
        }
        return null;
    }

    private List<InvDrHtsCompareReq.InvLineHts> extractInvHtsLines(Map<String, Object> preloadedData) {
        List<InvDrHtsCompareReq.InvLineHts> lines = new ArrayList<>();
        Object flatten = preloadedData.get("invoiceLinesFlatten");
        if (!(flatten instanceof List<?> list)) {
            return lines;
        }
        for (Object item : list) {
            String lineNo = null;
            String hsCode = null;
            if (item instanceof InvoiceOcrLineRes line) {
                lineNo = normalize(line.getLineNo());
                hsCode = normalize(line.getHsCode());
            } else if (item instanceof InvoiceOcr ocr) {
                lineNo = normalize(ocr.getLineNo());
                hsCode = normalize(ocr.getHsCode());
            } else if (item instanceof Map<?, ?> map) {
                Object ln = map.get("lineNo");
                Object hs = map.get("hsCode");
                lineNo = ln != null ? normalize(ln.toString()) : null;
                hsCode = hs != null ? normalize(hs.toString()) : null;
            }
            if (lineNo == null || hsCode == null) {
                continue;
            }
            InvDrHtsCompareReq.InvLineHts row = new InvDrHtsCompareReq.InvLineHts();
            row.setLineNo(lineNo);
            row.setHts(hsCode);
            lines.add(row);
        }
        return lines;
    }

    private RuleDecisionResult evaluateRuleWithAi(
            Rule rule,
            String invoiceNo,
            Long companyId,
            Map<String, Object> preloadedData,
            Member member,
            Long progressStatusId,
            Map<String, String> toolResultCache
    ) {
        List<String> calledFunctions = new ArrayList<>();
        boolean seriesPartRule = isSeriesPartRule(rule);
        boolean invDeclRule = !seriesPartRule && isInvDeclCompareRule(rule);
        boolean overseasConsigneeRule = !seriesPartRule && !invDeclRule && isOverseasConsigneeRule(rule);
        boolean ramReimportExportRule = !seriesPartRule && !invDeclRule && !overseasConsigneeRule
                && isRamReimportExportRule(rule);
        List<String> invMaterialNos = extractInvMaterialNos(preloadedData);
        String userPrompt = buildRuleUserPrompt(
                rule,
                invoiceNo,
                companyId,
                preloadedData,
                seriesPartRule,
                invDeclRule,
                overseasConsigneeRule,
                ramReimportExportRule
        );
        String systemInstructions = ruleValidationAiProperties.resolvedSystemInstructions();
        Double temperature = ruleValidationAiProperties.getTemperature();

        String aiOutput = openAiClient.askTextWithFunctionTools(
                systemInstructions,
                temperature,
                userPrompt,
                ruleToolDispatcher.buildToolSchema(seriesPartRule, invDeclRule),
                (functionName, arguments) -> ruleToolDispatcher.execute(
                        functionName,
                        arguments,
                        invoiceNo,
                        companyId,
                        invMaterialNos,
                        member,
                        progressStatusId,
                        calledFunctions,
                        toolResultCache
                )
        );

        RuleDecisionType decision = ruleAiDecisionParser.parseDecision(aiOutput);
        String reason = ruleAiDecisionParser.parseReason(aiOutput);
        if (ramReimportExportRule) {
            reason = resolveRamReimportExportReason(decision);
        }

        log.info("AI 룰 판정 완료 - ruleId={}, invoiceNo={}, decision={}, seriesPart={}, invDecl={}, overseasConsignee={}, ramReimportExport={}, functions={}",
                rule.getRuleId(),
                invoiceNo,
                decision,
                seriesPartRule,
                invDeclRule,
                overseasConsigneeRule,
                ramReimportExportRule,
                calledFunctions.isEmpty() ? "-" : String.join(", ", calledFunctions));

        return RuleDecisionResult.builder()
                .progressStatusId(progressStatusId)
                .ruleId(rule.getRuleId())
                .companyId(rule.getCompanyId())
                .condition(rule.getCondition())
                .riskScore(rule.getRiskScore())
                .weight(rule.getWeight())
                .detail(rule.getDetail())
                .purpose(rule.getPurpose())
                .decision(decision)
                .reason(reason)
                .build();
    }

    private void sendNeedApproveNotification(Member member, Long progressStatusId) {
        Notification notification = Notification.builder()
                .progressStatusId(progressStatusId)
                .receiverId(member.getId())
                .senderId(member.getId())
                .type(NotificationType.NEED_APPROVE)
                .build();
        notificationService.createNotification(member.getId(), notification);
        log.info("D1+ 승인 필요 알림 발송 - progressStatusId={}, receiverId={}",
                progressStatusId, member.getId());
    }

    private String resolveBlNo(Map<String, Object> preloadedData, String existingBlNo) {
        Object billOfLanding = preloadedData.get("billOfLanding");
        if (billOfLanding instanceof BillOfLandingOcr bl) {
            String blNo = normalize(bl.getBlNo());
            if (blNo != null) {
                return blNo;
            }
        }
        if (billOfLanding instanceof List<?> billOfLandings) {
            for (Object item : billOfLandings) {
                if (item instanceof BillOfLandingOcr bl) {
                    String blNo = normalize(bl.getBlNo());
                    if (blNo != null) {
                        return blNo;
                    }
                }
            }
        }
        Object billOfLandingNumber = preloadedData.get("billOfLandingNumber");
        if (billOfLandingNumber instanceof String blNoText) {
            String blNo = normalize(blNoText);
            if (blNo != null) {
                return blNo;
            }
        }
        return normalize(existingBlNo);
    }

    private String resolveCompanyNameFromOcr(String invoiceNo, ShippingDocumentUploadOcrReq ocrResults) {
        if (ocrResults.getInvoice() == null) {
            return null;
        }

        for (InvoiceOcrRes group : ocrResults.getInvoice()) {
            if (group == null) {
                continue;
            }
            String groupInvoiceNo = normalize(group.getInvoiceNo());
            if (groupInvoiceNo == null || !invoiceNo.equals(groupInvoiceNo)) {
                continue;
            }
            return normalize(group.getConsignee());
        }
        return null;
    }

    /** 룰·증거 등 동적 사용자 프롬프트 (시스템 instructions는 {@link RuleValidationAiProperties}) */
    private String buildRuleUserPrompt(
            Rule rule,
            String invoiceNo,
            Long companyId,
            Map<String, Object> preloadedData,
            boolean seriesPartRule,
            boolean invDeclRule,
            boolean overseasConsigneeRule,
            boolean ramReimportExportRule
    ) {
        String preloadedJson;
        try {
            preloadedJson = objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(preloadedData);
        } catch (Exception ex) {
            preloadedJson = "{}";
        }

        String companyIdText = companyId != null ? companyId.toString() : "-";
        String routingInstructions;
        if (seriesPartRule) {
            routingInstructions = """
                SERIES PART RULE (시리즈 파트) — MANDATORY:
                - Prefer preloaded "materialNoExists" if present. Do NOT re-call material-no-exists when that object exists.
                - Only if materialNoExists is missing, call material-no-exists once.
                - Do NOT use inv-decl-compare / decl-pm-hs-compare / other compare tools.
                - Series definition: materialNo with last 4 characters removed (server does the trim).
                - Tool/preload returns per item: existsInDeclaration, existsInPartMaster, exists (= both).
                - IN_RANGE only when every required material has exists=true (both sources).
                - Otherwise OUT_OF_RANGE, and reason MUST state which side is missing, e.g.
                  "신고서에는 시리즈가 있으나 파트마스터에는 없음", "파트마스터에는 있으나 신고서에는 없음", "양쪽 모두 없음".
                """;
        } else if (invDeclRule) {
            routingInstructions = """
                INV ↔ IMPORT DECLARATION (기존 통관 / 신고 이력) — MANDATORY:
                - Prefer preloaded "invDeclCompare" if present. Do NOT re-call inv-decl-compare when that object exists.
                - Only if invDeclCompare is missing, call inv-decl-compare once.
                - Do NOT use inv-dr-compare for this rule.
                - Match key: INV materialNo ↔ 신고서 spec_1.
                - For origin: use lines[].origin (invoiceValue=INV coo, declarationValue=신고서 origin_country_code).
                - For unit price / ±10%: use lines[].unitPrice (differencePercent). OUT_OF_RANGE when abs change ≥ 10%.
                - Only after seeing invDeclCompare may you say 이력 없음 (declarationLineCount=0 or lineMatched=false / declarationValue null).
                - If detail says 알람 and mismatch → also call notify-self (VERIFY_ALARM).
                - reason MUST use two-sided format, e.g.
                  "인보이스 단가는 8.50이고, 신고서 단가는 9.20입니다. 불일치합니다."
                """;
        } else if (overseasConsigneeRule) {
            routingInstructions = """
                OVERSEAS TRADING PARTNER (해외거래처) — MANDATORY:
                - "해외거래처" means INV OCR consignee ONLY. Never use exporter / shipper.
                - Read invoiceGroups[].consignee (or equivalent preloaded consignee). Ignore exporter completely.
                - LRI = Lam Research International (abbreviation). Treat these as the SAME expected partner (trim; case-insensitive):
                  "LRI", "Lam Research International", and close variants that clearly mean Lam Research International.
                - Do NOT treat "Lam Research Corporation" (or other Lam Research legal names that are not International) as LRI.
                - If consignee is missing → OUT_OF_RANGE (cannot verify).
                - If consignee is not LRI / Lam Research International (기타 해외거래처) → OUT_OF_RANGE and call notify-self (VERIFY_ALARM).
                - If consignee is LRI or Lam Research International → IN_RANGE.
                - Reason must cite consignee value, not exporter.
                """;
        } else if (ramReimportExportRule) {
            routingInstructions = """
                RAM NO. RE-IMPORT / RE-EXPORT (재수입·재수출) — MANDATORY:
                - Evaluate using Ram No. / RAM No. presence and rule detail/purpose text.
                - Decision polarity (inverted check):
                  * IS re-import/re-export target → OUT_OF_RANGE
                  * NOT a re-import/re-export target → IN_RANGE
                - Final "reason" MUST be EXACTLY one of these Korean sentences (server may overwrite):
                  * IN_RANGE → "재수입·재수출 대상이 아닙니다."
                  * OUT_OF_RANGE → "재수입·재수출 대상입니다."
                - Do NOT invent other reason wording for this rule.
                """;
        } else {
            routingInstructions = """
                Function routing:
                - Prefer preloaded shared results when present:
                  invDrCompare, invDeclCompare, declDrCompare, declPmHsCompare, materialNoExists,
                  blPlPiecesCompare, invDrHtsCompare, orderNoPrefixChecks, companyNameLookup.
                - Do NOT re-call the same compare tool for every rule/field when preload already has it.
                - If rule mentions 시리즈 / series part / 끝 네자리 / last 4 chars → use materialNoExists (or material-no-exists once if missing).
                - If rule compares INV vs 신고서/통관/신고 이력 → use invDeclCompare.
                - If rule mentions 해외거래처 / LRI 고정 → use INV consignee ONLY (never exporter).
                - If rule mentions Ram No / RAM / 재수입 / 재수출 → inverted check:
                  target → OUT_OF_RANGE "재수입·재수출 대상입니다." /
                  not target → IN_RANGE "재수입·재수출 대상이 아닙니다."
                - For INV vs DR field rules → use invDrCompare.
                - For 신고서 vs DR → use declDrCompare.
                - For 신고서 HS vs part master → use declPmHsCompare.
                - For INV vs DR HTS prefix → use invDrHtsCompare.
                - For PO 35/37/45 → use orderNoPrefixChecks.
                - For B/L vs P/L pieces → use blPlPiecesCompare.
                - When comparing two sources, reason MUST cite both sides' values, e.g.
                  "인보이스 단가는 8.50이고, 데일리리포트 단가는 9.20입니다. 불일치합니다."
                  "B/L pieces는 6이고, 패킹리스트 pieces는 5입니다. 불일치합니다."
                """;
        }

        return """
                Evaluate ONE rule for invoiceNo=%s, companyId=%s.

                Rule metadata (DB = spreadsheet Condition / 상세 / 목적; 구현방식은 detail·purpose에 녹여 쓴 경우가 많음):
                - ruleId: %s
                - condition (Condition): %s
                - detail (상세): %s
                - purpose (목적): %s

                Context:
                - invoiceNo: %s
                - companyId: %s
                - When a function requires companyId, ALWAYS use companyId=%s.

                Preloaded OCR data + shared compare results (primary evidence):
                %s

                Instructions for this rule:
                %s

                Final answer MUST be only:
                {"decision":"IN_RANGE"|"OUT_OF_RANGE","reason":"<Korean reason>"}
                For document/file comparison rules, reason MUST follow:
                "{출처A} {필드}은(는) {값A}이고, {출처B} {필드}은(는) {값B}입니다."
                """.formatted(
                invoiceNo,
                companyIdText,
                safe(rule.getRuleId()),
                safe(rule.getCondition()),
                safe(rule.getDetail()),
                safe(rule.getPurpose()),
                invoiceNo,
                companyIdText,
                companyIdText,
                preloadedJson,
                routingInstructions
        );
    }

    /** 시리즈 파트 룰 여부 (끝 4자리 절삭 검증 → material-no-exists) */
    private static boolean isSeriesPartRule(Rule rule) {
        String text = ruleText(rule).toLowerCase();
        return text.contains("시리즈")
                || text.contains("series")
                || text.contains("끝 네")
                || text.contains("끝네")
                || text.contains("last 4")
                || text.contains("last4");
    }

    /**
     * INV ↔ 신고서(기존 통관/신고 이력) 비교 룰.
     * 파트마스터·파트리스트 세번 비교는 제외 (decl-pm-hs-compare 대상).
     */
    private static boolean isInvDeclCompareRule(Rule rule) {
        String text = ruleText(rule).toLowerCase();
        if (text.contains("파트리스트") || text.contains("파트마스터") || text.contains("part master")) {
            return false;
        }
        return text.contains("기존 통관")
                || text.contains("통관 이력")
                || text.contains("신고 이력")
                || text.contains("마지막 통관")
                || text.contains("최근 신고")
                || text.contains("기존 신고")
                || ((text.contains("신고서") || text.contains("통관"))
                && (text.contains("인보이스") || text.contains("inv")));
    }

    /** 해외거래처(LRI 고정 등) — Consignee 비교 룰 */
    private static boolean isOverseasConsigneeRule(Rule rule) {
        String text = ruleText(rule).toLowerCase();
        if (text.contains("해외거래처") || text.contains("등록된 해외")) {
            return true;
        }
        return text.contains("lri") && (text.contains("고정") || text.contains("거래처"));
    }

    /** Ram No. 기반 재수입/재수출 여부 체크 룰 */
    private static boolean isRamReimportExportRule(Rule rule) {
        String text = ruleText(rule).toLowerCase();
        boolean hasRam = text.contains("ram no")
                || text.contains("ramno")
                || text.contains("ram 번호")
                || text.contains("ram번호")
                || text.matches("(?s).*\\bram\\b.*");
        boolean hasReimportExport = text.contains("재수입") || text.contains("재수출")
                || text.contains("re-import") || text.contains("reimport")
                || text.contains("re-export") || text.contains("reexport");
        return hasRam && hasReimportExport;
    }

    private static String resolveRamReimportExportReason(RuleDecisionType decision) {
        if (decision == RuleDecisionType.IN_RANGE) {
            return "재수입·재수출 대상이 아닙니다.";
        }
        return "재수입·재수출 대상입니다.";
    }

    private static String ruleText(Rule rule) {
        return String.join(" ",
                safe(rule.getCondition()),
                safe(rule.getDetail()),
                safe(rule.getPurpose()),
                safe(rule.getRuleId())
        );
    }

    /** preloaded INV 라인에서 materialNo 목록 추출 */
    private List<String> extractInvMaterialNos(Map<String, Object> preloadedData) {
        if (preloadedData == null || preloadedData.isEmpty()) {
            return List.of();
        }

        List<String> materialNos = new ArrayList<>();
        collectMaterialNos(preloadedData.get("invoiceLinesFlatten"), materialNos);
        collectMaterialNos(preloadedData.get("invoiceLines"), materialNos);
        collectMaterialNosFromInvoiceGroups(preloadedData.get("invoiceGroups"), materialNos);

        return materialNos.stream()
                .map(ShippingDocumentValidationService::normalize)
                .filter(value -> value != null)
                .distinct()
                .toList();
    }

    private void collectMaterialNosFromInvoiceGroups(Object invoiceGroups, List<String> out) {
        if (!(invoiceGroups instanceof List<?> groups)) {
            return;
        }
        for (Object group : groups) {
            if (group instanceof InvoiceOcrRes invoiceGroup) {
                collectMaterialNos(invoiceGroup.getLines(), out);
            } else if (group instanceof Map<?, ?> map) {
                collectMaterialNos(map.get("lines"), out);
            }
        }
    }

    private void collectMaterialNos(Object lines, List<String> out) {
        if (!(lines instanceof List<?> list)) {
            return;
        }
        for (Object item : list) {
            String materialNo = readMaterialNo(item);
            if (materialNo != null) {
                out.add(materialNo);
            }
        }
    }

    private String readMaterialNo(Object item) {
        if (item == null) {
            return null;
        }
        if (item instanceof InvoiceOcrLineRes line) {
            return line.getMaterialNo();
        }
        if (item instanceof InvoiceOcr ocr) {
            return ocr.getMaterialNo();
        }
        if (item instanceof Map<?, ?> map) {
            Object value = map.get("materialNo");
            return value != null ? value.toString() : null;
        }
        try {
            JsonNode node = objectMapper.valueToTree(item);
            JsonNode materialNo = node.get("materialNo");
            return materialNo != null && !materialNo.isNull() ? materialNo.asText() : null;
        } catch (Exception ignored) {
            return null;
        }
    }

    private Map<String, Object> buildOcrPreloadedData(String invoiceNo, ShippingDocumentUploadOcrReq ocrResults) {
        Map<String, Object> data = new HashMap<>();
        data.put("invoiceNo", invoiceNo);
        data.put("source", "shipping_document");
        List<BillOfLandingOcr> billOfLandings = ocrResults.getBillOfLanding() == null
                ? List.of()
                : ocrResults.getBillOfLanding();
        data.put("billOfLanding", billOfLandings.stream()
                .filter(item -> item != null)
                .filter(item -> invoiceNo.equals(normalize(item.getInvoiceNo())))
                .toList());
        List<PackingListOcr> packingLists = ocrResults.getPackingList() == null
                ? List.of()
                : ocrResults.getPackingList();
        data.put("packingList", packingLists.stream()
                .filter(item -> item != null)
                .filter(item -> invoiceNo.equals(normalize(item.getInvoiceNo())))
                .toList());

        List<InvoiceOcrRes> groups = ocrResults.getInvoice() == null ? List.of() : ocrResults.getInvoice();
        List<InvoiceOcrRes> filtered = groups.stream()
                .filter(group -> group != null)
                .filter(group -> invoiceNo.equals(normalize(group.getInvoiceNo())))
                .toList();
        data.put("invoiceGroups", filtered);
        data.put("invoiceLinesFlatten", InvoiceOcrConverter.flatten(filtered));
        // 신고서가 이미 있으면 OCR 검증 preload에도 넣어 INV↔통관 룰이 근거를 보게 함
        data.put("declarationLines", ruleToolMapper.findImportDeclarationByComponent1(invoiceNo));
        return data;
    }

    private Map<String, Object> buildDeclarationPreloadedData(String invoiceNo, String blNo) {
        Map<String, Object> data = new HashMap<>();
        data.put("invoiceNo", invoiceNo);
        data.put("source", "import_declaration");
        String normalizedBlNo = normalize(blNo);
        if (normalizedBlNo != null) {
            data.put("billOfLandingNumber", normalizedBlNo);
        }
        data.put("declarationLines", ruleToolMapper.findImportDeclarationByComponent1(invoiceNo));
        data.put("invoiceLines", ruleToolMapper.findInvoiceOcrByInvoiceNo(invoiceNo));
        data.put("dailyReportLines", ruleToolMapper.findDailyReportByDeliveryNo(invoiceNo));
        return data;
    }

    private static void requireMember(Member member) {
        if (member == null || member.getId() == null) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [member]");
        }
    }

    private static String normalize(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }

    private static String safe(String value) {
        String normalized = normalize(value);
        return normalized != null ? normalized : "-";
    }
}
