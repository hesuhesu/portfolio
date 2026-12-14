import { useEffect, useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { PostSmsTemplatesListFranchiseIdApiForm } from '../../interface/index';
import CreateModalBody from '../../mod/CreateModalBody';
import DetailModalBody from '../../mod/DetailModalBody';
import { useDeleteSmsTemplatesFranchiseId } from '../hooks/useDeleteSmsTemplatesFranchiseId';

interface List {
  smsTemplatesId: number;
  smsType: string;
  content: string;
  title: string;
}

const SmsSavedSentenceList = ({
  searchParams,
  postSmsTemplatesListFranchiseId,
}: {
  searchParams: PostSmsTemplatesListFranchiseIdApiForm;
  postSmsTemplatesListFranchiseId: List[];
}) => {
  const { handleModal } = useModal();
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const { mutate: deleteSmsTemplatesFranchiseId } =
    useDeleteSmsTemplatesFranchiseId();

  const handleSetup = (item: List) => {
    handleModal({
      isOpen: true,
      title: '문구 관리',
      modalSize: 'md',
      className: 'my_modal',
      contents: (
        <DetailModalBody franchiseId={searchParams?.franchiseId} data={item} />
      ),
      type: '',
    });
  };

  useEffect(() => {
    setCheckedItems([]);
  }, [postSmsTemplatesListFranchiseId]);

  const handleDelete = () => {
    if (checkedItems?.length === 0) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '삭제할 문구가 선택되지 않았습니다.',
        type: 'error',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '문구 삭제',
      contents: '정말 저장된 문구를 삭제하시겠습니까?',
      type: 'warning',
      callback: () => {
        if (searchParams?.franchiseId == null) {
          handleModal({
            isOpen: true,
            title: '오류',
            contents: '가맹점 정보가 없습니다.',
            type: 'error',
          });
          return;
        }
        deleteSmsTemplatesFranchiseId({
          franchiseId: searchParams.franchiseId,
          smsTemplatesIds: checkedItems,
        });
      },
    });
  };

  const handleRegister = () => {
    handleModal({
      isOpen: true,
      title: '문구 등록',
      modalSize: 'md',
      className: 'my_modal',
      contents: (
        <CreateModalBody
          franchiseId={searchParams?.franchiseId}
          smsType={searchParams?.smsType}
        />
      ),
      type: '',
    });
  };

  const handleCheckboxChange = (id: number, isChecked: boolean) => {
    setCheckedItems((prev) => {
      if (isChecked) {
        // 추가
        return [...prev, id];
      } else {
        // 제거
        return prev.filter((itemId) => itemId !== id);
      }
    });
  };

  return (
    <>
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">자동문자 저장문구 목록</h3>
          <div className="table_stats">
            검색 결과 <span>{postSmsTemplatesListFranchiseId?.length}</span>건
          </div>

          <div className="sms_boxes_wrapper">
            {postSmsTemplatesListFranchiseId?.map((item) => (
              <div
                className="sms_box_outer pointer"
                onClick={() =>
                  handleCheckboxChange(
                    item.smsTemplatesId,
                    !checkedItems.includes(item.smsTemplatesId),
                  )
                }
              >
                <div className="sms_box_header">
                  <div className="sms_box_title">{item.title}</div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      gap: '20px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                      onClick={(e) => e.stopPropagation()} // 체크박스 클릭 시 상위 박스 클릭 막음
                    >
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={checkedItems.includes(item.smsTemplatesId)}
                        id={String(item.smsTemplatesId)}
                        onChange={(e) =>
                          handleCheckboxChange(
                            item.smsTemplatesId,
                            e.target.checked,
                          )
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor={String(item.smsTemplatesId)}
                      >
                        선택
                      </label>
                    </div>
                    <button
                      className="btn btn-default p-0"
                      onClick={(e) => {
                        e.stopPropagation(); // 버튼 클릭 시 sms_box_outer onClick 방지
                        handleSetup(item);
                      }}
                    >
                      <img
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/sms_box_btn.png'
                        }
                        alt=""
                      />
                    </button>
                  </div>
                </div>

                <div className="sms_box_body">
                  <div className="sms_box_content">{item.content}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="row mt-25px">
            <div className="col-4"></div>
            <div className="col-4"></div>
            <div className="col-4 d-flex align-items-center justify-content-end">
              {postSmsTemplatesListFranchiseId?.length > 0 && (
                <button
                  className="btn btn-danger color-1 w-90px mt-20px btn_md"
                  onClick={handleDelete}
                >
                  문구 삭제
                </button>
              )}
              <button
                className="btn btn-primary color-2 w-90px mt-20px ms-5px btn_md"
                onClick={handleRegister}
              >
                문구 등록
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SmsSavedSentenceList;
