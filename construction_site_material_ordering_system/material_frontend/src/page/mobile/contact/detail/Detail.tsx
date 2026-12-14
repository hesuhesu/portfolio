import dayjs from 'dayjs';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { formatPhoneNumber } from '../../../../common/utils/formatPhoneNumber';
import { useDeleteInquiryDelete } from '../../../../hooks/inquiry/useDeleteInquiryDelete';
import { usePostInquiryComplete } from '../../../../hooks/inquiry/usePostInquiryComplete';
import { GetInquiryListForm } from '../../../../interface/inquiry';

const Detail = () => {
  const location = useLocation();

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [data, setData] = useState<GetInquiryListForm>(
    location.state?.data || null,
  );

  const { mutate: postInquiryComplete } = usePostInquiryComplete();
  const { mutate: deleteInquiryDelete } = useDeleteInquiryDelete();

  const handleSuccess = () => {
    postInquiryComplete(data?.inquiryId, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000' && res?.status === 200) {
          setData((prev) =>
            prev ? { ...prev, status: '2' } : (prev as GetInquiryListForm),
          );
          goToNavigation(
            `m/contact/detail/${data?.inquiryId}`,
            { data: { ...data, status: '2' } },
            false,
          );
        }
      },
    });
  };

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      contents: '정말로 삭제하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        deleteInquiryDelete(data?.inquiryId);
      },
    });
  };

  return (
    <>
      <section className='main_contents_sec'>
        {/* <h3 className='title mb-20px mt-5px'>상세정보</h3>
          <div className='table_wrap mb-16px'>
            <table
              className='my_table web_table col_table c-left'
              style={{ minWidth: '100%' }}
            >
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>이름</th>
                  <td>{data?.writerName}</td>
                  <th>상태</th>
                  <td>
                    {data?.status === '1' ? (
                      <span className='status m-0 b'>대기</span>
                    ) : data?.status === '2' ? (
                      <span className='status m-0 c'>완료</span>
                    ) : (
                      ''
                    )}
                  </td>
                </tr>
                <tr>
                  <th>연락처</th>
                  <td>{data?.writerPhoneNumber}</td>
                  <th>등록일자</th>
                  <td>
                    {data?.createdAt
                      ? dayjs(data.createdAt).format('YYYY.MM.DD HH:mm:ss')
                      : ''}
                  </td>
                </tr>
                <tr>
                  <th>이메일</th>
                  <td colSpan={3}>{data?.writerEmail}</td>
                </tr>
                <tr>
                  <th>내용</th>
                  <td colSpan={3}>{data?.content}</td>
                </tr>
              </tbody>
            </table>
          </div> */}
        <h3 className='title'>상세정보</h3>

        <ul className='my_list_wrap uld mb-16px'>
          <li>
            <div className='detail_wrap'>
              <p>이름</p>
              <span>{data?.writerName}</span>
            </div>
          </li>
          <li>
            <div className='detail_wrap'>
              <p>상태</p>
              {data?.status === '1' ? (
                <span className='status m-0 b'>대기</span>
              ) : data?.status === '2' ? (
                <span className='status m-0 c'>완료</span>
              ) : (
                ''
              )}
            </div>
          </li>
          <li>
            <div className='detail_wrap'>
              <p>연락처</p>
              <span>
                {data?.writerPhoneNumber
                  ? formatPhoneNumber(data.writerPhoneNumber)
                  : '-'}
              </span>
            </div>
          </li>
          <li>
            <div className='detail_wrap'>
              <p>등록일자</p>
              <span>
                {data?.createdAt
                  ? dayjs(data.createdAt).format('YYYY.MM.DD HH:mm:ss')
                  : ''}
              </span>
            </div>
          </li>
          <li>
            <div className='detail_wrap'>
              <p>이메일</p>
              <span>{data?.writerEmail}</span>
            </div>
          </li>
          <li>
            <div className='detail_wrap'>
              <p>내용</p>
              <span>{data?.content}</span>
            </div>
          </li>
        </ul>
        <div className='flex_end g-8px'>
          <TotalBtn
            btnText='완료 처리'
            className='color3'
            onClick={handleSuccess}
            disabled={data?.status === '2'}
          />
          <TotalBtn btnText='삭제' className='red' onClick={handleDelete} />
        </div>
      </section>
    </>
  );
};

export default Detail;
