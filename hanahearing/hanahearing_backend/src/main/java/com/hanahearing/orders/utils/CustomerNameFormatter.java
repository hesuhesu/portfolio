package com.hanahearing.orders.utils;

import java.util.*;

/**
 * 주문에서 고객명을 포맷팅하기 위한 유틸리티 클래스
 */
public class CustomerNameFormatter {

    /**
     * 주문 관리에서 표시할 고객명을 포맷팅
     * 
     * @param customerNamesRaw 데이터베이스에서 가져온 원본 고객명 (콤마로 구분된 문자열)
     * @return 다음 규칙에 따라 포맷팅된 고객명:
     *         - 1명: "김철수"
     *         - 2명: "김철수, 이영희" 
     *         - 3명 이상: "김철수, 이영희 외 1명"
     */
    public static String formatCustomerNames(String customerNamesRaw) {
        if (customerNamesRaw == null || customerNamesRaw.trim().isEmpty()) {
            return "";
        }
        
        // 순서를 유지하면서 분할 및 중복 제거
        Set<String> uniqueNames = Arrays.stream(customerNamesRaw.split(","))
                .map(String::trim)
                .filter(name -> !name.isEmpty())
                .collect(LinkedHashSet::new, Set::add, Set::addAll);
        
        List<String> nameList = new ArrayList<>(uniqueNames);
        
        if (nameList.size() <= 2) {
            return String.join(", ", nameList);
        } else {
            return nameList.get(0) + ", " + nameList.get(1) + " 외 " + (nameList.size() - 2) + "명";
        }
    }
}