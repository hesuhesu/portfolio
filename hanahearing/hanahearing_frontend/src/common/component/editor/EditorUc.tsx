import React, { useEffect, useRef, useState } from 'react';

import '../../../tinyMce.css';
import 'tinymce/tinymce';
import 'tinymce/models/dom/model';
import 'tinymce/themes/silver';
import 'tinymce/icons/default';
import 'tinymce/skins/ui/oxide/skin';
import 'tinymce/skins/content/default/content';
import 'tinymce/skins/ui/oxide/content';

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
import 'tinymce/plugins/fullscreen';
import 'tinymce/plugins/importcss';
import 'tinymce/plugins/image';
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
import 'tinymce/plugins/emoticons/js/emojis';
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
  content?: string | null | undefined;
  height?: number;
  fixedHeightWithScroll?: boolean;
  resizable?: boolean;
  className?: string;
  /** CARP 등 밀집 UI — 메뉴바·상태바 숨김, 툴바 축소 */
  compact?: boolean;
  enableImage?: boolean;
  /** 제출 시 `getContent('html')`로 읽기 위한 등록 (공지 댓글 등) */
  onRegisterHtmlGetter?: (getter: () => string) => void;
};

const plugins = [
  'advlist',
  'anchor',
  'autolink',
  'autoresize',
  'charmap',
  'code',
  'fullscreen',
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
  'undo redo | blocks | ' +
  'bold italic forecolor | ' +
  'alignleft aligncenter alignright alignjustify | ' +
  'bullist numlist | ' +
  'outdent indent | ' +
  'link | ' +
  'table tableprops tablecellprops';

const compactToolbar = 'undo redo | bold italic | bullist numlist | link table';

export default function EditorUc<T extends FieldValues>(props: Props<T>) {
  const {
    control,
    name,
    content,
    height = 400,
    fixedHeightWithScroll = false,
    resizable = false,
    className,
    compact = false,
    enableImage = false,
    onRegisterHtmlGetter,
  } = props;
  const editorRef = useRef<any>(null);
  const { field } = useController({ control: control, name: name });

  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCanRender(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (!canRender) {
    return null;
  }

  // reset/setValue 직후 부모 useWatch(content)가 빈 문자열로 한 박자 늦을 수 있어, 그때는 RHF field 값을 Tiny에 넘긴다.
  const contentStr = String(content ?? '');
  const fieldStr = String(field.value ?? '');
  const editorValue = contentStr.trim() !== '' ? contentStr : fieldStr;

  const wrapperClassName = [className, compact ? 'editor_uc_compact' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClassName}>
      <E
        licenseKey="gpl"
        value={editorValue}
        onInit={(_evt, editor) => {
          editorRef.current = editor;
          onRegisterHtmlGetter?.(() => editor.getContent({ format: 'html' }));
        }}
        onEditorChange={(value) => field.onChange(value)}
        init={{
          menubar: compact
            ? false
            : 'file edit view insert format tools table help',
          menu: compact
            ? undefined
            : {
                file: {
                  title: '파일',
                  items: 'restoredraft | print', // ✅ "newdocument" 제거
                },
                insert: {
                  title: '삽입',
                  items: enableImage
                    ? 'link image anchor charmap hr pagebreak nonbreaking insertdatetime | table'
                    : 'link anchor charmap hr pagebreak nonbreaking insertdatetime | table',
                },
              },
          height: height,
          plugins: [
            ...(fixedHeightWithScroll
              ? plugins.filter((plugin) => plugin !== 'autoresize')
              : plugins),
            ...(enableImage ? ['image'] : []),
          ],
          toolbar: compact
            ? compactToolbar
            : enableImage
              ? `${toolbar} | image`
              : toolbar,
          content_style:
            'body { font-family:NotoSansKR-Regular; font-size:13px; overflow-y:auto; }',
          min_height: height,
          max_height: fixedHeightWithScroll && !resizable ? height : undefined,
          resize: resizable ? 'both' : !fixedHeightWithScroll,
          language: 'ko_KR',
          language_url: process.env.PUBLIC_URL + '/tinymce/langs/ko_KR.js',
          paste_data_images: enableImage,
          promotion: false,
          statusbar: compact ? false : resizable,
          branding: false,
          // true이면 images_upload_handler 없을 때 업로드 실패·본문에서 이미지 유실됨 → data URL로 본문에 유지
          automatic_uploads: false,
          file_picker_types: enableImage ? 'image' : undefined,
          file_picker_callback: enableImage
            ? (callback: (url: string, meta?: { title?: string }) => void) => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'image/*';
                input.onchange = () => {
                  const file = input.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    callback(reader.result as string, { title: file.name });
                  };
                  reader.readAsDataURL(file);
                };
                input.click();
              }
            : undefined,

          convert_urls: false, // URL 변환 방지
          relative_urls: false, // 상대 URL 사용 안 함
          remove_script_host: false, // 호스트 제거 안 함
          link_assume_external_targets: true, // 외부 링크로 가정
          link_default_protocol: 'https', // 기본 프로토콜 설정
        }}
      />
    </div>
  );
}
