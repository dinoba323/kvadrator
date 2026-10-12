# -*- coding: utf-8 -*-
import openpyxl, math
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from data import *

SRC='/mnt/user-data/outputs/oglasnik_stanovi_atributi.xlsx'
OUT='/mnt/user-data/outputs/oglasnik_stanovi_atributi_v2.xlsx'
wb=openpyxl.load_workbook(SRC)
old=wb['Atributi oglasa']
rows=[]
for r in old.iter_rows(min_row=5,max_row=old.max_row,values_only=True):
    if r[0] is None: continue
    _,grupa,db,prikaz,tip,vr,obv,vrijedi,filt,nj,olx,idx,nap=r[:13]
    if grupa=='Meta': grupa='Status i meta'
    e=EDIT_EXIST.get(db,{})
    prikaz=e.get('naziv',prikaz); tip=e.get('tip',tip); vr=e.get('vr',vr); nap=e.get('nap',nap)
    reg=REG_EXIST.get(db,[])
    faza='MVP' if (obv=='Da' or str(filt).startswith('Da')) else 'Faza 2'
    rows.append([grupa,db,prikaz,tip,vr,obv,vrijedi,filt,nj,olx,idx,reg,'Postojeći',faza,nap])
for a in ADD: rows.append(list(a))
gi={g:i for i,g in enumerate(GROUP_ORDER)}
rows=[r for _,r in sorted(enumerate(rows),key=lambda t:(gi[t[1][0]],t[0]))]
N=len(rows)

NAVY='FF1F3864'; BAND='FFD9E2F3'; GREY='FFBFBFBF'
thin=Side(style='thin',color=GREY); BORD=Border(left=thin,right=thin,top=thin,bottom=thin)
def F(**k): return Font(name='Arial',size=k.pop('size',10),**k)
def head(ws,row,cols):
    for i,t in enumerate(cols,1):
        c=ws.cell(row,i,t); c.font=F(bold=True,color='FFFFFFFF'); c.fill=PatternFill('solid',fgColor=NAVY)
        c.alignment=Alignment(wrap_text=True,vertical='center',horizontal='center'); c.border=BORD
    ws.row_dimensions[row].height=31.5
def title(ws,t,note,ncol):
    ws['A1']=t; ws['A1'].font=F(size=14,bold=True)
    ws['A2']=note; ws['A2'].font=F(size=9,italic=True); ws['A2'].alignment=Alignment(wrap_text=True,vertical='top')
    ws.merge_cells(start_row=2,start_column=1,end_row=2,end_column=ncol)
    ws.row_dimensions[2].height=40
def height(vals,widths):
    n=1
    for v,w in zip(vals,widths):
        if v is None: continue
        L=sum(max(1,math.ceil(len(p)*1.05/max(w-1,1))) for p in str(v).split('\n'))
        n=max(n,L)
    return max(15,13*n+3)
def show(v): return 'Da / Ne' if v=='true / false' else v

# ---------- Sheet 1: Svi atributi
ws=wb.create_sheet('Svi atributi',0)
cols=['Grupa','Naziv za prikaz','Dopuštene vrijednosti','Vrijedi za','U filteru pretrage','Obavezno']
W=[22,44,60,12,20,11]
title(ws,'Svi atributi oglasa za stan (prodaja / najam) – pregled',
 "Jedinstveni popis svih atributa: postojeći (Njuškalo, OLX.ba, Index Oglasi), predloženi dodatni i novi iz regije (Halo oglasi, Nekretnine.rs, 4zida.rs, nepremicnine.siol.net, MrLodge). Tehnički nazivi polja, tipovi podataka i izvori nalaze se na listu 'Atributi (detalj)'. Filtriranje po stupcima: strelice u zaglavlju.",len(cols))
head(ws,4,cols)
prev=None; band=False
for i,r in enumerate(rows):
    rr=5+i
    if r[0]!=prev: band=not band; prev=r[0]
    vals=[r[0],r[2],show(r[4]),r[6],r[7],r[5]]
    for j,v in enumerate(vals,1):
        c=ws.cell(rr,j,v); c.font=F(bold=(j==1)); c.border=BORD
        c.alignment=Alignment(wrap_text=True,vertical='top',horizontal='center' if j>=4 else 'left')
        if j==1 and band: c.fill=PatternFill('solid',fgColor=BAND)
    ws.row_dimensions[rr].height=height(vals,W)
