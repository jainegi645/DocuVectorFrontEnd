import { useState } from 'react';
import PDFUpload from './components/PDFUpload';
import PDFHolder from './components/PDFHolder';
import QueryInput from './components/QueryInput';
import './App.css';
import { FileUpload } from './components/ui/FileUpload';
import { TypewriterEffect } from './components/ui/Typewriter-effect';
function App() {
  const [pdfs, setPdfs] = useState([]);
  const [response, setResponse] = useState('');
  // const [pdfs, setPdfs] = useState([]);
  const words = [
    {
      text: "Going",
    },
    {
      text: "Through",
    },
    {
      text: "PDFs",
    },
    {
      text: "Made",
    },
    {
      text: "Easier",
    },
    {
      text: "with",
    },
    {
      text: "DocuVector AI",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];
  return (
    <div className=" h-screen  py-24 bg-black">
      <TypewriterEffect words={words} />
      <FileUpload setPdfs={setPdfs}/>

      {/* <PDFHolder pdfs={pdfs} />
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">PDF Buddy</h1>
        <PDFUpload setPdfs={setPdfs} />
        <QueryInput setResponse={setResponse} />
        <div className="mt-4 p-4 bg-white rounded shadow">{response}</div> 
      </div> */}

    </div>

  );
}

export default App;