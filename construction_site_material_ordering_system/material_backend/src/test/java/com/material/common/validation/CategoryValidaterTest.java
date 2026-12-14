package com.material.common.validation;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class CategoryValidaterTest {

    @Test
    void allowsMultipleBraceGroupsInOneField() {
        assertTrue(CategoryValidater.validate("MACHINE, {NYLON, 나일론, 나이론}, NUT, {STS, SUS, 서스} 304"));
        assertTrue(CategoryValidater.validate("{NYLON, 나일론}, {STS, SUS}"));
        assertTrue(CategoryValidater.validate("{}, {}"));
    }

    @Test
    void allowsSingleBraceGroupAndPlainText() {
        assertTrue(CategoryValidater.validate("MACHINE, {NYLON, 나일론, 나이론}"));
        assertTrue(CategoryValidater.validate("NUT, {STS, SUS, 서스} 304"));
        assertTrue(CategoryValidater.validate("{STS, SUS}, 304, BW, SR, SCH 10S"));
        assertTrue(CategoryValidater.validate("MACHINE"));
    }

    @Test
    void allowsNullOrBlank() {
        assertTrue(CategoryValidater.validate(null));
        assertTrue(CategoryValidater.validate(""));
        assertTrue(CategoryValidater.validate("   "));
    }

    @Test
    void rejectsNestedBraces() {
        assertFalse(CategoryValidater.validate("{NYLON, {나일론}}"));
        assertFalse(CategoryValidater.validate("{{STS}}"));
    }

    @Test
    void rejectsUnbalancedBraces() {
        assertFalse(CategoryValidater.validate("{NYLON"));
        assertFalse(CategoryValidater.validate("NYLON}"));
        assertFalse(CategoryValidater.validate("{NYLON}, {STS"));
    }
}
