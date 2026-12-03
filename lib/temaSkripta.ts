/** Ključ u localStorage pod kojim se pamti izabrana tema (lib/tema.ts). */
export const KLJUC_TEME = "kvadrator-tema";

/** Skripta u <head> koja tamnu temu postavi prije prvog crtanja stranice (bez bljeska svijetle teme). */
export const SKRIPTA_TEME = `try{if(localStorage.getItem("${KLJUC_TEME}")==="tamna")document.documentElement.dataset.tema="tamna"}catch(e){}`;
