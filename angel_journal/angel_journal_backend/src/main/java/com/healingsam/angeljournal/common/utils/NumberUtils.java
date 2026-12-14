package com.healingsam.angeljournal.common.utils;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class NumberUtils {

    /**
     * 주어진 정수 리스트에 1부터 리스트 크기까지의 숫자가 중복 없이 모두 포함되어 있는지 확인합니다.
     * <p>
     * 예: [1, 2, 3] ✅, [3, 2, 1] ✅, [1, 2, 2] ❌, [1, 3] ❌
     *
     * @param list 검사할 정수 리스트
     * @return 1부터 N까지 숫자가 중복 없이 모두 존재하면 true, 그렇지 않으면 false
     */
    public static boolean isOneToN(List<Integer> list) {
        if (list == null || list.isEmpty()) {
            return false;
        }

        Set<Integer> unique = new HashSet<>(list);
        int size = list.size();

        // 중복이 있으면 안 됨
        if (unique.size() != size) {
            return false;
        }

        // 1부터 size까지 존재하는지 확인
        for (int i = 1; i <= size; i++) {
            if (!unique.contains(i)) {
                return false;
            }
        }

        return true;
    }
}
