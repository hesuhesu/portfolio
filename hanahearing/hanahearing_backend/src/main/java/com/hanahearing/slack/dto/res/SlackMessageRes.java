package com.hanahearing.slack.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "슬랙 웹훅 응답")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SlackMessageRes {
    private boolean ok;
    private String error;
    private String channel;
    private String ts;
    private String warning;
}
