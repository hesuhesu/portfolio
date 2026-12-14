import { ToggleButton, ToggleButtonGroup } from 'react-bootstrap';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useEffect, useState } from 'react';
import { GetOwnerMedicineRequestForm } from '../../../../interface/owner-medicine';
import EmptyTr from '../../../../common/components/EmptyTr';
import dayjs from 'dayjs';
import { usePatchOwnerMedicineRequestOid } from '../../../../hooks/owner-medicine/usePatchOwnerMedicineRequestOid';
import { useSetAtom } from 'jotai';
import { showToastAtom } from '../../../../common/state';
import RejectModifyModal from '../mod/RejectModifyModal';
import RejectCreateModal from '../mod/RejectCreateModal';
import UserInformationModal from '../mod/UserInformationModal';

const List = ({
  getOwnerMedicineRequest,
}: {
  getOwnerMedicineRequest: GetOwnerMedicineRequestForm[];
}) => {
  const [rowValues, setRowValues] = useState<Record<number, string>>({});
  const showToast = useSetAtom(showToastAtom);

  const { mutate: patchOwnerMedicineRequestOid } =
    usePatchOwnerMedicineRequestOid();

  useEffect(() => {
    if (!getOwnerMedicineRequest) return;
    const initialRowValues: Record<number, string> = {};
    getOwnerMedicineRequest.forEach((item, index) => {
      initialRowValues[item.oid] = String(item.state);
    });
    setRowValues(initialRowValues);
  }, [getOwnerMedicineRequest]);

  const handleRadioChange = (rowIndex: number, value: string) => {
    setRowValues((prev) => ({
      ...prev,
      [rowIndex]: value,
    }));
  };

  const handleLinkCopy = (item: GetOwnerMedicineRequestForm) => {
    const text = item?.link || '';

    // 1) Clipboard API 지원 시 (최신 브라우저 전용)
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          showToast({
            string: text
              ? `${item.name} 주소가 복사되었습니다.`
              : `링크가 없습니다.`,
            type: text ? 0 : 1,
          });
        })
        .catch(() => {
          fallbackCopyText(text, item.name);
        });
      return;
    }

    // 2) Clipboard API 미지원 → 폴백 실행
    fallbackCopyText(text, item.name);
  };

  /* execCommand / iOS 전용까지 포함한 폴백 */
  const fallbackCopyText = (text: string, name: string) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.readOnly = true;
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';

    document.body.appendChild(textarea);

    // 2-A) iOS Safari 전용 처리
    const isiOS = /ipad|iphone|ipod/i.test(navigator.userAgent);
    if (isiOS) {
      const range = document.createRange();
      range.selectNodeContents(textarea);

      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      textarea.setSelectionRange(0, text.length);
    } else {
      textarea.select();
    }

    try {
      const success = document.execCommand('copy');
      if (success) {
        showToast({
          string: `${name} 주소가 복사되었습니다.`,
          type: 0,
        });
      } else {
        throw new Error();
      }
    } catch {
      showToast({
        string: `복사에 실패했습니다.`,
        type: 1,
      });
    }

    document.body.removeChild(textarea);
  };

  const handleUpdateState = (
    item: GetOwnerMedicineRequestForm,
    state: number,
  ) => {
    if (Number(state) !== 3) {
      patchOwnerMedicineRequestOid({
        oid: item.oid,
        memberOid: item.memberOid,
        company: item.company,
        name: item.name,
        packageUnit: item.packageUnit,
        state: state,
        note: '',
        link: item.link,
      });
    } else {
      setRejectCreateModal(item);
      setRejectState(String(item.state));
    }
  };

  const [rejectCreateModal, setRejectCreateModal] =
    useState<GetOwnerMedicineRequestForm | null>(null);
  const [rejectState, setRejectState] = useState<string>('');
  const [rejectModifyModalOpen, setRejectModifyModalOpen] =
    useState<GetOwnerMedicineRequestForm | null>(null);

  const [userInformationModal, setUserInformationModal] = useState<
    number | null
  >(null);

  return (
    <>
      {userInformationModal && (
        <UserInformationModal
          oid={userInformationModal}
          isOpen={true}
          onClose={() => setUserInformationModal(null)}
        />
      )}
      {rejectCreateModal && (
        <RejectCreateModal
          isOpen={true}
          onClose={(mode) => {
            if (mode === true) {
              // 일단 바뀌지만 다시 원상복구
              setRejectCreateModal(null);
              setRejectState('');
              return;
            }
            setRowValues((prev) => ({
              ...prev,
              [rejectCreateModal?.oid]: rejectState,
            }));
            setRejectCreateModal(null);
            setRejectState('');
          }}
          data={rejectCreateModal}
        />
      )}
      {rejectModifyModalOpen && (
        <RejectModifyModal
          isOpen={true}
          onClose={() => setRejectModifyModalOpen(null)}
          data={rejectModifyModalOpen}
        />
      )}
      <section className='page_contents_wrap'>
        <h3 className='title mb-25px'>
          의약품등록 요청 목록
          <div className='result_count'>
            <span className='point'>
              {getOwnerMedicineRequest?.length ?? 0}
            </span>
            건
          </div>
        </h3>

        <div className='my_table_wrap drug_table2'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '6.08%' }} />
              <col style={{ width: '11.88%' }} />
              <col />
              <col style={{ width: '6.63%' }} />
              <col style={{ width: '12.71%' }} />
              <col style={{ width: '5.52%' }} />
              <col style={{ width: '6.63%' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '220px' }} />
            </colgroup>

            <thead>
              <tr>
                <th>No.</th>
                <th>제조사</th>
                <th>약품명</th>
                <th>포장단위</th>
                <th>요청학교</th>
                <th>요청자</th>
                <th>요청일자</th>
                <th>진행상황</th>
                <th>상세보기</th>
                <th>진행사항</th>
              </tr>
            </thead>

            <tbody>
              {getOwnerMedicineRequest?.length > 0 ? (
                getOwnerMedicineRequest?.map((item, index) => (
                  <tr key={item.oid}>
                    <td>{index + 1}</td>
                    <td>{item.company ? item.company : '-'}</td>
                    <td>{item.name ? item.name : '-'}</td>
                    <td>{item.packageUnit ? item.packageUnit : '-'}</td>
                    <td>{item.schoolName ? item.schoolName : '-'}</td>
                    <td
                      className='pointer'
                      onClick={() => setUserInformationModal(item.memberOid)}
                    >
                      {item.memberName ? item.memberName : '-'}
                    </td>
                    <td>
                      {item.registDt
                        ? dayjs(item.registDt).format('YYYY-MM-DD')
                        : '-'}
                    </td>
                    <td>
                      <span className='flex_center g-3px'>
                        {Number(item.state) === 0
                          ? '접수'
                          : Number(item.state) === 1
                            ? '진행'
                            : Number(item.state) === 2
                              ? '승인'
                              : Number(item.state) === 3
                                ? '반려'
                                : '-'}
                        {Number(item.state) === 3 && (
                          <button
                            className='guide_icon2'
                            onClick={() => setRejectModifyModalOpen(item)}
                          />
                        )}
                      </span>
                    </td>

                    <td>
                      <TotalBtn
                        btnText='링크복사'
                        className='color3 mini_table_btn h-30px w-85px'
                        onClick={() => handleLinkCopy(item)}
                      />
                    </td>

                    <td>
                      <ToggleButtonGroup
                        type='radio'
                        name={`options-${item.oid}`} // 행별로 분리!
                        value={rowValues[item.oid] ?? ''}
                        onChange={(v) => handleRadioChange(item.oid, v)}
                        className='my_table_btns_group'
                      >
                        <ToggleButton
                          id={`tbg-radio-${index}-1`}
                          value='1'
                          variant='outline-primary'
                          onClick={() => handleUpdateState(item, 1)}
                        >
                          진행
                        </ToggleButton>
                        <ToggleButton
                          id={`tbg-radio-${index}-2`}
                          value='2'
                          variant='outline-primary'
                          onClick={() => handleUpdateState(item, 2)}
                        >
                          승인
                        </ToggleButton>
                        <ToggleButton
                          id={`tbg-radio-${index}-3`}
                          value='3'
                          variant='outline-primary'
                          onClick={() => handleUpdateState(item, 3)}
                        >
                          반려
                        </ToggleButton>
                      </ToggleButtonGroup>
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={10} />
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default List;
