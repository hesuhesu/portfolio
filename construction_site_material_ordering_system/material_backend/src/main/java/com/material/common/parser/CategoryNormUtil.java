package com.material.common.parser;

import com.material.material.dto.MaterialCategoryMeta;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/**
 * 카테고리 원문 저장·정규화·해시 계산 (CategoryParser 단일 진실)
 */
public final class CategoryNormUtil {

    private static final char HASH_SEP = '\0';

    private CategoryNormUtil() {
    }

    public static MaterialCategoryMeta buildMeta(Long siteId, String c1, String c2, String c3) {
        String raw1 = trimToEmpty(c1);
        String raw2 = trimToEmpty(c2);
        String raw3 = trimToEmpty(c3);
        String norm1 = CategoryParser.parseCategory(raw1);
        String norm2 = CategoryParser.parseCategory(raw2);
        String norm3 = CategoryParser.parseCategory(raw3);
        String productNorm = buildProductNorm(norm1, norm2, norm3);
        byte[] hash = computeCategoryHash(siteId, raw1, raw2, raw3);
        String product = CategoryParser.buildCategoryPipe(raw1, raw2, raw3);

        return MaterialCategoryMeta.builder()
                .category1(raw1)
                .category2(raw2)
                .category3(raw3)
                .category1Norm(norm1)
                .category2Norm(norm2)
                .category3Norm(norm3)
                .productNorm(productNorm)
                .categoryHash(hash)
                .product(product)
                .build();
    }

    /** norm1|norm2|norm3 (빈 단계 제외) */
    public static String buildProductNorm(String norm1, String norm2, String norm3) {
        return Stream.of(norm1, norm2, norm3)
                .filter(s -> s != null && !s.isBlank())
                .collect(Collectors.joining("|"));
    }

    /** SHA-256(siteId + NUL + trim(cat1) + NUL + trim(cat2) + NUL + trim(cat3)) */
    public static byte[] computeCategoryHash(Long siteId, String c1, String c2, String c3) {
        long sid = siteId != null ? siteId : 0L;
        String payload = sid + String.valueOf(HASH_SEP)
                + trimToEmpty(c1) + HASH_SEP
                + trimToEmpty(c2) + HASH_SEP
                + trimToEmpty(c3);
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            return digest.digest(payload.getBytes(StandardCharsets.UTF_8));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 not available", e);
        }
    }

    private static String trimToEmpty(String value) {
        return value == null ? "" : value.trim();
    }
}
