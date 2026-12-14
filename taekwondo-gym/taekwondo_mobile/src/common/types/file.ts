import { z } from 'zod';

export const FileTypeSchema = z.object({
  fileKey: z.string(),
  fileUrl: z.string(),
  fileOrgName: z.string(),
  fileType: z.string(),
});
export type FileType = z.infer<typeof FileTypeSchema>;
