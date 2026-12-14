package com.ctl.progress.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MaterialNoExistenceRes {

    @Schema(description = "materialNo별 시리즈 존재 여부")
    private List<Item> items;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Item {

        @Schema(description = "Material No (원본 INV 값)")
        private String materialNo;

        @Schema(description = "시리즈 베이스 (materialNo 끝 4자리 절삭)")
        private String seriesBase;

        @Schema(description = "수입신고서 spec_1 시리즈 존재 여부")
        private boolean existsInDeclaration;

        @Schema(description = "파트마스터 Part number 시리즈 존재 여부")
        private boolean existsInPartMaster;

        @Schema(description = "신고서·파트마스터 모두 존재 여부 (existsInDeclaration && existsInPartMaster)")
        private boolean exists;
    }
}
