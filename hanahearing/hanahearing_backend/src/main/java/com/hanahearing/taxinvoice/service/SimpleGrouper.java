package com.hanahearing.taxinvoice.service;

import com.hanahearing.taxinvoice.dto.OrdersItemJoin;

import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

class SimpleGrouper {
    enum TaxKind {
        TAXABLE(1), ZERO(2);

        private final int value;

        TaxKind(int value) {
            this.value = value;
        }

        public int getValue() {
            return value;
        }
    }

    static Map<TaxKind, List<List<OrdersItemJoin>>> group(
            List<OrdersItemJoin> items
    ) {
        // 1) 과세/영세 분리
        Map<TaxKind, List<OrdersItemJoin>> byTax = items.stream()
                .collect(Collectors.groupingBy(i -> i.isTaxFree() ? TaxKind.ZERO : TaxKind.TAXABLE));

        Map<TaxKind, List<List<OrdersItemJoin>>> result = new EnumMap<>(TaxKind.class);

        byTax.forEach((tax, list) -> {
            // 2) 이어몰드 / 비-이어몰드 분리
            List<OrdersItemJoin> molds = new ArrayList<>();
            List<OrdersItemJoin> nonMolds = new ArrayList<>();
            for (OrdersItemJoin i : list) (i.isEarmold() ? molds : nonMolds).add(i);

            List<List<OrdersItemJoin>> groups = new ArrayList<>();

            if (molds.isEmpty()) {
                if (!list.isEmpty()) groups.add(list); // 이어몰드 없으면 한 그룹
            } else {
                // 3) 이어몰드만큼 그룹 생성(각 1개씩)
                for (OrdersItemJoin m : molds) groups.add(new ArrayList<>(List.of(m)));
                // 4) 비-이어몰드 라운드로빈 분배
                for (int i = 0; i < nonMolds.size(); i++)
                    groups.get(i % groups.size()).add(nonMolds.get(i));
            }

            result.put(tax, groups);
        });

        return result;
    }
}
