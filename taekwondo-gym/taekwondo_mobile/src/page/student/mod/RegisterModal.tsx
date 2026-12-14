import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../common/hooks/useModal';
import { useForm } from 'react-hook-form';
import { defaultPostV1StudentCreateApiForm, PostV1StudentCreateApiForm } from '../../../interface/student_management';
import { GetV1CommonNationCodeForm } from '../../../interface/common';
import { useEffect, useMemo, useRef, useState } from 'react';
import { gymInfo, jwtInfo, showToastAtom } from '../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import { usePostV1StudentCreate } from '../../../hooks/student_management/usePostV1StudentCreate';
import { useQueryClient } from '@tanstack/react-query';
import { usePostV1PromSystemList } from '../../../hooks/stamp_advancement_management/usePostV1PromSystemList';

interface LevelNumber {
    level: string;
    number: string;
}

const RegisterModal = ({ getV1CommonNationCode }: { getV1CommonNationCode: GetV1CommonNationCodeForm[] }) => {
    const { resetModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
    const qc = useQueryClient();
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const [memo, setMemo] = useState('');
    const { register, handleSubmit, setValue, watch } = useForm<PostV1StudentCreateApiForm>({ defaultValues: { ...defaultPostV1StudentCreateApiForm, g_master_id: jwt?.sub || undefined, gym_id: gym?.gymId || undefined } });

    const [danPoomOptions, setDanPoomOptions] = useState<string[]>([]);
    const [geubMap, setGeubMap] = useState<Record<string, string[]>>({});
    const { data: postV1PromSystemList } = usePostV1PromSystemList({
        gym_id: gym?.gymId ?? null,
        g_master_id: jwt?.sub ?? null,
        search_dan_yn: "N",
        search_poom_yn: "N",
        search_geub_yn: "N"
    });
    const { mutate: postV1StudentCreate } = usePostV1StudentCreate();

    const [previewUrl, setPreviewUrl] = useState<string | null>(null); // 미리보기용 상태 추가
    const fileInputRef = useRef<HTMLInputElement>(null); // 숨겨진 input 참조

    const selectedDanPoom = watch('gym_user_dan');

    useEffect(() => {
        const tmpList = postV1PromSystemList?.bdg_tmp_list ?? [];

        const tempMap: Record<string, Set<string>> = {};
        const options = new Set<string>();

        tmpList.forEach((item: any) => {
            const { DAN, POOM, GEUB } = item;

            if (DAN > 0) {
                const key = `${DAN}단`;
                options.add(key);
                if (!tempMap[key]) tempMap[key] = new Set();
                tempMap[key].add(`${GEUB}`);
            }

            if (POOM > 0) {
                const key = `${POOM}품`;
                options.add(key);
                if (!tempMap[key]) tempMap[key] = new Set();
                tempMap[key].add(`${GEUB}`);
            }
        });

        const optionList = [...Array.from(options).sort((a, b) => {
            const getNum = (s: string) => Number(s.replace(/[^0-9]/g, ''));
            return getNum(a) - getNum(b);
        })];

        const finalMap: Record<string, string[]> = {};
        Object.entries(tempMap).forEach(([key, val]) => {
            finalMap[key] = Array.from(val).sort((a, b) => Number(a) - Number(b));
        });

        setDanPoomOptions(optionList);
        setGeubMap(finalMap);
    }, [postV1PromSystemList]);

    const geubOptions = useMemo(() => {
        if (selectedDanPoom && selectedDanPoom !== '해당 없음') {
            return geubMap[selectedDanPoom] || [];
        }
        return Array.from({ length: 9 }, (_, i) => String(i + 1));
    }, [selectedDanPoom, geubMap]);

    const handleAddImage = () => {
        fileInputRef.current?.click();
    };
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const invalidNameRegex = /[^a-zA-Z0-9가-힣 .-]/g; // 공백( ), 마침표(.), 하이픈(-), 한글까지 허용

        if (invalidNameRegex.test(file.name)) {
            showToast({
                string: '파일 이름에 특수문자나 언더바(_)는 사용할 수 없습니다.',
                type: 2,
            });
            return;
        }

        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        setValue('gym_biz_reg_img_file', file);
    };

    const onSubmit = (data: PostV1StudentCreateApiForm) => {
        if (data?.gym_user_geub === '') {
            showToast({
                string: '급수를 지정해주세요.',
                type: 1
            })
            return;
        }

        const danPoomValue = data?.gym_user_dan ?? '';
        let dan = '0';
        let poom = '0';

        if (danPoomValue.includes('단')) {
            dan = danPoomValue.replace(/[^0-9]/g, '');
        } else if (danPoomValue.includes('품')) {
            poom = danPoomValue.replace(/[^0-9]/g, '');
        }

        const convertedData: PostV1StudentCreateApiForm = {
            ...data,
            gym_user_geub: data?.gym_user_geub || '9',
            gym_user_poom: poom,
            gym_user_dan: dan,
            gym_user_memo: memo
        };

        console.log("data: ", convertedData);

        postV1StudentCreate(convertedData, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) resetModal(1);
            }
        })
    }

    return (
        <>
            {/* popup cross button */}
            <Modal.Header closeButton className='border-0'> </Modal.Header>

            <Modal.Header className='justify-content-center border-0 py-0'>
                <Modal.Title id="contained-modal-title-vcenter" className="popupHeader center">
                    수련생 등록 하기
                </Modal.Title>
            </Modal.Header>

            <Modal.Body className="popup_body">
                {/* First Row */}
                <div className="row">
                    <div className="col-12 col-md-6">
                        <h2 className="popup_field_heading">이미지 첨부</h2>
                        <div className="d-flex align-items-center">

                            {/* unselect img */}
                            <div className="user_profile_img">
                                {previewUrl ? (
                                    <div className="user_profile_img_upload">
                                        <img src={previewUrl} alt="preview" />
                                    </div>
                                ) : (
                                    <div className="user_profile_img_icon">
                                        <img
                                            alt=""
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/img_icon.svg`}
                                        />
                                        <span>이미지 업로드</span>
                                    </div>
                                )}
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    onChange={handleImageChange}
                                />
                            </div>
                            {/* <div className="user_profile_img_upload">
                                <img src="/assets/images/user_profile_img.png" alt="aa" />
                            </div> */}

                            <div className="user_profile_img_info ps-4">
                                <p className='mb-0'>
                                    - PNG, JPG 이미지 <br />
                                    - 이미지 크기 : 150x150 권장 <br />
                                    - 파일용량 : 3MB 이하
                                </p>
                                <button type="button" className="all_btn width_109" onClick={handleAddImage}>
                                    이미지 첨부
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">수련생명</label>
                            <input
                                type="text"
                                placeholder="수련생 명을 입력"
                                className="form-control inputField ps-2"
                                {...register('gym_user_name')}
                            />
                        </div>
                        <div className="form_row pt-4">
                            <label className="form-label form_lable">생년월일</label>
                            <div className="inputWithIcon">
                                {/* <SingleDatepicker className="form-control inputField" value={getValues('gym_user_brth_ymd')} onChange={(value) => setValue('gym_user_brth_ymd', value)} placeholder="생년월일 선택" /> */}
                                <input
                                    type="date"
                                    placeholder="생년월일 선택"
                                    className="form-control inputField"
                                    {...register('gym_user_brth_ymd')}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Second Row */}
                <div className="row pt24">
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">수련생 국적</label>
                            <select className="form-select formSelectField" {...register('gym_user_ntn_cd')}>
                                {getV1CommonNationCode?.map((item) => {
                                    return <option value={item.ISO_ALPHA_2}>{item.ISO_NM_KR}</option>
                                })}
                            </select>
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="row">
                            <div className="col-12 col-md-6">
                                <div className="form_row">
                                    <label className="form-label form_lable">품계</label>
                                    {/* <select
                                        className="form-select formSelectField"
                                        value={levelNumber.level}
                                        onChange={(e) => {
                                            const selectedLevel = e.target.value;
                                            let defaultNumber = '9';

                                            if (selectedLevel === 'poom' || selectedLevel === 'dan') {
                                                defaultNumber = '1';
                                            }

                                            setLevelNumber({ level: selectedLevel, number: defaultNumber });
                                        }}
                                    >
                                        <option value="geub">해당 안됨</option>
                                        <option value="poom">품</option>
                                        <option value="dan">단</option>
                                    </select> */}
                                    <select className="form-select formSelectField" {...register('gym_user_dan')}>
                                        <option value="">해당 없음</option>
                                        {danPoomOptions.map((item) => (
                                            <option key={item} value={item}>{item}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 ps-0">
                                <div className="form_row">
                                    <label className="form-label d-none d-md-block mb7" style={{ visibility: "hidden" }}>
                                        입력
                                    </label>
                                    <div className="icon_right">
                                        {/* <select
                                            className="form-select formSelectField"
                                            value={levelNumber.number}
                                            onChange={(e) =>
                                                setLevelNumber({ ...levelNumber, number: e.target.value })
                                            }
                                        >
                                            {levelOptions.map((index) => (
                                                <option key={index} value={index.toString()}>
                                                    {index}
                                                </option>
                                            ))}
                                        </select> */}
                                        <select className="form-select formSelectField" {...register('gym_user_geub')}>
                                            <option value="">선택</option>
                                            {geubOptions.map((item) => (
                                                <option key={item} value={item}>{item}급</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* third row */}
                <div className="row pt24">
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">전화번호</label>
                            <input type="text" className="form-control inputField"
                                placeholder="국번 및 - 없이 숫자만 입력"
                                {...register('gym_user_mbl')} />
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">이메일</label>
                            <input type="text" className="form-control inputField" placeholder="이메일을 입력" {...register('gym_user_eml')} />
                        </div>
                    </div>
                </div>

                {/* forth row */}
                <div className="row pt24">
                    <div className="col-12 col-md-6">
                        <div className="row align-items-end">
                            <div className="col-12 col-md-6 pr8">
                                <div className="form_row">
                                    <label className="form-label form_lable">입관일</label>
                                    <div className="inputWithIcon">
                                        <input
                                            type="date"
                                            placeholder="입관일 선택"
                                            className="form-control inputField"
                                            {...register('gym_user_entry_ymd')}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 ps-0">
                                <div className="form_row">
                                    <label className="form-label form_lable">상태</label>
                                    <select className="form-select formSelectField" disabled>
                                        <option value=''>선택</option>
                                        <option value='A'>수련생</option>
                                        <option value='B'>추천생</option>
                                        <option value='C'>휴관생</option>
                                        <option value='D'>퇴관생</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="form_row">
                            <label className="form-label form_lable">결제일</label>
                            <div className="addNumIcon">
                                <input
                                    type="text"
                                    className="inputField input_text_left"
                                    placeholder="1~31 숫자 입력"
                                    {...register('gym_user_pmt_d')}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* fifth row */}
                <div className="row pt24">
                    <div className="col-12 col-md-12">
                        <div className="form_row">
                            <label className="form-label form_lable">메모</label>
                            <div style={{ position: 'relative', width: '100%' }}>
                                <input
                                    type="text"
                                    maxLength={60}
                                    value={memo}
                                    onChange={(e) => setMemo(e.target.value)}
                                    className="form-control inputField"
                                    placeholder="메모를 입력해주세요"
                                    style={{ paddingRight: '60px' }} // 오른쪽 공간 확보
                                />
                                <span
                                    style={{
                                        position: 'absolute',
                                        right: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        fontSize: '12px',
                                        color: '#999',
                                        pointerEvents: 'none',
                                    }}
                                >
                                    {memo.length}/60
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

            </Modal.Body>
            <Modal.Footer className="popup_footer flex justify-content-center border-0">
                {/* <Button onClick={props.onHide} className=' m-0'>등록 완료</Button> */}

                <div className='d-flex align-items-center justify-content-center m-0'>
                    <button onClick={handleSubmit(onSubmit)} className='all_btn blue_btn width_95'>등록 완료</button>
                </div>
            </Modal.Footer>
        </>

    );
}

export default RegisterModal;
