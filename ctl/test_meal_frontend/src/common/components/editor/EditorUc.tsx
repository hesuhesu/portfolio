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
import 'tinymce/plugins/autosave';
import 'tinymce/plugins/charmap';
import 'tinymce/plugins/code';
import 'tinymce/plugins/codesample';
import 'tinymce/plugins/directionality';
import 'tinymce/plugins/emoticons';
import 'tinymce/plugins/emoticons/js/emojis';
import 'tinymce/plugins/fullscreen';
import 'tinymce/plugins/image';
import 'tinymce/plugins/importcss';
import 'tinymce/plugins/insertdatetime';
import 'tinymce/plugins/link';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/media';
import 'tinymce/plugins/nonbreaking';
import 'tinymce/plugins/pagebreak';
import 'tinymce/plugins/preview';
import 'tinymce/plugins/quickbars';
import 'tinymce/plugins/save';
import 'tinymce/plugins/searchreplace';
import 'tinymce/plugins/table';
import 'tinymce/plugins/visualblocks';
import 'tinymce/plugins/visualchars';
import 'tinymce/plugins/wordcount';

import { Editor as E } from '@tinymce/tinymce-react';
import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from 'react-hook-form';

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  className?: string;
  content?: string | null | undefined;
  height?: number;
  placeholder?: string;
  maxImageWidth?: number;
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
  'insertdatetime',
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

export default function EditorUc<T extends FieldValues>(props: Props<T>) {
  const {
    control,
    name,
    content,
    height = 400,
    maxImageWidth = 1600,
    className,
    placeholder,
  } = props;
  const editorRef = useRef<any>(null);

  // useController에 기본값을 명시적으로 줌 (초기 컨트롤러 값 안전성)
  const { field } = useController({
    control: control,
    name: name,
    // defaultValue는 반드시 제공 (빈 문자열이라도)
    defaultValue: (content ?? '') as any,
  });

  const [isLoading, setIsLoading] = useState(true);

  // 에디터 준비가 끝났을 때 에디터에 field.value(=form값) 주입
  const handleInit = (_evt: any, editor: any) => {
    editorRef.current = editor;
    // 에디터가 준비되면 RHF의 현재값을 강제로 세팅
    try {
      const v = field.value ?? '';
      // setContent는 값이 비어있어도 괜찮음
      editor.setContent(typeof v === 'string' ? v : '');
      setIsLoading(false);
    } catch (err) {
      // 안전하게 무시
      // console.warn('Editor setContent failed', err);
      setIsLoading(false);
    }
  };

  // field.value가 바뀔 때(부모에서 reset 등) 에디터 동기화
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const v = field.value ?? '';
    // 현재 에디터 내용과 다르면 갱신
    try {
      const current = editor.getContent();
      if ((current ?? '') !== (v ?? '')) {
        editor.setContent(typeof v === 'string' ? v : '');
      }
    } catch (err) {
      // ignore
    }
  }, [field.value]);

  return (
    <div className={`editor-loading-wrap ${className}`}>
      {isLoading && (
        <div className='editor-spinner-overlay'>
          <div className='spinner' />
        </div>
      )}
      <E
        licenseKey='gpl'
        value={field.value ?? ''}
        onInit={handleInit}
        onEditorChange={(value) => {
          // TinyMCE 이벤트로 바뀌면 RHF에 알림
          field.onChange(value ?? '');
        }}
        init={{
          menubar: 'file edit view insert format tools table help',
          menu: {
            file: {
              title: '파일',
              items: 'newdocument restoredraft | print | image',
            },
            insert: {
              title: '삽입',
              items:
                'image link anchor charmap hr pagebreak insertdatetime | table',
            },
          },

          placeholder,

          height,
          min_height: height,

          plugins: plugins,
          toolbar: toolbar,

          content_style:
            'body { font-family:NotoSansKR-Regular; font-size:13px }',

          language: 'ko_KR',
          language_url: import.meta.env.PUBLIC_URL + '/tinymce/langs/ko_KR.js',

          paste_data_images: true,
          branding: false,
          promotion: false,
          statusbar: false,

          images_upload_handler: async (blobInfo, progress) => {
            const img = document.createElement('img');
            const reader = new FileReader();
            return new Promise((resolve) => {
              reader.onload = (e) => {
                const img = new Image();
                img.src = e.target?.result as string;
                img.onload = () => {
                  const canvas = document.createElement('canvas');
                  const maxWidth = maxImageWidth;
                  const scale = img.width > maxWidth ? maxWidth / img.width : 1;
                  canvas.width = img.width * scale;
                  canvas.height = img.height * scale;
                  const ctx = canvas.getContext('2d');
                  ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
                  const resizedBase64 = canvas.toDataURL(blobInfo.blob().type);
                  resolve(resizedBase64);
                };
              };
              reader.readAsDataURL(blobInfo.blob());
            });
          },

          file_picker_types: 'image',
          file_picker_callback: (cb, _value, meta) => {
            if (meta.filetype === 'image') {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = 'image/*';
              input.onchange = function () {
                const file = (this as any).files[0];
                const reader = new FileReader();
                reader.onload = () => {
                  cb(reader.result as string, { title: file.name });
                };
                reader.readAsDataURL(file);
              };
              input.click();
            }
          },
        }}
      />
    </div>
  );
}
