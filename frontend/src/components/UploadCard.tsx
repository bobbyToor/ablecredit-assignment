import { useRef, useState } from 'react';
import { uploadFileAPI } from '../api';
import { TextButton } from './SmallButton';
import { PADDING_VERT_SMALL, Space } from './Space';

export const UploadCard = ({ token, onUploaded }: { token: string; onUploaded: () => void }) => {
  const [file, setFile] = useState<File | null>(null);
  const ref = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleFileSelected(f: File | undefined) {
    setFile(f || null);
    setSuccessMessage(null);
    setErrorMessage(null);
  }

  async function uploadFile() {
    if (!file) {
      throw new Error('No file selected');
    }

    setUploading(true);

    try {
      const data = await uploadFileAPI(file, token!);
      setFile(null);
      ref.current = null;
      setSuccessMessage('Queued for analysis');
      onUploaded();
    } catch (error) {
      setErrorMessage('Upload failed');
      console.error('Upload error:', error);
    }

    setUploading(false);
  }

  return (
    <div className="card">
      <h3>Upload File</h3>

      <Space height={PADDING_VERT_SMALL} />

      <input
        style={{ display: 'block' }}
        type="file"
        onChange={(e) => handleFileSelected(e.target.files?.[0])}
        ref={ref}
      />
      <TextButton
        text={uploading ? 'Uploading…' : 'Start Analysis'}
        onClick={() => uploadFile()}
        disabled={!file || uploading}
        style={{ marginTop: '1rem' }}
        className="button_primary"
      />

      {errorMessage && <p className="error">{errorMessage}</p>}
      {/* {successMessage && <p className="muted">{successMessage}</p>} */}
    </div>
  );
};
