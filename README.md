# MitoSaat — Mitokondriyal DNA (16,569 bp rCRS) Mutasyon Saati & Heteroplazmi Eşik Simülatörü

**MitoSaat**, insan mitokondriyal genomunu (**rCRS**, `NC_012920.1`, 16,569 bp) etkileşimli dairesel kronometre haritası, doku biyokimyasal eşik rezerv eğrisi, tam kesikli **Wright–Fisher** maternal oosit darboğazı simülatörü ve **Kimura 2-Parametre (K2P)** moleküler saat analizörüyle birleştiren, sıfır derleme (*zero-build*) saf HTML5/CSS3/ES6 biyoinformatik web uygulamasıdır.

> **Araştırma & Eğitim Uyarısı:** Bu uygulama yalnızca araştırma ve eğitim amaçlıdır; klinik tanı, genetik danışmanlık veya tedavi aracı değildir. Biyokimyasal rezerv eğrileri ve örnek dizi çiftleri açıklayıcı simülasyon ön ayarlarıdır.

---

## Bilimsel Modüller & Tam Algoritmalar

### 1. rCRS (16,569 bp) Halka Haritası & Biyokimyasal Eşik Eğrisi
- **Doğrulanmış İnsan rCRS Koordinatları (`NC_012920.1`, Andrews et al., 1999, PMID: 10508513):**
  - `D-loop` (`16024–16569` & `1–576`), `MT-RNR1` (`648–1601`), `MT-RNR2` (`1670–3229`), `MT-TL1` (`3229–3304`), `MT-ND1` (`3307–4262`), `MT-ND2` (`4470–5511`), `MT-CO1` (`5904–7445`), `MT-CO2` (`7586–8269`), `MT-TK` (`8295–8364`), `MT-ATP8` (`8366–8572`), `MT-ATP6` (`8527–9207`), `MT-CO3` (`9207–9990`), `MT-ND3` (`10059–10404`), `MT-ND4L` (`10470–10766`), `MT-ND4` (`10760–12137`), `MT-ND5` (`12337–14148`), `MT-ND6` (`14149–14673`, `−` zincir), `MT-CYB` (`14747–15887`).
- **4 Klasik Patojenik Odak (Rossignol et al., 2003, PMID: 12534360):**
  - `m.3243A>G` (`MT-TL1`, MELAS, tipik eşik ~%70–85)
  - `m.8344A>G` (`MT-TK`, MERRF, tipik eşik ~%80–90)
  - `m.8993T>G` (`MT-ATP6`, NARP ~%70 / Leigh >%90)
  - `m.11778G>A` (`MT-ND4`, LHON, sıklıkla >%60–homoplazmik, eksik penetrans)
- **Etkileşimli OXPHOS Rezerv Eğrisi:** Seçili odak ve açıklayıcı doku enerji profiline göre sigmoidal metabolik tamponlama ve eşik sonrası çöküş davranışı; doğrudan grafikten sürükleyerek heteroplazmi inceleme ve tek tıkla darboğaz simülatörüne aktarma.

### 2. Wright–Fisher Maternal Oosit Darboğazı Simülatörü
- **Stokastik Binominal Örnekleme (Cree et al., 2008, PMID: 18223651):**
  - $M = 200$ bağımsız maternal soy, her kuşakta tam Bernoulli toplamı ile $k_{t+1} \sim \text{Binomial}(N_{\text{eff}}, p_t)$ ve $p_{t+1} = k_{t+1}/N_{\text{eff}}$.
  - **Parametreler:** $p_0 \in [5\%, 95\%]$, $N_{\text{eff}} \in [10, 250]$, $G \in [1, 10]$, $T \in [50\%, 95\%]$.
  - **Analitik Sürüklenme Varyansı:** $\text{Var}(p_t) = p_0(1 - p_0)\left[1 - (1 - 1/N_{\text{eff}})^t\right]$.
  - **Görselleştirme:** 200 soy yörünge yelpazesi, %10–%90 kantil bandı, analitik $p_0 \pm 1\sigma$ eğrileri, klinik eşik çizgisi $T$ ve son kuşak ($G$) olasılık histogramı (% eşik üstü vs % yabanıl tipe temizlenen).

### 3. Kimura 2-Parametre (K2P) Moleküler Saat Analizörü
- İki FASTA veya ham nükleotid dizisi arasında geçerli (A/C/G/T) hizalanmış pozisyon $L$, geçiş $P = n_{\text{ts}}/L$ ve dönüşüm $Q = n_{\text{tv}}/L$ oranlarının tam sayımı.
- **Tam K2P Uzaklığı & Ayrışma Zamanı:**
  $$d = -\frac{1}{2}\ln(1 - 2P - Q) - \frac{1}{4}\ln(1 - 2Q), \qquad T = \frac{d}{2\mu}$$
- Doygunluk koruması ($1 - 2P - Q \le 0$ veya $1 - 2Q \le 0$), analitik standart hata $\text{SE}(d)$, yaklaşık %95 güven aralığı, 3 açıklayıcı HVR1/MT-CO1 örnek çifti, seçilebilir $\mu$ hızları ve pozisyon bazlı renkli fark şeridi.

---

## Yerel Çalıştırma & GitHub Pages

Sıfır derleme gerektirir; doğrudan statik sunucu veya GitHub Pages üzerinden çalışır:

```bash
python -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın.

### Özellikler
- **TR / EN Anlık Dil Değiştirici** (varsayılan: Türkçe)
- **Tek Tıkla JSON Dışa Aktarım** (aktif simülasyon parametreleri, istatistikler, tohum ve doğrulanmış PMID kaynakları)
- **Yüksek DPI Canvas** (`devicePixelRatio` ≤ 2) ve `requestAnimationFrame` korumalı `ResizeObserver`

---

## Doğrulanmış Bilimsel Kaynaklar (PubMed)
1. **Andrews RM et al.** (1999). *Reanalysis and revision of the Cambridge reference sequence for human mitochondrial DNA.* Nature Genetics 23:147. [PMID: 10508513](https://pubmed.ncbi.nlm.nih.gov/10508513/)
2. **Cree LM et al.** (2008). *A reduction of mitochondrial DNA molecules during embryogenesis explains the rapid segregation of genotypes.* Nature Genetics 40:249–254. [PMID: 18223651](https://pubmed.ncbi.nlm.nih.gov/18223651/)
3. **Rossignol R et al.** (2003). *Mitochondrial threshold effects.* Biochemical Journal 370:751–762. [PMID: 12534360](https://pubmed.ncbi.nlm.nih.gov/12534360/)

---

## Lisans
© 2026 Sefa Yılmaz (`@sefayilmaz-bio`). Tüm Hakları Saklıdır / All Rights Reserved. Ayrıntılar için `LICENSE` dosyasına bakınız.
