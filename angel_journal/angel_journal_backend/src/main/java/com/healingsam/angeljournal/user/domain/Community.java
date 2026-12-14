package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Community {
    private Integer oid;

    @Schema(description = "공지사항 - 1, Qna - 2, 자료실 - 3 ")
    private Integer category;

    private String name;

    private String video;

    private String title;

    private String ipaddress;

    private Integer hit;

    private String fname;

    private String fsize;

    private Integer down;

    private Integer imgWidth;

    private Integer imgHeight;

    private String fname2;

    private String fsize2;

    private Integer down2;

    private Integer imgWidth2;

    private Integer imgHeight2;

    private String fname3;

    private String fsize3;

    private Integer down3;

    private Integer imgWidth3;

    private Integer imgHeight3;

    private String fname4;

    private String fsize4;

    private Integer down4;

    private Integer imgWidth4;

    private Integer imgHeight4;

    private String fname5;

    private String fsize5;

    private Integer down5;

    private Integer imgWidth5;

    private Integer imgHeight5;

    private String content;

    private String id;

    @Schema(description = "1 - 공개, 2- 비공개")
    private String flag;

    @Schema(description = "사용방법(QNA 전용): FEATURE_REQUEST(기능요청), ETC(기타)")
    private String method;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    private String contentTemp;
}