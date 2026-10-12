# -*- coding: utf-8 -*-
import openpyxl, math, re
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter as L
import catdata as C

NAVY='FF1F3864'; BAND='FFD9E2F3'; GREY='FFBFBFBF'
thin=Side(style='thin',color=GREY); BORD=Border(left=thin,right=thin,top=thin,bottom=thin)
def F(**k): return Font(name='Arial',size=k.pop('size',10),**k)
def head(ws,row,cols):
    for i,t in enumerate(cols,1):
        c=ws.cell(row,i,t); c.font=F(bold=True,color='FFFFFFFF'); c.fill=PatternFill('solid',fgColor=NAVY)
        c.alignment=Alignment(wrap_text=True,vertical='center',horizontal='center'); c.border=BORD
    ws.row_dimensions[row].height=31.5
def title(ws,t,note,n):
    ws['A1']=t; ws['A1'].font=F(size=14,bold=True)
    ws['A2']=note; ws['A2'].font=F(size=9,italic=True); ws['A2'].alignment=Alignment(wrap_text=True,vertical='top')
    ws.merge_cells(start_row=2,start_column=1,end_row=2,end_column=n); ws.row_dimensions[2].height=42
def height(vals,widths):
    n=1
    for v,w in zip(vals,widths):
        if v is None: continue
        n=max(n,sum(max(1,math.ceil(len(p)*1.05/max(w-1,1))) for p in str(v).split('\n')))
    return max(15,13*n+3)
show=lambda v:'Da / Ne' if v=='true / false' else v

