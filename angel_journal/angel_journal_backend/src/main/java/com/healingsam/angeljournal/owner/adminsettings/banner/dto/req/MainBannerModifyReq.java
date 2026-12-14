package com.healingsam.angeljournal.owner.adminsettings.banner.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class MainBannerModifyReq {

    @Schema(description = "메인배너 단수")
    private Integer count;

    @Schema(description = "큰 배너 링크")
    private String bigBannerUrl;

    @Schema(description = "작은 배너1 링크")
    private String smallBanner1Url;

    @Schema(description = "작은 배너2 링크")
    private String smallBanner2Url;

    @Schema(hidden = true)
    private MultipartFile bigBannerFile;

    @Schema(hidden = true)
    private MultipartFile smallBanner1File;

    @Schema(hidden = true)
    private MultipartFile smallBanner2File;
}
