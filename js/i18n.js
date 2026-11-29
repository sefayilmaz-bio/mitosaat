/**
 * MitoSaat — Bilingual Internationalization Dictionary (TR default / EN)
 * © 2026 Sefa Yılmaz (@sefayilmaz-bio)
 */

export const TRANSLATIONS = {
  tr: {
    appTitle: 'MitoSaat',
    appTagline: 'Mitokondriyal DNA (16,569 bp rCRS) Mutasyon Saati & Heteroplazmi Eşik Simülatörü',
    langToggleAria: 'Dili değiştir (TR / EN)',
    exportJson: 'JSON Dışa Aktar',
    exportSuccess: 'JSON raporu indirildi',
    disclaimerBadge: 'Araştırma & Eğitim',
    disclaimerText:
      'Bu uygulama yalnızca araştırma ve eğitim amaçlıdır; klinik tanı, genetik danışmanlık veya tedavi kararı aracı değildir. Biyokimyasal eğriler ve örnek dizi çiftleri açıklayıcı simülasyon ön ayarlarıdır.',

    // Tabs
    tabRing: 'rCRS 16,569 bp Halka Haritası & Eşik',
    tabRingShort: 'rCRS Harita & Eşik',
    tabBottleneck: 'Oosit Darboğazı & Sürüklenme (Wright–Fisher)',
    tabBottleneckShort: 'Oosit Darboğazı',
    tabK2P: 'Kimura 2-Parametre (K2P) Moleküler Saat',
    tabK2PShort: 'K2P Moleküler Saat',

    // Tab 1: Ring & Threshold
    ringCardTitle: 'İnsan Mitokondriyal Genomu — rCRS (NC_012920.1)',
    ringCardSubtitle: '16,569 bp dairesel kronometre • Genlere veya kırmızı patojenik odaklara tıklayın',
    hotspotSectionTitle: 'Klasik Patojenik Odaklar & Seçili Lokus',
    hotspotSectionNote:
      'Tipik doku eşik aralıkları Rossignol ve ark. (Biochem J 2003, PMID 12534360) verilerinden derlenmiştir.',
    selectedLocus: 'Seçili Bölge / Odak',
    coordinates: 'Koordinat',
    lengthBp: 'Uzunluk',
    strand: 'Zincir',
    strandPlus: '+ (Ağır kalıp / L-dizi)',
    strandMinus: '− (Hafif kalıp / MT-ND6)',
    strandNonCoding: 'Kodlamayan kontrol bölgesi',
    complex: 'Kompleks / Sınıf',
    syndrome: 'İlişkili Fenotip',
    typicalThreshold: 'Tipik Doku Eşiği',
    heteroplasmyLabel: 'Mutant Heteroplazmi Düzeyi (h)',
    tissueDemandLabel: 'Doku Enerji Profili (Açıklayıcı)',
    tissueHigh: 'Yüksek Talep (Beyin / Kas)',
    tissueStandard: 'Standart Referans Doku',
    tissueLow: 'Düşük Talep (Periferik)',
    sendToBottleneck: 'Darboğaz Simülatörüne Aktar →',
    resetRingSelection: 'Genel Bakış',
    generalThresholdFallback: '~%70–85 (genel doku aralığı)',
    mtdnaOverviewClass: 'mtDNA (37 gen: 13 protein, 2 rRNA, 22 tRNA)',

    // Threshold Canvas Card
    thresholdCardTitle: 'Doku Biyokimyasal Eşik & OXPHOS Rezerv Eğrisi',
    thresholdCardSubtitle:
      'Açıklayıcı sigmoidal rezerv modeli (Rossignol ve ark., PMID 12534360 eşik etkisinden uyarlanmıştır)',
    oxphosCapacity: 'Tahmini OXPHOS Kapasitesi',
    bioenergeticState: 'Biyoenerjetik Durum',
    stateBuffered: 'Rezerv Korumalı (Tamponlu)',
    stateTransition: 'Eşik Geçiş Bölgesi',
    stateDeficit: 'Biyoenerjetik Yetersizlik Bölgesi',
    axisHeteroplasmy: 'Mutant Heteroplazmi (%)',
    axisOxphos: 'Göreli OXPHOS Kapasitesi (%)',
    curveThresholdLabel: 'Eşik T',
    curveLeighLabel: 'Leigh >90%',
    curveReserveZone: 'Metabolik Rezerv',
    curveFailureZone: 'Eşik Üstü Çöküş',
    curveCurrentPoint: 'Seçili h',

    // Ring Legend & Canvas labels
    legendComplexI: 'Kompleks I (ND)',
    legendComplexIII: 'Kompleks III (CYB)',
    legendComplexIV: 'Kompleks IV (CO)',
    legendComplexV: 'Kompleks V (ATP)',
    legendRrna: 'rRNA (12S/16S)',
    legendTrna: 'tRNA (TL1/TK)',
    legendDloop: 'D-loop Kontrol',
    legendHotspot: 'Patojenik Odak',
    ringCenterDefaultTitle: 'İnsan rCRS',
    ringCenterDefaultSub: 'NC_012920.1',
    ringCenterSize: '16,569 bp',
    ringOuterLabel: '+ zincir',
    ringInnerLabel: '− zincir (MT-ND6)',
    ringClickHint: 'İncelemek için gen/odak seçin',

    // Tab 2: Bottleneck
    bottleneckTitle: 'Wright–Fisher Maternal Oosit Darboğazı Simülatörü',
    bottleneckSubtitle:
      'Oogenez sırasında mtDNA kopya sayısı daralması ile kuşaklar arası stokastik heteroplazmi ayrışması (Cree ve ark., Nat Genet 2008, PMID 18223651)',
    paramP0: 'Başlangıç Maternal Heteroplazmi (p₀)',
    paramNeff: 'Etkin Darboğaz Kopya Sayısı (N_eff)',
    paramGen: 'Kuşak Sayısı (G)',
    paramThreshold: 'Klinik / Biyokimyasal Eşik (T)',
    ensembleBadge: 'M = 200 Maternal Soy',
    resimulateBtn: 'Yeni Örnekleme',
    seedLabel: 'Tohum',
    quickPresetThreshold: 'Odak Eşiği Uygula:',
    kpiCrossThreshold: 'Eşik Üstü Soylar (p_G ≥ T)',
    kpiPurgedWt: 'Yabanıl Tipe Temizlenen (p_G = 0%)',
    kpiFixedMutant: 'Homozigot Mutant (p_G = 100%)',
    kpiAnalyticVsEmpSd: 'Analitik vs Deneysel SD (σ_G)',
    kpiMedianIqr: 'Medyan & %10–%90 Aralığı',
    kpiSubOf200: '200 soydan',
    kpiTheoretical: 'Analitik',
    kpiEmpirical: 'Deneysel',
    bottleneckCanvasTitle: 'Çok Kuşaklı Sürüklenme Yelpazesi & Son Kuşak Dağılımı',
    bottleneckCanvasSub:
      '200 bağımsız binominal maternal soy + %10–%90 kantil bandı + son kuşak (G) olasılık histogramı',
    axisGeneration: 'Kuşak (t)',
    axisHeteroplasmyPct: 'Heteroplazmi p_t (%)',
    axisFinalDist: 'Son Kuşak (G) %',
    legendLineages: '200 Soy Yörüngesi',
    legendQuantile: '%10–%90 Kantil Bandı',
    legendAnalyticSd: 'Analitik p₀ ± 1σ',
    legendThresholdLine: 'Eşik T',
    legendPurgedBar: 'Temizlenen (0%)',
    legendAboveBar: 'Eşik Üstü (≥ T)',
    legendMidBar: 'Ara Heteroplazmi',
    bottleneckHoverGen: 'Kuşak',
    bottleneckHoverMedian: 'Medyan',
    bottleneckHoverBand: '%10–%90 Bandı',
    bottleneckHoverAbove: 'Eşik Üstü',
    bottleneckHoverPurged: 'Temizlenen (0%)',
    bottleneckHoverSd: 'SD (Analitik / Deneysel)',
    bottleneckHoverBin: 'Son Kuşak Aralığı',
    bottleneckHoverCount: 'Soy Sayısı',
    modelEquationTitle: 'Tam Kesikli Wright–Fisher Modeli & Analitik Sürüklenme Varyansı',
    modelEquationNote:
      'Her kuşakta k_{t+1} ~ Binomial(N_eff, p_t) tam Bernoulli örneklemesi ile p_{t+1} = k_{t+1} / N_eff hesaplanır. Nötr sürüklenme altında kuramsal varyans sol formülde verilmiştir.',

    // Tab 3: K2P Molecular Clock
    k2pTitle: 'Kimura 2-Parametre (K2P) Moleküler Saat Analizörü',
    k2pSubtitle:
      'İki mtDNA dizisi arasında tam geçiş (Ts) / dönüşüm (Tv) sayımı, K2P genetik uzaklığı (d) ve ayrışma zamanı (T = d / 2μ) hesabı',
    k2pPresetLabel: 'Açıklayıcı Örnek Dizi Çiftleri:',
    k2pPresetNotice:
      'Not: Örnek çiftler gerçek hasta izolatları değil, rCRS baz bileşimine göre modellenmiş açıklayıcı eğitim dizileridir. Kendi FASTA veya ham dizilerinizi yapıştırabilirsiniz.',
    k2pRateLabel: 'Yerdeğiştirme Hızı (μ, subs/bölge/yıl)',
    k2pRateHvr1: 'HVR1 Kontrol Bölgesi (1.65 × 10⁻⁷)',
    k2pRateCoding: 'Tüm Kodlayan mtDNA (1.70 × 10⁻⁸)',
    k2pRateCustom: 'Özel μ Değeri',
    seqALabel: 'Dizi A (FASTA veya Ham ACGT)',
    seqBLabel: 'Dizi B (FASTA veya Ham ACGT)',
    analyzeBtn: 'K2P Hesapla',
    swapSeqBtn: 'Dizileri Değiştir',
    kpiAlignedSites: 'Hizalanan Geçerli Bölge (L)',
    kpiSkippedSites: 'Atlanan boşluk / belirsiz',
    kpiTransitions: 'Geçişler — Ts (P)',
    kpiTransversions: 'Dönüşümler — Tv (Q)',
    kpiK2pDist: 'K2P Uzaklığı (d ± SE)',
    kpiRawP: 'Ham p-uzaklığı',
    kpiTsTvRatio: 'Ts / Tv Oranı',
    kpiDivergenceTime: 'Tahmini Ayrışma Zamanı (T)',
    kpiCi95: '%95 Güven Aralığı (≈)',
    unitYears: 'yıl',
    unitKyr: 'bin yıl (kyr)',
    unitMyr: 'milyon yıl (Myr)',
    k2pSaturatedTitle: 'Yerdeğiştirme Doygunluğu (K2P Tanımsız)',
    k2pSaturatedMsg:
      '1 − 2P − Q ≤ 0 veya 1 − 2Q ≤ 0 olduğundan logaritmik K2P uzaklığı tanımlanamıyor. İki dizi aşırı farklı veya hizalamaları kaymış olabilir.',
    k2pTooShortMsg: 'Analiz için en az 10 geçerli (A/C/G/T) hizalanmış pozisyon gereklidir.',
    alignmentStripTitle: 'Bölge Bazlı Hizalama & Fark Şeridi',
    alignmentShowDiffOnly: 'Yalnızca Farklı Pozisyonları Vurgula',
    alignmentAllMatches: 'İki dizi tüm geçerli pozisyonlarda özdeştir (0 fark).',
    alignmentLegendMatch: 'Eşleşme',
    alignmentLegendTs: 'Geçiş (A↔G, C↔T)',
    alignmentLegendTv: 'Dönüşüm (A/G↔C/T)',
    alignmentLegendSkip: 'Boşluk / N',
    k2pEquationTitle: 'Kimura 2-Parametre Uzaklığı & Moleküler Saat Denklemleri',
    k2pEquationNote:
      'Geçişler (pürin↔pürin, pirimidin↔pirimidin) ve dönüşümler (pürin↔pirimidin) farklı oranlarla modellenir; ayrışma zamanı iki koldaki toplam birikim için 2μ ile bölünür.',

    // References & Footer
    refsTitle: 'Doğrulanmış Bilimsel Kaynaklar (PubMed)',
    ref1Desc: 'İnsan mtDNA Revize Cambridge Referans Dizisi (rCRS, NC_012920.1, 16,569 bp).',
    ref2Desc: 'Embriyogenez sırasında mtDNA kopya sayısı daralması ve hızlı genotip ayrışması (oosit darboğazı).',
    ref3Desc: 'Mitokondriyal biyokimyasal eşik etkileri ve OXPHOS rezerv davranışı.',
    footerDisclaimer:
      'Yasal & Bilimsel Uyarı: Araştırma ve eğitim amaçlıdır; klinik tanı veya tedavi aracı değildir.',
    footerLicense: '© 2026 Sefa Yılmaz (@sefayilmaz-bio) — Tüm Hakları Saklıdır.',

    // Gene & Hotspot Localized Notes
    hotspots: {
      'm.3243A>G': {
        phenotype: 'MELAS Sendromu',
        thresholdText: '~%70–85',
        mechanism:
          'MT-TL1 (tRNA-Leu(UUR)) genindeki A>G geçişi, mitokondriyal protein sentezini ve özellikle Kompleks I alt birimlerinin çevirisini bozar.',
      },
      'm.8344A>G': {
        phenotype: 'MERRF Sendromu',
        thresholdText: '~%80–90',
        mechanism:
          'MT-TK (tRNA-Lys) genindeki A>G mutasyonu, lizin kalıntıları açısından zengin OXPHOS alt birimlerinin translasyonunu aksatarak yüksek eşikli biyokimyasal defekte yol açar.',
      },
      'm.8993T>G': {
        phenotype: 'NARP (~%70) / Leigh (>%90)',
        thresholdText: '~%70 NARP / >%90 Leigh',
        mechanism:
          'MT-ATP6 (Kompleks V / ATP sentaz) genindeki T>G dönüşümü (p.Leu156Arg), proton akışı ile ATP sentezi arasındaki eşleşmeyi bozar; heteroplazmi düzeyi fenotip şiddetini güçlü biçimde belirler.',
      },
      'm.11778G>A': {
        phenotype: 'LHON (Optik Nöropati)',
        thresholdText: '>%60–Homoplazmik (eksik penetrans)',
        mechanism:
          'MT-ND4 (Kompleks I) genindeki G>A geçişi (p.Arg340His), retinal ganglion hücrelerinde solunum zinciri duyarlılığını artırır; sıklıkla yüksek heteroplazmi veya homoplazmide eksik penetrans gösterir.',
      },
    },
    geneClasses: {
      'D-loop': 'Kontrol Bölgesi (Kodlamayan)',
      rRNA: 'Ribozomal RNA',
      tRNA: 'Taşıyıcı RNA',
      'Complex I': 'Kompleks I (NADH Dehidrojenaz)',
      'Complex III': 'Kompleks III (Sitokrom bc₁)',
      'Complex IV': 'Kompleks IV (Sitokrom c Oksidaz)',
      'Complex V': 'Kompleks V (ATP Sentaz)',
    },
    presetsK2P: {
      hvr1_close: 'HVR1 — Yakın Maternal Soy (~360 bp)',
      hvr1_deep: 'HVR1 — Derin Kıtasal Ayrışma (~360 bp)',
      co1_coding: 'MT-CO1 — Yavaş Kodlayan Bölge (~420 bp)',
    },
  },

  en: {
    appTitle: 'MitoSaat',
    appTagline: 'Mitochondrial DNA (16,569 bp rCRS) Mutation Clock & Heteroplasmy Threshold Simulator',
    langToggleAria: 'Switch language (TR / EN)',
    exportJson: 'Export JSON',
    exportSuccess: 'JSON report downloaded',
    disclaimerBadge: 'Research & Education',
    disclaimerText:
      'For research and educational purposes only; not a clinical diagnostic, genetic counseling, or treatment tool. Biochemical reserve curves and sample sequence pairs are illustrative simulation presets.',

    // Tabs
    tabRing: 'rCRS 16,569 bp Ring Map & Threshold',
    tabRingShort: 'rCRS Ring & Threshold',
    tabBottleneck: 'Oocyte Bottleneck & Drift (Wright–Fisher)',
    tabBottleneckShort: 'Oocyte Bottleneck',
    tabK2P: 'Kimura 2-Parameter (K2P) Molecular Clock',
    tabK2PShort: 'K2P Molecular Clock',

    // Tab 1: Ring & Threshold
    ringCardTitle: 'Human Mitochondrial Genome — rCRS (NC_012920.1)',
    ringCardSubtitle: '16,569 bp circular chronometer • Click any gene arc or pulsing pathogenic locus',
    hotspotSectionTitle: 'Classic Pathogenic Hotspots & Selected Locus',
    hotspotSectionNote:
      'Typical tissue threshold ranges compiled from Rossignol et al. (Biochem J 2003, PMID 12534360).',
    selectedLocus: 'Selected Region / Locus',
    coordinates: 'Coordinates',
    lengthBp: 'Length',
    strand: 'Strand',
    strandPlus: '+ (H-strand template / L-seq)',
    strandMinus: '− (L-strand template / MT-ND6)',
    strandNonCoding: 'Non-coding control region',
    complex: 'Complex / Class',
    syndrome: 'Associated Phenotype',
    typicalThreshold: 'Typical Tissue Threshold',
    heteroplasmyLabel: 'Mutant Heteroplasmy Level (h)',
    tissueDemandLabel: 'Tissue Metabolic Profile (Illustrative)',
    tissueHigh: 'High Demand (Brain / Muscle)',
    tissueStandard: 'Standard Reference Tissue',
    tissueLow: 'Lower Demand (Peripheral)',
    sendToBottleneck: 'Send to Bottleneck Simulator →',
    resetRingSelection: 'Overview',
    generalThresholdFallback: '~70–85% (general tissue range)',
    mtdnaOverviewClass: 'mtDNA (37 genes: 13 protein, 2 rRNA, 22 tRNA)',

    // Threshold Canvas Card
    thresholdCardTitle: 'Tissue Biochemical Threshold & OXPHOS Reserve Curve',
    thresholdCardSubtitle:
      'Illustrative sigmoidal reserve model (inspired by threshold effects in Rossignol et al., PMID 12534360)',
    oxphosCapacity: 'Estimated OXPHOS Capacity',
    bioenergeticState: 'Bioenergetic State',
    stateBuffered: 'Reserve Buffered (Compensated)',
    stateTransition: 'Threshold Transition Zone',
    stateDeficit: 'Bioenergetic Deficit Zone',
    axisHeteroplasmy: 'Mutant Heteroplasmy (%)',
    axisOxphos: 'Relative OXPHOS Capacity (%)',
    curveThresholdLabel: 'Threshold T',
    curveLeighLabel: 'Leigh >90%',
    curveReserveZone: 'Metabolic Reserve',
    curveFailureZone: 'Post-Threshold Drop',
    curveCurrentPoint: 'Selected h',

    // Ring Legend & Canvas labels
    legendComplexI: 'Complex I (ND)',
    legendComplexIII: 'Complex III (CYB)',
    legendComplexIV: 'Complex IV (CO)',
    legendComplexV: 'Complex V (ATP)',
    legendRrna: 'rRNA (12S/16S)',
    legendTrna: 'tRNA (TL1/TK)',
    legendDloop: 'D-loop Control',
    legendHotspot: 'Pathogenic Locus',
    ringCenterDefaultTitle: 'Human rCRS',
    ringCenterDefaultSub: 'NC_012920.1',
    ringCenterSize: '16,569 bp',
    ringOuterLabel: '+ strand',
    ringInnerLabel: '− strand (MT-ND6)',
    ringClickHint: 'Select a gene or locus',

    // Tab 2: Bottleneck
    bottleneckTitle: 'Wright–Fisher Maternal Oocyte Bottleneck Simulator',
    bottleneckSubtitle:
      'Stochastic intergenerational heteroplasmy drift driven by mtDNA copy-number contraction during oogenesis (Cree et al., Nat Genet 2008, PMID 18223651)',
    paramP0: 'Initial Maternal Heteroplasmy (p₀)',
    paramNeff: 'Effective Bottleneck Size (N_eff)',
    paramGen: 'Generations (G)',
    paramThreshold: 'Clinical / Biochemical Threshold (T)',
    ensembleBadge: 'M = 200 Maternal Lineages',
    resimulateBtn: 'Re-simulate',
    seedLabel: 'Seed',
    quickPresetThreshold: 'Apply Locus Threshold:',
    kpiCrossThreshold: 'Lineages Crossing Threshold (p_G ≥ T)',
    kpiPurgedWt: 'Purged to Wild-Type (p_G = 0%)',
    kpiFixedMutant: 'Fixed Mutant (p_G = 100%)',
    kpiAnalyticVsEmpSd: 'Analytical vs Empirical SD (σ_G)',
    kpiMedianIqr: 'Median & 10–90% Range',
    kpiSubOf200: 'of 200 lineages',
    kpiTheoretical: 'Analytical',
    kpiEmpirical: 'Empirical',
    bottleneckCanvasTitle: 'Multi-Generation Drift Fan & Final-Generation Distribution',
    bottleneckCanvasSub:
      '200 exact binomial maternal lineages + 10–90% quantile band + final-generation (G) outcome histogram',
    axisGeneration: 'Generation (t)',
    axisHeteroplasmyPct: 'Heteroplasmy p_t (%)',
    axisFinalDist: 'Final Gen (G) %',
    legendLineages: '200 Lineage Paths',
    legendQuantile: '10–90% Quantile Band',
    legendAnalyticSd: 'Analytical p₀ ± 1σ',
    legendThresholdLine: 'Threshold T',
    legendPurgedBar: 'Purged (0%)',
    legendAboveBar: 'Above Threshold (≥ T)',
    legendMidBar: 'Intermediate',
    bottleneckHoverGen: 'Generation',
    bottleneckHoverMedian: 'Median',
    bottleneckHoverBand: '10–90% Band',
    bottleneckHoverAbove: 'Crossing Threshold',
    bottleneckHoverPurged: 'Purged (0%)',
    bottleneckHoverSd: 'SD (Analytical / Empirical)',
    bottleneckHoverBin: 'Final Generation Bin',
    bottleneckHoverCount: 'Lineages',
    modelEquationTitle: 'Exact Discrete Wright–Fisher Model & Analytical Drift Variance',
    modelEquationNote:
      'Each generation draws k_{t+1} ~ Binomial(N_eff, p_t) via exact Bernoulli sampling, setting p_{t+1} = k_{t+1} / N_eff. Under neutral drift, theoretical variance follows the exact formula shown.',

    // Tab 3: K2P Molecular Clock
    k2pTitle: 'Kimura 2-Parameter (K2P) Molecular Clock Analyzer',
    k2pSubtitle:
      'Exact aligned transition (Ts) / transversion (Tv) counting, K2P evolutionary distance (d), and divergence time estimation (T = d / 2μ)',
    k2pPresetLabel: 'Illustrative Sample Sequence Pairs:',
    k2pPresetNotice:
      'Note: Sample pairs are illustrative educational sequences modeled on human mtDNA composition, not raw clinical isolates. Paste your own FASTA or raw sequences below.',
    k2pRateLabel: 'Substitution Rate (μ, subs/site/year)',
    k2pRateHvr1: 'HVR1 Control Region (1.65 × 10⁻⁷)',
    k2pRateCoding: 'Whole-Coding mtDNA (1.70 × 10⁻⁸)',
    k2pRateCustom: 'Custom μ Value',
    seqALabel: 'Sequence A (FASTA or Raw ACGT)',
    seqBLabel: 'Sequence B (FASTA or Raw ACGT)',
    analyzeBtn: 'Compute K2P',
    swapSeqBtn: 'Swap Sequences',
    kpiAlignedSites: 'Valid Aligned Sites (L)',
    kpiSkippedSites: 'Skipped gaps / ambiguous',
    kpiTransitions: 'Transitions — Ts (P)',
    kpiTransversions: 'Transversions — Tv (Q)',
    kpiK2pDist: 'K2P Distance (d ± SE)',
    kpiRawP: 'Raw p-distance',
    kpiTsTvRatio: 'Ts / Tv Ratio',
    kpiDivergenceTime: 'Estimated Divergence Time (T)',
    kpiCi95: 'Approx. 95% CI',
    unitYears: 'yr',
    unitKyr: 'kyr',
    unitMyr: 'Myr',
    k2pSaturatedTitle: 'Substitutional Saturation (K2P Undefined)',
    k2pSaturatedMsg:
      '1 − 2P − Q ≤ 0 or 1 − 2Q ≤ 0, so the logarithmic K2P distance is undefined. The sequences may be highly saturated or unaligned.',
    k2pTooShortMsg: 'At least 10 valid (A/C/G/T) aligned nucleotide sites are required.',
    alignmentStripTitle: 'Site-by-Site Alignment & Substitution Diff Strip',
    alignmentShowDiffOnly: 'Highlight Variant Positions Only',
    alignmentAllMatches: 'Sequences are identical across all valid sites (0 substitutions).',
    alignmentLegendMatch: 'Match',
    alignmentLegendTs: 'Transition (A↔G, C↔T)',
    alignmentLegendTv: 'Transversion (A/G↔C/T)',
    alignmentLegendSkip: 'Gap / N',
    k2pEquationTitle: 'Kimura 2-Parameter Distance & Molecular Clock Equations',
    k2pEquationNote:
      'Transitions (purine↔purine, pyrimidine↔pyrimidine) and transversions (purine↔pyrimidine) are weighted separately; divergence time divides by 2μ for two lineages.',

    // References & Footer
    refsTitle: 'Verified Scientific References (PubMed)',
    ref1Desc: 'Revised Cambridge Reference Sequence (rCRS, NC_012920.1, 16,569 bp) of human mitochondrial DNA.',
    ref2Desc: 'Reduction of mtDNA copy number during embryogenesis explaining rapid genotype segregation (oocyte bottleneck).',
    ref3Desc: 'Mitochondrial biochemical threshold effects and OXPHOS reserve capacity.',
    footerDisclaimer:
      'Research & Educational Disclaimer: For research and educational use only; not intended for clinical diagnosis or therapy.',
    footerLicense: '© 2026 Sefa Yılmaz (@sefayilmaz-bio) — All Rights Reserved.',

    // Gene & Hotspot Localized Notes
    hotspots: {
      'm.3243A>G': {
        phenotype: 'MELAS Syndrome',
        thresholdText: '~70–85%',
        mechanism:
          'A>G transition in MT-TL1 (tRNA-Leu(UUR)) impairs mitochondrial translation, strongly affecting Complex I subunit assembly once heteroplasmy crosses the tissue reserve threshold.',
      },
      'm.8344A>G': {
        phenotype: 'MERRF Syndrome',
        thresholdText: '~80–90%',
        mechanism:
          'A>G mutation in MT-TK (tRNA-Lys) disrupts translation of lysine-rich OXPHOS polypeptides, typically exhibiting a steep high-heteroplasmy biochemical threshold.',
      },
      'm.8993T>G': {
        phenotype: 'NARP (~70%) / Leigh (>90%)',
        thresholdText: '~70% NARP / >90% Leigh',
        mechanism:
          'T>G transversion (p.Leu156Arg) in MT-ATP6 (Complex V / ATP synthase) impairs proton-coupled ATP synthesis, with clinical severity closely tracking heteroplasmy load.',
      },
      'm.11778G>A': {
        phenotype: 'LHON (Optic Neuropathy)',
        thresholdText: '>60%–Homoplasmic (incomplete penetrance)',
        mechanism:
          'G>A transition (p.Arg340His) in MT-ND4 (Complex I) sensitizes retinal ganglion cells to bioenergetic stress; commonly manifests at >60% to homoplasmy with incomplete penetrance.',
      },
    },
    geneClasses: {
      'D-loop': 'Control Region (Non-coding)',
      rRNA: 'Ribosomal RNA',
      tRNA: 'Transfer RNA',
      'Complex I': 'Complex I (NADH Dehydrogenase)',
      'Complex III': 'Complex III (Cytochrome bc₁)',
      'Complex IV': 'Complex IV (Cytochrome c Oxidase)',
      'Complex V': 'Complex V (ATP Synthase)',
    },
    presetsK2P: {
      hvr1_close: 'HVR1 — Close Maternal Lineage (~360 bp)',
      hvr1_deep: 'HVR1 — Deep Continental Split (~360 bp)',
      co1_coding: 'MT-CO1 — Slow Coding Region (~420 bp)',
    },
  },
};

export function createTranslator(lang = 'tr') {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.tr;
  return (key) => {
    // Handle keys whose leaf ID contains dots (e.g. "hotspots.m.3243A>G")
    if (key.startsWith('hotspots.')) {
      const hsId = key.slice('hotspots.'.length);
      if (dict.hotspots && Object.prototype.hasOwnProperty.call(dict.hotspots, hsId)) {
        return dict.hotspots[hsId];
      }
    }
    const parts = key.split('.');
    let val = dict;
    for (const part of parts) {
      if (val && Object.prototype.hasOwnProperty.call(val, part)) {
        val = val[part];
      } else {
        return key;
      }
    }
    return val;
  };
}
