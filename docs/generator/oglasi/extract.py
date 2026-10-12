# -*- coding: utf-8 -*-
"""Čita list 'Atributi (detalj)' iz 11 tabela u docs/atributi i piše atributi.json."""
import openpyxl, json, os, collections
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'atributi')
FILES = {
 "stanovi":"oglasnik_stanovi_atributi_v2.xlsx","kuce":"oglasnik_kuce_atributi.xlsx","zemljista":"oglasnik_zemljista_atributi.xlsx",
 "odmor":"oglasnik_apartmani_odmor_atributi.xlsx","poslovni":"oglasnik_poslovni_prostori_atributi.xlsx",
 "turisticki":"oglasnik_turisticki_smjestaj_atributi.xlsx","investicione":"oglasnik_investicione_atributi.xlsx",
 "luksuzne":"oglasnik_luksuzne_atributi.xlsx","garaze":"oglasnik_garaze_atributi.xlsx","sobe":"oglasnik_sobe_atributi.xlsx","ostalo":"oglasnik_ostalo_atributi.xlsx"}
out={}
for cat,f in FILES.items():
    wb=openpyxl.load_workbook(os.path.join(ROOT, f), read_only=True)
    rows=list(wb['Atributi (detalj)'].iter_rows(values_only=True))
    h=[str(c) if c else '' for c in rows[3]]
    ix={k:h.index(k) for k in h if k}
    attrs=[]
    for r in rows[4:]:
        if not r or r[ix['Naziv polja (DB)']] is None: continue
        g=lambda k: (str(r[ix[k]]).strip() if r[ix[k]] is not None else '')
        attrs.append(dict(group=g('Grupa'),key=g('Naziv polja (DB)'),label=g('Naziv za prikaz'),type=g('Tip podatka'),
            values=g('Dopuštene vrijednosti / format'),required=g('Obavezno')=='Da',appliesTo=g('Vrijedi za'),
            filter=g('U filteru pretrage'),phase=g('Faza'),origin=g('Podrijetlo'),note=g('Napomena')))
    # count in "Svi atributi"
    sv=[r for r in list(wb['Svi atributi'].iter_rows(values_only=True))[4:] if r and r[1]]
    groups=list(collections.OrderedDict.fromkeys(a['group'] for a in attrs))
    out[cat]=dict(file=f,attrs=attrs,groups=groups)
    print(cat,len(attrs),'svi:',len(sv),groups)
json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'atributi.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
