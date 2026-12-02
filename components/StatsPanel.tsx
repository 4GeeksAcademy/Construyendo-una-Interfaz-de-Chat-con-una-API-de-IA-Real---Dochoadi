import type { Metrics, Usage } from "@/lib/types";

const n = (x: number) => x.toLocaleString("es");

export function StatsPanel({ totals, metrics, onReset }: { totals: Usage; metrics: Metrics | null; onReset: () => void }) {
  return (
    <aside className="w-64 shrink-0 space-y-3 rounded-lg border border-neutral-300 p-4 dark:border-neutral-700">
      <h2 className="font-semibold">Consumo de la sesión</h2>
      <dl className="space-y-1 text-sm">
        <div className="flex justify-between"><dt>Tokens de prompt</dt><dd data-testid="t-prompt">{n(totals.prompt)}</dd></div>
        <div className="flex justify-between"><dt>Tokens de completado</dt><dd data-testid="t-completion">{n(totals.completion)}</dd></div>
        <div className="flex justify-between font-semibold"><dt>Total</dt><dd data-testid="t-total">{n(totals.total)}</dd></div>
      </dl>
      <h2 className="pt-2 font-semibold">Última respuesta</h2>
      <dl className="space-y-1 text-sm">
        <div className="flex justify-between"><dt>Modelo</dt><dd className="truncate pl-2">{metrics?.model ?? "—"}</dd></div>
        <div className="flex justify-between"><dt>Tiempo</dt><dd>{metrics ? `${n(metrics.latencyMs)} ms` : "—"}</dd></div>
        <div className="flex justify-between"><dt>Tokens/seg</dt><dd>{metrics?.tokensPerSec ?? "—"}</dd></div>
      </dl>
      <button onClick={onReset} className="w-full rounded border border-red-500 px-3 py-2 text-red-600">
        Borrar conversación
      </button>
    </aside>
  );
}
