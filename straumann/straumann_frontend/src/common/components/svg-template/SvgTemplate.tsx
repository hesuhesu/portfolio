import dayjs from 'dayjs';
import { useMemo } from 'react';
import TaxTemplateSvg from '../../../../public/taxTemplate.png';
import { GetVendorCommonDetailForm } from '../../../interfaces/기타거래처관련';
import { GetTaxFormList } from '../../../interfaces/세금계산서';
import { formatComma } from '../../utils/formatComma';

// 🔥 A4 mm → px 변환 (96dpi 기준)
const mmToPx = (mm: number) => (mm * 96) / 25.4;

type AmountPositionResult = {
  map: Record<number, string>;
  maxVisibleIndex: number;
};

const amountPosition = [
  { index: 1, left: 37 },
  { index: 2, left: 42.5 },
  { index: 3, left: 48 },
  { index: 4, left: 53 },
  { index: 5, left: 59 },
  { index: 6, left: 64.5 },
  { index: 7, left: 70 },
  { index: 8, left: 75 },
  { index: 9, left: 80.5 },
  { index: 10, left: 86 },
  { index: 11, left: 91.5 },
  { index: 12, left: 97 },
  { index: 13, left: 102 },
];

const SvgTemplate = ({
  data,
  getVendorCommonDetail,
}: {
  data: GetTaxFormList;
  getVendorCommonDetail: GetVendorCommonDetailForm;
}) => {
  const bizNumberArr = useMemo(() => {
    return getVendorCommonDetail?.bizNumber?.split('') ?? [];
  }, [getVendorCommonDetail]);

  type AmountPositionResult = {
    map: Record<number, string>;
    maxVisibleIndex: number;
  };

  /**
   * 1 index = 조
   * 13 index = 1원
   */
  const getAmountPositionMap = (
    amount?: number | string,
  ): AmountPositionResult => {
    if (!amount && amount !== 0) {
      return {
        map: {},
        maxVisibleIndex: 13,
      };
    }

    const numeric = String(amount).replace(/[^0-9]/g, '');

    const padded = numeric.padStart(13, '0');

    const map: Record<number, string> = {};

    padded.split('').forEach((num, idx) => {
      map[idx + 1] = num;
    });

    // 가장 처음 등장하는 0이 아닌 index
    const firstNonZeroIndex =
      padded.split('').findIndex((num) => num !== '0') + 1;

    return {
      map,
      maxVisibleIndex: firstNonZeroIndex <= 0 ? 13 : firstNonZeroIndex,
    };
  };

  const baseAmountData = getAmountPositionMap(data?.baseAmount);
  const taxAmountData = getAmountPositionMap(data?.taxAmount);

  return (
    <div
      style={{
        width: `${mmToPx(210)}px`,
        height: `${mmToPx(297)}px`,
        position: 'relative',
        fontFamily: 'Noto Sans KR, Pretendard, sans-serif',
      }}
    >
      <img
        src={TaxTemplateSvg}
        crossOrigin='anonymous'
        style={{
          width: `100%`,
          height: `${mmToPx(175)}px`,
          display: 'block',
        }}
      />
      {/** 공급자 작성 - 혹시 몰라 작성 */}
      {/** 등록번호 순서대로 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(40)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        2
      </span>
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(47)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        1
      </span>
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(53)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        4
      </span>
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(65)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        8
      </span>
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(71)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        6
      </span>
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(83)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        1
      </span>
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(89)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        8
      </span>
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(95)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        9
      </span>
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(101)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        0
      </span>
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(107)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        9
      </span>
      {/** 공급자 상호명 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(40)}px`,
          top: `${mmToPx(65)}px`,
        }}
      >
        스트라우만덴탈코리아 주식회사
      </span>
      {/** 공급자 대표자 성명 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(94)}px`,
          top: `${mmToPx(65)}px`,
        }}
      >
        로콕키엔
      </span>
      {/** 공급자 사업자 주소 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(40)}px`,
          top: `${mmToPx(75.5)}px`,
        }}
      >
        서울시 강남구 영동대로511, 1005호(트레이드타워)
      </span>
      {/** 공급자 업태 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(40)}px`,
          top: `${mmToPx(84)}px`,
        }}
      >
        도소매
      </span>
      {/** 공급자 종목 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(94)}px`,
          top: `${mmToPx(84)}px`,
        }}
      >
        치과용기자재
      </span>
      {/** 공급받는 자 작성 - 작성 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(169)}px`,
          top: `${mmToPx(53)}px`,
        }}
      >
        {getVendorCommonDetail && getVendorCommonDetail?.bizNumber
          ? getVendorCommonDetail?.bizNumber
          : '-'}
      </span>
      {/** 공급받는 자 상호명 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(146)}px`,
          top: `${mmToPx(65)}px`,
        }}
      >
        {getVendorCommonDetail && getVendorCommonDetail?.name
          ? getVendorCommonDetail?.name
          : '-'}
      </span>
      {/** 공급받는 자 대표자 성명 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(195)}px`,
          top: `${mmToPx(65)}px`,
        }}
      >
        {getVendorCommonDetail && getVendorCommonDetail?.representative
          ? getVendorCommonDetail?.representative
          : '-'}
      </span>
      {/** 공급받는 자 사업자 주소 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(146)}px`,
          top: `${mmToPx(75.5)}px`,
        }}
      >
        {getVendorCommonDetail && getVendorCommonDetail?.street1
          ? getVendorCommonDetail.street1
          : '-' +
            ' ' +
            (getVendorCommonDetail && getVendorCommonDetail?.street2
              ? getVendorCommonDetail?.street2
              : '-')}
      </span>
      {/** 공급받는 자 업태 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(146)}px`,
          top: `${mmToPx(84)}px`,
        }}
      >
        {getVendorCommonDetail && getVendorCommonDetail?.typeOfIndustry
          ? getVendorCommonDetail?.typeOfIndustry
          : '-'}
      </span>
      {/** 공급받는 자 종목 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(190)}px`,
          top: `${mmToPx(84)}px`,
        }}
      >
        {getVendorCommonDetail && getVendorCommonDetail?.typeOfBusiness
          ? getVendorCommonDetail?.typeOfBusiness
          : '-'}
      </span>

      {/* 공급가액 세액 상위 각 파트 */}
      {/* 공급가액 */}
      {amountPosition.map((item) => {
        if (item.index < baseAmountData.maxVisibleIndex) {
          return null;
        }

        return (
          <span
            key={`base-${item.index}`}
            className='svg-common-option'
            style={{
              left: `${mmToPx(item.left)}px`,
              top: `${mmToPx(107.5)}px`,
            }}
          >
            {baseAmountData.map[item.index]}
          </span>
        );
      })}
      {/* 세액 */}
      {amountPosition.map((item) => {
        if (item.index < taxAmountData.maxVisibleIndex) {
          return null;
        }

        return (
          <span
            key={`tax-${item.index}`}
            className='svg-common-option'
            style={{
              left: `${mmToPx(item.left + 64)}px`,
              top: `${mmToPx(107.5)}px`,
            }}
          >
            {taxAmountData.map[item.index]}
          </span>
        );
      })}

      {/* 월 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(7.5)}px`,
          top: `${mmToPx(121.5)}px`,
        }}
      >
        {dayjs(data?.invoiceDate).format('MM')}
      </span>

      {/* 일 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(16)}px`,
          top: `${mmToPx(121.5)}px`,
        }}
      >
        {dayjs(data?.invoiceDate).format('DD')}
      </span>

      {/* 품목 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(25)}px`,
          top: `${mmToPx(121.5)}px`,
        }}
      >
        치과재료
      </span>

      {/* 공급가액 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(127)}px`,
          top: `${mmToPx(121.5)}px`,
        }}
      >
        {data?.baseAmount ? formatComma(data.baseAmount) : '-'}
      </span>

      {/* 세액 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(164)}px`,
          top: `${mmToPx(121.5)}px`,
        }}
      >
        {data?.taxAmount ? formatComma(data.taxAmount) : '-'}
      </span>

      {/* 합계금액 */}
      <span
        className='svg-common-option'
        style={{
          left: `${mmToPx(8.5)}px`,
          top: `${mmToPx(159.5)}px`,
        }}
      >
        {data?.baseAmount ? formatComma(data.baseAmount) : '-'}
      </span>

      {/* 하단 안내문 */}
      <span
        style={{
          position: 'absolute',
          left: `${mmToPx(50)}px`,
          top: `${mmToPx(185)}px`,
          fontSize: '13px',
          fontWeight: '700',
          lineHeight: '18px',
          transform: 'scaleY(1.1)',
          transformOrigin: 'top',
        }}
      >
        해당 파일은 단순 뷰어용 으로 국세청 홈텍스로 신고된 세금계산서를
        확인부탁드립니다
      </span>
    </div>
  );
};

export default SvgTemplate;
