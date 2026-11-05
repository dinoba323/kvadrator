/** Stil naslova grupe filtera (mala velika slova, tamnoplavo). */
export const legend = "m-0 mb-3 p-0 text-[12px] font-bold uppercase tracking-[0.12em] text-navy";

/**
 * Grupa checkboxova s brojem oglasa za svaku opciju (broj se računa na svim oglasima).
 * `label` prevodi prikaz opcije na jezik tržišta; vrijednost opcije (za filtriranje) ostaje ista.
 */
export function CheckGroup({
  title,
  options,
  sel,
  toggle,
  count,
  label = (o) => o,
}: {
  title: string;
  options: string[];
  sel: string[];
  toggle: (v: string) => void;
  count: (v: string) => number;
  label?: (v: string) => string;
}) {
  return (
    <fieldset className="m-0 border-0 border-t border-neutral-200 p-0 pt-5">
      <legend className={legend}>{title}</legend>
      <div className="flex flex-col gap-2.5">
        {options.map((o) => (
          <label key={o} className="flex cursor-pointer items-center gap-2.5 text-[14px] text-[#333333]">
            <input type="checkbox" checked={sel.includes(o)} onChange={() => toggle(o)} className="h-4 w-4 accent-[#003366]" />
            <span className="flex-1">{label(o)}</span>
            <span className="text-[13px] text-muted">({count(o)})</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
