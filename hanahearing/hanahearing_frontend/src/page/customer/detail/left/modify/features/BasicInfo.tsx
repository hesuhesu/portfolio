import { useFormContext } from 'react-hook-form';
import {
  GetCustomerChargeFranchiseIdFormItem,
  GetCustomerCustomerIdForm,
  PostCustomerCustomerIdApiForm,
} from '../interface';
import { ChangeEvent, useEffect, useRef, useState } from 'react';

import { useModal } from '../../../../../../common/hooks/useModal';
import SingleDatepicker from '../../../../../../common/component/datepicker/SingleDatepicker';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../../../../common/state';
import AddChargeUserModal from '../../../../../../common/component/modal/common/AddChargeUserModal';
import ReferralSourceSelect from '../../../../features/ReferralSourceSelect';
import InputRadioUc from '../../../../../../common/component/fields/radio/InputRadioUc';

const referralSourceSelectOption = [
  { value: '네이버', label: '네이버' },
  { value: '다음', label: '다음' },
  { value: '유튜브', label: '유튜브' },
  { value: '구글검색', label: '구글검색' },
  { value: '메타', label: '메타' },
  { value: '간판', label: '간판' },
  { value: '지인 소개', label: '지인 소개' },
  { value: '본사 리퍼럴', label: '본사 리퍼럴' },
  { value: '기타', label: '기타' },
];
const referralSourceDetailSelectOption1 = [
  { value: '블로그', label: '블로그' },
  { value: '지도', label: '지도' },
  { value: '검색광고', label: '검색광고' },
  { value: '카페', label: '카페' },
  { value: '단순검색', label: '단순검색' },
];
const referralSourceDetailSelectOption2 = [
  { value: '페이스북', label: '페이스북' },
  { value: '인스타', label: '인스타' },
];
const referralSourceDetailSelectOption3 = [
  { value: '착용자 소개', label: '착용자 소개' },
  { value: '기타 소개', label: '기타 소개' },
];

