export default function SearchBar({
  value, onChange, placeholder
}: { value: string; onChange: (v: string)=>void; placeholder?: string }) {
  return (
    <input
      className="flex-1 border rounded px-3 py-2"
      placeholder={placeholder || "Search…"}
      value={value}
      onChange={(e)=>onChange(e.target.value)}
    />
  );
}
