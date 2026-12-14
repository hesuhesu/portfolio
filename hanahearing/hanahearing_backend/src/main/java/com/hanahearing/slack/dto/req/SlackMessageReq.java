package com.hanahearing.slack.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "슬랙 웹훅 요청")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SlackMessageReq {
    private String channel;
    private String text;
}
