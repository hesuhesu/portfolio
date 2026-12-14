export default function AudiogramLegend() {
  return (
    <div className="dot_colors audiogram_view_legend">
      <ul>
        <li>
          <div className="box box1"></div>
          <div>
            <span>정상청력</span>
          </div>
          불필요
        </li>
        <li>
          <div className="box box2"></div>
          <div>
            <span>경도난청</span>
          </div>
          부분적으로 필요
        </li>
        <li>
          <div className="box box3"></div>
          <div>
            <span>중도난청</span>
          </div>
          대부분의 상황에서 필요
        </li>
        <li>
          <div className="box box4"></div>
          <div>
            <span>중고도난청</span>
          </div>
          모든 상황에서 필요
        </li>
        <li>
          <div className="box box5"></div>
          <div>
            <span>고도난청</span>
          </div>
          모든 상황에서 필요
        </li>
        <li>
          <div className="box box6"></div>
          <div>
            <span>심도난청</span>
          </div>
          인공와우 수술 고려
        </li>
      </ul>
    </div>
  );
}
