package com.ctl.progress.rule.support;

import com.ctl.common.model.Member;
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
import com.ctl.progress.service.RuleToolService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.function.Function;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.TransactionDefinition;
import org.springframework.transaction.support.TransactionTemplate;

/** AI function tool 스키마 구성 및 실행 */
@Component
@RequiredArgsConstructor
@Slf4j
public class RuleToolDispatcher {

    private final RuleToolService ruleToolService;
    private final ObjectMapper objectMapper;
    private final PlatformTransactionManager transactionManager;

    public ArrayNode buildToolSchema() {
        return buildToolSchema(false, false);
    }

    /**
     * @param seriesPartOnly true면 시리즈 파트 전용 툴만 노출 (material-no-exists + notify-self)
     * @param invDeclOnly true면 INV↔신고서(통관) 전용 툴만 노출 (inv-decl-compare + notify-self)
     */
    public ArrayNode buildToolSchema(boolean seriesPartOnly, boolean invDeclOnly) {
        ArrayNode tools = objectMapper.createArrayNode();
        tools.add(buildFunctionTool(
                "notify-self",
                """
                Send VERIFY_ALARM notification to the current member.
                Call this when rule detail/purpose says 알람/알림 and that condition is met
                (e.g. match-case alarm on IN_RANGE, mismatch-case alarm on OUT_OF_RANGE).
                """,
                """
                {
                  "type":"object",
                  "properties":{
                    "type":{"type":"string","description":"Use VERIFY_ALARM"},
                    "message":{"type":"string","description":"Korean alarm description"}
                  },
                  "required":["type","message"]
                }
                """));
        if (seriesPartOnly) {
            tools.add(buildFunctionTool(
                    "material-no-exists",
                    """
                    Series part (시리즈 파트) check ONLY.
                    Definition: series base = INV materialNo with last 4 characters trimmed (e.g. "ABC-01" → "ABC").
                    Pass FULL INV materialNos (do NOT trim yourself). Server returns per material:
                    - seriesBase
                    - existsInDeclaration: series base found in import declaration spec_1
                    - existsInPartMaster: series base found in part master Part number (by companyId)
                    - exists: both true
                    Use the separate flags in reason (e.g. declaration yes / part master no → OUT_OF_RANGE).
                    Do NOT use inv-decl-compare / decl-pm-hs-compare for series rules.
                    """,
                    """
                    {
                      "type":"object",
                      "properties":{
                        "companyId":{"type":"integer"},
                        "materialNos":{"type":"array","items":{"type":"string"},"description":"Full INV materialNo list (not trimmed)"}
                      },
                      "required":["companyId","materialNos"]
                    }
                    """));
            return tools;
        }
        if (invDeclOnly) {
            tools.add(buildInvDeclCompareTool());
            return tools;
        }

        tools.add(buildFunctionTool(
                "material-no-exists",
                """
                Series part (시리즈 파트) check ONLY.
                Definition: series base = INV materialNo with last 4 characters trimmed (e.g. "ABC-01" → "ABC").
                Pass FULL INV materialNos (do NOT trim yourself). Server returns per material:
                - seriesBase
                - existsInDeclaration: series base found in import declaration spec_1
                - existsInPartMaster: series base found in part master Part number (by companyId)
                - exists: both true
                Use the separate flags in reason (e.g. declaration yes / part master no → OUT_OF_RANGE).
                Do NOT use inv-decl-compare / decl-pm-hs-compare for series rules.
                """,
                """
                {
                  "type":"object",
                  "properties":{
                    "companyId":{"type":"integer"},
                    "materialNos":{"type":"array","items":{"type":"string"},"description":"Full INV materialNo list (not trimmed)"}
                  },
                  "required":["companyId","materialNos"]
                }
                """));
        tools.add(buildFunctionTool(
                "inv-dr-compare",
                "Compare INV and DR by invoiceNo. Prefer preloaded invDrCompare when present; do not re-call for each field rule. Material No: match (invoiceNo/ITEM)↔(deliveryNo/lineNo). Other fields: match (invoiceNo/ITEM/materialNo)↔(deliveryNo/lineNo/materialNo).",
                """
                {
                  "type":"object",
                  "properties":{
                    "invoiceNo":{"type":"string"}
                  },
                  "required":["invoiceNo"]
                }
                """));
        tools.add(buildFunctionTool(
                "decl-dr-compare",
                "Compare import declaration (customs/clearance data = 신고서 spec) and DR by invoiceNo. Match on materialNo (spec_1). NOT for series part (시리즈) — use material-no-exists.",
                """
                {
                  "type":"object",
                  "properties":{
                    "invoiceNo":{"type":"string"}
                  },
                  "required":["invoiceNo"]
                }
                """));
        tools.add(buildInvDeclCompareTool());
        tools.add(buildFunctionTool(
                "decl-pm-hs-compare",
                "Compare import declaration HS vs part master HS CODE by companyId and invoiceNo. Exact match spec_1↔Part number; if duplicate spec_1 use latest approval_date. NOT for series part (시리즈) — use material-no-exists.",
                """
                {
                  "type":"object",
                  "properties":{
                    "companyId":{"type":"integer"},
                    "invoiceNo":{"type":"string"}
                  },
                  "required":["companyId","invoiceNo"]
                }
                """));
        // TODO: 신규 EAV part_master 스키마 전환 후 재활성화
        // tools.add(buildFunctionTool(
        //         "inv-pm-hs-compare",
        //         "Compare INV HS vs part master HS by companyId and invoiceNo. Match on materialNo.",
        //         """
        //         {
        //           "type":"object",
        //           "properties":{
        //             "companyId":{"type":"integer"},
        //             "invoiceNo":{"type":"string"}
        //           },
        //           "required":["companyId","invoiceNo"]
        //         }
        //         """));
        tools.add(buildFunctionTool("company-name-lookup", "Find company name by companyId.", """
                {
                  "type":"object",
                  "properties":{
                    "companyId":{"type":"integer"}
                  },
                  "required":["companyId"]
                }
                """));
        tools.add(buildFunctionTool("inv-dr-hts-compare", "Compare INV vs DR HTS by line with prefix length.", """
                {
                  "type":"object",
                  "properties":{
                    "invoiceNo":{"type":"string"},
                    "prefixLength":{"type":"integer"},
                    "invLines":{
                      "type":"array",
                      "items":{
                        "type":"object",
                        "properties":{
                          "lineNo":{"type":"string"},
                          "hts":{"type":"string"}
                        },
                        "required":["lineNo","hts"]
                      }
                    }
                  },
                  "required":["invoiceNo","prefixLength","invLines"]
                }
                """));
        tools.add(buildFunctionTool("bl-pl-pieces-compare", "Compare BL and PL pieces.", """
                {
                  "type":"object",
                  "properties":{
                    "blPieces":{"type":"string"},
                    "plPieces":{"type":"string"}
                  },
                  "required":["blPieces","plPieces"]
                }
                """));
        tools.add(buildFunctionTool(
                "order-no-prefix-check",
                "Check start/end prefix match on DR orderNo by invoiceNo. Response includes firstOrderNo and items[].orderSeq (1-based, DR id ASC).",
                """
                {
                  "type":"object",
                  "properties":{
                    "invoiceNo":{"type":"string"},
                    "prefix":{"type":"string"}
                  },
                  "required":["invoiceNo","prefix"]
                }
                """));
        return tools;
    }

