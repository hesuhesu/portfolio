package com.healingsam.angeljournal.common.utils;


import com.maxmind.geoip2.DatabaseReader;
import com.maxmind.geoip2.exception.GeoIp2Exception;
import com.maxmind.geoip2.model.CityResponse;
import com.maxmind.geoip2.record.AbstractNamedRecord;
import com.maxmind.geoip2.record.City;
import com.maxmind.geoip2.record.Country;
import java.io.IOException;
import java.io.InputStream;
import java.net.InetAddress;
import java.util.stream.Collectors;

public class GeoIPUtils {

    public static String getCountry(String ip) {

        try {

            InputStream inputStream = GeoIPUtils.class.getClassLoader()
                .getResourceAsStream("GeoLite2-City.mmdb");

            DatabaseReader reader = new DatabaseReader.Builder(inputStream).build();

            InetAddress ipAddress = InetAddress.getByName(ip);

            CityResponse response = reader.city(ipAddress);

            Country country = response.getCountry();

            System.out.println(response.getMostSpecificSubdivision().getName());
            System.out.println(response.getContinent().getName());
            System.out.println(response.getCountry().getName());

            System.out.println(
                response.getSubdivisions().stream().map(AbstractNamedRecord::getName).collect(
                    Collectors.toList()));
            System.out.println(response.getCity().getName());

            return country.getIsoCode();
        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }

    public static String getCity(String ip) {

        try {

            InputStream inputStream = GeoIPUtils.class.getClassLoader()
                .getResourceAsStream("GeoLite2-City.mmdb");

            DatabaseReader reader = new DatabaseReader.Builder(inputStream).build();

            InetAddress ipAddress = InetAddress.getByName(ip);

            CityResponse response = reader.city(ipAddress);

            City city = response.getCity();

            System.out.println(response.getContinent().getName());
            System.out.println(response.getCountry().getName());
            System.out.println(
                response.getSubdivisions().stream().map(AbstractNamedRecord::getName).collect(
                    Collectors.toList()));
            System.out.println(response.getCity().getName());

            return city.getName();
        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }
}
