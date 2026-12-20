const SIDEBAR_ITEMS = [
  { label: "Snippets", color: "#f59e0b", active: true },
  { label: "Prompts", color: "#fb923c" },
  { label: "Commands", color: "#4ade80" },
  { label: "Notes", color: "#facc15" },
  { label: "Files", color: "#a8a29e" },
  { label: "Images", color: "#f472b6" },
  { label: "Links", color: "#2dd4bf" },
];

const COLLECTION_CARDS = ["#f59e0b", "#fb923c", "#4ade80", "#2dd4bf"];
const RECENT_CARDS = ["#f472b6", "#f59e0b", "#facc15", "#a8a29e"];

function DashCard({ color }: { color: string }) {
  return (
    <div
      className="bg-[#1c1917] rounded-lg p-2 flex flex-col gap-1.5"
      style={{ borderTop: `3px solid ${color}` }}
    >
      <div className="w-[60%] h-[5px] rounded-sm bg-[#78716c]" />
      <div className="w-[90%] h-[3px] rounded-sm bg-[#292524]" />
      <div className="w-[50%] h-[3px] rounded-sm bg-[#292524]" />
    </div>
  );
}

export default function DashboardPreview() {
  return (
    <div className="h-[280px] max-md:h-[220px] bg-[#141110] border border-[#292524] rounded-xl flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-[#292524] bg-[#1c1917] shrink-0">
        <div className="w-[100px] h-2 rounded bg-[#292524]" />
        <div className="w-3.5 h-3.5 rounded-full bg-[#f59e0b]" />
      </div>

      {/* Body */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <div className="w-[90px] bg-[#1c1917] border-r border-[#292524] p-2 flex flex-col gap-1 shrink-0">
          {SIDEBAR_ITEMS.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded ${
                item.active ? "bg-white/[0.06]" : ""
              }`}
            >
              <span
                className="w-[5px] h-[5px] rounded-full shrink-0"
                style={{ background: item.color }}
              />
              <span
                className={`text-[0.45rem] font-medium leading-none whitespace-nowrap ${
                  item.active ? "text-[#a8a29e]" : "text-[#78716c]"
                }`}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Main */}
        <div className="flex-1 p-2.5 flex flex-col gap-1.5 overflow-hidden">
          <div className="text-[0.45rem] font-bold text-[#78716c] uppercase tracking-wider">
            Collections
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {COLLECTION_CARDS.map((c) => (
              <DashCard key={`col-${c}`} color={c} />
            ))}
          </div>
          <div className="text-[0.45rem] font-bold text-[#78716c] uppercase tracking-wider">
            Recent Items
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {RECENT_CARDS.map((c) => (
              <DashCard key={`rec-${c}`} color={c} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
