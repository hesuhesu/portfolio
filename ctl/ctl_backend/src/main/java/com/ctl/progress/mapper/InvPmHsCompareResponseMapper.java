package com.ctl.progress.mapper;

// TODO: 신규 EAV part_master 스키마 전환 후 재구현 (구 material_number / hs 기반)
/*
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.common.entity.PartMaster;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.dto.res.InvPmHsCompareRes;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

@Component
@RequiredArgsConstructor
public class InvPmHsCompareResponseMapper {

    private final FieldEquivalencePolicy fieldEquivalencePolicy;

    public InvPmHsCompareRes toRes(
            String invoiceNo,
            Long companyId,
            List<InvoiceOcr> invoices,
            List<PartMaster> partMasters
    ) {
        Map<String, PartMaster> partMasterByMaterial = indexByMaterialNumber(partMasters);

        List<InvPmHsCompareRes.LineCompareItem> lines = invoices.stream()
                .map(invoiceLine -> mapLineComparison(invoiceLine, partMasterByMaterial))
                .toList();

        int matchedCount = (int) lines.stream().filter(InvPmHsCompareRes.LineCompareItem::isLineMatched).count();
        boolean fullyMatched = !invoices.isEmpty()
                && lines.stream().allMatch(item -> item.isLineMatched() && item.isHsMatched());

        return InvPmHsCompareRes.builder()
                .invoiceNo(invoiceNo)
                .companyId(companyId)
                .fullyMatched(fullyMatched)
                .invoiceLineCount(invoices.size())
                .partMasterMatchedCount(matchedCount)
                .lines(lines)
                .build();
    }

    private InvPmHsCompareRes.LineCompareItem mapLineComparison(
            InvoiceOcr invoiceLine,
            Map<String, PartMaster> partMasterByMaterial
    ) {
        String materialKey = normalizeKey(invoiceLine.getMaterialNo());
        PartMaster partMaster = materialKey != null ? partMasterByMaterial.get(materialKey) : null;

        String invoiceHs = invoiceLine.getHsCode();
        String partMasterHs = partMaster != null ? partMaster.getHs() : null;

        return InvPmHsCompareRes.LineCompareItem.builder()
                .lineNo(invoiceLine.getLineNo())
                .materialNo(invoiceLine.getMaterialNo())
                .matchedPartMasterMaterialNumber(partMaster != null ? partMaster.getMaterialNumber() : null)
                .lineMatched(partMaster != null)
                .invoiceHs(invoiceHs)
                .partMasterHs(partMasterHs)
                .hsMatched(fieldEquivalencePolicy.equivalentText(invoiceHs, partMasterHs))
                .build();
    }

    private Map<String, PartMaster> indexByMaterialNumber(List<PartMaster> partMasters) {
        Map<String, PartMaster> indexed = new HashMap<>();
        for (PartMaster partMaster : partMasters) {
            String key = normalizeKey(partMaster.getMaterialNumber());
            if (key != null && !indexed.containsKey(key)) {
                indexed.put(key, partMaster);
            }
        }
        return indexed;
    }

    private static String normalizeKey(String value) {
        return StringUtils.hasText(value) ? value.trim().toLowerCase() : null;
    }
}
*/

/** 구 part_master(material_number/hs) 기반 — EAV 전환 전까지 비활성화 */
public final class InvPmHsCompareResponseMapper {
    private InvPmHsCompareResponseMapper() {
    }
}
