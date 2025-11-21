import { useEffect, useState } from 'react';
import type { AppFile } from '../types';
import { IconButton, TextButton } from './SmallButton';
import { FiArrowLeft, FiArrowRight, FiRefreshCw } from 'react-icons/fi';
import { PADDING_VERT, Space } from './Space';

interface Props {
  files: AppFile[];
  pageCount: number;
  pageIndex: number;
  totalCount: number;
  fetch: (pageIndex: number) => void;
  onSelect: (analysis: AppFile) => void;
  selectedId?: string;
}

export const FilesTable = ({
  files,
  pageCount,
  pageIndex,
  totalCount,
  fetch,
  onSelect,
  selectedId,
}: Props) => {
  const [currentPageIndex, setCurrentPageIndex] = useState<string>(pageIndex + '');
  // console.log({ pageIndex, currentPageIndex });

  useEffect(() => {
    // console.log('useEffect', { pageIndex, currentPageIndex });
    setCurrentPageIndex(pageIndex + '');
  }, [pageIndex]);

  return (
    <div className="card files-table">
      {/* header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>Uploads</h3>

        <TextButton onClick={() => fetch(0)} text="Refresh" icon={<FiRefreshCw />} />
      </div>

      <Space height={PADDING_VERT} />

      {/* table */}
      <table style={{}}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Size</th>
            <th>Uploaded</th>
          </tr>
        </thead>

        <tbody>
          {files.length === 0 ? (
            <tr>
              <td colSpan={4}>No uploads yet.</td>
            </tr>
          ) : (
            files.map((item) => FileRow(item))
          )}
        </tbody>
      </table>

      <Space height={PADDING_VERT} />

      {/* pagination */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'end' }}>
        <IconButton
          onClick={() => {
            fetch(Math.max(0, pageIndex - 1));
          }}
          icon={<FiArrowLeft />}
        />

        <div style={{ display: 'flex', alignItems: 'center', paddingInline: 8 }}>
          <input
            type="text"
            value={currentPageIndex}
            className="pagination__input"
            onChange={(e) => {
              const value = e.target.value;
              if (value === '' || /^\d*$/.test(value)) {
                setCurrentPageIndex(value);
              }
            }}
            onKeyDown={(e: any) => {
              if (e.key === 'Enter') {
                const index = e.target.value ? parseInt(e.target.value) : 1;
                e.target.blur();
                fetch(index);
              }
            }}
          />
          <div style={{ marginLeft: 4 }}>/ {pageCount}</div>
        </div>

        <IconButton
          onClick={() => {
            if (pageIndex === pageCount) return;
            fetch(pageIndex + 1);
          }}
          icon={<FiArrowRight />}
        />
      </div>
    </div>
  );

  function FileRow(item: AppFile) {
    return (
      <tr
        key={item.id}
        onClick={() => onSelect(item)}
        className={item.id === selectedId ? 'active-row' : ''}
      >
        <td className="truncate">{item.original_name}</td>
        <td>
          <StatusBadge item={item} />
        </td>
        <td>{(item.size_bytes / 1024).toFixed(1)} KB</td>
        <td>{new Date(item.created_at).toLocaleString()}</td>
      </tr>
    );
  }
};

export function StatusBadge({ item }: { item: AppFile }) {
  const statusColor: Record<string, string> = {
    UPLOADED: 'badge gray',
    PROCESSING: 'badge blue',
    COMPLETED: 'badge green',
    FAILED: 'badge red',
  };

  return <span className={statusColor[item.status] ?? 'badge'}>{item.status}</span>;
}
