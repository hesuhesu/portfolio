package com.hanahearing.product.tree.dto.res;

import com.hanahearing.product.tree.dto.*;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.LinkedHashMap;
import java.util.Map;

@Data
@NoArgsConstructor
public class FindCategoryTreeRes {
    @Schema(description = "")
    private Map<Integer, FirstDepthDataCTP> platformData = new LinkedHashMap<>();

    @Schema(description = "")
    private Map<Integer, FirstDepthDataCTT> typeData = new LinkedHashMap<>();

    @Schema(description = "")
    private Map<Integer, FirstDepthDataCTO> outputData =  new LinkedHashMap<>();

    @Data
    @NoArgsConstructor
    public static class FirstDepthDataCTP {
        @Schema(description = "")
        private CategoryTreeProductCategoryData categoryTreeProductCategoryData = new CategoryTreeProductCategoryData();

        @Schema(description = "")
        private Map<Integer, SecondDepthDataCTP> firstDepthMap = new LinkedHashMap<>();

        public FirstDepthDataCTP(CategoryTreeProductCategoryData categoryTreeProductCategoryData, Map<Integer, SecondDepthDataCTP> firstDepthMap) {
            this.categoryTreeProductCategoryData = categoryTreeProductCategoryData;
            this.firstDepthMap = firstDepthMap;
        }
    }

    @Data
    @NoArgsConstructor
    public static class SecondDepthDataCTP {
        @Schema(description = "")
        private CategoryTreeManufacturerData categoryTreeManufacturerData = new CategoryTreeManufacturerData();

        @Schema(description = "")
        private Map<Integer, CategoryTreePlatformData> secondDepthMap = new LinkedHashMap<>();

        public SecondDepthDataCTP(CategoryTreeManufacturerData categoryTreeManufacturerData, Map<Integer, CategoryTreePlatformData> secondDepthMap) {
            this.categoryTreeManufacturerData = categoryTreeManufacturerData;
            this.secondDepthMap = secondDepthMap;
        }
    }

    @Data
    @NoArgsConstructor
    public static class FirstDepthDataCTT {
        @Schema(description = "")
        private CategoryTreeProductCategoryData categoryTreeProductCategoryData = new CategoryTreeProductCategoryData();

        @Schema(description = "")
        private Map<Integer, SecondDepthDataCTT> firstDepthMap = new LinkedHashMap<>();
    }

    @Data
    @NoArgsConstructor
    public static class SecondDepthDataCTT {
        @Schema(description = "")
        private CategoryTreeManufacturerData categoryTreeManufacturerData = new CategoryTreeManufacturerData();

        @Schema(description = "")
        private Map<Long, CategoryTreeAidTypeData> secondDepthMap = new LinkedHashMap<>();
    }

    @Data
    @NoArgsConstructor
    public static class FirstDepthDataCTO {
        @Schema(description = "")
        private CategoryTreeProductCategoryData categoryTreeProductCategoryData = new CategoryTreeProductCategoryData();

        @Schema(description = "")
        private Map<Integer, SecondDepthDataCTO> firstDepthMap = new LinkedHashMap<>();
    }

    @Data
    @NoArgsConstructor
    public static class SecondDepthDataCTO {
        @Schema(description = "")
        private CategoryTreeManufacturerData categoryTreeManufacturerData = new CategoryTreeManufacturerData();

        @Schema(description = "")
        private Map<Long, CategoryTreeAidOutputData> secondDepthMap = new LinkedHashMap<>();
    }
}
