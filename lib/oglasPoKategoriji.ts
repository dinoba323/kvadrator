// Generisano skriptom docs/generator/oglasi/build_ts.py — ne uređivati ručno.
import type { CategoryId } from "./categories";

/** Stranica primjera oglasa koja se otvara klikom na kategoriju. */
export const OGLAS_PO_KATEGORIJI: Record<CategoryId, string> = {
  stanovi: "/oglas/kv-2026-004817",
  kuce: "/oglas/kv-2026-005132",
  zemljista: "/oglas/kv-2026-003390",
  odmor: "/oglas/kv-2026-006021",
  poslovni: "/oglas/kv-2026-002741",
  turisticki: "/oglas/kv-2026-001508",
  investicione: "/oglas/kv-2026-007344",
  luksuzne: "/oglas/kv-2026-000912",
  garaze: "/oglas/kv-2026-008106",
  sobe: "/oglas/kv-2026-009457",
  ostalo: "/oglas/kv-2026-004102",
};