def build(key,spec):
    com=C.common(vrste=spec['vrste'],**spec['extra_common']) if True else []
    inherited=set()
    rows=[]; seen={}
    def add(r,src):
        if r[1] in seen:
            rows[seen[r[1]]]=(r,src); return
        seen[r[1]]=len(rows); rows.append((r,src))
    for r in com: add(r,'Zajednički')
    for r in spec['rows']:
        src='Naslijeđeno iz stanova' if (r[1] in C.STAN and r[9]==C.STAN[r[1]][14]) else 'Posebno za kategoriju'
        add(r,src)
    gi={g:i for i,g in enumerate(C.GROUPS)}
    order=sorted(range(len(rows)),key=lambda i:(gi[rows[i][0][0]],i))
    rows=[rows[i] for i in order]
    N=len(rows)
    wb=openpyxl.Workbook()
    ws=wb.active; ws.title='Svi atributi'
    cols=['Grupa','Naziv za prikaz','Dopuštene vrijednosti','Vrijedi za','U filteru pretrage','Obavezno']; W=[24,46,60,12,20,11]
    title(ws,f"Svi atributi oglasa – {spec['naziv']}",
      f"{spec['opis']} Popis obuhvaća zajedničke atribute svih oglasa, atribute naslijeđene iz kategorije Stanovi (gdje vrijede) i atribute specifične za ovu kategoriju. Tehnički nazivi polja i tipovi: list 'Atributi (detalj)'. Preporuka je izvedena iz uobičajene prakse regionalnih portala (Njuškalo, OLX.ba, Halo oglasi, Nekretnine.rs) i analize mockupa; polja nisu pojedinačno provjerena na konkurentskim sajtovima.",len(cols))
    head(ws,4,cols)
    prev=None; band=False
    for i,(r,src) in enumerate(rows):
        rr=5+i
        if r[0]!=prev: band=not band; prev=r[0]
        vals=[r[0],r[2],show(r[4]),r[6],r[7],r[5]]
        for j,v in enumerate(vals,1):
            c=ws.cell(rr,j,v); c.font=F(bold=(j==1)); c.border=BORD
            c.alignment=Alignment(wrap_text=True,vertical='top',horizontal='center' if j>=4 else 'left')
            if j==1 and band: c.fill=PatternFill('solid',fgColor=BAND)
        ws.row_dimensions[rr].height=height(vals,W)
    for i,w in enumerate(W): ws.column_dimensions[L(i+1)].width=w
    ws.freeze_panes='C5'; ws.auto_filter.ref=f'A4:F{4+N}'
    d1=DataValidation(type='list',formula1='"Da,Ne"',allow_blank=True); d1.add(f'F5:F{4+N}'); ws.add_data_validation(d1)
    d2=DataValidation(type='list',formula1='"Oba,Prodaja,Najam"',allow_blank=True); d2.add(f'D5:D{4+N}'); ws.add_data_validation(d2)
    # detalj
    d=wb.create_sheet('Atributi (detalj)')
    cols2=['#','Grupa','Naziv polja (DB)','Naziv za prikaz','Tip podatka','Dopuštene vrijednosti / format','Obavezno','Vrijedi za','U filteru pretrage','Podrijetlo','Faza','Napomena']
    W2=[5,22,28,36,18,50,10,11,16,22,9,50]
    title(d,f"{spec['naziv']} – detalj (tehnička specifikacija)","Podrijetlo: Zajednički = vrijedi za sve kategorije; Naslijeđeno iz stanova = isto polje kao kod stanova; Posebno za kategoriju = novo za ovu kategoriju. Faza je preporuka (MVP / Faza 2).",len(cols2))
    head(d,4,cols2)
    prev=None; band=False
    for i,(r,src) in enumerate(rows):
        rr=5+i
        if r[0]!=prev: band=not band; prev=r[0]
        vals=[i+1,r[0],r[1],r[2],r[3],r[4],r[5],r[6],r[7],src,r[8],r[9]]
        for j,v in enumerate(vals,1):
            c=d.cell(rr,j,v); c.font=F(bold=(j==2)); c.border=BORD
            c.alignment=Alignment(wrap_text=True,vertical='top',horizontal='center' if j in (1,7,8,9,10,11) else 'left')
            if j==2 and band: c.fill=PatternFill('solid',fgColor=BAND)
        d.row_dimensions[rr].height=height(vals,W2)
    for i,w in enumerate(W2): d.column_dimensions[L(i+1)].width=w
    d.freeze_panes='E5'; d.auto_filter.ref=f'A4:L{4+N}'
    DL=4+N
    dz=DataValidation(type='list',formula1='"Zajednički,Naslijeđeno iz stanova,Posebno za kategoriju"',allow_blank=True); dz.add(f'J5:J{DL}'); d.add_data_validation(dz)
    # šifrarnici
    s=wb.create_sheet('Šifrarnici')
    s['A1']=f"Šifrarnici – {spec['naziv']}"; s['A1'].font=F(size=14,bold=True)
    enums=[(r[1],[x.strip() for x in r[4].split(',')]) for r,_ in rows if r[3] in ('ENUM','MULTI ENUM') and ',' in r[4] and '/' not in r[4] and '>' not in r[4] and 'tip:' not in r[4]]
    for j,(k,vals) in enumerate(enums,1):
        c=s.cell(3,j,k); c.font=F(bold=True,color='FFFFFFFF'); c.fill=PatternFill('solid',fgColor=NAVY); c.alignment=Alignment(wrap_text=True,vertical='center',horizontal='center'); c.border=BORD
        for i,v in enumerate(vals): 
            cc=s.cell(4+i,j,v); cc.font=F(); cc.border=BORD
        s.column_dimensions[L(j)].width=26
    s.row_dimensions[3].height=31.5; s.freeze_panes='A4'
    # legenda
    g=wb.create_sheet('Legenda')
    g['A1']='Legenda i napomene'; g['A1'].font=F(size=14,bold=True)
    items=[('Kategorija',f"{spec['naziv']} – {spec['opis']}"),
     ('Izvor preporuke','Struktura vlastitog oglasnika izvedena iz kategorije Stanovi (Njuškalo, OLX.ba, Index Oglasi, regionalni portali), uobičajene prakse portala za ovu vrstu nekretnine i analize mockupa kvadrator.ai.studio. Polja ove kategorije nisu pojedinačno provjerena na konkurentskim sajtovima – prije razvoja ih treba potvrditi na uzorku oglasa.'),
     ('Obavezno','Preporuka za minimalni oglas; prilagoditi poslovnim pravilima.'),
     ('Faza','MVP = obavezno ili filter u prvoj verziji; Faza 2 = kasnije.'),
     ('Normalizacija','Enumeracije su zapisane malim slovima bez dijakritika radi baze podataka.'),
     ('Pravna napomena','Atributi poput prinosa, legalizacije, kvalitete tla i popunjenosti navodi oglašivač; platforma treba označiti da podaci nisu provjereni ili uvesti verifikaciju.'),
     ('Broj atributa',f"=COUNTA('Svi atributi'!B5:B{4+N})"),
     ('Zajednički atributi',f"=COUNTIF('Atributi (detalj)'!J5:J{DL},\"Zajednički\")"),
     ('Naslijeđeno iz stanova',f"=COUNTIF('Atributi (detalj)'!J5:J{DL},\"Naslijeđeno iz stanova\")"),
     ('Posebno za kategoriju',f"=COUNTIF('Atributi (detalj)'!J5:J{DL},\"Posebno za kategoriju\")"),
     ('Atributi u filteru pretrage',f"=COUNTIF('Svi atributi'!E5:E{4+N},\"Da*\")"),
     ('Obavezni atributi',f"=COUNTIF('Svi atributi'!F5:F{4+N},\"Da\")"),
     ('Atributi faze MVP',f"=COUNTIF('Atributi (detalj)'!K5:K{DL},\"MVP\")")]
    for i,(a,b) in enumerate(items):
        g.cell(3+i,1,a).font=F(bold=True); g.cell(3+i,2,b).font=F()
        for c in (1,2): g.cell(3+i,c).alignment=Alignment(wrap_text=True,vertical='top')
        g.row_dimensions[3+i].height=44 if len(str(b))>110 else 16
    g.column_dimensions['A'].width=34; g.column_dimensions['B'].width=100
    out=f"/mnt/user-data/outputs/oglasnik_{key}_atributi.xlsx"
    wb.save(out); return out,N
if __name__=='__main__':
    for k,v in C.CATS.items():
        print(k,build(k,v))
