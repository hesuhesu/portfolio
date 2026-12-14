package com.material.material.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Builder
public class UpdateCategory {
    private Long id;
    private String category1;
    private String category2;
    private String category3;
}
