import { useAtomValue } from 'jotai';
import { useParams } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/EmptyTr';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import ExperienceAddVendorModal from '../mod/ExperienceAddVendorModal';
import ExperienceModifyVendorModal from '../mod/ExperienceModifyVendorModal';
import { siteInfo } from '../../../../../common/state';
import { formatPhoneNumber } from '../../../../../common/utils/formatPhoneNumber';
import {
  GetVendorForm,
  GetVendorFormList,
} from '../../../../../interface/vendor';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

const List = ({ getVendor }: { getVendor: GetVendorForm }) => {
  const { id } = useParams<{ id: string }>();

  const site = useAtomValue(siteInfo);
  const { role } = useRole();

  const { handleModal } = useModal();

  const handleAddVendorModal = () => {
    handleModal({
      isOpen: true,
      title: '거래처 추가',
      className: 'm_md',
      contents: <ExperienceAddVendorModal siteId={Number(id)} />,
      type: '',
    });
  };

  const handleModifyVendorModal = (item: GetVendorFormList) => {
    handleModal({
      isOpen: true,
      title: '거래처 수정',
      className: 'm_md',
      contents: <ExperienceModifyVendorModal item={item} />,
      type: '',
    });
  };

  return (
    <section className='main_contents'>
      <div className='flex_row_between_center mb-14px'>
        <h3 className='title'>
          거래처 목록
          <span className='point'>{formatNumberComma(getVendor?.totalCount ?? 0)}</span>건
        </h3>
        {(role === 2 || role === 3) && (
          <TotalBtn
            btnText='거래처 추가'
            className='color3'
            onClick={handleAddVendorModal}
          />
        )}
      </div>
      <div className='table_wrap mb-16px'>
        <table className='my_table web_table' style={{ minWidth: '1690px' }}>
          <colgroup>
            <col style={{ width: '70px' }} />
            <col style={{ width: '260px' }} />
            <col style={{ width: '200px' }} />
            <col style={{ width: '200px' }} />
            <col style={{ width: '260px' }} />
            <col style={{ width: '300px' }} />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>No.</th>
              <th>거래처명</th>
              <th>대표자</th>
              <th>담당자명</th>
              <th>담당 연락처</th>
              <th>담당 이메일</th>
              <th>비고</th>
            </tr>
          </thead>
          <tbody>
            {getVendor?.list?.length > 0 ? (
              getVendor?.list?.map((item, index) => (
                <tr
                  className='pointer'
                  onClick={() => {
                    if (role === 2 || role === 3) {
                      handleModifyVendorModal(item);
                    }
                  }}
                >
                  <td>{index + 1}</td>
                  <td>{item.vendorName ? item.vendorName : '-'}</td>
                  <td>{item.ceoName ? item.ceoName : '-'}</td>
                  <td>{item.managers ? item.managers : '-'}</td>
                  <td>
                    {item.managerPhone
                      ? formatPhoneNumber(item.managerPhone)
                      : '-'}
                  </td>
                  <td>{item.managerEmail ? item.managerEmail : '-'}</td>
                  <td className='t-left'>
                    {item.description ? item.description : '-'}
                  </td>
                </tr>
              ))
            ) : (
              <EmptyTr colSpan={7} />
            )}
          </tbody>
        </table>
      </div>
      {/* <PaginationMain totalCount={getVendor?.totalCount ?? 0} /> */}
    </section>
  );
};

export default List;
