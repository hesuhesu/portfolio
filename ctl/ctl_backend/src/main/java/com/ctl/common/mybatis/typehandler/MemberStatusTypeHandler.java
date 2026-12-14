package com.ctl.common.mybatis.typehandler;

import com.ctl.common.model.MemberStatus;
import org.apache.ibatis.type.BaseTypeHandler;
import org.apache.ibatis.type.JdbcType;
import org.apache.ibatis.type.MappedTypes;

import java.sql.CallableStatement;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

@MappedTypes(MemberStatus.class)
public class MemberStatusTypeHandler extends BaseTypeHandler<MemberStatus> {

    @Override
    public void setNonNullParameter(PreparedStatement ps, int i, MemberStatus status, JdbcType jdbcType)
            throws SQLException {
        ps.setString(i, status.getCode());
    }

    @Override
    public MemberStatus getNullableResult(ResultSet rs, String columnName) throws SQLException {
        return toMemberStatus(rs.getString(columnName));
    }

    @Override
    public MemberStatus getNullableResult(ResultSet rs, int columnIndex) throws SQLException {
        return toMemberStatus(rs.getString(columnIndex));
    }

    @Override
    public MemberStatus getNullableResult(CallableStatement cs, int columnIndex) throws SQLException {
        return toMemberStatus(cs.getString(columnIndex));
    }

    private MemberStatus toMemberStatus(String code) {
        return code == null ? null : MemberStatus.fromCode(code);
    }
}
