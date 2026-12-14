INSERT INTO ilg1004.school
(school_name, `type`, school_sub, business_num, zip, addr1, addr2, regist_dt, update_dt,
 regist_memoid, update_memoid, memo1_name, memo2_name, memo3_name, memo4_name, admin_locked,
 region01, region02, paid_yn, caution)
select school_name,
       `type`,
       school_sub,
       business_num,
       zip,
       addr1,
       addr2,
       regist_dt,
       update_dt,
       regist_memoid,
       update_memoid,
       memo1_name,
       memo2_name,
       memo3_name,
       memo4_name,
       admin_locked,
       region01,
       region02,
       paid_yn,
       caution
from school_new sn
where (select count(*)
       from school s
       where s.school_name like concat('%', sn.school_name, '%')
         and s.region01 like concat('%', sn.region01, '%')
         and s.region02 like concat('%', sn.region02, '%')) = 0