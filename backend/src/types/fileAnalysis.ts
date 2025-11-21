export type FileStatus = 'UPLOADED' | 'PROCESSING' | 'COMPLETED' | 'FAILED';

export interface File {
  id: string;
  user_id: string;
  original_name: string;
  storage_path: string;
  mime_type: string;
  size_bytes: number;
  status: FileStatus;
  metadata: Record<string, unknown> | null;
  report: Record<string, unknown> | null;
  failure_reason: string | null;
  created_at: string;
  updated_at: string;
}
