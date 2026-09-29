type Status = "completed" | "ongoing" | "future";

interface Step {
  id: number;
  title: string;
  detail: string;
  status: Status;
  tag: string;
}

const STEPS: readonly Step[] = [
  { id: 1, title: "Schooling", detail: "10th (71%) and 12th PCM (90%) in Bharatpur.", status: "completed", tag: "Completed" },
  { id: 2, title: "Graduation", detail: "BCA from Rajasthan University with 68%.", status: "completed", tag: "Completed" },
  { id: 3, title: "WordPress Mastery", detail: "Built fully operational live platforms like goviira.com and fitbyatal.in.", status: "completed", tag: "Completed" },
  { id: 4, title: "Modern Stack Shift", detail: "HTML, CSS, JS, React, TypeScript, Tailwind CSS and Next.js 15 with optimized AI pairing.", status: "ongoing", tag: "Ongoing" },
  { id: 5, title: "Full-Stack & Database", detail: "Expanding into Node.js, Express, MongoDB and expert SEO algorithms.", status: "future", tag: "Future scale" },
] as const;

const DOT: Record<Status, string> = {
  completed: "bg-green-500 border-green-500",
  ongoing: "bg-primary border-primary",
  future: "bg-white border-gray-300",
};
const BADGE: Record<Status, string> = {
  completed: "bg-green-50 text-green-700",
  ongoing: "bg-primary-tint text-primary-dark",
  future: "bg-gray-100 text-gray-600",
};

export default function Timeline() {
  return (
    <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-5" aria-label="Career journey timeline">
      <span aria-hidden className="absolute bottom-2 left-[11px] top-2 border-l-2 border-dashed border-gray-300 lg:bottom-auto lg:left-3 lg:right-3 lg:top-[11px] lg:border-l-0 lg:border-t-2" />
      {STEPS.map((s) => (
        <li key={s.id} className="relative pl-10 lg:pl-0 lg:pt-10">
          <span className={`absolute left-0 top-1 h-6 w-6 rounded-full border-4 border-white ring-2 ring-offset-0 lg:top-0 ${DOT[s.status]} ${s.status === "future" ? "ring-gray-300" : s.status === "ongoing" ? "ring-primary" : "ring-green-500"}`} />
          <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${BADGE[s.status]}`}>{s.tag}</span>
          <h3 className="mt-2 font-extrabold text-gray-900">{s.id}. {s.title}</h3>
          <p className="mt-1.5 text-sm leading-6 text-gray-600">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}
