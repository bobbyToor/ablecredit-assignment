export type AppFileStatus = 'UPLOADED' | 'PROCESSING' | 'COMPLETED' | 'FAILED';

export interface AppFile {
  id: string;
  original_name: string;
  storage_path: string;
  mime_type: string;
  size_bytes: number;
  status: AppFileStatus;
  metadata?: Record<string, unknown> | null;
  report?: Record<string, unknown> | null;
  failure_reason?: string | null;
  created_at: string;
  updated_at: string;
}
