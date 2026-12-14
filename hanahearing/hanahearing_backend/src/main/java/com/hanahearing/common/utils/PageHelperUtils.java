package com.hanahearing.common.utils;

import com.github.pagehelper.PageHelper;
import org.springframework.data.domain.Pageable;

public class PageHelperUtils {
    public static void setPageAndSort(Pageable pageable) {
        PageHelper.startPage(pageable.getPageNumber() + 1, pageable.getPageSize());

        if (pageable.getSort().isSorted()) {
            String orderBy = pageable.getSort()
                    .stream()
                    .map(order -> {
                        String property = order.getProperty().replaceAll("([a-z])([A-Z])", "$1_$2").toLowerCase();
                        return property + " " + (order.isAscending() ? "ASC" : "DESC");
                    })
                    .reduce((a, b) -> a + ", " + b)
                    .orElse(null);
            if (orderBy != null) {
                PageHelper.orderBy(orderBy);
            }
        }
    }
}
