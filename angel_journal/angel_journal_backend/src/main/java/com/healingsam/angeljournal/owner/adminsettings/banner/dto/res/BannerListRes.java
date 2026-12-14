package com.healingsam.angeljournal.owner.adminsettings.banner.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.awt.image.BufferedImage;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "배너 정보 목록")
public class BannerListRes {

    @Schema(description = "배너 단수 (1 or 2)")
    private int count;

    @Schema(description = "큰 배너 파일(base64)")
    private String bigBannerFile;
    @Schema(description = "큰 배너 파일명")
    private String bigBannerFileName;
    @Schema(description = "큰 배너 연결 URL")
    private String bigBannerUrl;

    @Schema(description = "작은 배너1 파일(base64)")
    private String smallBanner1File;
    @Schema(description = "작은 배너1 파일명")
    private String smallBanner1FileName;
    @Schema(description = "작은 배너1 연결 URL")
    private String smallBanner1Url;

    @Schema(description = "작은 배너2 파일(base64)")
    private String smallBanner2File;
    @Schema(description = "작은 배너2 파일명")
    private String smallBanner2FileName;
    @Schema(description = "작은 배너2 연결 URL")
    private String smallBanner2Url;
}
