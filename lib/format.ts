/** Kurs konvertibilne marke (fiksni). */
export const EUR_KM = 1.95583;

/** Tisućice s točkom: 147800 → "147.800". */
export const fmt = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
