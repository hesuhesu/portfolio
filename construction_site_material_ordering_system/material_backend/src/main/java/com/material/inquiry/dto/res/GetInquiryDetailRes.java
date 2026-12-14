package com.material.inquiry.dto.res;

import com.material.common.TotalCountRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetInquiryDetailRes extends TotalCountRes {
    @Schema(description = "문의 내역 pk")
    private Long inquiryId;
    @Schema(description = "상태(1이면 대기 2이면 확인완료)")
    private String status;
    @Schema(description = "작성 시각")
    private LocalDateTime createdAt;
    @Schema(description = "문의 내용")
    private String content;
    @Schema(description = "작성자 이릉")
    private String writerName;
    @Schema(description = "작성자 연락처")
    private String writerPhoneNumber;
    @Schema(description = "작성자 이메일")
    private String writerEmail;
}
