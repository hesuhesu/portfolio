package com.hanahearing.insurance.accessory.controller.req;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InsuranceAccessorySearchReq {
    private Integer franchiseId;
    private Integer manufacturerId;
    private Integer productId;
    private Integer page = 1;
    private Integer size = 10;

    /** 정렬 컬럼 키(FE camelCase). INSURANCE_DOCUMENT_LIST_SORT 화이트리스트만 허용 */
    private String sortBy;
    private String sortDir;
}
