/** 퍼블리싱 챗봇 아이콘 경로 — VITE_BASE_URL 기준 */
export const chatbotPublishIconUrl = (fileName: string) =>
  `${import.meta.env.VITE_BASE_URL}/assets/icons/${fileName}`;
