package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@Builder
public class SenderNumbers {
    @Schema(description = "발신자 번호 ID")
    private Integer senderNumbersId;

    @Schema(description = "전화번호")
    private String phoneNumber;

    @Schema(description = "프랜차이즈 ID")
    private Integer franchiseId;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "삭제 일시")
    private LocalDateTime deletedAt;

    @Schema(description = "이름")
    private String numberName;

    @Schema(description = "대표 여부")
    private Boolean defaultFlag;
}