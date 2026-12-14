package com.straumann.user.auth.dto.req;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MasterExcelRowReq {
    private int excelRowNum;

    private String customer;              // Customer
    private String printedOnForms;       // Printed on forms
    private String name1;                // Name 1
    private String representative;       // Name of Representative
    private String telephone1;           // Telephone 1
    private String emailAddress;         // E-Mail Address
    private String sgrp;                 // SGrp
    private String typeOfIndustry;      // Type of Industry
    private String typeOfBusiness;      // Type of Business
    private String bizNumber;           // Tax Number 2
    private String city;                // City
    private String street1;             // street
    private String street2;             // Street 2
}
