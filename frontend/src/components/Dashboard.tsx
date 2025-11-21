import { useState, useEffect } from 'react';
import { fetchFilesAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import type { AppFile } from '../types';
import { FileDetails } from './FileDetails';
import { UploadCard } from './UploadCard';
import { FilesTable } from './FilesTable';
import { toast, ToastContainer } from 'react-toastify';
import { TextButton } from './SmallButton';
import { FiLogOut } from 'react-icons/fi';

export function Dashboard() {
  const { token, setToken } = useAuth();

  const [selectedFile, setSelectedFile] = useState<AppFile | null>(null);
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<AppFile[]>([]);
  const [pageCount, setPageCount] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  async function fetchFiles(index: number) {
    setLoading(true);
    setSelectedFile(null);

    try {
      const data = await fetchFilesAPI(token!, index);
      // console.log('f', data.pageIndex);
      setFiles(data.files);
      setPageCount(data.pageCount);
      setPageIndex(data.pageIndex);
      setTotalCount(data.totalCount);
    } catch (error) {
      console.error('Error fetching files:', error);
      toast.error(error.message ?? 'An error occurred', {});
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchFiles(0);

    // setInterval(() => {
    //   fetchFiles();
    // }, 1000);
  }, []);

  return (
    <>
      <ToastContainer />
      <header className="header">
        {/* header */}
        <div>
          <h1>File Analysis Portal</h1>
          <p>Upload files, track processing, and inspect final reports.</p>
        </div>

        {/* logout */}
        <TextButton
          onClick={() => {
            setToken(null);
          }}
          text="Logout"
          className="button_red"
          icon={<FiLogOut />}
        />
      </header>

      {/* upload */}
      <UploadCard token={token!} onUploaded={() => fetchFiles(0)} />

      {loading && !files.length ? (
        <p>Loading files...</p>
      ) : (
        <div className="grid">
          <FilesTable
            files={files}
            pageCount={pageCount}
            pageIndex={pageIndex}
            totalCount={totalCount}
            fetch={fetchFiles}
            onSelect={(file) => {
              setSelectedFile(file);
            }}
            selectedId={selectedFile?.id}
          />
          <FileDetails file={selectedFile} />
        </div>
      )}
    </>
  );
}
