import { CustomerMiddleConsultationType } from '../interface';

/** 카드 API(content) · 저장 API(transcript) 공통 상담 원문 */
export function resolveConsultationOriginText(
  values: Pick<CustomerMiddleConsultationType, 'transcript' | 'content'>,
): string {
  const transcript = values.transcript;
  const content = values.content;
  const text = (transcript ?? content ?? '').toString().trim();
  return text;
}
