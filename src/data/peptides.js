export const categories = [
  {
    id: 'weight-management',
    name: 'Weight Management',
    nameEs: 'Manejo de Peso',
    description: 'GLP-1 receptor agonists and metabolic modulators studied for appetite regulation and energy balance.',
    descriptionEs: 'Agonistas del receptor GLP-1 y moduladores metabólicos estudiados para la regulación del apetito y el balance energético.',
    icon: 'Scale'
  },
  {
    id: 'sexual-health',
    name: 'Sexual Health',
    nameEs: 'Salud Sexual',
    description: 'Peptides under investigation for vascular response, melanogenesis, and reproductive signaling pathways.',
    descriptionEs: 'Péptidos en investigación para respuesta vascular, melanogénesis y vías de señalización reproductiva.',
    icon: 'Heart'
  },
  {
    id: 'recovery-wellness',
    name: 'Recovery \u0026 Wellness',
    nameEs: 'Recuperación y Bienestar',
    description: 'Tissue repair, anti-inflammatory, and regenerative peptides studied in wound healing and cellular maintenance models.',
    descriptionEs: 'Péptidos de reparación tisular, antiinflamatorios y regenerativos estudiados en modelos de cicatrización y mantenimiento celular.',
    icon: 'Zap'
  },
  {
    id: 'anti-aging',
    name: 'Anti-Aging \u0026 Longevity',
    nameEs: 'Anti-Envejecimiento y Longevidad',
    description: 'Telomere-related, mitochondrial, and gene-expression modulators explored in aging research.',
    descriptionEs: 'Moduladores relacionados con telómeros, mitocondrias y expresión génica explorados en investigación del envejecimiento.',
    icon: 'Timer'
  },
  {
    id: 'hormone-optimization',
    name: 'Hormone Optimization',
    nameEs: 'Optimización Hormonal',
    description: 'Growth hormone secretagogues and pituitary-signaling peptides investigated in endocrine studies.',
    descriptionEs: 'Secretagogos de hormona de crecimiento y péptidos de señalización hipofisiaria investigados en estudios endocrinos.',
    icon: 'Activity'
  },
  {
    id: 'immunity',
    name: 'Immunity',
    nameEs: 'Inmunidad',
    description: 'Thymic and immune-modulating peptides evaluated in immune response and homeostasis research.',
    descriptionEs: 'Péptidos tímicos e inmunomoduladores evaluados en investigación de respuesta inmune y homeostasis.',
    icon: 'ShieldCheck'
  },
  {
    id: 'cognitive',
    name: 'Cognitive Health',
    nameEs: 'Salud Cognitiva',
    description: 'Neuroprotective and nootropic peptides studied for synaptic function and cerebral blood flow.',
    descriptionEs: 'Péptidos neuroprotectores y nootrópicos estudiados para la función sináptica y el flujo sanguíneo cerebral.',
    icon: 'Brain'
  }
]

