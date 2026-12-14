import { FilesTreePublish } from './common/FilesTreePublish';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { FooterPublish } from './common/FooterPublish';

export const ProductClassificationPublish2 = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">상품분류</h3>
              <div className="page_leftbar">
                <div className="page_left_container">
                  <div className="card mycard">
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between">
                        <h3 className="card_heading  mb-20px">상품분류</h3>
                        <button className="btn btn-light color-3 w-54px btn_xs ms-20px">
                          추가
                        </button>
                      </div>
                      <FilesTreePublish
                        file={{
                          id: 1,
                          name: '상품분류',
                          open: true,
                          children: [
                            {
                              id: 2,
                              name: '보청기',
                              children: [
                                {
                                  id: 3,
                                  name: 'Starkey',
                                  children: [
                                    {
                                      id: 4,
                                      name: 'Starkey-a',
                                      children: [],
                                    },
                                    {
                                      id: 5,
                                      name: 'Starkey-b',
                                      children: [],
                                    },
                                    {
                                      id: 6,
                                      name: 'Starkey-c',
                                      children: [],
                                    },
                                  ],
                                },
                                {
                                  id: 2,
                                  name: 'Beltone',
                                  children: [
                                    {
                                      id: 3,
                                      name: 'Beltone1',
                                      children: [],
                                    },
                                    {
                                      id: 3,
                                      name: 'Beltone-a',
                                      children: [
                                        {
                                          id: 3,
                                          name: 'Beltone-a-1',
                                          children: [],
                                        },
                                      ],
                                    },
                                  ],
                                },
                                {
                                  id: 2,
                                  name: 'WIDEX',
                                  children: [],
                                },
                              ],
                            },
                            {
                              id: 2,
                              name: '배터리',
                              children: [
                                {
                                  id: 2,
                                  name: '배터리-a',
                                  children: [],
                                },
                                {
                                  id: 2,
                                  name: '배터리-b',
                                  children: [],
                                },
                                {
                                  id: 2,
                                  name: '배터리-c',
                                  children: [],
                                },
                              ],
                            },
                          ],
                        }}
                        depth={1}
                      />
                    </div>
                  </div>
                </div>
                <div className="page_right_container">
                  <div className="card mycard">
                    <div className="card-body">
                      <h3 className="card_heading mb-20px">
                        상품분류 상세 정보
                      </h3>
                      <div className="table_scroll mb-25px">
                        <table className="table table-bordered my_table table_detail">
                          <colgroup>
                            <col style={{ width: '200px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>분류명</th>
                              <td className="p-4px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>분류코드</th>
                              <td className="p-4px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>상위분류</th>
                              <td className="p-4px">
                                <input
                                  type="text"
                                  className="form-control"
                                  disabled={true}
                                />
                              </td>
                            </tr>
                            <tr>
                              <th>생성일</th>
                              <td className="p-4px">
                                <input
                                  type="text"
                                  className="form-control"
                                  disabled={true}
                                />
                              </td>
                            </tr>
                            <tr>
                              <th>수정일</th>
                              <td className="p-4px">
                                <input
                                  type="text"
                                  className="form-control"
                                  disabled={true}
                                />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className="row mt-25px">
                        <div className="col-12 d-flex align-items-center justify-content-end">
                          <button className="btn btn-primary w-90px btn_md">
                            저장
                          </button>
                          <button className="btn btn-light color-4 w-90px btn_md ms-5px">
                            취소
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
