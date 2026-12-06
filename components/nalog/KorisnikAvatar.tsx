/**
 * Avatar korisnika, redom: 1. profilna slika iz Mog profila, 2. logo firme kojoj korisnik pripada,
 * 3. zadani avatar (silueta osobe na svijetloj podlozi). Koristi se u zaglavlju (meni naloga) i u Mojem profilu.
 */
export function KorisnikAvatar({
  slika,
  logo,
  ime,
  velicina = 32,
  className = "",
}: {
  slika?: string | null;
  /** logo firme (data URL); koristi se samo kad korisnik nema profilnu sliku */
  logo?: string | null;
  ime: string;
  velicina?: number;
  className?: string;
}) {
  const stil = { width: velicina, height: velicina };
  if (slika)
    return (
      // eslint-disable-next-line @next/next/no-img-element -- profilna slika je data URL iz preglednika
      <img src={slika} alt={ime ? `Profilna slika: ${ime}` : ""} width={velicina} height={velicina} className={`block shrink-0 object-cover ${className}`} style={stil} />
    );
  if (logo)
    return (
      // logo nije kvadratan: cijeli, na bijeloj podlozi s tankim rubom
      <span className={`flex shrink-0 items-center justify-center border border-sky bg-white p-[3px] ${className}`} style={stil}>
        {/* eslint-disable-next-line @next/next/no-img-element -- logo firme je data URL iz preglednika */}
        <img src={logo} alt={ime ? `Logo firme: ${ime}` : ""} className="max-h-full max-w-full object-contain" />
      </span>
    );
  return (
    <span aria-hidden="true" className={`flex shrink-0 items-end justify-center overflow-hidden bg-ice text-[#3399cc] ${className}`} style={stil}>
      <svg viewBox="0 0 32 32" width={velicina} height={velicina}>
        <circle cx="16" cy="12.5" r="6" fill="currentColor" />
        <path d="M4 32c0-7.2 5.4-12 12-12s12 4.8 12 12z" fill="currentColor" />
      </svg>
    </span>
  );
}
