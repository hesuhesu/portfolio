package com.ctl.common.mybatis.typehandler;

import com.ctl.common.entity.enums.OcrProcessStatus;
import java.sql.CallableStatement;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import org.apache.ibatis.type.BaseTypeHandler;
import org.apache.ibatis.type.JdbcType;
import org.apache.ibatis.type.MappedTypes;

@MappedTypes(OcrProcessStatus.class)
public class OcrProcessStatusTypeHandler extends BaseTypeHandler<OcrProcessStatus> {

    @Override
    public void setNonNullParameter(PreparedStatement ps, int i, OcrProcessStatus parameter, JdbcType jdbcType)
            throws SQLException {
        ps.setInt(i, parameter.getCode());
    }

    @Override
    public OcrProcessStatus getNullableResult(ResultSet rs, String columnName) throws SQLException {
        return toOcrProcessStatus(rs.getInt(columnName));
    }

    @Override
    public OcrProcessStatus getNullableResult(ResultSet rs, int columnIndex) throws SQLException {
        return toOcrProcessStatus(rs.getInt(columnIndex));
    }

    @Override
    public OcrProcessStatus getNullableResult(CallableStatement cs, int columnIndex) throws SQLException {
        return toOcrProcessStatus(cs.getInt(columnIndex));
    }

    private OcrProcessStatus toOcrProcessStatus(int code) {
        try {
            return OcrProcessStatus.fromCode(code);
        } catch (IllegalArgumentException e) {
            return null;
        }
    }
}
