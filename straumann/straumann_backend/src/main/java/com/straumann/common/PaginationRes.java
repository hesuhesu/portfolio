package com.straumann.common;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class PaginationRes<T> {
    private List<T> list;
    private int page;
    private int size;
    private long totalCount;
    private int totalPage;
}
