package com.material.inquiry.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateInquiryReq {
    @Hidden
    private Long inquiryId;

    @Schema(description = "문의내용")
    private String content;

    @NotNull
    @Schema(description = "작성자 이름")
    private String writerName;

    @NotNull
    @Schema(description = "작성자 휴대폰 번호")
    private String writerPhoneNumber;

    @NotNull
    @Schema(description = "작성자 이메일")
    private String writerEmail;
}
