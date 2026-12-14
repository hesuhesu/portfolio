interface Props {
  item: any;
  onBack: () => void;
}

export const InquiryDetail = ({ item, onBack }: Props) => {
  const handleDevice = (productId: number) => {
    const url = `${process.env.PUBLIC_URL}/product/management/${productId}`;
    window.open(url, '_blank');
  };

  // ✅ 이모지별 정보
  const emojiInfo = [
    `👤 작성자: ${item.customerAge} / ${item.customerGender} / ${item.examDate}`,
    `🌟 주 내용: ${item.mainComplaint}`,
    `📈 청력 소견: ${item.hearingFindings}`,
    `🔎 과거 착용 경험 여부: ${item.previousExperience}`,
    `🏠 직업 또는 생활환경: ${item.occupationEnvironment}`,
    `💬 기타 특이사항: ${item.specialNotes}`,
  ];

  return (
    <div className="">
      <h2 className="ai_detail_heading_title">{item.title}</h2>
      {/* ✅ 하나의 회색 배경 영역으로 합치고 줄바꿈 */}
      <div
        className="emoji_info_wrap"
        style={{
          backgroundColor: '#f0f0f0',
          padding: '12px',
          borderRadius: '6px',
          marginBottom: '16px',
          lineHeight: '1.6',
          fontSize: '14px',
        }}
      >
        {emojiInfo.map((text, idx) => (
          <span className="emoji_info_text" key={idx}>
            {text}
            <br />
          </span>
        ))}
      </div>
      <div className="ai_content_wrap completed">
        {item.detailList?.map((detail: any, idx: any) => (
          <div className="ai_content_wrap completed">
            <div
              className="ai_heading_title"
              onClick={
                detail.productId
                  ? () => handleDevice(detail.productId)
                  : undefined
              }
              style={{ cursor: detail.productId ? 'pointer' : 'default' }}
            >
              <span className="ai_heading_text visible">
                {detail.brandModel}
              </span>
            </div>
            <div className="my_ai_textarea my_ai_textfield ai_list_textarea">
              {detail.aiExplanation}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