for i,w in enumerate(W): ws.column_dimensions[chr(65+i)].width=w
ws.freeze_panes='C5'; ws.auto_filter.ref=f'A4:F{4+N}'
dv1=DataValidation(type='list',formula1='"Da,Ne"',allow_blank=True); dv1.add(f'F5:F{4+N}')
dv2=DataValidation(type='list',formula1='"Oba,Prodaja,Najam"',allow_blank=True); dv2.add(f'D5:D{4+N}')
ws.add_data_validation(dv1); ws.add_data_validation(dv2)
S1_LAST=4+N

# ---------- Sheet 2: detalj
d=wb.create_sheet('Atributi (detalj)',1)
cols2=['#','Grupa','Naziv polja (DB)','Naziv za prikaz','Tip podatka','Dopuštene vrijednosti / format','Obavezno','Vrijedi za','U filteru pretrage','Njuškalo','OLX.ba','Index Oglasi','Regionalni portali (RS / SI)','Podrijetlo','Faza','Napomena']
W2=[5,20,26,34,18,46,10,11,16,10,10,11,26,12,9,46]
title(d,'Atributi oglasa za stan – detalj (tehnička specifikacija)',
 "Njuškalo, OLX.ba i Index Oglasi: Da = postoji, Ne = nije uočeno, Dio = djelomično / u opisu. 'Regionalni portali' = gdje je polje uočeno na Halo oglasima, Nekretnine.rs, 4zida.rs, nepremicnine.siol.net i MrLodge (uzorak, ne cjelovit pregled). Podrijetlo: Postojeći / Prijedlog / Regija (novo iz regionalnih portala). Faza je preporuka.",len(cols2))
head(d,4,cols2)
prev=None; band=False
for i,r in enumerate(rows):
    rr=5+i
    if r[0]!=prev: band=not band; prev=r[0]
    vals=[i+1,r[0],r[1],r[2],r[3],r[4],r[5],r[6],r[7],r[8],r[9],r[10],', '.join(r[11]) if r[11] else '–',r[12],r[13],r[14]]
    for j,v in enumerate(vals,1):
        c=d.cell(rr,j,v); c.font=F(bold=(j==2)); c.border=BORD
        c.alignment=Alignment(wrap_text=True,vertical='top',horizontal='center' if j in (1,7,8,9,10,11,12,14,15) else 'left')
        if j==2 and band: c.fill=PatternFill('solid',fgColor=BAND)
    d.row_dimensions[rr].height=height(vals,W2)
for i,w in enumerate(W2): d.column_dimensions[openpyxl.utils.get_column_letter(i+1)].width=w
d.freeze_panes='E5'; d.auto_filter.ref=f'A4:P{4+N}'
dvx=DataValidation(type='list',formula1='"Da,Ne"',allow_blank=True); dvx.add(f'G5:G{4+N}'); d.add_data_validation(dvx)
dvy=DataValidation(type='list',formula1='"Oba,Prodaja,Najam"',allow_blank=True); dvy.add(f'H5:H{4+N}'); d.add_data_validation(dvy)
dvz=DataValidation(type='list',formula1='"Postojeći,Prijedlog,Regija"',allow_blank=True); dvz.add(f'N5:N{4+N}'); d.add_data_validation(dvz)
DL=4+N
del wb['Atributi oglasa']

# ---------- Prijedlog dodatnih: bilješka
p=wb['Prijedlog dodatnih']
p['A2']=p['A2'].value+" Svi ovi prijedlozi uključeni su u 'Svi atributi' i 'Atributi (detalj)' (Podrijetlo = Prijedlog)."

