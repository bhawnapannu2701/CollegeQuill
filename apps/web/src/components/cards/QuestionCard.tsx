import { Link } from "react-router-dom";

export default function QuestionCard({ question }: { question: any }) {
  return (
    <Link
      to={`/questions/${question._id}`}
      className="group block rounded-2xl border border-gray-200 dark:border-white/10 p-4 hover:shadow-lg hover:-translate-y-0.5 transition-all bg-white/70 dark:bg-white/5 backdrop-blur"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold group-hover:text-primary transition">
            {question.title}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {question.subject} • Sem {question.semester} •{" "}
            {new Date(question.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-sm">
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {question.upvotes ?? 0} ▲
            </span>
          </div>
          <div className="text-[11px] text-gray-500 mt-1">{question.views ?? 0} views</div>
        </div>
      </div>

      {question.tags?.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {question.tags.slice(0, 6).map((t: string) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-full text-xs bg-gray-100 dark:bg-gray-800"
            >
              {t}
            </span>
          ))}
          {question.tags.length > 6 && (
            <span className="text-xs text-gray-500">
              +{question.tags.length - 6} more
            </span>
          )}
        </div>
      ) : null}

      <p className="mt-3 line-clamp-2 text-sm text-gray-600 dark:text-gray-300">
        {question.body}
      </p>
    </Link>
  );
}