export const peptides = [
  // ── Weight Management ──
  {
    id: 'tirzepatide',
    name: 'Tirzepatide (TRZ)',
    nameEs: 'Tirzepatide (TRZ)',
    category: 'weight-management',
    available: ['5mg / 3ml','10mg / 3ml','20mg / 3ml','50mg / 3ml','100mg / 10ml'],
    description: 'A dual GIP/GLP-1 receptor agonist under active investigation in metabolic and energy homeostasis research. Studies focus on its effects on glucagon secretion, gastric emptying, and adipose tissue signaling.',
    descriptionEs: 'Agonista dual del receptor GIP/GLP-1 bajo investigación activa en metabolismo y homeostasis energética. Los estudios se enfocan en sus efectos sobre la secreción de glucagón, el vaciamiento gástrico y la señalización del tejido adiposo.',
    tags: ['GLP-1','GIP','Metabolic']
  },
  {
    id: 'retatrutide',
    name: 'Retatrutide (RTA)',
    nameEs: 'Retatrutide (RTA)',
    category: 'weight-management',
    available: ['5mg / 3ml','10mg / 3ml','20mg / 3ml','50mg / 3ml'],
    description: 'Triple hormone receptor agonist (GLP-1/GIP/glucagon) currently in advanced clinical study for metabolic disease models. Research examines its multi-pathway approach to energy expenditure and lipid metabolism.',
    descriptionEs: 'Agonista triple de receptores hormonales (GLP-1/GIP/glucagón) actualmente en estudios clínicos avanzados para modelos de enfermedad metabólica. La investigación examina su enfoque de múltiples vías para el gasto energético y el metabolismo de lípidos.',
    tags: ['Triple Agonist','Metabolic']
  },
  {
    id: 'semaglutide',
    name: 'Semaglutide (SMA)',
    nameEs: 'Semaglutide (SMA)',
    category: 'weight-management',
    available: ['5mg / 3ml','10mg / 3ml'],
    description: 'Long-acting GLP-1 receptor agonist widely studied in glycemic control and body composition models. Research protocols investigate its effects on pancreatic beta-cell function and central appetite regulation.',
    descriptionEs: 'Agonista de acción prolongada del receptor GLP-1 ampliamente estudiado en modelos de control glucémico y composición corporal. Los protocolos de investigación examinan sus efectos sobre la función de las células beta pancreáticas y la regulación central del apetito.',
    tags: ['GLP-1','Glycemic']
  },
  {
    id: 'cagrilintide',
    name: 'Cagrilintide',
    nameEs: 'Cagrilintide',
    category: 'weight-management',
    available: ['5mg / 3ml','10mg / 3ml'],
    description: 'Long-acting amylin analog investigated for its role in satiety signaling and post-prandial glucose regulation. Preclinical models examine its synergy with GLP-1 receptor agonists in combination protocols.',
    descriptionEs: 'Análogo de amilina de acción prolongada investigado por su papel en la señalización de saciedad y la regulación glucémica post-prandial. Modelos preclínicos examinan su sinergia con agonistas del receptor GLP-1 en protocolos combinados.',
    tags: ['Amylin','Satiety']
  },
  {
    id: 'mazdutide',
    name: 'Mazdutide',
    nameEs: 'Mazdutide',
    category: 'weight-management',
    available: ['5mg / 3ml','10mg / 3ml'],
    description: 'Oxyntomodulin analog and dual GLP-1/GCGR agonist under evaluation for metabolic flexibility and hepatic lipid metabolism research.',
    descriptionEs: 'Análogo de oxintomodulina y agonista dual GLP-1/GCGR bajo evaluación para investigación de flexibilidad metabólica y metabolismo lipídico hepático.',
    tags: ['Dual Agonist','Hepatic']
  },
  {
    id: 'glp1-sv',
    name: 'GLP-1 SV',
    nameEs: 'GLP-1 SV',
    category: 'weight-management',
    available: ['10mg / 3ml'],
    description: 'Research-grade GLP-1 superagonist variant designed for extended receptor engagement studies in laboratory settings.',
    descriptionEs: 'Variante superagonista GLP-1 de grado investigación diseñada para estudios de unión extendida al receptor en entornos de laboratorio.',
    tags: ['GLP-1','Extended']
  },
  {
    id: 'glp1-cagr-rta',
    name: 'GLP-1 Cagrilintide / RTA',
    nameEs: 'GLP-1 Cagrilintide / RTA',
    category: 'weight-management',
    available: ['10mg / 10mg / 3ml'],
    description: 'Investigational combination of amylin analog and triple agonist for metabolic synergy research.',
    descriptionEs: 'Combinación investigacional de análogo de amilina y agonista triple para investigación de sinergia metabólica.',
    tags: ['Combo','Metabolic']
  },
  {
    id: 'glp1-cagr-sma',
    name: 'GLP-1 Cagrilintide / SMA',
    nameEs: 'GLP-1 Cagrilintide / SMA',
    category: 'weight-management',
    available: ['2.5mg / 2.5mg / 3ml'],
    description: 'Combination research formulation pairing amylin signaling with GLP-1 receptor activation.',
    descriptionEs: 'Formulación combinada de investigación que empareja la señalización de amilina con la activación del receptor GLP-1.',
    tags: ['Combo','Satiety']
  },
  {
    id: 'glp1-cagr-trz',
    name: 'GLP-1 Cagrilintide / TRZ',
    nameEs: 'GLP-1 Cagrilintide / TRZ',
    category: 'weight-management',
    available: ['10mg / 3ml'],
    description: 'Co-formulation of dual GIP/GLP-1 agonist with amylin analog for combination metabolic research.',
    descriptionEs: 'Co-formulación de agonista dual GIP/GLP-1 con análogo de amilina para investigación metabólica combinada.',
    tags: ['Combo','Metabolic']
  },
  {
    id: 'aod-9604',
    name: 'AOD-9604',
    nameEs: 'AOD-9604',
    category: 'weight-management',
    available: ['5mg / 3ml'],
    description: 'Synthetic fragment of human growth hormone (176-191) studied for its selective effects on lipolysis without impacting IGF-1 levels.',
    descriptionEs: 'Fragmento sintético de la hormona de crecimiento humana (176-191) estudiado por sus efectos selectivos sobre la lipólisis sin impactar los niveles de IGF-1.',
    tags: ['GH Fragment','Lipolysis']
  },
  {
    id: '5-amino-1mq',
    name: '5-Amino-1mq',
    nameEs: '5-Amino-1mq',
    category: 'weight-management',
    available: ['5mg / 3ml','50mg / 3ml'],
    description: 'Small-molecule NNMT inhibitor investigated in metabolic research for its role in adipose tissue regulation and energy expenditure models.',
    descriptionEs: 'Inhibidor de NNMT de molécula pequeña investigado en investigación metabólica por su papel en la regulación del tejido adiposo y modelos de gasto energético.',
    tags: ['NNMT','Metabolic']
  },
  {
    id: 'ipamorelin-tesamorelin-w',
    name: 'Ipamorelin / Tesamorelin',
    nameEs: 'Ipamorelin / Tesamorelin',
    category: 'weight-management',
    available: ['10mg / 10mg / 3ml'],
    description: 'Dual GHRH/growth hormone secretagogue blend studied in combination pituitary signaling protocols.',
    descriptionEs: 'Mezcla dual de secretagogos GHRH/hormona de crecimiento estudiada en protocolos combinados de señalización hipofisiaria.',
    tags: ['Combo','GHRH']
  },

  // ── Sexual Health ──
  {
    id: 'pt-141',
    name: 'PT-141',
    nameEs: 'PT-141',
    category: 'sexual-health',
    available: ['10mg / 3ml'],
    description: 'Melanocortin receptor agonist investigated for central nervous system pathways related to sexual arousal and vascular response.',
    descriptionEs: 'Agonista del receptor de melanocortina investigado para vías del sistema nervioso central relacionadas con la excitación sexual y la respuesta vascular.',
    tags: ['Melanocortin','CNS']
  },
  {
    id: 'mt-2',
    name: 'MT-2 (Melanotan II)',
    nameEs: 'MT-2 (Melanotan II)',
    category: 'sexual-health',
    available: ['10mg / 3ml'],
    description: 'Synthetic melanocortin peptide studied for melanogenesis, appetite suppression, and vascular response in laboratory models.',
    descriptionEs: 'Péptido melanocortínico sintético estudiado para melanogénesis, supresión del apetito y respuesta vascular en modelos de laboratorio.',
    tags: ['Melanocortin','Melanogenesis']
  },
  {
    id: 'oxytocin',
    name: 'Oxytocin',
    nameEs: 'Oxitocina',
    category: 'sexual-health',
    available: ['2mg / 3ml'],
    description: 'Neuropeptide hormone under investigation for social bonding, stress response, and smooth muscle contraction signaling.',
    descriptionEs: 'Hormona neuropeptídica bajo investigación para vinculación social, respuesta al estrés y señalización de contracción muscular lisa.',
    tags: ['Neuropeptide','Hormone']
  },
  {
    id: 'kisspeptin',
    name: 'Kisspeptin',
    nameEs: 'Kisspeptin',
    category: 'sexual-health',
    available: ['5mg / 3ml','10mg / 3ml'],
    description: 'Critical regulator of the hypothalamic-pituitary-gonadal axis studied for reproductive hormone signaling and puberty-onset mechanisms.',
    descriptionEs: 'Regulador crítico del eje hipotalámico-hipofisiario-gonadal estudiado para la señalización de hormonas reproductivas y mecanismos de inicio de la pubertad.',
    tags: ['HPG Axis','Reproductive']
  },
  {
    id: 'gonadorelin',
    name: 'Gonadorelin',
    nameEs: 'Gonadorelina',
    category: 'sexual-health',
    available: ['2mg / 3ml'],
    description: 'Synthetic GnRH decapeptide investigated for pituitary gonadotropin release and feedback loop research.',
    descriptionEs: 'Decapéptido GnRH sintético investigado para la liberación de gonadotropinas hipofisiarias e investigación de bucles de retroalimentación.',
    tags: ['GnRH','Pituitary']
  },
  {
    id: 'melanotan-1',
    name: 'Melanotan I',
    nameEs: 'Melanotan I',
    category: 'sexual-health',
    available: ['10mg / 3ml'],
    description: 'Selective melanocortin receptor agonist studied for UV-independent melanogenesis and photo-protection in skin research models.',
    descriptionEs: 'Agonista selectivo del receptor de melanocortina estudiado para melanogénesis independiente de UV y fotoprotección en modelos de investigación cutánea.',
    tags: ['Melanocortin','Skin']
  },

  // ── Recovery \u0026 Wellness ──
  {
    id: 'bpc157-tb500-r',
    name: 'BPC-157 / TB-500',
    nameEs: 'BPC-157 / TB-500',
    category: 'recovery-wellness',
    available: ['5mg / 5mg / 3ml','10mg / 10mg / 3ml','10mg / 10mg / 5ml'],
    description: 'Synergistic regenerative blend of gastric-derived pentadecapeptide and thymosin beta-4 fragment, studied for soft tissue repair, angiogenesis, and anti-fibrotic pathways.',
    descriptionEs: 'Mezcla regenerativa sinérgica de pentadecapéptido derivado gástrico y fragmento de timosina beta-4, estudiada para reparación de tejidos blandos, angiogénesis y vías anti-fibróticas.',
    tags: ['Repair','Angiogenesis']
  },
  {
    id: 'bpc157',
    name: 'BPC-157',
    nameEs: 'BPC-157',
    category: 'recovery-wellness',
    available: ['5mg / 3ml','10mg / 3ml','15mg / 3ml'],
    description: 'Stable gastric pentadecapeptide extensively studied for tendon, ligament, muscle, and GI mucosal healing via VEGF/eNOS and FAK-paxillin pathways.',
    descriptionEs: 'Pentadecapéptido gástrico estable ampliamente estudiado para la curación de tendones, ligamentos, músculos y mucosa GI vía vías VEGF/eNOS y FAK-paxilina.',
    tags: ['Repair','Gastric']
  },
  {
    id: 'tb500',
    name: 'TB-500',
    nameEs: 'TB-500',
    category: 'recovery-wellness',
    available: ['5mg / 3ml','10mg / 3ml','15mg / 5ml'],
    description: 'Thymosin Beta-4 fragment studied for actin polymerization, cell migration, and scar-reduction in wound healing models.',
    descriptionEs: 'Fragmento de Timosina Beta-4 estudiado para la polimerización de actina, migración celular y reducción de cicatrices en modelos de cicatrización de heridas.',
    tags: ['Migration','Anti-Fibrotic']
  },
  {
    id: 'bpc157-ghkcu-tb500',
    name: 'BPC-157 / GHK-Cu / TB-500',
    nameEs: 'BPC-157 / GHK-Cu / TB-500',
    category: 'recovery-wellness',
    available: ['10mg / 50mg / 10mg / 3ml','10mg / 70mg / 10mg / 5ml'],
    description: 'Triple-action regenerative stack combining tissue repair, copper-mediated collagen synthesis, and cell mobilization for advanced recovery research.',
    descriptionEs: 'Pila regenerativa de triple acción que combina reparación tisular, síntesis de colágeno mediada por cobre y movilización celular para investigación avanzada de recuperación.',
    tags: ['Stack','Collagen']
  },
  {
    id: 'bpc157-ghkcu-tb500-kpv',
    name: 'BPC-157 / GHK-Cu / TB-500 / KPV',
    nameEs: 'BPC-157 / GHK-Cu / TB-500 / KPV',
    category: 'recovery-wellness',
    available: ['10mg / 50mg / 10mg / 10mg / 3ml','10mg / 70mg / 10mg / 10mg / 5ml'],
    description: 'Klow quad-stack — the full regenerative quartet adding KPV anti-inflammatory peptide to the BPC-157/GHK-Cu/TB-500 core for inflammation-modulated healing research.',
    descriptionEs: 'Pila cuádruple Klow — el cuarteto regenerativo completo que añade el péptido antiinflamatorio KPV al núcleo BPC-157/GHK-Cu/TB-500 para investigación de curación modulada por la inflamación.',
    tags: ['Klow','Quad Stack']
  },
  {
    id: 'ghk-cu',
    name: 'GHK-Cu',
    nameEs: 'GHK-Cu',
    category: 'recovery-wellness',
    available: ['50mg / 3ml','100mg / 3ml'],
    description: 'Naturally occurring copper-binding tripeptide studied for collagen/elastin synthesis, gene expression modulation (4,000+ genes), and antioxidant activity via glutathione enhancement.',
    descriptionEs: 'Tripéptido de unión a cobre naturalmente ocurrido estudiado para la síntesis de colágeno/elastina, modulación de la expresión génica (4,000+ genes) y actividad antioxidante vía mejora de la glutationa.',
    tags: ['Copper','Matrix']
  },
  {
    id: 'kpv',
    name: 'KPV',
    nameEs: 'KPV',
    category: 'recovery-wellness',
    available: ['5mg / 3ml','10mg / 3ml'],
    description: 'Tripeptide fragment of alpha-MSH studied for potent anti-inflammatory effects, immune modulation, and gut barrier integrity in inflammatory response models.',
    descriptionEs: 'Fragmento tripeptídico de alfa-MSH estudiado por potentes efectos antiinflamatorios, modulación inmune e integridad de la barrera intestinal en modelos de respuesta inflamatoria.',
    tags: ['Anti-Inflammatory','MSH']
  },
  {
    id: 'll-37',
    name: 'LL-37',
    nameEs: 'LL-37',
    category: 'recovery-wellness',
    available: ['5mg / 3ml'],
    description: 'Human cathelicidin antimicrobial peptide investigated for broad-spectrum antimicrobial activity, wound healing, and immune signaling.',
    descriptionEs: 'Péptido antimicrobiano catelicidina humana investigado para actividad antimicrobiana de amplio espectro, cicatrización de heridas y señalización inmune.',
    tags: ['Antimicrobial','Immune']
  },
  {
    id: 'nad-plus',
    name: 'NAD+',
    nameEs: 'NAD+',
    category: 'recovery-wellness',
    available: ['500mg / 10ml','1000mg / 10ml'],
    description: 'Nicotinamide adenine dinucleotide coenzyme studied for cellular energy metabolism, DNA repair mechanisms, and sirtuin pathway activation.',
    descriptionEs: 'Coenzima dinucleótido de adenina nicotinamida estudiada para metabolismo energético celular, mecanismos de reparación de ADN y activación de la vía de sirtuinas.',
    tags: ['Coenzyme','Metabolism']
  },

  // ── Anti-Aging \u0026 Longevity ──
  {
    id: 'epithalon',
    name: 'Epithalon',
    nameEs: 'Epitalon',
    category: 'anti-aging',
    available: ['10mg / 3ml','50mg / 3ml'],
    description: 'Synthetic pineal tetrapeptide studied for telomerase activation, melatonin regulation, and cellular senescence models.',
    descriptionEs: 'Tetrapéptido pineal sintético estudiado para activación de telomerasa, regulación de melatonina y modelos de senescencia celular.',
    tags: ['Telomerase','Pineal']
  },
  {
    id: 'mots-c',
    name: 'MOTS-C',
    nameEs: 'MOTS-C',
    category: 'anti-aging',
    available: ['10mg / 3ml','40mg / 3ml'],
    description: 'Mitochondrial-derived peptide encoded in mitochondrial DNA, investigated for metabolic regulation, insulin sensitivity, and mitochondrial biogenesis.',
    descriptionEs: 'Péptido derivado mitocondrial codificado en el ADN mitocondrial, investigado para regulación metabólica, sensibilidad a la insulina y biogénesis mitocondrial.',
    tags: ['Mitochondrial','Metabolic']
  },
  {
    id: 'ss-31',
    name: 'SS-31',
    nameEs: 'SS-31',
    category: 'anti-aging',
    available: ['10mg / 3ml','50mg / 3ml'],
    description: 'Mitochondria-targeted antioxidant peptide studied for cardiolipin protection, reactive oxygen species reduction, and mitochondrial membrane potential preservation.',
    descriptionEs: 'Péptido antioxidante dirigido a mitocondrias estudiado para protección de cardiolipina, reducción de especies reactivas de oxígeno y preservación del potencial de membrana mitocondrial.',
    tags: ['Mitochondrial','Antioxidant']
  },
  {
    id: 'selank',
    name: 'Selank',
    nameEs: 'Selank',
    category: 'anti-aging',
    available: ['5mg / 3ml','11mg / 3ml'],
    description: 'Synthetic tuftsin analog investigated for anxiolytic effects, neuroprotection, and immune modulation in stress-response research.',
    descriptionEs: 'Análogo sintético de tuftsina investigado para efectos ansiolíticos, neuroprotección y modulación inmune en investigación de respuesta al estrés.',
    tags: ['Tuftsin','Neuroprotective']
  },
  {
    id: 'semax',
    name: 'Semax',
    nameEs: 'Semax',
    category: 'anti-aging',
    available: ['5mg / 3ml','11mg / 3ml'],
    description: 'Synthetic ACTH fragment studied for neurotrophic factor expression (BDNF, NGF), cerebral blood flow enhancement, and cognitive resilience.',
    descriptionEs: 'Fragmento sintético de ACTH estudiado para expresión de factores neurotróficos (BDNF, NGF), mejora del flujo sanguíneo cerebral y resiliencia cognitiva.',
    tags: ['ACTH','Neurotrophic']
  },
  {
    id: 'follistatin',
    name: 'Follistatin',
    nameEs: 'Folistatina',
    category: 'anti-aging',
    available: ['1mg / 3ml'],
    description: 'Autocrine glycoprotein investigated for myostatin inhibition, muscle hypertrophy signaling, and reproductive hormone regulation in tissue engineering models.',
    descriptionEs: 'Glicoproteína autocrina investigada para inhibición de miostatina, señalización de hipertrofia muscular y regulación de hormonas reproductivas en modelos de ingeniería tisular.',
    tags: ['Myostatin','Muscle']
  },
  {
    id: 'peg-mgf',
    name: 'PEG-MGF',
    nameEs: 'PEG-MGF',
    category: 'anti-aging',
    available: ['2mg / 3ml'],
    description: 'Pegylated mechano-growth factor variant studied for muscle stem cell activation and satellite cell proliferation in regenerative research.',
    descriptionEs: 'Variante pegilada del factor mecano-crecimiento estudiada para activación de células madre musculares y proliferación de células satélite en investigación regenerativa.',
    tags: ['MGF','Satellite']
  },
  {
    id: 'igf1-lr3',
    name: 'IGF-1 LR3',
    nameEs: 'IGF-1 LR3',
    category: 'anti-aging',
    available: ['1mg / 3ml'],
    description: 'Long-acting IGF-1 analog with reduced IGF-binding protein affinity, studied for cellular growth signaling and tissue maintenance.',
    descriptionEs: 'Análogo IGF-1 de acción prolongada con afinidad reducida a proteínas de unión a IGF, estudiado para señalización de crecimiento celular y mantenimiento tisular.',
    tags: ['IGF-1','Growth']
  },

  // ── Hormone Optimization ──
  {
    id: 'cjc1295-ipamorelin',
    name: 'CJC-1295 / Ipamorelin',
    nameEs: 'CJC-1295 / Ipamorelin',
    category: 'hormone-optimization',
    available: ['5mg / 5mg / 3ml','10mg / 10mg / 3ml'],
    description: 'Dual GHRH/ghrelin-mimetic combination studied for synergistic growth hormone pulse amplification without cortisol or prolactin elevation.',
    descriptionEs: 'Combinación dual GHRH/ghrelina-mimética estudiada para amplificación sinérgica de pulsos de hormona de crecimiento sin elevación de cortisol o prolactina.',
    tags: ['GHRH','Ghrelin']
  },
  {
    id: 'cjc1295',
    name: 'CJC-1295',
    nameEs: 'CJC-1295',
    category: 'hormone-optimization',
    available: ['5mg / 3ml','10mg / 3ml','15mg / 5ml'],
    description: 'GHRH analog with DAC modification for extended half-life, investigated for sustained GH/IGF-1 axis stimulation.',
    descriptionEs: 'Análogo GHRH con modificación DAC para vida media extendida, investigado para estimulación sostenida del eje GH/IGF-1.',
    tags: ['GHRH','DAC']
  },
  {
    id: 'ipamorelin',
    name: 'Ipamorelin',
    nameEs: 'Ipamorelin',
    category: 'hormone-optimization',
    available: ['5mg / 3ml','10mg / 3ml'],
    description: 'Selective ghrelin receptor agonist studied for growth hormone release with minimal impact on cortisol, prolactin, or acetylcholine.',
    descriptionEs: 'Agonista selectivo del receptor de grelina estudiado para liberación de hormona de crecimiento con impacto mínimo en cortisol, prolactina o acetilcolina.',
    tags: ['Ghrelin','Selective']
  },
  {
    id: 'tesamorelin',
    name: 'Tesamorelin',
    nameEs: 'Tesamorelin',
    category: 'hormone-optimization',
    available: ['5mg / 3ml','10mg / 3ml'],
    description: 'GHRH analog studied for selective visceral adipose reduction and IGF-1 elevation in endocrine research models.',
    descriptionEs: 'Análogo GHRH estudiado para reducción selectiva de adiposo visceral y elevación de IGF-1 en modelos de investigación endocrina.',
    tags: ['GHRH','Visceral']
  },
  {
    id: 'sermorelin',
    name: 'Sermorelin',
    nameEs: 'Sermorelin',
    category: 'hormone-optimization',
    available: ['5mg / 3ml','10mg / 3ml'],
    description: 'GHRH fragment (1-29) investigated for pituitary-driven growth hormone secretion with natural pulse-pattern preservation.',
    descriptionEs: 'Fragmento GHRH (1-29) investigado para secreción de hormona de crecimiento impulsada por la hipófisis con preservación del patrón natural de pulsos.',
    tags: ['GHRH','Pituitary']
  },
  {
    id: 'ghrp6',
    name: 'GHRP-6',
    nameEs: 'GHRP-6',
    category: 'hormone-optimization',
    available: ['5mg / 3ml','10mg / 3ml'],
    description: 'Growth hormone releasing hexapeptide studied for potent GH stimulation and orexigenic effects via ghrelin receptor activation.',
    descriptionEs: 'Hexapéptido liberador de hormona de crecimiento estudiado para estimulación potente de GH y efectos orexigénicos vía activación del receptor de grelina.',
    tags: ['GHRP','Ghrelin']
  },
  {
    id: 'ghrp2',
    name: 'GHRP-2',
    nameEs: 'GHRP-2',
    category: 'hormone-optimization',
    available: ['5mg / 3ml','10mg / 3ml'],
    description: 'Synthetic GH secretagogue investigated for dose-dependent growth hormone release with reduced appetite stimulation compared to GHRP-6.',
    descriptionEs: 'Secretagogo sintético de GH investigado para liberación de hormona de crecimiento dependiente de la dosis con estimulación reducida del apetito comparado con GHRP-6.',
    tags: ['GHRP','Secretagogue']
  },
  {
    id: 'lc120',
    name: 'LC-120',
    nameEs: 'LC-120',
    category: 'hormone-optimization',
    available: ['10mg / 3ml'],
    description: 'Research peptide under evaluation for novel growth factor signaling pathways and tissue anabolism.',
    descriptionEs: 'Péptido de investigación bajo evaluación para nuevas vías de señalización de factores de crecimiento y anabolismo tisular.',
    tags: ['Research','Anabolic']
  },

  // ── Immunity ──
  {
    id: 'thymosin-alpha1-thymulin',
    name: 'Thymosin Alpha1 / Thymulin',
    nameEs: 'Timosina Alpha1 / Timulina',
    category: 'immunity',
    available: ['10mg / 6mg / 5ml'],
    description: 'Dual thymic peptide combination studied for T-cell maturation, immune modulation, and thymic hormone replacement in immunosenescence research.',
    descriptionEs: 'Combinación dual de péptidos tímicos estudiada para maduración de células T, modulación inmune y reemplazo de hormonas tímicas en investigación de inmunosenescencia.',
    tags: ['Thymic','T-Cell']
  },

  // ── Cognitive Health ──
  {
    id: 'semax-cog',
    name: 'Semax',
    nameEs: 'Semax',
    category: 'cognitive',
    available: ['5mg / 3ml','11mg / 3ml'],
    description: 'Synthetic ACTH-derived heptapeptide studied for BDNF/NGF upregulation, nootropic effects, and neuroprotective signaling in CNS research.',
    descriptionEs: 'Heptapéptido derivado de ACTH sintético estudiado para regulación positiva de BDNF/NGF, efectos nootrópicos y señalización neuroprotectora en investigación del SNC.',
    tags: ['ACTH','BDNF']
  },
  {
    id: 'selank-cog',
    name: 'Selank',
    nameEs: 'Selank',
    category: 'cognitive',
    available: ['5mg / 3ml','11mg / 3ml'],
    description: 'Anxiolytic peptide derived from tuftsin under investigation for GABA modulation, enkephalinase inhibition, and stress resilience in brain tissue models.',
    descriptionEs: 'Péptido ansiolítico derivado de tuftsina bajo investigación para modulación de GABA, inhibición de encefalinasa y resiliencia al estrés en modelos de tejido cerebral.',
    tags: ['Tuftsin','GABA']
  },
  {
    id: 'ss31-cog',
    name: 'SS-31',
    nameEs: 'SS-31',
    category: 'cognitive',
    available: ['10mg / 3ml','50mg / 3ml'],
    description: 'Mitochondrial-targeted aromatic cation studied for neuronal mitochondrial protection, ATP preservation, and oxidative stress reduction in neurodegeneration models.',
    descriptionEs: 'Catión aromático dirigido a mitocondrias estudiado para protección mitocondrial neuronal, preservación de ATP y reducción del estrés oxidativo en modelos de neurodegeneración.',
    tags: ['Mitochondrial','ATP']
  },
]
