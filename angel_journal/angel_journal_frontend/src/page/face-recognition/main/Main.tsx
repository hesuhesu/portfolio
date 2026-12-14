import React, { useState } from 'react';
import axios from 'axios';

const CLIENT_ID = import.meta.env.VITE_NAVER_CLIENT_ID!;
const CLIENT_SECRET = import.meta.env.VITE_NAVER_CLIENT_SECRET!;

const Main = () => {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setResult(null);
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await axios.post(
        'https://openapi.naver.com/v1/vision/face', // 또는 /celebrity
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'X-Naver-Client-Id': CLIENT_ID,
            'X-Naver-Client-Secret': CLIENT_SECRET,
          },
        },
      );

      setResult(res.data);
    } catch (err: any) {
      console.error(err);
      setResult({ error: err.response?.data || err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='common_page_wrap2'>
      <h2>Clova Face Recognition</h2>
      <input type='file' accept='image/*' onChange={onFileChange} />
      <button onClick={handleUpload} disabled={!file || loading}>
        {loading ? 'Analyzing...' : 'Analyze Face'}
      </button>

      {result && (
        <pre style={{ whiteSpace: 'pre-wrap' }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
};

export default Main;
