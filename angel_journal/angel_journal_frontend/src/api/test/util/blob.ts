
export async function handleBlob(res: any): Promise<Blob> {
  const contentType = res.headers?.['content-type'];

  if (contentType?.includes('application/json')) {
    const text = await res.data.text();
    throw JSON.parse(text);
  }

  return res.data;
}
