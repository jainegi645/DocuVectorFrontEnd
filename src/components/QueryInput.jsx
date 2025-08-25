import { useApi } from '../hooks/useApi';

function QueryInput({ setResponse }) {
  const { handleQuery, loading, error } = useApi();

  const handleSubmit = async () => {
    const query = document.getElementById('queryInput').value;
    if (query) {
      const result = await handleQuery(query);
      setResponse(result.results);
    }
  };

  return (
    <div className="mb-4">
      <input
        id="queryInput"
        type="text"
        placeholder="Ask about your PDF..."
        className="w-full p-2 border rounded"
      />
      <button
        onClick={handleSubmit}
        className="mt-2 p-2 bg-blue-500 text-white rounded"
        disabled={loading}
      >
        {loading ? 'Asking...' : 'Ask'}
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}

export default QueryInput;