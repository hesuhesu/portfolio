import type { GetMaterialSearchMaterialForm } from '../../interface/material';
import { useSitePermissions } from '../hooks/useSitePermissions';
import { parsingCategoryList } from '../utils/parsingCategoryList';
import {
  formatExposureFieldForInput,
  resolveExposureFieldText,
} from '../utils/formatExposureValue';

type SelectPayload = {
  materialId: number;
  category1: string;
  category2: string;
  category3: string;
  productName: string;
  unit: string;
  unitPrice: string;
};

/** 체험하기: 동일 카테고리 조합으로 품목이 여러 건일 때 선택 */
export const ExperienceMaterialSearchPickList = ({
  items,
  selectedId,
  onPick,
  variant = 'block',
}: {
  items: GetMaterialSearchMaterialForm[];
  selectedId: number | null;
  onPick: (row: SelectPayload) => void;
  variant?: 'block' | 'tableRow';
}) => {
  const { viewPrice } = useSitePermissions();

  const toSelectPayload = (v: GetMaterialSearchMaterialForm): SelectPayload => ({
    materialId: Number(v.materialId),
    category1: v.category1 ?? '',
    category2: v.category2 ?? '',
    category3: v.category3 ?? '',
    productName: parsingCategoryList(v.productName ?? ''),
    unit: v.unit ?? '',
    unitPrice:
      v.typeName === '신규' && v.supplyName === '미지정'
        ? '신규'
        : resolveExposureFieldText(v.unitPrice, viewPrice),
  });

  const unitPriceLabel = (m: GetMaterialSearchMaterialForm) => {
    if (m.typeName === '신규' && m.supplyName === '미지정') return '신규';
    return formatExposureFieldForInput(m.unitPrice, viewPrice) || '-';
  };

  if (!items?.length || items.length < 2) return null;

  const inner = items.map((m) => {
    const id = Number(m.materialId);
    const active = selectedId != null && id === selectedId;
    const row = toSelectPayload(m);
    const label = [m.productName, m.spec].filter(Boolean).join(' · ') || `자재 #${id}`;

    if (variant === 'tableRow') {
      return (
        <tr
          key={id}
          className={`pointer ${active ? 'table-active' : ''}`}
          onClick={() => onPick(row)}
        >
          <td className='t-left' colSpan={2}>
            {label}
          </td>
          <td>{m.unit ?? '-'}</td>
          <td className='t-right'>{unitPriceLabel(m)}</td>
        </tr>
      );
    }

    return (
      <button
        key={id}
        type='button'
        className={`w-100 t-left mb-6px p-10px ${active ? 'border-primary' : 'line'}`}
        style={{
          border: active ? '2px solid var(--bs-primary, #0d6efd)' : '1px solid #ddd',
          borderRadius: 8,
          background: active ? 'rgba(13,110,253,0.06)' : '#fff',
        }}
        onClick={() => onPick(row)}
      >
        <span className='bold'>{label}</span>
        <span className='t-muted ms-8px'>
          {m.unit ?? '-'} / {unitPriceLabel(m)}
        </span>
      </button>
    );
  });

  if (variant === 'tableRow') {
    return (
      <>
        <tr>
          <th colSpan={4} className='t-left'>
            품목 선택 (동일 카테고리 {items.length}건)
          </th>
        </tr>
        {inner}
      </>
    );
  }

  return (
    <div className='mb-14px'>
      <p className='bold mb-8px'>품목 선택 (동일 카테고리 {items.length}건)</p>
      {inner}
    </div>
  );
};
