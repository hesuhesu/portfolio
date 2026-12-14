import { TreeNodeType } from '../../../../common/component/tree/Tree';

interface Props {
  productCategoryDetail: any | null;
  currentNode: TreeNodeType | null;
  toggleModify: () => any;
  btnDelete: () => any;
}

export default function Right({
  productCategoryDetail,
  currentNode,
  toggleModify,
  btnDelete,
}: Props) {
  return (
    <div className="page_right_container">
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">상품분류 상세 정보</h3>
          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>분류명</th>
                  <td>
                    {currentNode?.mainType === 'main'
                      ? currentNode?.name
                      : currentNode?.type === 'manufacturer'
                        ? productCategoryDetail?.categoryName
                        : currentNode?.type === 'platform'
                          ? productCategoryDetail?.platformName
                          : currentNode?.type === 'type'
                            ? productCategoryDetail?.hearingAidType
                            : currentNode?.type === 'output'
                              ? productCategoryDetail?.hearingAidOutput
                              : currentNode?.type === 'battery'
                                ? productCategoryDetail?.hearingAidBattery
                                : ''}
                  </td>
                </tr>
                <tr>
                  <th>분류코드</th>
                  <td>{productCategoryDetail?.categoryCode}</td>
                </tr>
                <tr>
                  <th>상위분류</th>
                  <td>
                    {currentNode?.mainType === 'main'
                      ? ''
                      : currentNode?.type === 'manufacturer'
                        ? currentNode?.mainType === 'platform'
                          ? '플랫폼별 분류'
                          : currentNode?.mainType === 'type'
                            ? '타입별 분류'
                            : currentNode?.mainType === 'output'
                              ? '출력별 분류'
                              : currentNode?.mainType === 'battery'
                                ? '배터리별 분류'
                                : ''
                        : productCategoryDetail?.parentCategoryName}
                  </td>
                </tr>
                <tr>
                  <th>생성일</th>
                  <td>{productCategoryDetail?.createdAt}</td>
                </tr>
                <tr>
                  <th>수정일</th>
                  <td>{productCategoryDetail?.updatedAt}</td>
                </tr>
                {currentNode?.type === 'manufacturer' && (
                  <tr>
                    <th>대표이미지</th>
                    <td>
                      {productCategoryDetail?.logoFile && (
                        <img
                          src={
                            process.env.REACT_APP_FILE_SERVER_URL +
                            `/manufacturer/${productCategoryDetail.logoFile?.fileKey}`
                            // process.env.PUBLIC_URL + '/assets/images/ex_img01.png'
                          }
                          alt=""
                          style={{
                            height: '187px',
                            width: 'auto',
                            objectFit: 'contain',
                          }}
                        />
                      )}
                    </td>
                  </tr>
                )}
                {currentNode?.mainType === 'platform' &&
                  currentNode?.type === 'platform' && (
                    <tr>
                      <th>보조금 지원 여부</th>
                      <td>
                        {productCategoryDetail ? (
                          <>
                            {productCategoryDetail?.canSubsidy ? (
                              <span className="pill_status color-2 h-30px">
                                지원
                              </span>
                            ) : (
                              <span className="pill_status color-3 h-30px">
                                미지원
                              </span>
                            )}
                          </>
                        ) : (
                          <></>
                        )}
                      </td>
                    </tr>
                  )}
              </tbody>
            </table>
          </div>

          <div className="row mt-25px">
            <div className="col-12 d-flex align-items-center justify-content-end">
              <button
                className="btn btn-light color-2 w-90px btn_md"
                disabled={!currentNode || currentNode?.id == 0}
                onClick={toggleModify}
              >
                수정
              </button>
              <button
                className="btn btn-danger w-90px btn_md ms-5px"
                disabled={!currentNode || currentNode?.id == 0}
                onClick={btnDelete}
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
