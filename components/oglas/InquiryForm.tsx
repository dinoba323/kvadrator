"use client";

/** Obrazac za upit oglašivaču (prototip – slanje još nije povezano). */
export function InquiryForm({ defaultMessage }: { defaultMessage: string }) {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 border-b border-line-soft p-6">
      <span className="h-display text-lg">Pošaljite upit</span>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="u-ime" className="text-sm font-bold">Ime</label>
        <input id="u-ime" type="text" autoComplete="name" className="field px-3" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="u-mail" className="text-sm font-bold">E-mail</label>
        <input id="u-mail" type="email" autoComplete="email" className="field px-3" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="u-por" className="text-sm font-bold">Poruka</label>
        <textarea id="u-por" rows={4} defaultValue={defaultMessage} className="field h-auto resize-y px-3 py-2.5" />
      </div>
      <button type="submit" className="btn-primary h-[52px] text-base">
        Pošalji upit
      </button>
    </form>
  );
}
