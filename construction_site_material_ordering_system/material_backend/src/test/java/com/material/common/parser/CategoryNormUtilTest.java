package com.material.common.parser;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;

class CategoryNormUtilTest {

    @Test
    void buildMeta_normalizesAndHashes() {
        var meta = CategoryNormUtil.buildMeta(
                1L,
                "(흑관), {파이프, 라인}",
                "",
                ""
        );
        assertEquals("(흑관), {파이프, 라인}", meta.getCategory1());
        assertEquals("(흑관),파이프", meta.getCategory1Norm());
        assertEquals("(흑관),파이프", meta.getProductNorm());

        var meta2 = CategoryNormUtil.buildMeta(
                1L,
                "(흑관), {파이프, 라인, 라인2}",
                "",
                ""
        );
        assertEquals(meta.getCategory1Norm(), meta2.getCategory1Norm());
        assertNotEquals(meta.getCategoryHash(), meta2.getCategoryHash());
    }

    @Test
    void computeCategoryHash_siteScoped() {
        byte[] h1 = CategoryNormUtil.computeCategoryHash(1L, "A", "B", "C");
        byte[] h2 = CategoryNormUtil.computeCategoryHash(2L, "A", "B", "C");
        assertNotEquals(h1, h2);

        byte[] h1b = CategoryNormUtil.computeCategoryHash(1L, "A", "B", "C");
        assertArrayEquals(h1, h1b);
    }
}
