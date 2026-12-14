package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ProductFile {

    private Long productFileId;
    private Long productId;
    private String fileType;
    private String fileKey;
    private String fileUrl;
    private String fileOrgname;
    private String description;

}
