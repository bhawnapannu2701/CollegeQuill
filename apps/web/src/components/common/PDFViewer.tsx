type Props = {
  url: string;
};

export default function PDFViewer({ url }: Props) {
  return (
    <div className="w-full h-96 border rounded-lg overflow-hidden">
      <iframe
        src={`https://docs.google.com/gview?url=${encodeURIComponent(
          url
        )}&embedded=true`}
        className="w-full h-full"
        title="PDF Viewer"
      />
    </div>
  );
}
