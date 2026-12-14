import { useState } from "react";
import CustomHexColorPicker from "./CustomHexColorPicker";
import TaekwondoSVG_1 from "./TaekwondoSVG_1";
import TaekwondoSVG_2 from "./TaekwondoSVG_2";
import TaekwondoSVG_3 from "./TaekwondoSVG_3";
import { gymInfo, jwtInfo, showToastAtom } from "../../../../common/state";
import { useAtomValue, useSetAtom } from "jotai";
import { usePostV1PromSystemCreate } from "../../../../hooks/stamp_advancement_management/usePostV1PromSystemCreate";
import { useTranslation } from 'react-i18next';

const AddLevel = ({ deleteMode }: { deleteMode: boolean }) => {

    const { t, i18n } = useTranslation();

    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const showToast = useSetAtom(showToastAtom);
    const [activePicker, setActivePicker] = useState<null | 'color1' | 'color2' | 'color3'>(null);
    const [selectedColor, setSelectedColor] = useState('#ffffff');
    const [selectedColor2, setSelectedColor2] = useState('#ffffff');
    const [selectedColor3, setSelectedColor3] = useState('#ffffff');
    const [colorMode, setColorMode] = useState<number>(1);
    const [poomDan, setPoomDan] = useState<string>('');
    const [geub, setGeub] = useState<string>(''); // number → string

    const { mutate: postV1promSystemCreate } = usePostV1PromSystemCreate();

    const handleOneColor = () => {
        setColorMode(1);
        setActivePicker(null);
    }
    const handleTwoColor = () => {
        setColorMode(2);
        setActivePicker(null);
    }
    const handleThreeColor = () => {
        setColorMode(3);
        setActivePicker(null);
    }

    const getSVGFile = (num: string): File | null => {
        const svgElement = document.getElementById(`taekwondo-svg${num}`);
        if (!svgElement) return null;
        const svgString = new XMLSerializer().serializeToString(svgElement);
        const blob = new Blob([svgString], { type: 'image/svg+xml' }); // ✅ charset 제거
        return new File([blob], `taekwondo-${num}.svg`, { type: 'image/svg+xml' }); // ✅ 정확한 MIME
    };

    const handleAddLevel = () => {
        let svgBlob;
        if (colorMode === 1) {
            svgBlob = getSVGFile('');
        }
        else if (colorMode === 2) {
            svgBlob = getSVGFile('2');
        }
        else if (colorMode === 3) {
            svgBlob = getSVGFile('3');
        }

        if (!svgBlob) {
            showToast({
                string: t('svgGenerationFailed'),
                type: 1
            })
            return;
        }

        // const url = URL.createObjectURL(svgBlob);
        // const link = document.createElement("a");

        // const poomDanLabel = poomDan || '무품무단';
        // const filename = `taekwondo-${poomDanLabel}-geub${geub}.svg`;

        // link.href = url;
        // link.download = filename;
        // document.body.appendChild(link);
        // link.click();
        // document.body.removeChild(link);
        // URL.revokeObjectURL(url);

        let dan = 0;
        let poom = 0;
        if (poomDan.includes(t('dan'))) {
            dan = Number(poomDan.replace(t('dan'), ''));
        } else if (poomDan.includes(t('poom'))) {
            poom = Number(poomDan.replace(t('poom'), ''));
        }

        if (!geub) {
            showToast({
                string: t('geubRequired'),
                type: 1
            })
            return;
        }
        if (Number(geub.trim()) === 0) {
            showToast({
                string: t('invalidGeub'),
                type: 1
            })
            return;
        }
        if (geub.startsWith('0') && geub.length > 1) {
            showToast({
                string: t('NotEnterZero'),
                type: 1,
            });
            return;
        }

        postV1promSystemCreate({
            gym_id: gym?.gymId || null,
            g_master_id: jwt?.sub || null,
            dan,
            poom,
            geub: Number(geub), // ✅ 문자열 → number 또는 null
            bdg_img_file: svgBlob,
            bdg_color_gbn: colorMode,
            bdg_color_one: selectedColor,
            bdg_color_two: colorMode >= 2 ? selectedColor2 : null,
            bdg_color_three: colorMode === 3 ? selectedColor3 : null,
        }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    // ✅ 초기화
                    setSelectedColor('#ffffff');
                    setSelectedColor2('#ffffff');
                    setSelectedColor3('#ffffff');
                    setColorMode(1);
                    setPoomDan('');
                    setGeub('');
                }
            }
        });
    }

    const poomOptions = Array.from({ length: 4 }, (_, i) => `${i + 1}${t('poom')}`);
    const danOptions = Array.from({ length: 9 }, (_, i) => `${i + 1}${t('dan')}`);

    return <>
        {activePicker === 'color1' && (
            <CustomHexColorPicker
                defaultColor={selectedColor}
                onChange={(color) => setSelectedColor(color)}
                onClose={() => setActivePicker(null)}
            />
        )}
        {activePicker === 'color2' && (
            <CustomHexColorPicker
                defaultColor={selectedColor2}
                onChange={(color) => setSelectedColor2(color)}
                onClose={() => setActivePicker(null)}
            />
        )}
        {activePicker === 'color3' && (
            <CustomHexColorPicker
                defaultColor={selectedColor3}
                onChange={(color) => setSelectedColor3(color)}
                onClose={() => setActivePicker(null)}
            />
        )}

        <div className="pm_body_left"
            style={{
                pointerEvents: deleteMode ? 'none' : undefined, // 이벤트 차단
                opacity: deleteMode ? 0.5 : undefined,           // 10% 투명도
            }}
        >
            <div className="pm_main_img_box">
                <div className="pm_main_img">
                    {colorMode === 1 && <TaekwondoSVG_1 poomDan={poomDan} geub={String(geub)} color={selectedColor} language = {i18n.language} />}
                    {colorMode === 2 && <TaekwondoSVG_2 poomDan={poomDan} geub={String(geub)} color={selectedColor} color2={selectedColor2} language = {i18n.language}/>}
                    {colorMode === 3 && <TaekwondoSVG_3 poomDan={poomDan} geub={String(geub)} color={selectedColor} color2={selectedColor2} color3={selectedColor3} language = {i18n.language}/>}
                </div>
            </div>
            <div className="pm_form">
                <div className="row">
                    <div className="col-12 col-md-6 ps-0 pe-0">
                        <div className="form_row">
                            <label className="form-label form_lable pb13"> {t('setLevel')} </label>
                            <select
                                className="form-select formSelectField"
                                value={poomDan}
                                onChange={(e) => setPoomDan(e.target.value)}
                            >
                                <option value=""> {t('notApplicable')} </option>
                                {poomOptions.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                                {danOptions.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="col-12 col-md-6 pl8 pe-0 d-flex align-items-end">
                        <div className="form_row">
                            <label className="form-label d-none d-md-block mb7" style={{ visibility: "hidden" }}>
                                {t('input')}
                            </label>
                            <div className="addNumIcon" style={{
                                position: 'relative',
                                display: 'inline-block',
                                width: '100%',
                            }}>
                                <input
                                    type="text"
                                    placeholder={t('enterNumber')}
                                    className="inputField input_text_left"
                                    value={geub}
                                    onChange={(e) => {
                                        const val = e.target.value;

                                        // 숫자만 허용 + 최대 2자리
                                        if (!/^\d{0,2}$/.test(val)) return;

                                        // "01", "09" 등 앞에 0이 있는 2자리 숫자 입력 방지
                                        if (/^0\d$/.test(val)) return;

                                        setGeub(val);
                                    }}
                                />
                                <span className="Ill-css-2"
                                    style={{
                                        position: 'absolute',
                                        right: '14px',
                                        top: '51%',
                                        transform: 'translateY(-50%)',
                                        pointerEvents: 'none',
                                    }}
                                >{t('geub')}</span>
                            </div>

                            {/* <div
                                className="addNumIcon"
                                style={{
                                    position: 'relative',
                                    display: 'inline-block',
                                    width: '100%',
                                }}
                            >
                                <input
                                    type="text"
                                    className="inputField input_text_left"
                                    placeholder={t('paymentDatePlaceholder')}
                                    {...register('gym_user_pmt_d')}
                                    style={{
                                        width: '100%',
                                        paddingRight: '24px',
                                    }}
                                />
                                <span className="Ill-css"
                                    style={{
                                        position: 'absolute',
                                        right: '10px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        pointerEvents: 'none',
                                    }}
                                >
                                    {t('day')}
                                </span>
                            </div> */}

                        </div>
                    </div>
                </div>
                <div className="row pt24">
                    <label className="form-label form_lable px-0"> {t('beltType')} </label>
                    <div className="pm_btn_group px-0">
                        <button className={`all_btn height_38 ${colorMode === 1 && 'light_blue_btn'}`} onClick={handleOneColor}> {t('solidBelt')} </button>
                        <button className={`all_btn height_38 ml8 ${colorMode === 2 && 'light_blue_btn'}`} onClick={handleTwoColor}> {t('stripedBelt')} </button>
                        <button className={`all_btn height_38 ml8 ${colorMode === 3 && 'light_blue_btn'}`} onClick={handleThreeColor}> {t('mixedBelt')} </button>
                    </div>
                </div>

                <div className="row pt24">
                    <div className="col-12 col-md-12 p-0">
                        <h2 className="lable_custom">{colorMode === 1 ? t('solid') : colorMode === 2 ? t('stripedBelt') : colorMode === 3 && t('mixedBelt')} {t('settings')}</h2>
                        <label className="custom_checkbox" onClick={() => setActivePicker('color1')}>
                            <input type="checkbox" disabled checked />
                            <span
                                className="checkmark"
                                style={{
                                    backgroundColor: selectedColor,
                                    border: `1px solid ${selectedColor}`,
                                }}
                            ></span>
                            <span className="checkbox_label_text">{selectedColor}</span>
                        </label>
                        {colorMode >= 2 &&
                            <label className="custom_checkbox" onClick={() => setActivePicker('color2')} style={{ marginTop: '10px' }}>
                                <input type="checkbox" disabled checked />
                                <span
                                    className="checkmark"
                                    style={{
                                        backgroundColor: selectedColor2,
                                        border: `1px solid ${selectedColor2}`,
                                    }}
                                ></span>
                                <span className="checkbox_label_text">{selectedColor2}</span>
                            </label>
                        }
                        {colorMode === 3 &&
                            <label className="custom_checkbox" onClick={() => setActivePicker('color3')} style={{ marginTop: '10px' }}>
                                <input type="checkbox" disabled checked />
                                <span
                                    className="checkmark"
                                    style={{
                                        backgroundColor: selectedColor3,
                                        border: `1px solid ${selectedColor3}`,
                                    }}
                                ></span>
                                <span className="checkbox_label_text">{selectedColor3}</span>
                            </label>
                        }
                    </div>
                </div>

                <div className="row pt24">
                    <div className="col-12 col-md-12 px-0">
                        <button className="all_btn blue_btn w-100" onClick={handleAddLevel}> {t('addLevel')} </button>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default AddLevel;