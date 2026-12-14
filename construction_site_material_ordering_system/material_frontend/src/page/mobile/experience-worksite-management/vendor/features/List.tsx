import { useAtomValue } from 'jotai';
import { useParams } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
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
    <>
      <p className='divider mb-14px' />
      <section className='main_contents_sec'>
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

        <ul className='my_list_wrap uld mb-14px'>
          {getVendor?.list?.length > 0 ? (
            getVendor?.list?.map((item, index) => (
              <li
                className='pointer'
                onClick={() => {
                  if (role === 2 || role === 3) {
                    handleModifyVendorModal(item);
                  }
                }}
              >
                <div className='li_top_contents mb-10px g-10px'>
                  <p className='flex_row_center'>
                    <span>{index + 1}</span>
                    <span>{item.vendorName ? item.vendorName : '-'}</span>
                    <span>{item.ceoName ? item.ceoName : '-'}</span>
                  </p>
                  <p className='flex_row_center'>
                    <span>
                      <b>담당자</b>
                      {item.managers ? item.managers : '-'}
                    </span>
                    <span>
                      {item.managerPhone
                        ? formatPhoneNumber(item.managerPhone)
                        : '-'}
                    </span>
                  </p>
                </div>
                <div className='li_bottom_contents'>
                  <p className='mb-10px'>
                    <span>{item.managerEmail ? item.managerEmail : '-'}</span>
                  </p>
                  <p className='long_text'>
                    {item.description ? item.description : '-'}
                  </p>
                </div>
              </li>
            ))
          ) : (
            <li className='flex_center_center'>
              <p>조회된 데이터가 없습니다.</p>
            </li>
          )}
        </ul>
        {/* <PaginationMain totalCount={getVendor?.totalCount ?? 0} /> */}
      </section>
    </>
  );
};

export default List;
