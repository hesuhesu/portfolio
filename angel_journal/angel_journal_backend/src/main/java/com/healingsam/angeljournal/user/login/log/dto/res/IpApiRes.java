package com.healingsam.angeljournal.user.login.log.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class IpApiRes {

    private String country;
    private String countryCode;
    private String status;
    private String region;
    private String regionName;
}
