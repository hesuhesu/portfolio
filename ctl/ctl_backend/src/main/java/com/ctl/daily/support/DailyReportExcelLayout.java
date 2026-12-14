package com.ctl.daily.support;

public final class DailyReportExcelLayout {

    /** 엑셀 1행 - 헤더 (0-based index) */
    public static final int HEADER_ROW_INDEX = 0;

    /** 엑셀 2행부터 데이터 (0-based index) */
    public static final int DATA_START_ROW_INDEX = 1;

    public static final String DELIVERY_NO_HEADER = "Delivery No";
    public static final String LINE_NO_HEADER = "Line No";
    public static final String ORDER_NO_HEADER = "Order No";
    public static final String MATERIAL_NO_HEADER = "Material No";
    public static final String DESCRIPTION_HEADER = "Description";
    public static final String QTY_HEADER = "Qty";
    public static final String UOM_HEADER = "UOM";
    public static final String UNIT_PRICE_HEADER = "UNIT_PRICE";
    public static final String EXTENDED_PRICE_HEADER = "EXTENDED_PRICE";
    public static final String COO_HEADER = "COO";
    public static final String HTS_HEADER = "HTS";
    public static final String TRACK_NUMBER_HEADER = "TRACK_NUMBER";
    public static final String AGI_HEADER = "AGI";
    public static final String INV_DATE_HEADER = "INV_DATE";
    public static final String PLANT_HEADER = "PLANT";
    public static final String SHIP_CNTRY_HEADER = "SHIP_CNTRY";
    public static final String SLOC_HEADER = "SLOC";
    public static final String SHIPPING_POINT_HEADER = "Shipping_Point";
    public static final String SHIPPING_POINT_NAME_HEADER = "Shipping_Point_Name";
    public static final String ITEM_NO_HEADER = "Item_No";
    public static final String SHIP_TO_NO_HEADER = "Ship To No";
    public static final String SHIP_TO_NAME_HEADER = "Ship To Name";
    public static final String STREET_HEADER = "Street";
    public static final String INCO_TERM_HEADER = "Inco_Term";
    public static final String CITY_HEADER = "City";
    public static final String REGION_HEADER = "Region";
    public static final String POSTAL_CODE_HEADER = "PostalCode";
    public static final String COUNTRY_HEADER = "Country";
    public static final String CARRIER_HEADER = "CARRIER";
    public static final String REPORT_REGION_HEADER = "ReportRegion";
    public static final String SHIPPING_PLNT_STD_COST_HEADER = "ShippingPlntStdCost";
    public static final String HTS_2000_HEADER = "HTS_2000";
    public static final String NET_WEIGHT_HEADER = "NetWeight";
    public static final String WEIGHT_UNIT_HEADER = "WeightUnit";
    public static final String ECCN_HEADER = "ECCN";
    public static final String D_PRIO_HEADER = "DPrio";

    public static final String[] DATA_HEADERS = {
            DELIVERY_NO_HEADER,
            LINE_NO_HEADER,
            ORDER_NO_HEADER,
            MATERIAL_NO_HEADER,
            DESCRIPTION_HEADER,
            QTY_HEADER,
            UOM_HEADER,
            UNIT_PRICE_HEADER,
            EXTENDED_PRICE_HEADER,
            COO_HEADER,
            HTS_HEADER,
            TRACK_NUMBER_HEADER,
            AGI_HEADER,
            INV_DATE_HEADER,
            PLANT_HEADER,
            SHIP_CNTRY_HEADER,
            SLOC_HEADER,
            SHIPPING_POINT_HEADER,
            SHIPPING_POINT_NAME_HEADER,
            ITEM_NO_HEADER,
            SHIP_TO_NO_HEADER,
            SHIP_TO_NAME_HEADER,
            STREET_HEADER,
            INCO_TERM_HEADER,
            CITY_HEADER,
            REGION_HEADER,
            POSTAL_CODE_HEADER,
            COUNTRY_HEADER,
            CARRIER_HEADER,
            REPORT_REGION_HEADER,
            SHIPPING_PLNT_STD_COST_HEADER,
            HTS_2000_HEADER,
            NET_WEIGHT_HEADER,
            WEIGHT_UNIT_HEADER,
            ECCN_HEADER,
            D_PRIO_HEADER
    };

    private DailyReportExcelLayout() {
    }
}
