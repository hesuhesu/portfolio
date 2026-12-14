import { useEffect, useRef, useState } from 'react';

import 'tinymce/tinymce';
import 'tinymce/icons/default';
import 'tinymce/models/dom/model';
import 'tinymce/skins/content/default/content';
import 'tinymce/skins/ui/oxide/content';
import 'tinymce/skins/ui/oxide/skin';
import 'tinymce/themes/silver';
import '../../../styles/common/tinyMce.css';

import 'tinymce/plugins/advlist';
import 'tinymce/plugins/anchor';
import 'tinymce/plugins/autolink';
import 'tinymce/plugins/autoresize';
import 'tinymce/plugins/charmap';
import 'tinymce/plugins/code';
import 'tinymce/plugins/fullscreen';
import 'tinymce/plugins/image';
import 'tinymce/plugins/link';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/media';
import 'tinymce/plugins/preview';
import 'tinymce/plugins/searchreplace';
import 'tinymce/plugins/table';
import 'tinymce/plugins/visualblocks';
import 'tinymce/plugins/wordcount';

import { Editor as E } from '@tinymce/tinymce-react';

type Props = {
  value: string;
  setValue: (value: string) => void;
  height?: number;
  maxImageWidth?: number;
  className?: string;
  placeholder?: string;
};

const plugins = [
  'advlist',
  'anchor',
  'autolink',
  'autoresize',
  'charmap',
  'code',
  'fullscreen',
  'image',
  'link',
  'lists',
  'media',
  'preview',
  'searchreplace',
  'table',
  'visualblocks',
  'wordcount',
];

const toolbar =
  'undo redo | blocks | bold italic forecolor | ' +
  'alignleft aligncenter alignright alignjustify | ' +
  'bullist numlist | outdent indent | ' +
  'link image media | table tableprops tablecellprops';

export default function EditorC({
  value,
  setValue,
  height = 400,
  maxImageWidth = 1600,
  className,
  placeholder,
}: Props) {
  const editorRef = useRef<any>(null);

  const [isLoading, setIsLoading] = useState(true);

  // 에디터 준비가 끝났을 때 에디터에 field.value(=form값) 주입
  const handleInit = (_evt: any, editor: any) => {
    editorRef.current = editor;
    // 에디터가 준비되면 RHF의 현재값을 강제로 세팅
    try {
      const v = value ?? '';
      // setContent는 값이 비어있어도 괜찮음
      editor.setContent(typeof v === 'string' ? v : '');
      setIsLoading(false);
    } catch (err) {
      // 안전하게 무시
      // console.warn('Editor setContent failed', err);
      setIsLoading(false);
    }
  };

  // 외부 value 변경 시 에디터 동기화
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    const current = editor.getContent();
    if (current !== value) {
      editor.setContent(value ?? '');
    }
  }, [value]);

  return (
    <div className={`editor-loading-wrap ${className}`}>
      {isLoading && (
        <div className='editor-spinner-overlay'>
          <div className='spinner' />
        </div>
      )}
      <E
        licenseKey='gpl'
        value={value ?? ''}
        onInit={handleInit}
        onEditorChange={(val) => {
          setValue(val ?? '');
        }}
        init={{
          height,
          min_height: height,
          plugins,
          toolbar,
          menubar: 'file edit view insert format tools table help',

          placeholder,

          content_style:
            'body { font-family:NotoSansKR-Regular; font-size:15px }',

          language: 'ko_KR',
          language_url: import.meta.env.PUBLIC_URL + '/tinymce/langs/ko_KR.js',

          paste_data_images: true,
          branding: false,
          promotion: false,
          statusbar: false,

          images_upload_handler: async (blobInfo) => {
            return new Promise((resolve) => {
              const reader = new FileReader();
              reader.onload = (e) => {
                const img = new Image();
                img.src = e.target?.result as string;

                img.onload = () => {
                  const canvas = document.createElement('canvas');
                  const scale =
                    img.width > maxImageWidth ? maxImageWidth / img.width : 1;

                  canvas.width = img.width * scale;
                  canvas.height = img.height * scale;

                  const ctx = canvas.getContext('2d');
                  ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

                  resolve(canvas.toDataURL(blobInfo.blob().type));
                };
              };
              reader.readAsDataURL(blobInfo.blob());
            });
          },
        }}
      />
    </div>
  );
}
