/**
 * Veći gradovi regije za nazive na satelitskoj mapi (do zuma 10, od zuma 11 su tu nazivi mjesta iz Esri sloja).
 * Nivo: 1 = uvijek (glavni i najveći gradovi), 2 = od zuma 8, 3 = od zuma 9 (gradovi blizu drugih, da se nazivi ne preklapaju).
 */
export type Grad = { naziv: string; lat: number; lng: number; nivo: 1 | 2 | 3 };

export const GRADOVI: Grad[] = [
  // Bosna i Hercegovina
  { naziv: "Sarajevo", lat: 43.8563, lng: 18.4131, nivo: 1 },
  { naziv: "Banja Luka", lat: 44.7722, lng: 17.191, nivo: 1 },
  { naziv: "Tuzla", lat: 44.5384, lng: 18.6671, nivo: 1 },
  { naziv: "Mostar", lat: 43.3438, lng: 17.8078, nivo: 1 },
  { naziv: "Zenica", lat: 44.2034, lng: 17.9077, nivo: 2 },
  { naziv: "Bihać", lat: 44.8169, lng: 15.8708, nivo: 2 },
  { naziv: "Bijeljina", lat: 44.757, lng: 19.2144, nivo: 2 },
  { naziv: "Doboj", lat: 44.7349, lng: 18.0843, nivo: 2 },
  { naziv: "Brčko", lat: 44.8727, lng: 18.8106, nivo: 3 },
  { naziv: "Prijedor", lat: 44.9799, lng: 16.7134, nivo: 2 },
  { naziv: "Trebinje", lat: 42.7119, lng: 18.3436, nivo: 2 },
  { naziv: "Livno", lat: 43.8269, lng: 17.0075, nivo: 3 },
  { naziv: "Goražde", lat: 43.6667, lng: 18.9761, nivo: 2 },
  { naziv: "Travnik", lat: 44.2264, lng: 17.6658, nivo: 3 },
  { naziv: "Široki Brijeg", lat: 43.3833, lng: 17.5939, nivo: 3 },
  { naziv: "Konjic", lat: 43.6511, lng: 17.9614, nivo: 3 },
  { naziv: "Foča", lat: 43.5064, lng: 18.7786, nivo: 3 },
  { naziv: "Gradiška", lat: 45.145, lng: 17.2542, nivo: 3 },
  // Hrvatska
  { naziv: "Zagreb", lat: 45.815, lng: 15.9819, nivo: 1 },
  { naziv: "Split", lat: 43.5081, lng: 16.4402, nivo: 1 },
  { naziv: "Rijeka", lat: 45.3271, lng: 14.4422, nivo: 1 },
  { naziv: "Osijek", lat: 45.555, lng: 18.6955, nivo: 1 },
  { naziv: "Zadar", lat: 44.1194, lng: 15.2314, nivo: 2 },
  { naziv: "Dubrovnik", lat: 42.6507, lng: 18.0944, nivo: 2 },
  { naziv: "Slavonski Brod", lat: 45.1603, lng: 18.0156, nivo: 2 },
  { naziv: "Pula", lat: 44.8666, lng: 13.8496, nivo: 2 },
  { naziv: "Varaždin", lat: 46.3057, lng: 16.3366, nivo: 2 },
  { naziv: "Karlovac", lat: 45.4929, lng: 15.5553, nivo: 3 },
  { naziv: "Šibenik", lat: 43.735, lng: 15.8952, nivo: 3 },
  { naziv: "Vukovar", lat: 45.3511, lng: 19.0025, nivo: 3 },
  // Srbija
  { naziv: "Beograd", lat: 44.8125, lng: 20.4612, nivo: 1 },
  { naziv: "Novi Sad", lat: 45.2671, lng: 19.8335, nivo: 1 },
  { naziv: "Niš", lat: 43.3209, lng: 21.8958, nivo: 1 },
  { naziv: "Kragujevac", lat: 44.0128, lng: 20.9114, nivo: 2 },
  { naziv: "Subotica", lat: 46.1003, lng: 19.6656, nivo: 2 },
  { naziv: "Novi Pazar", lat: 43.1367, lng: 20.5122, nivo: 2 },
  { naziv: "Zrenjanin", lat: 45.3816, lng: 20.3686, nivo: 2 },
  { naziv: "Čačak", lat: 43.8914, lng: 20.3497, nivo: 2 },
  { naziv: "Užice", lat: 43.8586, lng: 19.8488, nivo: 3 },
  { naziv: "Valjevo", lat: 44.2751, lng: 19.8982, nivo: 3 },
  { naziv: "Šabac", lat: 44.7489, lng: 19.6908, nivo: 3 },
  { naziv: "Kraljevo", lat: 43.7258, lng: 20.6895, nivo: 3 },
  // Crna Gora
  { naziv: "Podgorica", lat: 42.4304, lng: 19.2594, nivo: 1 },
  { naziv: "Nikšić", lat: 42.7731, lng: 18.9445, nivo: 2 },
  { naziv: "Budva", lat: 42.2911, lng: 18.8403, nivo: 2 },
  { naziv: "Bar", lat: 42.0931, lng: 19.1003, nivo: 2 },
  { naziv: "Pljevlja", lat: 43.3567, lng: 19.3584, nivo: 2 },
  { naziv: "Kotor", lat: 42.4247, lng: 18.7712, nivo: 3 },
  { naziv: "Herceg Novi", lat: 42.4531, lng: 18.5375, nivo: 3 },
  { naziv: "Bijelo Polje", lat: 43.0383, lng: 19.7476, nivo: 3 },
];
