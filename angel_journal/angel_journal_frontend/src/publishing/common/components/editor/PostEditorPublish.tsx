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

export default function PostEditorPublish<T extends FieldValues>(
  props: Props<T>,
) {
  const { control, name, content, height = 400 } = props;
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

  return (
    <E
      licenseKey='gpl'
      value={content ?? ''}
      onInit={(_evt, editor) => {
        editorRef.current = editor;
      }}
      onEditorChange={(value) => field.onChange(value)}
      init={{
        menubar: true,
        height: height,
        plugins: plugins,
        toolbar: toolbar,
        content_style:
          'body { font-family:NotoSansKR-Regular; font-size:13px }',
        min_height: height,
        resize: true,
        language: 'ko_KR',
        // language_url: process.env.PUBLIC_URL + '/tinymce/langs/ko_KR.js',
        paste_data_images: false,
        promotion: false,
        statusbar: false,
        branding: false,
      }}
    />
  );
}
