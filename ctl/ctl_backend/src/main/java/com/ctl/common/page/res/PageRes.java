package com.ctl.common.page.res;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class PageRes<T> {
    private List<T> contents;

    private int page;
    private int size;
    private int offset;

    private int totalCount;
    private int totalPage;

    private boolean last;

    public static <T> PageRes<T> of(
            List<T> contents,
            int page,
            int size,
            int totalCount
    ) {

        int offset = (page - 1) * size;

        int totalPage = (int) Math.ceil((double) totalCount / size);

        boolean last = page >= totalPage;

        return new PageRes<>(
                contents,
                page,
                size,
                offset,
                totalCount,
                totalPage,
                last
        );
    }
}
