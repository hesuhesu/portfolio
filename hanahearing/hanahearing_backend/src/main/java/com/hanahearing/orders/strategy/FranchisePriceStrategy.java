package com.hanahearing.orders.strategy;

import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.ProductDetailView;
import com.hanahearing.exception.InvalidFormException;

public enum FranchisePriceStrategy {
    G {
        @Override
        public Long calculate(Franchise franchise, ProductDetailView detail) {
            return detail.getFranchisePrice();
        }
    },
    S {
        @Override
        public Long calculate(Franchise franchise, ProductDetailView detail) {
            return detail.getNewFranchisePrice();
        }
    },
    SP1 {
        @Override
        public Long calculate(Franchise franchise, ProductDetailView detail) {
            return detail.getSpecialPrice1();
        }
    },
    SP2 {
        @Override
        public Long calculate(Franchise franchise, ProductDetailView detail) {
            return detail.getSpecialPrice2();
        }
    },
    PH{
        @Override
        public Long calculate(Franchise franchise, ProductDetailView detail) {
            return detail.getPhPrice();
        }
    },
    HH{
        @Override
        public Long calculate(Franchise franchise, ProductDetailView detail) {
            return detail.getHqPrice();
        }
    };


    public abstract Long calculate(Franchise franchise, ProductDetailView detail);

    public static FranchisePriceStrategy fromCode(String code) {
        try {
            return FranchisePriceStrategy.valueOf(code);
        } catch (Exception e) {
            throw new InvalidFormException("가맹점 코드 :" + code);
        }
    }
}