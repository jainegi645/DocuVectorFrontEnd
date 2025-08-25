// import { Card } from 'aceternity-ui';

function PDFHolder({ pdfs }) {
  return (
    <div className="w-64 bg-white p-4 h-full overflow-y-auto">
      <h2 className="text-lg font-semibold mb-2">Knowledge Base</h2>
      {/* {pdfs.map((pdf, index) => (
        <Card key={index} title={pdf} className="mb-2" />
      ))} */}
    </div>
  );
}

export default PDFHolder;