# ---------- Nalazi iz regije
n=wb.create_sheet('Nalazi iz regije')
F_ROWS=[
(HO,'RS','Hitna prodaja','hitna_prodaja','Novo'),
(HO,'RS','Može zamena','zamjena_moguca','Novo (potvrđuje prijedlog)'),
(HO,'RS','Nije poslednji sprat','nije_zadnji_kat','Novo (izvedeni filter)'),
(HO,'RS','Tip objekta (starogradnja/novogradnja)','tip_objekta','Novo'),
(HO,'RS','Salonski / Duplex / Penthouse','raspored_stana','Novo'),
(HO,'RS','Povraćaj PDV-a','pdv_povrat','Već imamo'),
(HO,'RS','Pod hipotekom','teret_na_nekretnini','Potvrđuje prijedlog'),
(HO,'RS','Uknjižen','vlasnicki_list (ENUM)','Prošireno'),
(HO,'RS','Energetski pasoš','energetski_certifikat','Novo'),
(HO,'RS','Francuski balkon','francuski_balkon','Novo'),
(HO,'RS','Terasa / Lođa / Sa baštom','terasa, lodja, vrt','Već imamo'),
(HO,'RS','Topla voda, Telefon, KATV, Internet','komunalni_prikljuci, internet','Prošireno'),
(HO,'RS','Interfon, Video nadzor','sigurnosne_znacajke','Prošireno'),
(HO,'RS','Kamin','kamin','Novo'),
(HO,'RS','Agencijska provizija (od cene) i što uključuje','provizija_tip, provizija_iznos, provizija_napomena','Novo / potvrđuje prijedlog'),
(HO,'RS','Agencijska šifra oglasa','vanjska_sifra_oglasa','Novo'),
(HO,'RS','Mesečne režije','rezije','Već imamo'),
(HO,'RS','Blizina: vrtići, osnovne/srednje škole, fakulteti, domovi zdravlja, pijace, marketi, linije prevoza','blizina_sadrzaja, linije_javnog_prijevoza','Prošireno'),
(HO,'RS','Prikaz mape','prikaz_lokacije_mapa','Novo'),
(NRS,'RS','Spratovi zgrade','ukupno_katova','Već imamo'),
(NRS,'RS','Energetski sertifikat: Oslobođeno','energetski_certifikat','Novo'),
(NRS,'RS','Broj garažnih / parking mjesta (1 na zajedničkom parkingu)','broj_parking_mjesta','Novo'),
(NRS,'RS','Druge karakteristike: video-interfon','sigurnosne_znacajke','Prošireno'),
(NRS,'RS','Kod / Oglas ažuriran','vanjska_sifra_oglasa, datum_azuriranja','Novo / već imamo'),
(Z4,'RS','Uknjiženo / U procesu uknjižavanja','vlasnicki_list (ENUM)','Prošireno'),
(Z4,'RS','Nameštено / Polunameštено / Prazno','namjestenost','Već imamo'),
(Z4,'RS','Premijum oglas','izdvojeni_oglas','Već imamo'),
(SIOL,'SI','Broj spavaćih soba / kupaonica','broj_spavacih, broj_kupaonica','Novo / već imamo'),
(SIOL,'SI','Ukupna vs. korisna površina; lođa, garaža, spremište u m²','povrsina_bruto_m2, povrsina_balkona_lodje_m2, povrsina_spremista_m2','Novo'),
(SIOL,'SI','Št. parkirnih mest','broj_parking_mjesta','Novo'),
(SIOL,'SI','Polnilna postaja','ev_punionica','Novo'),
(SIOL,'SI','Izračun kredita','kalkulator_kredita','Novo (funkcija)'),
(SIOL,'SI','Energetski razred A1–G','energetski_razred','Već imamo'),
(SIOL,'SI','24-satna zaštita s recepcijom','sigurnosne_znacajke','Prošireno'),
(MRL,'SI','Vgrajena kuhinja','ugradena_kuhinja','Novo'),
(MRL,'SI','Talne obloge','podna_obloga','Potvrđuje prijedlog'),
(MRL,'SI','Indeks porabe energije (kWh/m²a), vrsta certifikata','energetska_potrosnja, energetski_certifikat','Novo'),
(MRL,'SI','Število balkonov, Klet','broj_balkona, podrum_spremiste','Novo / već imamo'),
]
cols3=['#','Portal','Država','Polje na portalu','Naš atribut (DB)','Status']
W3=[5,24,9,62,50,26]
title(n,'Nalazi iz regionalnih portala','Što je uočeno na stranicama oglasa i filterima regionalnih portala i kako se preslikava na naš model. Status: Novo = dodano u model; Prošireno = proširena lista vrijednosti; Već imamo = postoji; Potvrđuje prijedlog = poklapa se s ranijim prijedlogom.',len(cols3))
head(n,4,cols3)
for i,(po,dr,pl,at,st) in enumerate(F_ROWS):
    rr=5+i; vals=[i+1,po,dr,pl,at,st]
    for j,v in enumerate(vals,1):
        c=n.cell(rr,j,v); c.font=F(); c.border=BORD
        c.alignment=Alignment(wrap_text=True,vertical='top',horizontal='center' if j in (1,3) else 'left')
    n.row_dimensions[rr].height=height(vals,W3)
