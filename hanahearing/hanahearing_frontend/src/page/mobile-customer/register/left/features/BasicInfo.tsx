import { useFormContext } from 'react-hook-form';
import {
  GetCustomerChargeFranchiseIdFormItem,
  PostCustomerApiForm,
} from '../interface';
import SingleDatepicker from '../../../../../common/component/datepicker/SingleDatepicker';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { useModal } from '../../../../../common/hooks/useModal';
import { franchiseIdAtom } from '../../../../../common/state';
import { useAtomValue } from 'jotai';
import AddChargeUserModal from '../../../../../common/component/modal/common/AddChargeUserModal';

const BasicInfo = () => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { handleModal } = useModal();
  const [selectChargeUser, setSelectChargeUser] =
    useState<GetCustomerChargeFranchiseIdFormItem | null>(null);
  const { register, setValue, watch } = useFormContext<PostCustomerApiForm>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const profilePhoto = watch('profilePhoto');

  useEffect(() => {
    if (selectChargeUser) {
      setValue('chargeUserId', selectChargeUser?.userId);
    }
  }, [selectChargeUser]);

  useEffect(() => {
    console.log('franchiseId changed:', franchiseId);
    setSelectChargeUser(null);
    setValue('chargeUserId', null);
  }, [franchiseId]);

  const handleUploadImage = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // 파일 객체를 저장 (폼 타입에 맞게)
        setValue('profilePhoto', file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddChargeUserModal = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: (
        <AddChargeUserModal
          franchiseId={franchiseId}
          select={setSelectChargeUser}
          depth={1}
        />
      ),
      type: '',
      depth: 1,
    });
  };

  return (
    <>
      <div className="card-body">
        <h3 className="card_heading mb-20px">기본정보</h3>

        <table className="table table-bordered my_table mw-unset mb-20px">
          <colgroup>
            <col style={{ width: '140px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr className="h-85px">
              <th>고객정보</th>
              <td>
                <div className="custinq_pic">
                  {/* <div className="male"></div>
                                <div className="female"></div> */}
                  <div
                    className="default"
                    style={{
                      position: 'relative',
                      backgroundImage: `url(${
                        profilePhoto instanceof Blob
                          ? URL.createObjectURL(profilePhoto)
                          : watch('gender') === '1'
                            ? `${process.env.PUBLIC_URL}/assets/icons/icon_male.svg`
                            : watch('gender') === '2'
                              ? `${process.env.PUBLIC_URL}/assets/icons/icon_female.png`
                              : `${process.env.PUBLIC_URL}/assets/icons/customer_pic.png`
                      })`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'center center',
                      backgroundSize: 'cover',
                      objectFit: 'cover',
                    }}
                  >
                    {profilePhoto && (
                      <img
                        className="m-0 pointer"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_send2.png'
                        }
                        alt=""
                        onClick={(e) => {
                          e.stopPropagation();
                          setValue('profilePhoto', null);
                        }}
                        style={{
                          position: 'absolute',
                          top: '5px',
                          right: '5px',
                          width: '14px',
                          height: '14px',
                        }}
                      />
                    )}
                    <button className="btn btn-default p-0" type="button">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon_edit_pic.png'
                        }
                        alt="profile"
                        onClick={handleUploadImage}
                      />
                    </button>
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      ref={fileInputRef}
                      onChange={handleFileChange}
                    />
                  </div>
                  <div className="pt-0">
                    <div className="mb-10px">
                      <input
                        type="text"
                        className="form-control"
                        {...register('name')}
                      />
                    </div>
                    <div className="form-check px-5px">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexRadioCheckDefault1"
                        {...register('isActive')}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexRadioCheckDefault1"
                      >
                        활성
                      </label>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <th>별칭</th>
              <td>
                <input
                  type="text"
                  className="form-control"
                  {...register('alias')}
                />
              </td>
            </tr>
            <tr>
              <th>구분</th>
              <td>
                <select className="form-select" {...register('customerType')}>
                  <option value="1">구매</option>
                  <option value="2">미구매</option>
                  <option value="3">T 착용</option>
                </select>
              </td>
            </tr>
            <tr>
              <th>생년월일</th>
              <td>
                <SingleDatepicker
                  className="form-control"
                  format={'date'}
                  value={watch('birth')}
                  onChange={(date: string) => setValue('birth', date)}
                />
                {/* <input
                  type="text"
                  className="form-control"
                  {...register('birth')}
                /> */}
              </td>
            </tr>
            <tr>
              <th>성별</th>
              <td>
                <select className="form-select" {...register('gender')}>
                  <option value="0">선택</option>
                  <option value="1">남</option>
                  <option value="2">여</option>
                </select>
              </td>
            </tr>
            <tr>
              <th>장애정도</th>
              <td>
                <select className="form-select" {...register('disability')}>
                  <option value={0}>없음</option>
                  <option value={1}>경도</option>
                  <option value={2}>중도</option>
                </select>
              </td>
            </tr>
            <tr>
              <th>담당자</th>
              <td>
                <div className="d-flex gap-5px">
                  <input
                    type="text"
                    className="form-control"
                    value={selectChargeUser?.name}
                    disabled
                  />
                  <button
                    className="btn btn-light color-3 w-54px btn_sm"
                    onClick={handleAddChargeUserModal}
                  >
                    추가
                  </button>
                </div>
              </td>
            </tr>
            <tr>
              <th>정보동의</th>
              <td>
                <button
                  className="btn btn-primary color-3 w-130px btn_sm"
                  disabled
                >
                  개인정보 동의하기
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <button
          className="btn btn_md btn-outline-primary w-212px m-auto"
          disabled
        >
          보조기기 급여 청구 서류
        </button>
      </div>
    </>
  );
};

export default BasicInfo;
