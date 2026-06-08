export function ColabButton({
  notebook,
  label = "Open this chapter in Colab",
}: {
  notebook: string;
  label?: string;
}) {
  const colabBase = "https://colab.research.google.com/github/zpphxd/gpt-train/blob/main/notebooks/";
  const url = `${colabBase}${notebook}`;
  return (
    <div className="my-8 not-prose">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 rounded-lg bg-warn-500 px-5 py-3 font-medium text-ink-900 shadow-sm transition-colors hover:bg-warn-400"
      >
        <span className="font-mono text-lg">▶</span>
        <span>{label}</span>
        <span className="text-sm opacity-70">{notebook}</span>
      </a>
      <p className="mt-2 text-sm italic text-ink-600">
        Colab gives you a free T4 GPU. Click ‘Runtime → Change runtime type → T4 GPU’ before you
        run anything that trains.
      </p>
    </div>
  );
}