    private ObjectNode buildInvDeclCompareTool() {
        return buildFunctionTool(
                "inv-decl-compare",
                """
                Prefer preloaded invDeclCompare when present; call only if missing.
                MUST use for: 기존 통관 / 통관 이력 / 신고 이력 / INV↔신고서 (원산지·단가·수량 등).
                Match materialNo↔spec_1; if duplicate spec_1 use latest approval_date.
                Returns per line: origin (coo vs origin_country_code), unitPrice, quantity, hsCode, etc.
                Use unitPrice.differencePercent for ±10% checks. Do NOT decide "이력 없음" without this evidence.
                NOT for series part (시리즈 / last-4-trim) — use material-no-exists.
                """,
                """
                {
                  "type":"object",
                  "properties":{
                    "invoiceNo":{"type":"string"}
                  },
                  "required":["invoiceNo"]
                }
                """
        );
    }

    /**
     * AI function 실행.
     * <p>
     * 업로드/룰 검증 트랜잭션과 분리({@code NOT_SUPPORTED})해 실행한다.
     * function 내부에서 {@code CommonExceptions} 등이 나더라도 catch 후 error JSON만 반환하며,
     * 호출부(업로드) 트랜잭션을 rollback-only로 만들지 않는다.
     */
    public String execute(
            String functionName,
            JsonNode arguments,
            String invoiceNo,
            Long companyId,
            Member member,
            Long progressStatusId,
            List<String> calledFunctions
    ) {
        return execute(
                functionName,
                arguments,
                invoiceNo,
                companyId,
                null,
                member,
                progressStatusId,
                calledFunctions,
                null
        );
    }

