import { useDropzone } from 'react-dropzone';
import { useApi } from '../hooks/useApi';

function PDFUpload({ setPdfs }) {
  const { handleIngest, loading, error } = useApi();

  const onDrop = async (acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const result = await handleIngest(acceptedFiles[0]);
      if (result.status === 'success') {
        setPdfs((prev) => [...prev, acceptedFiles[0].name]);
      }
    }
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop, accept: '.pdf' });

  return (
    <div {...getRootProps()} className="border-2 border-dashed border-gray-300 p-4 mb-4 rounded">
      <input {...getInputProps()} />
      <p className="text-center">
        {loading ? 'Uploading...' : 'Drop your PDF here or click to upload—no signup needed!'}
      </p>
      {error && <p className="text-red-500 text-center">{error}</p>}
    </div>
  );
}

export default PDFUpload;