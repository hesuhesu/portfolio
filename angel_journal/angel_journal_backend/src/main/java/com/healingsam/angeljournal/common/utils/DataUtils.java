package com.healingsam.angeljournal.common.utils;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class DataUtils {

    public static <T> List<List<T>> flattenAndChunk(List<List<T>> nestedList, int chunkSize) {
        List<List<T>> result = new ArrayList<>();

        for (List<T> subList : nestedList) {
            int totalSize = subList.size();
            for (int i = 0; i < totalSize; i += chunkSize) {
                int end = Math.min(i + chunkSize, totalSize);
                result.add(new ArrayList<>(subList.subList(i, end)));
            }
        }

        return result;
    }

    public static <T> List<List<T>> chunk(List<T> list, int chunkSize) {

        if (list == null || list.isEmpty()) {
            return Collections.emptyList();
        }

        if (chunkSize <= 0) {
            throw new IllegalArgumentException("chunkSize must be greater than 0");
        }

        List<List<T>> result = new ArrayList<>();

        for (int i = 0; i < list.size(); i += chunkSize) {
            int end = Math.min(i + chunkSize, list.size());
            result.add(list.subList(i, end));
        }

        return result;
    }

    public static <T> void sortByOrder(List<T> target, List<T> order) {
        Map<T, Integer> rank = new HashMap<>();

        for (int i = 0; i < order.size(); i++) {
            rank.put(order.get(i), i);
        }

        target.sort(
            Comparator.comparingInt(
                v -> rank.getOrDefault(v, Integer.MAX_VALUE)
            )
        );
    }

}
