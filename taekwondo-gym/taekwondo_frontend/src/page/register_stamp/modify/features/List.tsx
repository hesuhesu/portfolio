import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Popover from 'react-bootstrap/Popover';
import { useFormContext } from 'react-hook-form';
import { PostV1GymCreateApiForm, PostV1GymSelectForm, PostV1GymUpdateApiForm } from '../../../../interface/stamp_admin_management';
// import { useGoogleAddressSearch } from '../../../../common/hooks/useGoogleAddressSearch';
import { useEffect, useRef, useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import OutModal from '../../mod/OutModal';
import { gymInfo, showToastAtom } from '../../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import { usePostOpenApiStatus } from '../../../../hooks/open_api/usePostOpenApiStatus';
import PreviewImage from '../../modify/features/PreviewImage';
import { useGetV1GymPdfTemplate } from '../../../../hooks/stamp_admin_management/useGetGymPdfTemplate';
import PreviewImageUpload from './PreviewImageUpload';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';


declare global {
  interface Window {
    daum: any;
  }
}

const url = import.meta.env.VITE_URL_PATH;



const List = ({
  onSubmit,
  error,
  setError,
  passBizReg,
  setPassBizReg,
  postV1GymSelect
}: {
  onSubmit: (data: PostV1GymUpdateApiForm) => void;
  error: boolean;
  setError: (error: boolean) => void;
  passBizReg: boolean;
  setPassBizReg: (passBizReg: boolean) => void;
  postV1GymSelect: any;
}) => {

  const { t } = useTranslation();

  const gym = useAtomValue(gymInfo);
  const showToast = useSetAtom(showToastAtom);
  const { handleModal } = useModal();
  const { register, setValue, getValues, handleSubmit, watch } =
    useFormContext<PostV1GymUpdateApiForm>();
  const { data: getGymPdfTemplate } = useGetV1GymPdfTemplate(gym?.gymId ?? null);
  const { mutate: postOpenApiStatus } = usePostOpenApiStatus();

  const inputRef = useRef<HTMLInputElement>(null);
  const sealFileRef = useRef<HTMLInputElement>(null);
  const logoFileRef = useRef<HTMLInputElement>(null);
  const bizRegFileRef = useRef<HTMLInputElement>(null);

  const popover = (
  <Popover id="my_popover">
    <Popover.Body>
      {t('businessNumberAuthError1')}<br />
      {t('businessNumberAuthError2')}<br />
    </Popover.Body>
  </Popover>
);

  // 사업자등록번호가 유호하지 않습니다.
  // 다음 필수 항목이 누락되어 있습니다. [누락된 명, 누락된 명, ...] 정보를 등록한 후 저장해 주세요.\n 당장 등록을 원하지 않으실 경우, 임시 저장해 주세요.

  // const { addressResult } = useGoogleAddressSearch({ inputRef });

  const gymBizRegFile = watch("gym_biz_reg_img_file");
  const gymSealFile = watch("gym_seal_img_file");
  const gymLogoFile = watch("gym_logo_img_file");

  const gymAddr = watch('gym_addr');

  const inputValue = watch('gym_master_dan_no');
  const phoneValue = watch('gym_tel_no');

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    const trySetFiles = async () => {

      if (getGymPdfTemplate instanceof Blob) {
        const objectUrl = URL.createObjectURL(getGymPdfTemplate);
        setPreviewUrl(objectUrl);
        // Convert Blob to File before setting
        const file = new File([getGymPdfTemplate], "template.pdf", { type: getGymPdfTemplate.type || "application/pdf" });
        console.log("File created:", file);
        setValue('gym_pdf_bg_file', file);
        return () => {
          URL.revokeObjectURL(objectUrl); // 메모리 누수 방지
        };
      } else {
        setPreviewUrl(null); // 오류 대응
      }
    }
    trySetFiles();
  }, [getGymPdfTemplate]);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleDaumPostcode = () => {
    new window.daum.Postcode({
      oncomplete: function (data: any) {
        const { zonecode, address, sido, sigungu } = data;

        setValue('gym_zip_code', zonecode);  // 우편번호
        setValue('gym_cty', sido);           // 시도
        setValue('gym_ctpv', sigungu);       // 시군구
        setValue('gym_addr', address);       // 기본주소
      },
      onclose: function () {
        inputRef.current?.blur(); // 포커스 강제 해제
      }
    }).open();
  };

  // useEffect(() => {
  //   if (addressResult.gym_addr) {
  //     setValue('gym_ctpv', addressResult.gym_ctpv);
  //     setValue('gym_cty', addressResult.gym_cty);
  //     setValue('gym_addr', addressResult.gym_addr);
  //     setValue('gym_zip_code', addressResult.gym_zip_code);
  //   }
  // }, [addressResult, setValue]);

  const handleAuth = () => {
    if (passBizReg) {
      setPassBizReg(false);
      setValue('gym_biz_reg', '');
      return;
    }

    if (getValues('gym_biz_reg').trim() === '') {
      showToast({
        string: t('enterBusinessNumber'),
        type: 1, // 0: success, 1: error
      });
      return;
    }
    else if (!/^\d{3}-\d{2}-\d{5}$/.test(getValues('gym_biz_reg').trim())) {
      showToast({
        string: t('invalidBusinessNumberFormat'),
        type: 1, // 0: success, 1: error
      });
      return;
    }

    postOpenApiStatus(getValues('gym_biz_reg'), {
      onSuccess: (res) => {
        if (res?.data?.status_code === 'OK') {
          if (res?.data?.data?.[0]?.tax_type === '국세청에 등록되지 않은 사업자등록번호입니다.') {
            showToast({
              string: t('invalidBusinessNumber'),
              type: 1, // 0: success, 1: error
            });
            setError(true);
            setPassBizReg(false);
            return;
          }
          showToast({
            // string: `사업자 등록번호가 인증되었습니다. ${res?.data?.data?.[0]?.tax_type}`,
            string: t('businessNumberVerified'),
            type: 0, // 0: success, 1: error
          });
          setError(false);
          setPassBizReg(true);
          return;
        }
        setError(true);
        setPassBizReg(false);
        showToast({
          string: t('businessCheckFailed'),
          type: 1, // 0: success, 1: error
        });
      }, onError: () => {
        setError(true);
        setPassBizReg(false);
        showToast({
          string: t('businessCheckFailed'),
          type: 1, // 0: success, 1: error
        });
      }
    });
  }

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: 'gym_biz_reg_img_file' | 'gym_seal_img_file' | 'gym_logo_img_file' | 'gym_pdf_bg_file'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (fieldName === 'gym_pdf_bg_file') { // 사업자등록증 업로드
      if (file.type !== 'application/pdf' && !file.type.startsWith('image/')) {
        showToast({
          string: t('uploadFileFormats'),
          type: 1,
        });
        return;
      }
    }
    else { // 로고, 직인 파일 업로드  
      if (!file.type.startsWith('image/')) {
        showToast({
          string: t('uploadPngNoBg'),
          type: 1,
        });
        return;
      }
    }

    const invalidNameRegex = /[^a-zA-Z0-9가-힣 .-]/g; // 공백( ), 마침표(.), 하이픈(-), 한글까지 허용

    if (invalidNameRegex.test(file.name)) {
      showToast({
        string: t('invalidFileName'),
        type: 1,
      });
      return;
    }
    setValue(fieldName, file);
  };

  const formatBizRegNumber = (value: string): string => {
    const numbersOnly = value.replace(/\D/g, ''); // 숫자만 남김
    const part1 = numbersOnly.slice(0, 3);
    const part2 = numbersOnly.slice(3, 5);
    const part3 = numbersOnly.slice(5, 10);

    if (numbersOnly.length <= 3) return part1;
    if (numbersOnly.length <= 5) return `${part1}-${part2}`;
    return `${part1}-${part2}-${part3}`;
  };
  const handleBizRegInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatBizRegNumber(e.target.value);
    setValue('gym_biz_reg', formatted);
  };

  return (
    <>
      <div className="content_wrapper_middle my_stamp_register" style={{ padding: '40px 45px' }}>
        <div className="frm1_outer">
          <div className="w-50">
            <div className="row">
              {/* 도장 명 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">{t('gymName')}</label>
                  <input type="text" className="form-control" placeholder={t('enterGymName')} {...register('gym_name')} />
                </div>
              </div>

              {/* 사업자등록증 사본 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">{t('businessLicenseCopy')}</label>
                  <div className="input-group" onClick={() => bizRegFileRef.current?.click()}>
                    <input
                      type="file"
                      ref={bizRegFileRef}
                      style={{ display: 'none' }}
                      accept=".png,.jpg,.pdf"
                      onChange={(e) => handleFileUpload(e, 'gym_biz_reg_img_file')}
                      disabled={postV1GymSelect?.data?.info?.gym_srvc_stts !== 'A' && postV1GymSelect?.data?.info?.gym_srvc_stts !== 'D'}
                    // onChange={(e) => handleFileUpload(e, 'gym_pdf_bg_file')} 
                    />
                    <input
                      className="pointer form-control border-end-0"
                      placeholder={t('uploadCopy')}
                      value={gymBizRegFile?.name || ""}
                      style={{ borderRadius: '6px 0 0 6px' }}
                      disabled={postV1GymSelect?.data?.info?.gym_srvc_stts !== 'A' && postV1GymSelect?.data?.info?.gym_srvc_stts !== 'D'}
                      readOnly
                    />
                    <span
                      className="input-group-text browse_files"
                      role="button"
                      style={{ backgroundColor: postV1GymSelect?.data?.info?.gym_srvc_stts === 'A' || postV1GymSelect?.data?.info?.gym_srvc_stts === 'D' ? '#fff' : '#f0f0f0' }}
                    >
                      &nbsp;
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="row mt-25px">
              {/* 사업자 등록 번호 */}
              <div className="col-6">
                <div className="frm_row">
                  <div className="flex-center-between">
                    <label className="form-label required">{t('businessNumber')}</label>
                    <OverlayTrigger trigger="click" placement="bottom" overlay={popover} rootClose>
                      <div className="q_tooltip_info" role="button" style={{ paddingBottom: '20px', paddingTop: '10px' }}>
                        <img src={`${url}/assets/icons/icon_q_tooltip.png`} alt="" />
                        {t('onAuthError')}
                      </div>
                    </OverlayTrigger>
                  </div>
                  <div className="inputgroup">
                    <input type="text" className={`form-control ${error ? 'error' : ''}`} placeholder={t('enterBusinessNumber2')} {...register('gym_biz_reg')} onChange={handleBizRegInput} disabled={passBizReg} />
                    {!passBizReg ? <button className="btn btn-secondary h-46px color2" onClick={handleAuth} disabled={postV1GymSelect?.data?.info?.gym_srvc_stts !== 'A' && postV1GymSelect?.data?.info?.gym_srvc_stts !== 'D'}>Verify</button> : <button className="btn btn-secondary h-46px color2" onClick={handleAuth} disabled={postV1GymSelect?.data?.info?.gym_srvc_stts !== 'A' && postV1GymSelect?.data?.info?.gym_srvc_stts !== 'D'}>{t('resignModify')}</button>}
                  </div>
                </div>
              </div>
              {/* 대표 지도자 명 */}
              <div className="col-6">
                <div className="frm_row">
                  <div className="flex-center-between">
                    <label className="form-label required" style={{ paddingTop: '10px', paddingBottom: '3px' }}>{t('superMasterName')}</label>
                  </div>
                  <input type="text" className="form-control" placeholder={t('firstNamePlaceholder')} {...register('gym_master_name')} />
                </div>
              </div>
            </div>

            <div className="row mt-25px">
              {/* 단 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">{t('superMasterDan')}</label>
                  <select className="form-select formSelectField" {...register('gym_master_dan')}>
                    {[4, 5, 6, 7, 8, 9].map((val) => (
                      <option key={val} value={val}>{val}{t('dan')}</option>
                    ))}
                  </select>
                </div>
              </div>
              {/* 단 번호 & 전화번호 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">{t('superMasterDanNo')}</label>
                  <div className="input-group">
                    <span className="input-group-text w-46px bg_fff px-10px fw-700 my_input_span">No.</span>
                    <input
                      {...register('gym_master_dan_no')}
                      type="text"
                      inputMode="numeric"
                      className="form-control border-start-0 ps-0"
                      maxLength={8}
                      value={inputValue}
                      onChange={(e) => {
                        const numericValue = e.target.value.replace(/\D/g, '');
                        setValue('gym_master_dan_no', numericValue.slice(0, 8));
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="row mt-25px">
              {/** 도장 전화번호 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">{t('gymTelNo')}</label>
                  <input
                    className="form-control"
                    {...register('gym_tel_no')}
                    type="text"
                    inputMode="numeric"
                    maxLength={12}
                    value={phoneValue}
                    onChange={(e) => {
                      const numbersOnly = e.target.value.replace(/\D/g, '');
                      setValue('gym_tel_no', numbersOnly.slice(0, 12));
                    }}
                    placeholder={t('numberPattern')}
                  />
                </div>
              </div>
              {/** 최초 승급일 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">{t('firstPromotionDate')}</label>
                  <div className="inputWithIcon">
                    <input
                      type="date"
                      className="form-control inputField"
                      value={dayjs(postV1GymSelect?.data?.info?.reg_dt).format('YYYY-MM-DD') || ''}
                      disabled
                    />
                  </div>
                </div>
              </div>
            </div>


            {/* 주소 */}
            <div className="row mt-25px">
              <div className="col-12">
                <div className="frm_row">
                  <label className="form-label required">{t('gymAddress')}</label>
                  <div className="input-group" onClick={handleDaumPostcode}>
                    <input
                      placeholder={t('findAddress')}
                      className="form-control border-end-0"
                      readOnly
                      value={watch('gym_addr')}
                      {...register('gym_addr')}
                    />
                    <span
                      className="input-group-text w-46px bg_fff"
                      role="button"
                    >
                      <img src={`${url}/assets/icons/icon_search.png`} alt="주소 검색" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 상세 주소 */}
            <div className="row mt-25px">
              <div className="col-12">
                <div className="frm_row">
                  <label className="form-label">{t('detailAddress')}</label>
                  <input type="text" className="form-control input_search" placeholder={t('enterDetailAddress')} {...register('gym_daddr')} />
                </div>
              </div>
            </div>

            {/* 도장 소개 */}
            <div className="row mt-25px">
              <div className="col-12">
                <div className="frm_row">
                  <label className="form-label">{t('gymIntro')}</label>
                  <input type="text" className="form-control input_search" placeholder={t('enterIntro')} {...register('gym_info')} />
                </div>
              </div>
            </div>
          </div>

          {/* 오른쪽 영역: 직인, 로고, 미리보기 */}
          <div className="w-50">
            <div className="row">
              {/* 도장 직인 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">{t('gymSeal')}</label>
                  <div className="input-group" onClick={() => sealFileRef.current?.click()}>
                    <input
                      type="file"
                      ref={sealFileRef}
                      style={{ display: 'none' }}
                      accept=".png,.jpg"
                      onChange={(e) => handleFileUpload(e, 'gym_seal_img_file')}
                    />
                    <input
                      value={gymSealFile?.name || ""}
                      placeholder={t('insertPng')}
                      className="pointer form-control border-end-0"
                      style={{ borderRadius: '6px 0 0 6px' }}
                      readOnly
                    />
                    <span className="input-group-text browse_files" role="button">
                      &nbsp;
                    </span>
                  </div>
                </div>
              </div>

              {/* 도장 로고 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">{t('gymLogo')}</label>
                  <div className="input-group" onClick={() => logoFileRef.current?.click()}>
                    <input
                      type="file"
                      ref={logoFileRef}
                      style={{ display: 'none' }}
                      accept=".png,.jpg"
                      onChange={(e) => { handleFileUpload(e, 'gym_logo_img_file') }}
                    />
                    <input
                      value={gymLogoFile?.name || ""}
                      placeholder={t('insertPng')}
                      className="pointer form-control border-end-0"
                      style={{ borderRadius: '6px 0 0 6px' }}
                      readOnly
                    />
                    <span className="input-group-text browse_files" role="button">
                      &nbsp;
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 미리 보기 */}
            <div className="row mt-25px">
              <div className="col-12">
                <div className="frm_row">
                  <label className="form-label">{t('preview')}</label>
                  <div className="doc_placeholder">
                    <PreviewImage
                      sealFile={gymSealFile ?? undefined}
                      logoFile={gymLogoFile ?? undefined}
                    />
                    {/* {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="PDF 템플릿 미리보기"
                        style={{ width: '100%', borderRadius: '8px' }}
                      />
                    ) : (
                      <div style={{ padding: '1rem', textAlign: 'center', color: '#888' }}>
                        미리보기를 불러오는 중이거나 이미지가 없습니다.
                      </div>
                    )} */}
                  </div>
                  {/** 업로드 용 -> 글자 없음 */}
                  <div className="doc_placeholder" style={{ display: 'none' }}>
                    <PreviewImageUpload
                      sealFile={gymSealFile ?? undefined}
                      logoFile={gymLogoFile ?? undefined}
                    /></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 저장 버튼 */}
        <div className="flex-center-center mt-15px">
          <button className="btn btn-primary w-95px px-0 h-46px mb-3" onClick={handleSubmit(onSubmit)}>
            {t('saveButt3')}
          </button>
          {/* <button onClick={handleSaveAsJPG}>이미지 다운</button> */}
        </div>
      </div >
    </>
  );
};

export default List;
