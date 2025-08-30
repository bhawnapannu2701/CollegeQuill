import { useState } from "react";

export default function SidebarFilters({
  onChange
}: {
  onChange: (f: { subject: string; semester: string; tags: string[] }) => void;
}) {
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState("");
  const [tags, setTags] = useState("");

  const apply = () => {
    onChange({
      subject: subject.trim(),
      semester: semester.trim(),
      tags: tags.split(",").map(t => t.trim()).filter(Boolean)
    });
  };

  return (
    <aside className="w-full md:w-64 shrink-0 border rounded p-3 h-fit">
      <div className="font-semibold mb-2">Filters</div>

      <label className="block text-sm mb-1">Subject</label>
      <input className="w-full border rounded px-2 py-1 mb-2"
             value={subject} onChange={e=>setSubject(e.target.value)} />

      <label className="block text-sm mb-1">Semester</label>
      <input className="w-full border rounded px-2 py-1 mb-2"
             value={semester} onChange={e=>setSemester(e.target.value)} />

      <label className="block text-sm mb-1">Tags (comma)</label>
      <input className="w-full border rounded px-2 py-1 mb-3"
             value={tags} onChange={e=>setTags(e.target.value)} />

      <button className="w-full border rounded px-3 py-1.5" onClick={apply}>
        Apply
      </button>
    </aside>
  );
}
