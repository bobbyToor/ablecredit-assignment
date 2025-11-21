import { FiFile } from 'react-icons/fi';
import type { AppFile } from '../types';
import { StatusBadge } from './FilesTable';
import { PADDING_VERT, PADDING_VERT_SMALL, Space } from './Space';

export function FileDetails({ file }: { file?: AppFile | null }) {
  if (!file) {
    return (
      <div className="card file-details">
        <Space height={PADDING_VERT} />

        <p style={{ textAlign: 'center' }}>Select an upload to inspect its report</p>
      </div>
    );
  }

  return (
    <div className="card file-details">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <FiFile />
        <strong>{file.original_name}</strong>
      </div>

      {file && (
        <div style={{ marginTop: PADDING_VERT }}>
          <StatusBadge item={file} />{' '}
        </div>
      )}

      {file.failure_reason && (
        <p className="error" style={{ marginTop: PADDING_VERT }}>
          Failure: {file.failure_reason}
        </p>
      )}

      {file.metadata && (
        <details open style={{ marginTop: PADDING_VERT }}>
          <summary>Metadata</summary>
          <pre style={{ marginTop: PADDING_VERT_SMALL }}>
            {JSON.stringify(file.metadata, null, 2)}
          </pre>
        </details>
      )}

      {file.report && (
        <details open style={{ marginTop: PADDING_VERT }}>
          <summary>Report</summary>
          <pre style={{ marginTop: PADDING_VERT_SMALL }}>
            {JSON.stringify(file.report, null, 2)}
          </pre>
        </details>
      )}
    </div>
  );
}
