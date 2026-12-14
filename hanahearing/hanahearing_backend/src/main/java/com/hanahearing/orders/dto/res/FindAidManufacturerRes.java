package com.hanahearing.orders.dto.res;

import com.hanahearing.domain.Manufacturer;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
@Builder
public class FindAidManufacturerRes {
    @Schema(description = "", example = " ")
    private Integer manufacturerId;

    @Schema(description = "", example = " ")
    private String manufacturerName;

    public static FindAidManufacturerRes fromEntity(Manufacturer manufacturer) {
        return FindAidManufacturerRes.builder()
                .manufacturerId(manufacturer.getManufacturerId())
                .manufacturerName(manufacturer.getManufacturerName())
                .build();
    }

    public static List<FindAidManufacturerRes> fromEntities(List<Manufacturer> manufacturerList) {
        return manufacturerList.stream()
                .map(FindAidManufacturerRes::fromEntity)
                .toList();
    }
}
