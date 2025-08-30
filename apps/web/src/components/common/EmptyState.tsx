import { Link } from "react-router-dom";
export default function EmptyState({
  message, ctaLabel, ctaHref
}: { message: string; ctaLabel?: string; ctaHref?: string }) {
  return (
    <div className="border rounded p-6 text-center">
      <div className="text-gray-600">{message}</div>
      {ctaLabel && ctaHref && (
        <Link to={ctaHref} className="inline-block mt-3 px-4 py-2 rounded border">
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}