for i,w in enumerate(W3): n.column_dimensions[chr(65+i)].width=w
n.freeze_panes='A5'; n.auto_filter.ref=f'A4:F{4+len(F_ROWS)}'
NL=4+len(F_ROWS)

# ---------- Izvori
x=wb.create_sheet('Izvori portala')
cols4=['Portal','Država','Adresa','Što je provjereno','Ograničenja']
W4=[24,9,38,62,62]
title(x,'Izvori i obuhvat pretrage','Pregled je uzorak javno dostupnih stranica (oglasi i filteri), ne cjelovita analiza. Struktura polja preslikana je u vlastiti model; sadržaj oglasa nije preuzet.',len(cols4))
head(x,4,cols4)
SRCS=[
('Njuškalo','HR','njuskalo.hr','Tipična struktura oglasa za stanove (iz prve faze rada).','Opća upoznatost, nije svako polje provjereno.'),
('OLX.ba','BA','olx.ba','Filteri pretrage za Stanove i apartmane.','Provjereno pretragom.'),
('Index Oglasi','HR','index.hr/oglasi','Kartice oglasa u rezultatima i članci o oglasima.','Filteri nisu bili dostupni (stranica traži JavaScript).'),
(HO,'RS','halooglasi.com','Obrazac/prikaz oglasa za prodaju stanova – popis svih oznaka i filtera (dodatno, infrastruktura, blizina, provizija).','Stranica korištena kao predložak bez vrijednosti, pa su vidljive oznake polja, ne stvarni podaci.'),
(NRS,'RS','nekretnine.rs','Stranica jednog oglasa četverosobnog stana (karakteristike, energetska efikasnost, cijena).','Samo jedan oglas učitan; ostali su blokirani.'),
(Z4,'RS','4zida.rs','Rezultati pretrage: tip, sprat, namještenost, uknjiženost, tip oglašivača, novogradnja, premium.','Panel filtera je skriven; polja izvedena iz kartica oglasa.'),
(SIOL,'SI','nepremicnine.siol.net','Stranica jednog oglasa (spavaće sobe, parking, energetski razred, oprema, izračun kredita).','Jedan oglas; manjak polja u uzorku.'),
(MRL,'SI','mrlodge.eu','Stranica jednog oglasa (podrobnosti, energija, oprema).','Nije klasičan oglasnik (posrednik); jedan oglas.'),
('Nije dostupno','HR/SI/ME','nepremicnine.net, Bolha, Crozilla, Oglasnik.hr, Realitica','Pokušano učitavanje.','Stranice nisu bile dostupne iz radnog okruženja – nisu uključene u analizu.'),
]
for i,r in enumerate(SRCS):
    rr=5+i
    for j,v in enumerate(r,1):
        c=x.cell(rr,j,v); c.font=F(bold=(j==1)); c.border=BORD; c.alignment=Alignment(wrap_text=True,vertical='top',horizontal='center' if j==2 else 'left')
    x.row_dimensions[rr].height=height(r,W4)
for i,w in enumerate(W4): x.column_dimensions[chr(65+i)].width=w

# ---------- Šifrarnici: nove kolone
s=wb['Šifrarnici']
ex={0:None}
def setcol(idx,head_,vals):
    s.cell(3,idx,head_)
    h=s.cell(3,1); c=s.cell(3,idx); c.font=h.font.copy(); c.fill=h.fill.copy(); c.alignment=h.alignment.copy(); c.border=h.border.copy()
    for k,v in enumerate(vals):
        c=s.cell(4+k,idx,v); c.font=F()
