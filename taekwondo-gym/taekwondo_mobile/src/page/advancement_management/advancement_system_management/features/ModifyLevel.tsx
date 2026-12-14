import { useEffect, useState } from "react";
import CustomHexColorPicker from "./CustomHexColorPicker";
import TaekwondoSVG_1 from "./TaekwondoSVG_1";
import TaekwondoSVG_2 from "./TaekwondoSVG_2";
import TaekwondoSVG_3 from "./TaekwondoSVG_3";
import { gymInfo, jwtInfo, showToastAtom } from "../../../../common/state";
import { useAtomValue, useSetAtom } from "jotai";
import { PostV1PromSystemListFormItem } from "../../../../interface/stamp_advancement_management";
import { usePostV1PromSystemUpdate } from "../../../../hooks/stamp_advancement_management/usePostV1PromSystemUpdate";

const ModifyLevel = ({ selectLevel, onClose }: { selectLevel: PostV1PromSystemListFormItem; onClose: () => void }) => {
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const showToast = useSetAtom(showToastAtom);
    const [activePicker, setActivePicker] = useState<null | 'color1' | 'color2' | 'color3'>(null);
    const [selectedColor, setSelectedColor] = useState('#ffffff');
    const [selectedColor2, setSelectedColor2] = useState('#ffffff');
    const [selectedColor3, setSelectedColor3] = useState('#ffffff');
    const [colorMode, setColorMode] = useState<number>(1);
    const [poomDan, setPoomDan] = useState<string>('');
    const [geub, setGeub] = useState<number>(9);

    useEffect(() => {
        if (!selectLevel) return;

        if (!selectLevel?.BDG_COLOR_GBN) setColorMode(1); // 최초로 아무 값 없이 만들어진 이미지는 단색으로 일단 설정
        else setColorMode(selectLevel?.BDG_COLOR_GBN);

        if (selectLevel?.BDG_COLOR_ONE !== '') setSelectedColor(selectLevel?.BDG_COLOR_ONE);
        else setSelectedColor('#ffffff');

        if (selectLevel?.BDG_COLOR_TWO) setSelectedColor2(selectLevel?.BDG_COLOR_TWO);
        if (selectLevel?.BDG_COLOR_THREE) setSelectedColor3(selectLevel?.BDG_COLOR_THREE);
        setGeub(selectLevel?.GEUB);

        if (selectLevel?.POOM !== 0) setPoomDan(`${selectLevel?.POOM}품`);
        else if (selectLevel?.DAN !== 0) setPoomDan(`${selectLevel?.DAN}단`);
    }, [selectLevel]);

    const { mutate: postV1promSystemUpdate } = usePostV1PromSystemUpdate();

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
                string: 'svg 파일을 생성하는데 실패하였습니다.',
                type: 1
            })
            return;
        }

        let dan = 0;
        let poom = 0;
        if (poomDan.includes('단')) {
            dan = Number(poomDan.replace('단', ''));
        } else if (poomDan.includes('품')) {
            poom = Number(poomDan.replace('품', ''));
        }

        postV1promSystemUpdate(
            {
                bdg_seq: selectLevel?.BDG_SEQ,
                system_seq: selectLevel?.SYSTEM_SEQ,
                gym_id: gym?.gymId || null,
                g_master_id: jwt?.sub || null,
                dan,
                poom,
                geub,
                bdg_img_file: svgBlob,
                bdg_color_gbn: colorMode,
                bdg_color_one: selectedColor,
                bdg_color_two: colorMode >= 2 ? selectedColor2 : null,
                bdg_color_three: colorMode === 3 ? selectedColor3 : null,
            },
            {
                onSuccess: (res) => {
                    if (Number(res?.data?.code) === 1000) {
                        onClose();
                    }
                },
            }
        );
    }

    const poomOptions = Array.from({ length: 4 }, (_, i) => `${i + 1}품`);
    const danOptions = Array.from({ length: 9 }, (_, i) => `${i + 1}단`);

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

        <div className="pm_body_left">
            <div className="pm_main_img_box">
                <div className="pm_main_img">
                    {colorMode === 1 && <TaekwondoSVG_1 poomDan={poomDan} geub={String(geub)} color={selectedColor} />}
                    {colorMode === 2 && <TaekwondoSVG_2 poomDan={poomDan} geub={String(geub)} color={selectedColor} color2={selectedColor2} />}
                    {colorMode === 3 && <TaekwondoSVG_3 poomDan={poomDan} geub={String(geub)} color={selectedColor} color2={selectedColor2} color3={selectedColor3} />}
                </div>
            </div>
            <div className="pm_form">
                <div className="row">
                    <div className="col-12 col-md-6 ps-0 pe-0">
                        <div className="form_row">
                            <label className="form-label form_lable pb13">품계 설정</label>
                            <select
                                className="form-select formSelectField"
                                value={poomDan}
                                onChange={(e) => setPoomDan(e.target.value)}
                            >
                                <option value="">해당 없음</option>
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
                                입력
                            </label>
                            <div className="icon_right">
                                <input
                                    type="text"
                                    placeholder="숫자 입력"
                                    className="inputField input_text_left"
                                    value={geub}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        if (/^\d*$/.test(val)) {
                                            setGeub(Number(val));
                                        }
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row pt24">
                    <label className="form-label form_lable px-0">띠 타입</label>
                    <div className="pm_btn_group px-0">
                        <button className={`all_btn height_38 ${colorMode === 1 && 'light_blue_btn'}`} onClick={handleOneColor}>단색 띠</button>
                        <button className={`all_btn height_38 ml8 ${colorMode === 2 && 'light_blue_btn'}`} onClick={handleTwoColor}>줄 띠</button>
                        <button className={`all_btn height_38 ml8 ${colorMode === 3 && 'light_blue_btn'}`} onClick={handleThreeColor}>혼합 띠</button>
                    </div>
                </div>

                <div className="row pt24">
                    <div className="col-12 col-md-12 p-0">
                        <h2 className="lable_custom">{colorMode === 1 ? '단색' : colorMode === 2 ? '줄 띠' : colorMode === 3 && '혼합 띠'} 설정</h2>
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
                    <div className="col-12 col-md-12 px-0" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                        <button className="all_btn light_blue_btn" onClick={onClose}>취소</button>
                        <button className="all_btn blue_btn w-100" onClick={handleAddLevel}>저장하기</button>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default ModifyLevel;