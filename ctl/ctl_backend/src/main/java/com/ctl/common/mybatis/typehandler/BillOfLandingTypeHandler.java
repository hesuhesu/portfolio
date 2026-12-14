package com.ctl.common.mybatis.typehandler;

import com.ctl.common.entity.enums.BillOfLandingType;
import java.sql.CallableStatement;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Arrays;
import org.apache.ibatis.type.BaseTypeHandler;
import org.apache.ibatis.type.JdbcType;
import org.apache.ibatis.type.MappedTypes;

@MappedTypes(BillOfLandingType.class)
public class BillOfLandingTypeHandler extends BaseTypeHandler<BillOfLandingType> {

    @Override
    public void setNonNullParameter(PreparedStatement ps, int i, BillOfLandingType parameter, JdbcType jdbcType)
            throws SQLException {
        ps.setString(i, parameter.getDesc());
    }

    @Override
    public BillOfLandingType getNullableResult(ResultSet rs, String columnName) throws SQLException {
        return toBillOfLandingType(rs.getString(columnName));
    }

    @Override
    public BillOfLandingType getNullableResult(ResultSet rs, int columnIndex) throws SQLException {
        return toBillOfLandingType(rs.getString(columnIndex));
    }

    @Override
    public BillOfLandingType getNullableResult(CallableStatement cs, int columnIndex) throws SQLException {
        return toBillOfLandingType(cs.getString(columnIndex));
    }

    private BillOfLandingType toBillOfLandingType(String value) {
        if (value == null || value.isBlank()) {
            return BillOfLandingType.AWB;
        }

        return Arrays.stream(BillOfLandingType.values())
                .filter(type -> type.getDesc().equalsIgnoreCase(value.trim())
                        || type.name().equalsIgnoreCase(value.trim()))
                .findFirst()
                .orElse(BillOfLandingType.AWB);
    }
}