# valuta, vrsta_oglasa already; add RSD
s['J6']='RSD'; s['J6'].font=F()
NEW={'tip_objekta':['starogradnja','novogradnja','u_izgradnji'],
'raspored_stana':['standardni','salonski','duplex','penthouse'],
'internet':['nema','adsl','kabel','optika'],
'energetski_certifikat':['ima','u_izradi','oslobodjeno','nema'],
'uknjizenost':['uknjizeno','u_procesu','neuknjizeno'],
'teret':['bez_tereta','hipoteka','drugo'],
'vlasnistvo':['cjelokupno','suvlasnistvo','pravo_koristenja'],
'status_oglasa':['aktivan','rezerviran','prodan_iznajmljen','istekao'],
'provizija_tip':['bez_provizije','postotak','fiksni_iznos'],
'prikaz_lokacije_mapa':['tocna','priblizna','skrivena'],
'razina_buke':['mirno','umjereno','prometno']}
col=12
for k,v in NEW.items():
    setcol(col,k,v); col+=1
s.column_dimensions['A'].width=24
for cc in range(2,col): s.column_dimensions[openpyxl.utils.get_column_letter(cc)].width=22

# ---------- Legenda
L=wb['Legenda']
for r in range(1,L.max_row+1):
    pass
def LRow(r,a,b):
    L.cell(r,1,a).font=F(bold=True); L.cell(r,1).alignment=Alignment(wrap_text=True,vertical='top')
    L.cell(r,2,b).font=F(); L.cell(r,2).alignment=Alignment(wrap_text=True,vertical='top')
# clear old count rows (rows 12-14?) and rewrite from row 3
for r in range(3,L.max_row+1):
    for c in (1,2): L.cell(r,c).value=None
items=[
('Izvori',"Njuškalo, OLX.ba, Index Oglasi (prva faza) te Halo oglasi, Nekretnine.rs, 4zida.rs, nepremicnine.siol.net i MrLodge (regija). Detalji na listu 'Izvori portala'; pregled je uzorak, ne cjelovita analiza."),
('Oznake (Da / Ne / Dio)','Da = postoji; Dio = djelomično / u drugačijem obliku; Ne = nije uočeno (ne znači nužno da ga oglas nema).'),
('Podrijetlo','Postojeći = već u Njuškalo / OLX.ba / Index; Prijedlog = predloženo kao nadogradnja; Regija = novo iz regionalnih portala (list "Nalazi iz regije").'),
('Obavezno','Preporuka za minimalni oglas u budućem oglasniku; prilagoditi poslovnim pravilima.'),
('Faza','MVP = obavezno ili filter u prvoj verziji; Faza 2 = kasnije. Preporuka, ne činjenica.'),
('Normalizacija','Enumeracije su spojene (unija vrijednosti sajtova) i zapisane malim slovima bez dijakritika radi baze podataka.'),
('Pravna napomena','Tablica opisuje strukturu podataka za vlastiti sustav; preuzimanje sadržaja s tuđih sajtova ograničeno je njihovim uvjetima korištenja.'),
('Broj atributa (list "Svi atributi")',f"=COUNTA('Svi atributi'!B5:B{S1_LAST})"),
('Postojeći atributi',f"=COUNTIF('Atributi (detalj)'!N5:N{DL},\"Postojeći\")"),
('Predloženi dodatni atributi',f"=COUNTIF('Atributi (detalj)'!N5:N{DL},\"Prijedlog\")"),
('Novi atributi iz regije',f"=COUNTIF('Atributi (detalj)'!N5:N{DL},\"Regija\")"),
('Atributi u filteru pretrage',f"=COUNTIF('Svi atributi'!E5:E{S1_LAST},\"Da*\")"),
('Obavezni atributi',f"=COUNTIF('Svi atributi'!F5:F{S1_LAST},\"Da\")"),
('Atributi faze MVP',f"=COUNTIF('Atributi (detalj)'!O5:O{DL},\"MVP\")"),
]
for i,(a,b) in enumerate(items): LRow(3+i,a,b)
L.column_dimensions['A'].width=42; L.column_dimensions['B'].width=100
for r in range(3,3+len(items)):
    L.row_dimensions[r].height=30 if len(str(items[r-3][1]))>110 else 16

# order
order=['Svi atributi','Atributi (detalj)','Prijedlog dodatnih','Potražnja (kupujem)','Nalazi iz regije','Izvori portala','Šifrarnici','Legenda']
wb._sheets=[wb[t] for t in order]
wb.active=0
for w in wb: w.sheet_view.tabSelected=(w.title=='Svi atributi')
wb.save(OUT)
print(N,S1_LAST,DL)
