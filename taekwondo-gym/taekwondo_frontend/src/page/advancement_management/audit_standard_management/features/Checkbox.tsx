import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { PostV1PromItemListForm, PostV1PromSystemListForm, PostV1PromSystemListFormItem } from '../../../../interface/stamp_advancement_management';
import { useTranslation } from 'react-i18next';

type ItemType = PostV1PromSystemListFormItem;

const Checkbox = ({
    selectedList,
    setSelectedList,
    postV1PromSystemList,
    postV1PromItemList
}: {
    selectedList: ItemType[];
    setSelectedList: React.Dispatch<React.SetStateAction<ItemType[]>>;
    postV1PromSystemList: PostV1PromSystemListForm;
    postV1PromItemList: PostV1PromItemListForm;
}) => {
    
    const { t } = useTranslation();

    const [openGeup, setOpenGeup] = useState(false);
    const [openPoomMap, setOpenPoomMap] = useState<Record<string, boolean>>({});
    const [openDanMap, setOpenDanMap] = useState<Record<string, boolean>>({});
    const [geub, setGeub] = useState<ItemType[]>([]);
    const [poom, setPoom] = useState<{ group: string; items: ItemType[] }[]>([]);
    const [dan, setDan] = useState<{ group: string; items: ItemType[] }[]>([]);

    const isSameItem = (a: ItemType, b: ItemType) =>
        a.POOM === b.POOM && a.DAN === b.DAN && a.GEUB === b.GEUB;

    const includesItem = (list: ItemType[], item: ItemType) =>
        list.some((i) => isSameItem(i, item));

    const removeItem = (list: ItemType[], item: ItemType) =>
        list.filter((i) => !isSameItem(i, item));

    const getItemLabel = (item: ItemType) => `${item.GEUB}${t('geub')}`;

    useEffect(() => {
        if (!postV1PromSystemList?.bdg_tmp_list) return;

        const geubList: ItemType[] = [];
        const poomMap = new Map<string, ItemType[]>();
        const danMap = new Map<string, ItemType[]>();

        postV1PromSystemList.bdg_tmp_list.forEach((item) => {
            const { POOM, DAN } = item;

            if (POOM === 0 && DAN === 0) {
                geubList.push(item);
            }

            if (POOM !== 0) {
                const group = `${POOM}${t('poom')}`;
                if (!poomMap.has(group)) poomMap.set(group, []);
                poomMap.get(group)!.push(item);
            }

            if (DAN !== 0) {
                const group = `${DAN}${t('dan')}`;
                if (!danMap.has(group)) danMap.set(group, []);
                danMap.get(group)!.push(item);
            }
        });

        const sortByGEUB = (a: ItemType, b: ItemType) => a.GEUB - b.GEUB;

        setGeub(geubList.sort(sortByGEUB));
        setPoom(Array.from(poomMap.entries()).map(([group, items]) => ({
            group,
            items: items.sort(sortByGEUB)
        })));
        setDan(Array.from(danMap.entries()).map(([group, items]) => ({
            group,
            items: items.sort(sortByGEUB)
        })));
    }, [postV1PromItemList]);

    const allRenderedItems = [
        ...geub,
        ...poom.flatMap(p => p.items),
        ...dan.flatMap(d => d.items),
    ];

    const isAllSelected =
        allRenderedItems.length > 0 &&
        allRenderedItems.every(item => includesItem(selectedList, item));

    const isGroupSelected = (groupItems: ItemType[]) =>
        groupItems.length > 0 && groupItems.every(item => includesItem(selectedList, item));

    const toggleItem = (item: ItemType, isChecked: boolean) => {
        setSelectedList((prev) =>
            isChecked
                ? includesItem(prev, item) ? prev : [...prev, item]
                : removeItem(prev, item)
        );
    };

    const toggleGroup = (groupItems: ItemType[], isChecked: boolean) => {
        setSelectedList((prev) => {
            const updated = [...prev];

            groupItems.forEach((item) => {
                const exists = includesItem(updated, item);
                if (isChecked && !exists) updated.push(item);
                if (!isChecked && exists) {
                    const idx = updated.findIndex(i => isSameItem(i, item));
                    if (idx !== -1) updated.splice(idx, 1);
                }
            });

            return updated;
        });
    };

    const toggleAll = (isChecked: boolean) => {
        setSelectedList(isChecked ? allRenderedItems : []);
    };

    const renderGroupStatic = ( // 급의 경우
        label: string,
        items: ItemType[],
        openState: boolean,
        setOpenState: (val: boolean) => void
    ) => (
        <li>
            <div className={`ds_custom_dropdown_main ${openState && 'active'}`}>
                <div className="ds_custom_dropdown tick_checkbox_box">
                    <div className="ds_dropdown_header">
                        <div className="d-flex align-items-center justify-content-between w-100">
                            <label className="tick_custom_checkbox">
                                <input
                                    type="checkbox"
                                    checked={isGroupSelected(items)}
                                    onChange={(e) => toggleGroup(items, e.target.checked)}
                                />
                                <span className="tick_checkmark"></span>
                                <span className="checkbox_label_text">{label}</span>
                            </label>
                            <span
                                className="dropdown_arrow"
                                onClick={() => setOpenState(!openState)}
                            ></span>
                        </div>
                    </div>
                </div>
                {openState && (
                    <div className="custom_dropdown_options">
                        {items.map((item) => (
                            <div className="custom_dropdown_option_li" key={`${item.POOM}-${item.DAN}-${item.GEUB}`}>
                                <div className="tick_checkbox_box">
                                    <label className="tick_custom_checkbox">
                                        <input
                                            type="checkbox"
                                            checked={includesItem(selectedList, item)}
                                            onChange={(e) => toggleItem(item, e.target.checked)}
                                        />
                                        <span className="tick_checkmark"></span>
                                        <span className="checkbox_label_text">{getItemLabel(item)}</span>
                                    </label>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </li>
    );

    const renderGroupDynamic = ( // 품, 단의 경우
        group: { group: string; items: ItemType[] },
        openMap: Record<string, boolean>,
        setOpenMap: React.Dispatch<React.SetStateAction<Record<string, boolean>>>
    ) => {
        const isOpen = openMap[group.group] || false;

        return (
            <li key={group.group}>
                <div className={`ds_custom_dropdown_main ${isOpen && 'active'}`}>
                    <div className="ds_custom_dropdown tick_checkbox_box">
                        <div className="ds_dropdown_header">
                            <div className="d-flex align-items-center justify-content-between w-100">
                                <label className="tick_custom_checkbox">
                                    <input
                                        type="checkbox"
                                        checked={isGroupSelected(group.items)}
                                        onChange={(e) => toggleGroup(group.items, e.target.checked)}
                                    />
                                    <span className="tick_checkmark"></span>
                                    <span className="checkbox_label_text">{group.group}</span>
                                </label>
                                <span
                                    className="dropdown_arrow"
                                    onClick={() =>
                                        setOpenMap(prev => ({
                                            ...prev,
                                            [group.group]: !isOpen
                                        }))
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    {isOpen && (
                        <div className="custom_dropdown_options">
                            {group.items.map((item) => (
                                <div className="custom_dropdown_option_li" key={`${item.POOM}-${item.DAN}-${item.GEUB}`}>
                                    <div className="tick_checkbox_box">
                                        <label className="tick_custom_checkbox">
                                            <input
                                                type="checkbox"
                                                checked={includesItem(selectedList, item)}
                                                onChange={(e) => toggleItem(item, e.target.checked)}
                                            />
                                            <span className="tick_checkmark"></span>
                                            <span className="checkbox_label_text">{getItemLabel(item)}</span>
                                        </label>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </li>
        );
    };

    return (
        <div className="detailed_setting_left">
            <div className="detailed_setting_left_header">
                <h2> {t('examCriteriaAdvancedSettings')} </h2>
            </div>
            <div className="detailed_setting_left_body">
                <div className="detailed_setting_list">
                    <ul>
                        <li>
                            <div className="tick_checkbox_box">
                                <label className="tick_custom_checkbox">
                                    <input
                                        type="checkbox"
                                        checked={isAllSelected}
                                        onChange={(e) => toggleAll(e.target.checked)}
                                    />
                                    <span className="tick_checkmark"></span>
                                    <span className="checkbox_label_text"> {t('selectAll')} </span>
                                </label>
                            </div>
                        </li>
                        {renderGroupStatic(t('geub'), geub, openGeup, setOpenGeup)}
                        {poom.map((group) => renderGroupDynamic(group, openPoomMap, setOpenPoomMap))}
                        {dan.map((group) => renderGroupDynamic(group, openDanMap, setOpenDanMap))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Checkbox;
