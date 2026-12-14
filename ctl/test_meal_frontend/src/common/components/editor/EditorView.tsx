import { Editor } from '@tinymce/tinymce-react';

export default function EditorView({
  content,
  minHeight = 50,
  maxHeight = 500,
}: {
  content: string;
  minHeight?: number;
  maxHeight?: number;
}) {
  return (
    <Editor
      apiKey='gpl' // 무료용 gpl 라이선스
      key={content} // 🔥 content가 바뀌면 Editor 자체를 새로 생성
      value={content}
      disabled
      inline
      init={{
        plugins: 'autoresize',
        menubar: false,
        toolbar: false,
        statusbar: false,
        branding: false,
        promotion: false,
        autoresize_min_height: minHeight,
        min_height: minHeight,
        max_height: maxHeight,
        content_style:
          'body { margin: 0; font-family:NotoSansKR-Regular; font-size:13px }',
      }}
    />
  );
}
