import dayjs from 'dayjs';
import { ProductManagementDetailMapType } from '../../interface/detail';
import useDownloadFile from '../../../../../common/hooks/useDownloadFile';
import EmptyTr from '../../../../../common/component/EmptyTr';
import React from 'react';
import { useAtomValue } from 'jotai/index';
import { jwtInfo } from '../../../../../common/state';
import EditorView from '../../../../../common/component/editor/EditorView';
import { useGetProductListOutput } from '../../list/hooks/useGetProductListOutput';

interface Props {
  productDetail: ProductManagementDetailMapType;
  goToList: () => any;
  toggleModify: () => any;
  btnDelete: () => any;
}

export default function Detail({
  productDetail,
  goToList,
  toggleModify,
  btnDelete,
}: Props) {
  const jwt = useAtomValue(jwtInfo);

  const { downloadFile } = useDownloadFile();

  // 출력 셀렉트 옵션
  const { outputList } = useGetProductListOutput(
    String(productDetail.productDetailData.manufacturerId) || '',
    '',
    true,
    '선택',
  );

  console.log(productDetail, 'productDetail');

  return (
    <>
      {productDetail.productDetailData.categoryId == 1 && (
        <div className="card mycard mb-20px">
          <div className="card-body">
            <div className="d-flex align-items-start justify-content-between mb-20px">
              <h3 className="card_heading">상세정보</h3>
            </div>

            <div className="table_scroll">
              <table className="table table-bordered my_table">
                <colgroup>
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '20.83%' }} />
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '20.83%' }} />
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '20.83%' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>상품 표준명</th>
                    <td>{productDetail.productDetailData.standardName}</td>
                    <th>상품단위</th>
                    <td>{productDetail.productDetailData.productUnit}</td>
                    <th>보증 기간</th>
                    <td>{productDetail.productDetailData.warrantyPeriod}</td>
                  </tr>
                  <tr>
                    <th>형태</th>
                    <td>
                      {productDetail.productDetailData.hearingAidTypeName}
                    </td>
                    <th>종류</th>
                    <td>
                      {productDetail.productDetailData.hearingAidTypeKor === 'B'
                        ? '귓속형'
                        : productDetail.productDetailData.hearingAidTypeKor ===
                            'C'
                          ? '귀걸이형'
                          : ''}
                    </td>
                    <th>전원 방식</th>
                    <td>
                      {productDetail.productDetailData.chargingType === 'BA'
                        ? '배터리'
                        : productDetail.productDetailData.chargingType === 'CH'
                          ? '충전형'
                          : ''}
                    </td>
                  </tr>
                  <tr>
                    <th>출력</th>
                    <td className="px-6px" colSpan={3}>
                      <div className="tokens_outer">
                        <ul className="tokens_list no-p">
                          {productDetail.productDetailData.hearingAidOutput
                            ?.split('|')
                            .filter((el) => el && el !== '')
                            .map((el, idx) => (
                              <li>
                                <div>
                                  {
                                    outputList?.find(
                                      (o: any) => o.hearingAidOutputId == el,
                                    )?.hearingAidOutput
                                  }
                                </div>
                              </li>
                            ))}
                        </ul>
                      </div>
                    </td>
                    <th>배터리 종류</th>
                    <td>{productDetail.productDetailData.batteryName}</td>
                  </tr>
                  <tr>
                    <th>상품 설명</th>
                    <td className="py-10px" colSpan={5}>
                      <EditorView
                        content={productDetail.productDetailData.description}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>상세스펙</th>
                    <td className="py-10px" colSpan={5}>
                      <EditorView
                        content={productDetail.productDetailData.spec}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>
                      메뉴얼/카달로그/펌웨어/
                      <br />
                      실행(설치)파일/등록필증
                    </th>
                    <td className="py-10px" colSpan={5}>
                      <table className="table table-bordered my_table">
                        <colgroup>
                          <col style={{ width: '15.62%' }} />
                          <col style={{ width: '53.5%' }} />
                          <col style={{ width: '23.04%' }} />
                          <col />
                        </colgroup>
                        <thead>
                          <tr>
                            <th>구분</th>
                            <th>내용</th>
                            <th>첨부파일</th>
                            <th>날짜</th>
                          </tr>
                        </thead>
                        <tbody>
                          {Object.keys(productDetail.filesByType).filter(
                            (el) => el !== 'THUMBNAIL',
                          ).length === 0 ? (
                            <EmptyTr />
                          ) : (
                            <>
                              {productDetail.filesByType.MANUAL?.map((el) => (
                                <tr>
                                  <td>[매뉴얼]</td>
                                  <td>{el.description}</td>
                                  <td>
                                    <a
                                      className="link-underline"
                                      onClick={() =>
                                        downloadFile(
                                          'product',
                                          el.fileKey,
                                          el.fileOrgName,
                                        )
                                      }
                                    >
                                      {el.fileOrgName}
                                    </a>
                                  </td>
                                  <td>
                                    {dayjs(el.createdAt).isValid() &&
                                      dayjs(el.createdAt).format('YYYY-MM-DD')}
                                  </td>
                                </tr>
                              ))}
                              {productDetail.filesByType.EXE?.map((el) => (
                                <tr>
                                  <td>[실행(설치)파일]</td>
                                  <td>{el.description}</td>
                                  <td>
                                    <a
                                      className="link-underline"
                                      onClick={() =>
                                        downloadFile(
                                          'product',
                                          el.fileKey,
                                          el.fileOrgName,
                                        )
                                      }
                                    >
                                      {el.fileOrgName}
                                    </a>
                                  </td>
                                  <td>
                                    {dayjs(el.createdAt).isValid() &&
                                      dayjs(el.createdAt).format('YYYY-MM-DD')}
                                  </td>
                                </tr>
                              ))}
                              {productDetail.filesByType.CERT?.map((el) => (
                                <tr>
                                  <td>[등록필증]</td>
                                  <td>{el.description}</td>
                                  <td>
                                    <a
                                      className="link-underline"
                                      onClick={() =>
                                        downloadFile(
                                          'product',
                                          el.fileKey,
                                          el.fileOrgName,
                                        )
                                      }
                                    >
                                      {el.fileOrgName}
                                    </a>
                                  </td>
                                  <td>
                                    {dayjs(el.createdAt).isValid() &&
                                      dayjs(el.createdAt).format('YYYY-MM-DD')}
                                  </td>
                                </tr>
                              ))}
                            </>
                          )}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      <div className="row mb-20px">
        <div className="col-6 d-flex align-items-center justify-content-start">
          <button className="btn btn-light btn_md w-90px " onClick={goToList}>
            목록
          </button>
        </div>
        <div className="col-6 d-flex align-items-center justify-content-end">
          {jwt?.role === '1' && (
            <>
              <button
                className="btn btn-light color-2 btn_md w-90px me-5px"
                onClick={toggleModify}
              >
                수정
              </button>
              <button
                className="btn btn-danger btn_md w-90px"
                onClick={btnDelete}
              >
                삭제
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
