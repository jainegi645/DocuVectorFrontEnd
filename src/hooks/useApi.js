import { useState, useCallback } from 'react';
import { ingestPDF, queryPDF } from '../api/services/pdfApi';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // const handleIngest = useCallback(async (file) => {
  //   setLoading(true);
  //   setError(null);
  //   try {
  //     const result = await ingestPDF(file);
  //     return result;
  //   } catch (err) {
  //     setError(err.message);
  //     throw err;
  //   } finally {
  //     setLoading(false);
  //   }
  // }, []);
  const handleIngest = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:5000/ingest", {
        method: "POST",
        body: formData, // FormData with file
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Ingestion failed");
      }
      return { status: "success", data };
    } catch (err) {
      setError(err.message);
      return { status: "error", error: err.message };
    } finally {
      setLoading(false);
    }
  };
  const handleQuery = useCallback(async (query) => {
    setLoading(true);
    setError(null);
    try {
      const result = await queryPDF(query);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { handleIngest, handleQuery, loading, error };
};