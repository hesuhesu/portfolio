import AudiogramChartPublish from './AudiogramChartPublish';

export const AudiogramPrintPublish = () => {
  return (
    <>
      <div className="au_print_outer">
        <div className="au_print_hdr">
          <img
            src={process.env.PUBLIC_URL + '/assets/icons/logo_print.png'}
            alt=""
          />
          <div>
            하나히어링 보청기 광명센터
            <br />
            경기도 광명시 광명4동 158-511 광천빌딩
            <br />
            T.02-2616-0058
          </div>
        </div>
        <div className="au_print_top">
          <div>
            <div>고객</div>
            <div>홍길동 님 / 남</div>
          </div>
          <div>
            <div>청력 검사일</div>
            <div>2025년 07월 15일</div>
          </div>
        </div>
        <div className="au_print_chart">
          <AudiogramChartPublish labelsFontSize={12} titlesFontSize={14} />
        </div>
        <div className="au_print_tbl">
          <table className="table table-bordered my_table mw-unset w-100">
            <colgroup>
              <col style={{ width: '100px' }} />
              <col style={{ width: '110px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '120px' }} />
            </colgroup>
            <tbody>
              <tr>
                <th className="text-end" colSpan={2}></th>
                <th className="text-center">R</th>
                <th className="text-center">L</th>
              </tr>
              <tr>
                <th colSpan={2}>SRT(어음청취역치)</th>
                <td className="text-end">dB</td>
                <td className="text-end">dB</td>
              </tr>
              <tr>
                <th colSpan={2}>MCL(최적수준)</th>
                <td className="text-end">dB</td>
                <td className="text-end">dB</td>
              </tr>
              <tr>
                <th colSpan={2}>UCL(불쾌수준)</th>
                <td className="text-end">dB</td>
                <td className="text-end">dB</td>
              </tr>
              <tr>
                <th className="gbr" rowSpan={2}>
                  WRS
                  <br />
                  (어음인지도)
                </th>
                <th>Speech Lv</th>
                <td className="text-end">100dB</td>
                <td className="text-end">100dB</td>
              </tr>
              <tr>
                <th>Score</th>
                <td className="text-end">88%</td>
                <td className="text-end">88%</td>
              </tr>
              <tr>
                <th className="gbr" rowSpan={2}>
                  WRS
                  <br />
                  in Noise
                </th>
                <th>Noise Lv</th>
                <td className="text-end">dB</td>
                <td className="text-end">dB</td>
              </tr>
              <tr>
                <th>Score</th>
                <td className="text-end">%</td>
                <td className="text-end">%</td>
              </tr>
              <tr>
                <th colSpan={2}>SRS (문장인지도)</th>
                <td className="text-end">%</td>
                <td className="text-end">%</td>
              </tr>
              <tr>
                <th rowSpan={2}>
                  SRS
                  <br />
                  in Noise
                </th>
                <th>Noise Lv</th>
                <td className="text-end">dB</td>
                <td className="text-end">dB</td>
              </tr>
              <tr>
                <th>Score</th>
                <td className="text-end">%</td>
                <td className="text-end">%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="table_stats mb-0 mt-20px">참고사항 입력</div>
        <p className="au_print_p">
          입력된 내용입니다. 입력된 내용입니다. 입력된 내용입니다. 입력된
          내용입니다. 입력된 내용입니다.
          <br />
          입력된 내용입니다. 입력된 내용입니다. 입력된 내용입니다. 입력된
          내용입니다. 입력된 내용입니다.
          <br />
          입력된 내용입니다. 입력된 내용입니다. 입력된 내용입니다. 입력된
          내용입니다. 입력된 내용입니다.
        </p>
      </div>
      {/* <div className="au_modal_outer">
            <div className="au_modal_content">
                <div className="chartlg_outer">
                    <div className="left">
                      <div className="chartlg">
                        <AudiogramChartPublish labelsFontSize={12} titlesFontSize={14} />
                      </div>
                      <div className="audiogrm_tble_caption">오디오그램 복수 선택시 하단의 정보는 표시되지 않습니다.</div>
                    </div>
                    <div className="right">
                      <div className="dot_colors">
                        <ul>
                          <li><div className="box box1"></div><div><span>정상청력</span></div>불필요</li>
                          <li><div className="box box2"></div><div><span>경도난청</span></div>부분적으로 필요</li>
                          <li><div className="box box3"></div><div><span>중도난청</span></div>대부분의 상황에서 필요</li>
                          <li><div className="box box4"></div><div><span>중고도난청</span></div>모든 상황에서 필요</li>
                          <li><div className="box box5"></div><div><span>고도난청</span></div>모든 상황에서 필요</li>
                          <li><div className="box box6"></div><div><span>심도난청</span></div>인공와우 수술 고려</li>
                        </ul>
                      </div>
                    </div>
                </div>
            </div>
          </div> */}
    </>
  );
};
