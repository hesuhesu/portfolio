import { useAtomValue } from 'jotai';
import TotalBtn from '../components/button/TotalBtn';
import { useModal } from '../hooks/useModal';
import { jwtInfo } from '../state';
import MyPageModifyModal from './MyPageModifyModal';
import { formatDisplayDate, formatDisplayDateTime, formatPhoneNumber } from '../utils/format';

const MyPageModal = ({ depth }: { depth: number }) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal, closeModal } = useModal();

  const handleClose = () => closeModal(depth);

  // 비밀번호 변경
  const handleChangePassword = () => {};

  const handleMyPageModifyModal = () => {
    handleModal({
      isOpen: true,
      title: '마이페이지 수정',
      contents: <MyPageModifyModal depth={depth + 1} />,
      depth: depth + 1,
      type: '',
    });
  };

  return (
    <>
      <section className='modal_body'>
        <div className='table_wrap table_border'>
          <table className='my_table col_table'>
            <colgroup>
              <col style={{ width: '100px' }} />
              <col style={{ width: '31.3%' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '31.3%' }} />
            </colgroup>
            <tbody>
              <tr>
                <th>이름</th>
                <td>{jwt?.name ?? '-'}</td>
                <th>아이디</th>
                <td>{jwt?.loginId ?? '-'}</td>
              </tr>
              <tr>
                <th>직책</th>
                <td>{jwt?.position ?? '-'}</td>
                <th>부서</th>
                <td>{jwt?.department ?? '-'}</td>
              </tr>
              <tr>
                <th>입사일</th>
                <td>{formatDisplayDate(jwt?.joinDate)}</td>
                <th>전화번호</th>
                <td>{jwt?.phone ? formatPhoneNumber(jwt.phone) : '-'}</td>
              </tr>
              <tr>
                <th>비밀번호</th>
                <td>****</td>
                <th>최근 접속</th>
                <td className='nowrap'>
                  {formatDisplayDateTime(jwt?.lastLoginTime)}
                </td>
              </tr>
              <tr>
                <th>이메일</th>
                <td colSpan={3}>{jwt?.email ?? '-'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_row_between_center'>
          {/* <TotalBtn
            btnText='비밀번호 변경'
            className='line plr-12px'
            onClick={handleChangePassword}
          /> */}
          <div></div>
          <div className='flex_row_center g-10px'>
            <TotalBtn
              btnText='취소'
              className='lightgrey'
              onClick={handleClose}
            />
            <TotalBtn
              btnText='수정'
              className='grey1'
              onClick={handleMyPageModifyModal}
            />
          </div>
        </div>
      </footer>
    </>
  );
};

export default MyPageModal;
