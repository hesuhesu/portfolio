package com.healingsam.angeljournal.common.comparator;

import java.util.Comparator;

public class GradeClassComparator implements Comparator<String> {

    @Override
    public int compare(String o1, String o2) {
        String[] a = o1.split("-", 2);
        String[] b = o2.split("-", 2);

        // 1️⃣ 학년 비교
        int gradeCompare = compareToken(a[0], b[0]);
        if (gradeCompare != 0) {
            return gradeCompare;
        }

        // 2️⃣ 반 비교 (없을 수도 있음)
        String aClass = a.length > 1 ? a[1] : "";
        String bClass = b.length > 1 ? b[1] : "";

        return compareToken(aClass, bClass);
    }

    private int compareToken(String t1, String t2) {
        boolean n1 = t1.matches("\\d+");
        boolean n2 = t2.matches("\\d+");

        // 숫자 vs 숫자 → 숫자 비교
        if (n1 && n2) {
            return Integer.compare(Integer.parseInt(t1), Integer.parseInt(t2));
        }

        // 숫자 vs 문자 → 숫자 먼저
        if (n1) {
            return -1;
        }
        if (n2) {
            return 1;
        }

        // 문자 vs 문자 → 사전순
        return t1.compareTo(t2);
    }
}
