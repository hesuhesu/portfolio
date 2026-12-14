package com.ctl.common.page;

import com.ctl.common.exception.CommonExceptions;
import java.util.Map;

import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;

public final class PageSortResolver {

    private PageSortResolver() {
    }

    /**
     * @param sortBy          요청 정렬 필드 (camelCase). 미입력 시 defaultSortBy 사용
     * @param sortDirection   요청 정렬 방향 (ASC, DESC). 미입력 시 defaultDirection 사용
     * @param allowedColumns  허용 필드 → SQL ORDER BY 표현식
     * @param defaultSortBy   기본 정렬 필드 (allowedColumns 키)
     * @param defaultDirection 기본 정렬 방향
     */
    public static String resolveOrderBy(
            String sortBy,
            String sortDirection,
            Map<String, String> allowedColumns,
            String defaultSortBy,
            SortDirection defaultDirection
    ) {
        String key = sortBy != null ? sortBy.trim() : null;
        String column;

        if (key == null || key.isBlank()) {
            column = allowedColumns.get(defaultSortBy);
        } else if (!allowedColumns.containsKey(key)) {
            throw new CommonExceptions(INVALID_PARAMETER, " [sortBy]");
        } else {
            column = allowedColumns.get(key);
        }

        SortDirection direction = resolveDirection(sortDirection, defaultDirection);
        return column + " " + direction.getSql();
    }

    /** sortDirection이 입력된 경우 ASC/DESC만 허용 */
    private static SortDirection resolveDirection(String sortDirection, SortDirection defaultDirection) {
        if (sortDirection == null || sortDirection.isBlank()) {
            return defaultDirection;
        }

        try {
            return SortDirection.valueOf(sortDirection.trim().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new CommonExceptions(INVALID_PARAMETER, " [sortDirection]");
        }
    }
}
