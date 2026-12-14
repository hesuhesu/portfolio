import { useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import PaginationSub from '../../../../common/components/pagination/PaginationSub';
import { useModal } from '../../../../common/hooks/useModal';
import { useGetManageAuthSalesVendors } from '../../../../hooks/계정관리/useGetManageAuthSalesVendors';
import {
  GetManageAuthSalesFormList,
  GetManageAuthSalesVendorsForm,
} from '../../../../interfaces/계정관리';
const VendorListModal = ({
  depth,
  data,
}: {
  depth: number;
  data: GetManageAuthSalesFormList;
}) => {
  const { resetModal } = useModal();
  const [page, setPage] = useState<number>(1);

  const { data: getManageAuthSalesVendors } = useGetManageAuthSalesVendors({
    sgrp: data?.sgrpCode,
  });

  const handleClose = () => {
    resetModal(depth);
  };

  return (
    <>
      <section className='modal_body'>
        <article className='modal_user_info mb-15px'>
          <div className='u_info_wrap'>
            아이디<span>{data.sgrpCode ? data.sgrpCode : '-'}</span>
          </div>
          <div className='u_info_wrap'>
            이름<span>{data.name ? data.name : '-'}</span>
          </div>
        </article>
        <p className='total mb-10px'>
          검색기록{' '}
          <b className='point'>{getManageAuthSalesVendors?.length ?? 0}</b>건
        </p>

        <table className='my_table web mb-5px'>
          <colgroup>
            <col style={{ width: '32%' }} />
            <col style={{ width: '40%' }} />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>거래처 코드</th>
              <th>거래처명</th>
              <th>담당자</th>
            </tr>
          </thead>
          <tbody>
            {getManageAuthSalesVendors?.length > 0 ? (
              getManageAuthSalesVendors?.map(
                (item: GetManageAuthSalesVendorsForm) => (
                  <tr key={item.code}>
                    <td>{item.code}</td>
                    <td className='t-left'>{item.name}</td>
                    <td>{item.personInChargeName}</td>
                  </tr>
                ),
              )
            ) : (
              <EmptyTr colSpan={3} />
            )}
          </tbody>
        </table>
      </section>
      <footer className='modal_footer'>
        <div className='contents_bottom_wrap'>
          <PaginationSub
            totalCount={0}
            currentPage={page}
            onChangeCallback={(page: number) => setPage(page)}
          />

          <div className='web-bottom_btns_wrap right'>
            <TotalBtn className='color1' btnText='확인' onClick={handleClose} />
          </div>
        </div>
      </footer>
    </>
  );
};

export default VendorListModal;