    public String execute(
            String functionName,
            JsonNode arguments,
            String invoiceNo,
            Long companyId,
            List<String> contextMaterialNos,
            Member member,
            Long progressStatusId,
            List<String> calledFunctions
    ) {
        return execute(
                functionName,
                arguments,
                invoiceNo,
                companyId,
                contextMaterialNos,
                member,
                progressStatusId,
                calledFunctions,
                null
        );
    }

    public String execute(
            String functionName,
            JsonNode arguments,
            String invoiceNo,
            Long companyId,
            List<String> contextMaterialNos,
            Member member,
            Long progressStatusId,
            List<String> calledFunctions,
            Map<String, String> resultCache
    ) {
        calledFunctions.add(functionName);
        JsonNode resolvedArguments = injectContextArgs(arguments, invoiceNo, companyId, contextMaterialNos);

        if (isCacheable(functionName) && resultCache != null) {
            String cacheKey = cacheKey(functionName, resolvedArguments);
            String cached = resultCache.get(cacheKey);
            if (cached != null) {
                log.info("AI function 캐시 히트 - function={}, invoiceNo={}", functionName, invoiceNo);
                return cached;
            }
        }

        log.info("AI function 호출 - function={}, invoiceNo={}, companyId={}, args={}",
                functionName, invoiceNo, companyId, resolvedArguments);

        TransactionTemplate suspended = new TransactionTemplate(transactionManager);
        suspended.setPropagationBehavior(TransactionDefinition.PROPAGATION_NOT_SUPPORTED);
        String result = suspended.execute(status -> executeWithoutOuterTransaction(
                functionName,
                resolvedArguments,
                invoiceNo,
                member,
                progressStatusId
        ));

        if (isCacheable(functionName) && resultCache != null && result != null) {
            resultCache.put(cacheKey(functionName, resolvedArguments), result);
        }
        return result;
    }

    private static final Set<String> CACHEABLE_FUNCTIONS = Set.of(
            "inv-dr-compare",
            "decl-dr-compare",
            "inv-decl-compare",
            "decl-pm-hs-compare",
            "company-name-lookup",
            "material-no-exists",
            "inv-dr-hts-compare",
            "bl-pl-pieces-compare",
            "order-no-prefix-check"
    );

    private static boolean isCacheable(String functionName) {
        return functionName != null && CACHEABLE_FUNCTIONS.contains(functionName);
    }

    private static String cacheKey(String functionName, JsonNode arguments) {
        return functionName + "|" + canonicalize(arguments);
    }

    public static String buildResultCacheKey(String functionName, JsonNode arguments) {
        return cacheKey(functionName, arguments);
    }

    /** 필드 순서·불필요 공백 차이로 캐시 미스가 나지 않도록 정규화 */
    private static String canonicalize(JsonNode node) {
        if (node == null || node.isNull()) {
            return "";
        }
        if (node.isObject()) {
            TreeMap<String, String> sorted = new TreeMap<>();
            Iterator<Map.Entry<String, JsonNode>> fields = node.fields();
            while (fields.hasNext()) {
                Map.Entry<String, JsonNode> entry = fields.next();
                sorted.put(entry.getKey(), canonicalize(entry.getValue()));
            }
            StringBuilder sb = new StringBuilder("{");
            boolean first = true;
            for (Map.Entry<String, String> entry : sorted.entrySet()) {
                if (!first) {
                    sb.append(',');
                }
                first = false;
                sb.append('"').append(entry.getKey()).append("\":").append(entry.getValue());
            }
            sb.append('}');
            return sb.toString();
        }
        if (node.isArray()) {
            StringBuilder sb = new StringBuilder("[");
            for (int i = 0; i < node.size(); i++) {
                if (i > 0) {
                    sb.append(',');
                }
                sb.append(canonicalize(node.get(i)));
            }
            sb.append(']');
            return sb.toString();
        }
        return node.toString();
    }

