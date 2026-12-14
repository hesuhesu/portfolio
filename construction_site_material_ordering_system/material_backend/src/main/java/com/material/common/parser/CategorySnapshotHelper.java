package com.material.common.parser;

/**
 * 요청 저장 시 categoryN(정규화) + categoryN_raw(원문) + form_categoryN(표시용 norm) 스냅샷
 */
public final class CategorySnapshotHelper {

    private CategorySnapshotHelper() {}

    public interface CategorySnapshotTarget {
        String getCategory1();
        String getCategory2();
        String getCategory3();
        void setCategory1Raw(String v);
        void setCategory2Raw(String v);
        void setCategory3Raw(String v);
        void setFormCategory1(String v);
        void setFormCategory2(String v);
        void setFormCategory3(String v);
        void setCategory1(String v);
        void setCategory2(String v);
        void setCategory3(String v);
        String getFormCategory1();
        String getFormCategory2();
        String getFormCategory3();
    }

    /** FE에서 넘긴 원문(category*) → raw 스냅샷 저장 후 category*는 정규화 값으로 치환 */
    public static void applyBeforePersist(CategorySnapshotTarget req) {
        String raw1 = nullToEmpty(req.getCategory1());
        String raw2 = nullToEmpty(req.getCategory2());
        String raw3 = nullToEmpty(req.getCategory3());

        req.setCategory1Raw(raw1);
        req.setCategory2Raw(raw2);
        req.setCategory3Raw(raw3);

        String norm1 = CategoryParser.parseCategory(raw1);
        String norm2 = CategoryParser.parseCategory(raw2);
        String norm3 = CategoryParser.parseCategory(raw3);

        req.setFormCategory1(firstNonBlank(req.getFormCategory1(), norm1));
        req.setFormCategory2(firstNonBlank(req.getFormCategory2(), norm2));
        req.setFormCategory3(firstNonBlank(req.getFormCategory3(), norm3));

        req.setCategory1(norm1);
        req.setCategory2(norm2);
        req.setCategory3(norm3);
    }

    private static String nullToEmpty(String v) {
        return v == null ? "" : v;
    }

    private static String firstNonBlank(String preferred, String fallback) {
        if (preferred != null && !preferred.isBlank()) {
            return preferred.trim();
        }
        return fallback == null ? "" : fallback.trim();
    }
}
