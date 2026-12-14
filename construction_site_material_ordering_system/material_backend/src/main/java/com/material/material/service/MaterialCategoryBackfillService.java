package com.material.material.service;

import com.material.common.parser.CategoryNormUtil;
import com.material.material.dto.MaterialCategoryMeta;
import com.material.material.dto.SourceRaw;
import com.material.material.mapper.MaterialMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 기존 material 행에 category*_norm · product_norm · category_hash backfill
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class MaterialCategoryBackfillService {

    private static final int BATCH_SIZE = 500;

    private final MaterialMapper materialMapper;

    @Transactional
    public Map<String, Object> backfillAll() {
        List<SourceRaw> rows = materialMapper.selectAllWithoutCategoryHash();
        int updated = 0;
        int duplicateHash = 0;

        for (SourceRaw row : rows) {
            MaterialCategoryMeta meta = CategoryNormUtil.buildMeta(
                    row.getSiteId(),
                    row.getCategory1(),
                    row.getCategory2(),
                    row.getCategory3()
            );
            try {
                materialMapper.updateCategoryNorm(meta, row.getId());
                updated++;
            } catch (Exception e) {
                duplicateHash++;
                log.warn("backfill skip material_id={} site_id={} — hash 중복 가능: {}",
                        row.getId(), row.getSiteId(), e.getMessage());
            }
            if (updated > 0 && updated % BATCH_SIZE == 0) {
                log.info("category norm backfill 진행: {}건", updated);
            }
        }

        Map<String, Object> result = new HashMap<>();
        result.put("targetCount", rows.size());
        result.put("updatedCount", updated);
        result.put("skippedCount", duplicateHash);
        log.info("category norm backfill 완료 — target={}, updated={}, skipped={}",
                rows.size(), updated, duplicateHash);
        return result;
    }
}