const BasicInfo = ({
  getCustomerCustomerId,
}: {
  getCustomerCustomerId: GetCustomerCustomerIdForm;
}) => {
  const [
    latestSelectReferralSourceSelectOption,
    setLatestSelectReferralSourceSelectOption,
  ] = useState<string>('');
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { handleModal } = useModal();
  const [selectChargeUser, setSelectChargeUser] =
    useState<GetCustomerChargeFranchiseIdFormItem | null>(null);
  const { register, setValue, watch, control, reset } =
    useFormContext<PostCustomerCustomerIdApiForm>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const profilePhoto = watch('profilePhoto');

  useEffect(() => {
    if (selectChargeUser) {
      setValue('chargeUserId', selectChargeUser?.userId);
      setValue('chargeUserName', selectChargeUser?.name || '');
    }
  }, [selectChargeUser]);

  useEffect(() => {
    setLatestSelectReferralSourceSelectOption(watch('referralSource'));
  }, [watch('referralSource')]);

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

  const defaultImage =
    watch('gender') === '1'
      ? `${process.env.PUBLIC_URL}/assets/icons/icon_male.svg`
      : watch('gender') === '2'
        ? `${process.env.PUBLIC_URL}/assets/icons/icon_female.png`
        : `${process.env.PUBLIC_URL}/assets/icons/customer_pic.png`;

  return (
    <div className="card-body">
      <h3 className="card_heading mb-20px">기본정보</h3>

      <table className="table table-bordered my_table mw-unset mb-20px">
        <colgroup>
          <col style={{ width: '140px' }} />
          <col />
        </colgroup>
        <tbody>
          <tr className="h-110px">
            <th>고객정보</th>
            <td>
              <div className="custinq_pic" style={{ height: '80px' }}>
                {/* <div className="male"></div>
                                <div className="female"></div> */}
                <div
                  className="default"
                  style={{
                    position: 'relative',
                    width: '80px',
                    height: '80px',
                    flexShrink: 0,
                    backgroundImage: profilePhoto
                      ? `url(${profilePhoto instanceof Blob ? URL.createObjectURL(profilePhoto) : profilePhoto})`
                      : `url(${defaultImage})`,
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
                <div
                  className="pt-0"
                  style={{
                    lineHeight: 1.2,
                    flex: 1,
                    alignSelf: 'stretch',
                    justifyContent: 'space-between',
                    paddingTop: 0,
                  }}
                >
                  <label className="text-muted" style={{ fontSize: '13px' }}>
                    별칭
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    style={{ fontSize: '13px', maxWidth: '220px' }}
                    {...register('alias')}
                  />
                  <div
                    className="form-check ps-0 px-5px mb-0"
                    style={{ fontSize: '13px' }}
                  >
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
            <th>이름</th>
            <td>
              <input
                type="text"
                className="form-control"
                {...register('name')}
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
              <div className="d-flex gap-18px">
                <InputRadioUc
                  control={control}
                  name={'gender'}
                  options={[
                    {
                      id: 'genderRadio1',
                      value: '1',
                      label: '남',
                      checked: watch('gender') == '1',
                    },
                    {
                      id: 'genderRadio2',
                      value: '2',
                      label: '여',
                      checked: watch('gender') == '2',
                    },
                  ]}
                />
              </div>
              {/*<select className="form-select" {...register('gender')}>*/}
              {/*  <option value="0">선택</option>*/}
              {/*  <option value="1">남</option>*/}
              {/*  <option value="2">여</option>*/}
              {/*</select>*/}
            </td>
          </tr>
          <tr>
            <th>장애정도</th>
            <td>
              <select className="form-select" {...register('disability')}>
                <option value="0">없음</option>
                <option value="1">경증</option>
                <option value="2">중증</option>
              </select>
            </td>
          </tr>
          <tr>
            <th>가입경로</th>
            <td className="p-4px px-10px">
              <div className="d-flex">
                <ReferralSourceSelect
                  control={control}
                  setValue={setValue}
                  name={'referralSource'}
                  watchValue={watch('referralSource')}
                  options={referralSourceSelectOption}
                  onValueChange={(value, selected) => {
                    setValue('referralSourceDetail', '');
                  }}
                />
                <ReferralSourceSelect
                  width={107}
                  control={control}
                  setValue={setValue}
                  name={'referralSourceDetail'}
                  watchValue={watch('referralSourceDetail')}
                  options={
                    ['네이버', '다음'].includes(
                      latestSelectReferralSourceSelectOption,
                    )
                      ? referralSourceDetailSelectOption1
                      : latestSelectReferralSourceSelectOption === '메타'
                        ? referralSourceDetailSelectOption2
                        : latestSelectReferralSourceSelectOption === '지인 소개'
                          ? referralSourceDetailSelectOption3
                          : []
                  }
                />
              </div>
            </td>
          </tr>
          <tr>
            <th>담당자</th>
            <td>
              <div className="d-flex gap-5px">
                <input
                  type="text"
                  className="form-control"
                  {...register('chargeUserName')}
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
              {getCustomerCustomerId?.customerTermsAgreement === null ? (
                <button
                  className="btn btn-primary color-3 w-130px btn_sm"
                  disabled
                >
                  개인정보 동의하기
                </button>
              ) : (
                '[' +
                (getCustomerCustomerId?.customerTermsAgreement?.agreeType ===
                '1'
                  ? '오프라인 서명'
                  : getCustomerCustomerId?.customerTermsAgreement?.agreeType ===
                      '2'
                    ? '문자 링크 동의'
                    : getCustomerCustomerId?.customerTermsAgreement
                        ?.agreeType) +
                '] ' +
                dayjs(
                  getCustomerCustomerId?.customerTermsAgreement?.agreedAt,
                ).format('YYYY-MM-DD')
              )}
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
  );
};

export default BasicInfo;