    /** AI가 누락해도 검증 컨텍스트의 invoiceNo/companyId/materialNos를 인자로 보정한다. */
    private JsonNode injectContextArgs(
            JsonNode arguments,
            String invoiceNo,
            Long companyId,
            List<String> contextMaterialNos
    ) {
        ObjectNode node = arguments != null && arguments.isObject()
                ? ((ObjectNode) arguments).deepCopy()
                : objectMapper.createObjectNode();
        if (invoiceNo != null && (!node.hasNonNull("invoiceNo") || node.get("invoiceNo").asText().isBlank())) {
            node.put("invoiceNo", invoiceNo);
        }
        if (companyId != null && !node.hasNonNull("companyId")) {
            node.put("companyId", companyId);
        }
        if (contextMaterialNos != null
                && !contextMaterialNos.isEmpty()
                && (!node.has("materialNos")
                || !node.get("materialNos").isArray()
                || node.get("materialNos").isEmpty())) {
            ArrayNode materialNos = node.putArray("materialNos");
            for (String materialNo : contextMaterialNos) {
                if (materialNo != null && !materialNo.isBlank()) {
                    materialNos.add(materialNo);
                }
            }
        }
        return node;
    }

    private String executeWithoutOuterTransaction(
            String functionName,
            JsonNode arguments,
            String invoiceNo,
            Member member,
            Long progressStatusId
    ) {
        try {
            return switch (functionName) {
                case "notify-self" -> {
                    RuleToolSelfNotificationReq req = readArgs(arguments, RuleToolSelfNotificationReq.class);
                    ruleToolService.notifySelf(member, req, progressStatusId);
                    yield "{\"ok\":true}";
                }
                case "inv-dr-compare" -> invoke(arguments, InvDrCompareReq.class, ruleToolService::compareInvDr);
                case "decl-dr-compare" -> invoke(arguments, DeclDrCompareReq.class, ruleToolService::compareDeclDr);
                case "inv-decl-compare" -> invoke(arguments, InvDeclCompareReq.class, ruleToolService::compareInvDecl);
                case "decl-pm-hs-compare" -> invoke(arguments, DeclPmHsCompareReq.class, ruleToolService::compareDeclPmHs);
                // TODO: 신규 EAV part_master 스키마 전환 후 재활성화
                // case "inv-pm-hs-compare" -> invoke(arguments, InvPmHsCompareReq.class, ruleToolService::compareInvPmHs);
                case "company-name-lookup" -> invoke(arguments, CompanyNameLookupReq.class, ruleToolService::lookupCompanyName);
                case "material-no-exists" -> invoke(arguments, MaterialNoExistenceReq.class, ruleToolService::checkMaterialNos);
                case "inv-dr-hts-compare" -> invoke(arguments, InvDrHtsCompareReq.class, ruleToolService::compareInvDrHtsByLine);
                case "bl-pl-pieces-compare" -> invoke(arguments, BlPlPiecesCompareReq.class, ruleToolService::compareBlPlPieces);
                case "order-no-prefix-check" -> invoke(arguments, OrderNoPrefixCheckReq.class, ruleToolService::checkOrderNoPrefix);
                default -> "{\"error\":\"unknown function\"}";
            };
        } catch (Exception ex) {
            log.warn("AI function 실행 실패 - function={}, invoiceNo={}, message={}",
                    functionName, invoiceNo, ex.getMessage());
            String message = ex.getMessage() != null ? ex.getMessage().replace("\"", "'") : ex.getClass().getSimpleName();
            return "{\"error\":\"" + message + "\"}";
        }
    }

    private <T, R> String invoke(JsonNode arguments, Class<T> reqType, Function<T, R> action) throws Exception {
        T req = readArgs(arguments, reqType);
        return objectMapper.writeValueAsString(action.apply(req));
    }

    private <T> T readArgs(JsonNode arguments, Class<T> type) throws Exception {
        return objectMapper.treeToValue(arguments, type);
    }

    private ObjectNode buildFunctionTool(String name, String description, String paramsJson) {
        ObjectNode tool = objectMapper.createObjectNode();
        tool.put("type", "function");
        tool.put("name", name);
        tool.put("description", description);
        try {
            tool.set("parameters", objectMapper.readTree(paramsJson));
        } catch (Exception ex) {
            tool.set("parameters", objectMapper.createObjectNode());
        }
        return tool;
    }
}
