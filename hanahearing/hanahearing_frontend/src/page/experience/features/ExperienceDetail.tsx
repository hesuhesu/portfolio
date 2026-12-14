import React from 'react';
import {
  ExperienceResSchemaType,
  experienceTypeNameOf,
  isCardOnlyExperienceType,
} from '../interface';
import { inventoryTypeNameOf } from '../../../common/inventory/inventoryTypeName';
import { formattedYMD } from '../../../common/utils/formatDay';
import { downloadFileAsBlob } from '../../board/announcement/utils/downloadFileAsBlob';
import { useModal } from '../../../common/hooks/useModal';
import ExperienceAcceptanceViewInner from '../../customer/detail/middle/features/modal/experience/ExperienceAcceptanceViewInner';

interface Props {
  data: ExperienceResSchemaType;
}

/** 체험 상세 기본정보 — 현장청음은 선수금·동의·재고상세 행 숨김 */
export default function ExperienceDetail({ data }: Props) {
  const { handleModal } = useModal();
  const isCardOnly = isCardOnlyExperienceType(data.experienceType);

  // itemDataList가 있으면 사용, 없으면 기존 단일 필드로 fallback
  const itemDataList =
    data.itemDataList && data.itemDataList.length > 0
      ? data.itemDataList
      : [
          {
            inventoryId: data.inventoryId,
            productId: data.productId,
            productName: data.productDetailData?.productName ?? '',
            side: data.side,
            color: '',
            payAmount: data.price,
            serialNumber: data.serialNumber,
            inventoryType: data.inventoryType ?? '',
            inventoryTypeName: inventoryTypeNameOf(data.inventoryType),
          },
        ];

  const handleAcceptance = () => {
    handleModal({
      isOpen: true,
      type: '',
      title: 'T 동의정보',
      modalSize: 'xl',
      contents: <ExperienceAcceptanceViewInner data={data} />,
    });
  };

  return (
    <div className="card mycard mt-20px">
      <div className="card-body">
        <div className="table_stats">기본정보</div>
        <table className="table table-bordered my_table mw-unset">
          <colgroup>
            <col style={{ width: '200px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th>접수 일시</th>
              <td>{formattedYMD(data.receiptAt)}</td>
            </tr>
            {!isCardOnly && (
              <tr className="borderline">
                <th>선수금(보증금)</th>
                <td>{data.price} 원</td>
              </tr>
            )}
            {/* 재고별 정보 반복 — 현장청음은 상품명만 */}
            {itemDataList.map((item, idx) => (
              <React.Fragment key={idx}>
                <tr className={isCardOnly ? 'borderline' : undefined}>
                  <th>상품명</th>
                  <td>{item.productName}</td>
                </tr>
                {!isCardOnly && (
                  <>
                    <tr>
                      <th>재고 구분 / 판매가</th>
                      <td>
                        {inventoryTypeNameOf(item.inventoryType)} /{' '}
                        {item.payAmount}원
                      </td>
                    </tr>
                    <tr>
                      <th>시리얼번호</th>
                      <td>{item.serialNumber}</td>
                    </tr>
                    <tr>
                      <th>방향</th>
                      <td>{item.side}</td>
                    </tr>
                    <tr className="borderline">
                      <th>색상</th>
                      <td>{item.color || '-'}</td>
                    </tr>
                  </>
                )}
              </React.Fragment>
            ))}

            <tr className="borderline">
              <th>T 구분</th>
              <td>{experienceTypeNameOf(data.experienceType)}</td>
            </tr>
            <tr>
              <th>T 기간</th>
              <td>
                {formattedYMD(data?.experienceStartAt)} ~{' '}
                {formattedYMD(data?.experienceEndAt)}
              </td>
            </tr>
            <tr>
              <th>코멘트</th>
              <td>{data?.remark}</td>
            </tr>
            {!isCardOnly && (
              <tr>
                <th>T 동의정보</th>
                <td className="p-5px">
                  <div className="flex-center-end">
                    <button
                      className="btn btn-primary color-2 w-80px h-34px"
                      onClick={handleAcceptance}
                    >
                      확인
                    </button>
                  </div>
                </td>
              </tr>
            )}
            {!isCardOnly &&
              data.fileList?.find((f) => f.fileType === 'ACCEPTANCE') && (
                <tr>
                  <th>T 동의서</th>
                  <td>
                    <a
                      className="link-underline"
                      onClick={() =>
                        downloadFileAsBlob(
                          `${process.env.REACT_APP_FILE_SERVER_URL}/experience/${
                            data.fileList.find(
                              (f) => f.fileType === 'ACCEPTANCE',
                            )!.fileKey
                          }`,
                          data.fileList.find(
                            (f) => f.fileType === 'ACCEPTANCE',
                          )!.fileOrgName,
                        )
                      }
                    >
                      {
                        data.fileList.find((f) => f.fileType === 'ACCEPTANCE')!
                          .fileOrgName
                      }
                    </a>
                  </td>
                </tr>
              )}
            {!isCardOnly && (
              <tr>
                <th>신분증 사본</th>
                <td>
                  {data.fileList?.find((f) => f.fileType === 'IDCOPY') ? (
                    <a
                      className="link-underline"
                      onClick={() =>
                        downloadFileAsBlob(
                          `${process.env.REACT_APP_FILE_SERVER_URL}/experience/${
                            data.fileList.find((f) => f.fileType === 'IDCOPY')!
                              .fileKey
                          }`,
                          data.fileList.find((f) => f.fileType === 'IDCOPY')!
                            .fileOrgName,
                        )
                      }
                    >
                      {
                        data.fileList.find((f) => f.fileType === 'IDCOPY')!
                          .fileOrgName
                      }
                    </a>
                  ) : (
                    '-'
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
