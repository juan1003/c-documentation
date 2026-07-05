type CalloutProps = {
  type: "tip" | "warning";
  children: React.ReactNode;
};

const styles = {
  tip: {
    border: "border-emerald-800/50",
    bg: "bg-emerald-950/30",
    icon: "💡",
    label: "Tip",
    labelColor: "text-emerald-400",
  },
  warning: {
    border: "border-amber-800/50",
    bg: "bg-amber-950/30",
    icon: "⚠️",
    label: "Warning",
    labelColor: "text-amber-400",
  },
};

export function Callout({ type, children }: CalloutProps) {
  const s = styles[type];

  return (
    <div
      className={`my-4 rounded-lg border ${s.border} ${s.bg} px-4 py-3`}
    >
      <p className={`mb-1 text-sm font-semibold ${s.labelColor}`}>
        {s.icon} {s.label}
      </p>
      <p className="text-sm leading-relaxed text-zinc-300">{children}</p>
    </div>
  );
}
