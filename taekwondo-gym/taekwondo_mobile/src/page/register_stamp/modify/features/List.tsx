import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Popover from 'react-bootstrap/Popover';
import { useFormContext } from 'react-hook-form';
import { PostV1GymCreateApiForm, PostV1GymUpdateApiForm } from '../../../../interface/stamp_admin_management';
import { useGoogleAddressSearch } from '../../../../common/hooks/useGoogleAddressSearch';
import { useEffect, useRef, useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import OutModal from '../../mod/OutModal';
import { PostV1MySelectForm } from '../../../../interface/master_management';
import { showToastAtom } from '../../../../common/state';
import { useSetAtom } from 'jotai';
import { usePostOpenApiStatus } from '../../../../hooks/open_api/usePostOpenApiStatus';

const url = import.meta.env.VITE_URL_PATH;

const popover = (
  <Popover id="my_popover">
    <Popover.Body>
      Open API 갱신 기한을 확인해주세요.<br />
      실패 문구 확인 후 관리자에게 문의 바랍니다.<br />
    </Popover.Body>
  </Popover>
);

const List = ({
  onSubmit,
  auth,
  setAuth
}: {
  onSubmit: (data: PostV1GymUpdateApiForm) => void;
  auth: boolean;
  setAuth: (auth: boolean) => void;
}) => {
  const showToast = useSetAtom(showToastAtom);
  const { handleModal } = useModal();
  const { register, setValue, getValues, handleSubmit, watch } =
    useFormContext<PostV1GymUpdateApiForm>();
  const { mutate: postOpenApiStatus } = usePostOpenApiStatus();

  const inputRef = useRef<HTMLInputElement>(null);
  const sealFileRef = useRef<HTMLInputElement>(null);
  const logoFileRef = useRef<HTMLInputElement>(null);
  const bizRegFileRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<boolean>(false);
  // 사업자등록번호가 유호하지 않습니다.
  // 다음 필수 항목이 누락되어 있습니다. [누락된 명, 누락된 명, ...] 정보를 등록한 후 저장해 주세요.\n 당장 등록을 원하지 않으실 경우, 임시 저장해 주세요.

  const { addressResult } = useGoogleAddressSearch({ inputRef });

  const gymBizRegFile = watch("gym_biz_reg_img_file");
  const gymSealFile = watch("gym_seal_img_file");
  const gymLogoFile = watch("gym_logo_img_file");

  const gymAddr = watch('gym_addr');

  useEffect(() => {
    if (addressResult.gym_addr) {
      setValue('gym_ctpv', addressResult.gym_ctpv);
      setValue('gym_cty', addressResult.gym_cty);
      setValue('gym_addr', addressResult.gym_addr);
      setValue('gym_zip_code', addressResult.gym_zip_code);
    }
  }, [addressResult, setValue]);

  const handleAuth = () => {
    if (auth) {
      setAuth(false);
      setValue('gym_biz_reg', '');
      return;
    }

    if (getValues('gym_biz_reg').trim() === '') {
      showToast({
        string: '사업자 등록 번호를 입력해주세요.',
        type: 1, // 0: success, 1: error
      });
      return;
    }
    else if (!/^\d{3}-\d{2}-\d{5}$/.test(getValues('gym_biz_reg').trim())) {
      showToast({
        string: '사업자 등록 번호 형식이 맞지 않습니다. 제대로 검증해주길 바랍니다.',
        type: 1, // 0: success, 1: error
      });
      return;
    }

    postOpenApiStatus(getValues('gym_biz_reg'), {
      onSuccess: (res) => {
        if (res?.data?.status_code === 'OK') {
          if (res?.data?.data?.[0]?.tax_type === '국세청에 등록되지 않은 사업자등록번호입니다.') {
            showToast({
              string: '사업자등록번호가 유효하지 않습니다.',
              type: 1, // 0: success, 1: error
            });
            setError(true);
            setAuth(false);
            return;
          }
          showToast({
            string: `유효한 사업자등록번호 입니다. ${res?.data?.data?.[0]?.tax_type}`,
            type: 0, // 0: success, 1: error
          });
          setError(false);
          setAuth(true);
          return;
        }
        setError(true);
        setAuth(false);
        showToast({
          string: '사업자 등록 여부 확인 실패.',
          type: 1, // 0: success, 1: error
        });
      }, onError: () => {
        setError(true);
        setAuth(false);
        showToast({
          string: '사업자 등록 여부 확인 실패.',
          type: 1, // 0: success, 1: error
        });
      }
    });
  }

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: keyof PostV1GymCreateApiForm
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 이미지가 아닌 경우 업로드 중단
    if (!file.type.startsWith('image/')) {
      showToast({
        string: 'PNG 형식(배경 없는 이미지)으로 등록해 주세요.',
        type: 1,
      });
      return;
    }
    setValue(fieldName, file);
  };

  const test = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'modal_alert',
      contents: <OutModal />,
      type: '',
      depth: 1
    })
  }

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
      <div className="content_wrapper_middle">
        <div className="frm1_outer">
          <div className="w-50">
            <div className="row">
              {/* 도장 명 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">도장 명</label>
                  <input type="text" className="form-control" placeholder="도장명 입력" {...register('gym_name')} />
                </div>
              </div>

              {/* 사업자등록증 사본 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">사업자등록증 사본</label>
                  <div className="input-group">
                    <input
                      type="file"
                      ref={bizRegFileRef}
                      style={{ display: 'none' }}
                      accept=".png,.jpg,.pdf"
                      onChange={(e) => handleFileUpload(e, 'gym_biz_reg_img_file')}
                    />
                    <input
                      className="form-control border-end-0"
                      placeholder="사본 등록"
                      value={gymBizRegFile?.name || ""}
                      style={{ borderRadius: '6px 0 0 6px' }}
                      readOnly
                    />
                    <span
                      className="input-group-text browse_files"
                      role="button"
                      onClick={() => bizRegFileRef.current?.click()}
                    >
                      &nbsp;
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 사업자 등록 번호 */}
            <div className="row mt-25px">
              <div className="col-12">
                <div className="frm_row">
                  <label className="form-label required">사업자 등록 번호</label>
                  <div className="flex-center-between">
                    <div className="inputgroup w-342px">
                      <input type="text" className={`form-control ${error ? 'error' : ''}`} placeholder="등록번호 입력" {...register('gym_biz_reg')} onChange={handleBizRegInput} disabled={auth} />
                      {!auth ? <button className="btn btn-secondary h-46px color2" onClick={handleAuth}>인증 코드 전송</button> : <button className="btn btn-secondary h-46px color2" onClick={handleAuth}>인증 코드 갱신</button>}
                    </div>
                    <OverlayTrigger trigger="click" placement="bottom" overlay={popover}>
                      <div className="q_tooltip_info" role="button">
                        <img src={`${url}/assets/icons/icon_q_tooltip.png`} alt="" />
                        인증이 안될 경우
                      </div>
                    </OverlayTrigger>
                  </div>
                </div>
              </div>
            </div>

            {/* 대표 지도자 명 */}
            <div className="row mt-25px">
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">대표 지도자 명</label>
                  <input type="text" className="form-control" placeholder="이름 입력" {...register('gym_master_name')} /> {/* 수정 필요 * */}
                </div>
              </div>

              {/* 단 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">대표 지도자 단</label>
                  <select className="form-select" {...register('gym_master_dan')}>
                    {[4, 5, 6, 7, 8, 9].map((val) => (
                      <option key={val} value={val}>{val}단</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* 단 번호 & 전화번호 */}
            <div className="row mt-25px">
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">대표 지도자 단 번호</label>
                  <div className="input-group">
                    <span className="input-group-text w-46px bg_fff px-10px fw-700">No.</span>
                    <input placeholder="- 없이 숫자만 입력" className="form-control border-start-0 ps-0" {...register('gym_master_dan_no')} />
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">도장 전화번호</label>
                  <input type="text" className="form-control" placeholder="- 없이 숫자만 입력" {...register('gym_tel_no')} />
                </div>
              </div>
            </div>

            {/* 주소 */}
            <div className="row mt-25px">
              <div className="col-12">
                <div className="frm_row">
                  <label className="form-label required">도장 주소</label>
                  <div className="input-group">
                    <input
                      placeholder="주소 찾기"
                      className="form-control border-end-0"
                      value={gymAddr}
                      {...register('gym_addr', {
                        onChange: (e) => setValue('gym_addr', e.target.value)
                      })}
                      ref={inputRef}
                    />
                    <span className="input-group-text w-46px bg_fff" role="button">
                      <img src={`${url}/assets/icons/icon_search.png`} alt="" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 상세 주소 */}
            <div className="row mt-25px">
              <div className="col-12">
                <div className="frm_row">
                  <label className="form-label required">상세 주소</label>
                  <input type="text" className="form-control input_search" placeholder="상세 주소 입력" {...register('gym_daddr')} />
                </div>
              </div>
            </div>

            {/* 도장 소개 */}
            <div className="row mt-25px">
              <div className="col-12">
                <div className="frm_row">
                  <label className="form-label required">도장 소개</label>
                  <input type="text" className="form-control input_search" placeholder="소개 입력" {...register('gym_info')} />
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
                  <label className="form-label required">도장 직인</label>
                  <div className="input-group">
                    <input
                      type="file"
                      ref={sealFileRef}
                      style={{ display: 'none' }}
                      accept=".png"
                      onChange={(e) => handleFileUpload(e, 'gym_seal_img_file')}
                    />
                    <input
                      value={gymSealFile?.name || ""}
                      placeholder="PNG 등록"
                      className="form-control border-end-0"
                      style={{ borderRadius: '6px 0 0 6px' }}
                      readOnly
                    />
                    <span className="input-group-text browse_files" role="button" onClick={() => sealFileRef.current?.click()}>
                      &nbsp;
                    </span>
                  </div>
                </div>
              </div>

              {/* 도장 로고 */}
              <div className="col-6">
                <div className="frm_row">
                  <label className="form-label required">도장 로고</label>
                  <div className="input-group">
                    <input
                      type="file"
                      ref={logoFileRef}
                      style={{ display: 'none' }}
                      accept=".png"
                      onChange={(e) => { handleFileUpload(e, 'gym_logo_img_file'); handleFileUpload(e, 'gym_pdf_bg_file') }}
                    />
                    <input
                      value={gymLogoFile?.name || ""}
                      placeholder="PNG 등록"
                      className="form-control border-end-0"
                      style={{ borderRadius: '6px 0 0 6px' }}
                      readOnly
                    />
                    <span className="input-group-text browse_files" role="button" onClick={() => logoFileRef.current?.click()}>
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
                  <label className="form-label">미리 보기</label>
                  <div className="doc_placeholder">
                    <iframe className="doc_iframe" src={`${url}/assets/images/dummy.pdf`} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 저장 버튼 */}
        <div className="flex-center-center mt-15px">
          <button className="btn btn-primary w-95px px-0 h-46px mb-3" onClick={handleSubmit(onSubmit)}>
            저장 하기
          </button>
        </div>
      </div>
    </>
  );
};

export default List;
