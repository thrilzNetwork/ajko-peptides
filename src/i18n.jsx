import React, { createContext, useContext, useState } from 'react'

const translations = {
  en: {
    // Nav
    nav_categories: 'Categories',
    nav_about: 'About',
    nav_provider: 'Find a Provider',
    nav_connect: 'Connect Now',
    nav_directory: 'Directory',
    nav_company: 'Company',
    nav_legal: 'Legal',
    nav_become_partner: 'Become a Partner',
    nav_research_blog: 'Research Blog',
    nav_terms: 'Terms of Use',
    nav_privacy: 'Privacy Policy',
    nav_disclosures: 'Research Disclosures',
    nav_compliance: 'Partner Compliance',

    // Hero
    hero_badge: 'Research-Use Only Distribution Network',
    hero_title_1: 'Trusted Peptide Research.',
    hero_title_2: 'Verified Providers.',
    hero_desc: 'AJKO Group connects researchers with verified peptide suppliers and licensed health professionals. No pricing. No prescriptions. Pure research-grade directory and referral.',
    hero_cta_primary: 'Find a Provider',
    hero_cta_secondary: 'Learn About AJKO',
    hero_view_all: 'View all 7 categories →',

    // Trust bar
    trust_compounds: 'Research-grade',
    trust_compounds_sub: 'compounds catalogued',
    trust_purity: '99%+ purity',
    trust_purity_sub: 'verified via HPLC/MS',
    trust_count: '50+ peptides',
    trust_count_sub: 'across 7 categories',
    trust_network: 'Provider network',
    trust_network_sub: 'connecting researchers',

    // Why AJKO
    why_title: 'Why researchers trust the AJKO network',
    why_subtitle: 'Verified suppliers, licensed provider partners, and uncompromising research integrity.',
    why_purity_title: 'Verified Purity Standards',
    why_purity_desc: 'Every supplier in our network provides HPLC/MS verification, >99% purity COAs, and transparent synthetic documentation.',
    why_provider_title: 'Licensed Provider Network',
    why_provider_desc: 'We partner with board-certified clinicians and research institutions vetted for peptide therapy knowledge and compliance.',
    why_research_title: 'Research-First Approach',
    why_research_desc: 'No medical advice. No dosing guidance. No product sales. We exist to connect the research community with verified resources.',
    why_coverage_title: 'Nationwide Partner Coverage',
    why_coverage_desc: 'Growing network across FL, TX, CA, NY, AZ, CO, and expanding. Find a verified provider near your research facility.',

    // Categories
    cat_title: 'Peptide Research Categories',
    cat_subtitle: 'Explore compounds by therapeutic research area',
    cat_explore: 'Explore',
    cat_compounds: 'compounds',

    // How it works
    how_title: 'How it works',
    how_subtitle: 'Three simple steps to connect with verified peptide resources',
    how_step1_label: 'Step 1',
    how_step1_title: 'Browse our peptide directory by research category',
    how_step1_desc: 'Explore 50+ research-grade peptides organized by therapeutic area — weight management, recovery, longevity, hormone optimization, and more.',
    how_step1_cta: 'Browse Directory',
    how_step2_label: 'Step 2',
    how_step2_title: 'Review compound details and available research forms',
    how_step2_desc: 'Each peptide card shows available strengths, volumes, and research context. No pricing. No medical claims. Pure scientific information.',
    how_step2_cta: 'View Categories',
    how_step3_label: 'Step 3',
    how_step3_title: 'Connect with a verified provider in your area',
    how_step3_desc: 'AJKO partners with licensed clinics and research institutions. Enter your location to find approved providers who can discuss research protocols.',
    how_step3_cta: 'Find a Provider',

    // Providers
    providers_title: 'Find your provider',
    providers_subtitle: 'Board-certified professionals in the AJKO partner network',
    providers_view_all: 'View all providers',

    // Testimonials
    testimonials_title: 'Hear from the research community',
    testimonial_1: 'AJKO connected me with a clinic that understood my research goals. No pressure, no sales tactics — just scientific integrity.',
    testimonial_1_author: 'Michael R.',
    testimonial_1_role: 'Research Coordinator',
    testimonial_2: 'The directory made it easy to find exactly what I needed for our lab protocols. The provider network is vetted and professional.',
    testimonial_2_author: 'Dr. Lisa Chen',
    testimonial_2_role: 'Principal Investigator',
    testimonial_3: 'Finally a peptide resource that doesn\'t try to sell me anything. Pure information, real providers, proper disclaimers.',
    testimonial_3_author: 'James T.',
    testimonial_3_role: 'Biohacker / Researcher',

    // FAQ
    faq_title: 'Got questions?',
    faq_q1: 'What is AJKO Group?',
    faq_a1: 'AJKO Group is an approved peptide distribution network. We connect researchers and qualified health professionals with verified peptide suppliers who meet our purity and documentation standards. We do not sell products directly, display pricing, or provide medical guidance.',
    faq_q2: 'Are these peptides approved for human use?',
    faq_a2: 'No. Every peptide listed is furnished for in-vitro research use only. They have not been approved by the FDA to prevent, treat, or cure any medical condition. Bodily introduction is strictly forbidden by law.',
    faq_q3: 'How do I connect with a provider?',
    faq_a3: 'Use our Find a Provider tool to search by ZIP code or city. We partner with licensed clinics and research institutions who can discuss research protocols and sourcing options.',
    faq_q4: 'What purity standards do you require?',
    faq_a4: 'All network suppliers must provide >99% purity via HPLC/MS analysis with batch-specific COAs, proper cold-chain documentation, and transparent synthetic route information.',
    faq_q5: 'Do you provide dosing or administration guidance?',
    faq_a5: 'No. AJKO Group does not provide medical advice, diagnosis, or treatment recommendations. Any health-related decisions should be made with a licensed healthcare provider.',

    // Final CTA
    cta_title: 'Better research begins here',
    cta_desc: 'Connect with verified peptide suppliers and licensed health professionals in the AJKO network.',
    cta_primary: 'Find a Provider',
    cta_secondary: 'Learn More',

    // Footer
    footer_tagline: 'Approved Peptide Distribution Network',
    footer_copyright: 'All products listed are for in-vitro research use only. Not FDA approved.',
    footer_disclaimer: 'Not medical advice. Not for human consumption.',

    // About page
    about_position: 'Our Position',
    about_position_desc: 'AJKO Group operates as an approved distribution network — not a pharmacy, not a clinic, and not a medical advisor. We connect researchers and qualified health professionals with verified peptide suppliers who meet our purity and documentation standards. We do not sell products directly, display pricing, or provide medical guidance.',
    about_research_title: 'Research-Use Only',
    about_research_desc1: 'Every peptide listed in this directory is furnished for in-vitro studies only. In-vitro studies (Latin: "in glass") are performed outside of the body. These products are not medicines or drugs and have not been approved by the FDA to prevent, treat, or cure any medical condition, ailment, or disease. Bodily introduction of any kind into humans or animals is strictly forbidden by law.',
    about_research_desc2: 'Researchers, clinicians, and institutions sourcing through our network are responsible for ensuring their use complies with all applicable federal, state, and local regulations governing peptide research.',
    about_no_medical: 'No Medical Advice',
    about_no_medical_desc: 'AJKO Group does not provide medical advice, diagnosis, or treatment recommendations. Information on this website is for educational and informational purposes only. Any health-related decisions should be made in consultation with a licensed healthcare provider.',
    about_supplier_title: 'Supplier Standards',
    about_supplier_intro: 'All suppliers in the AJKO network must meet the following baseline criteria:',
    about_supplier_1: 'Purity verification >99% via HPLC/MS analysis with batch-specific COAs',
    about_supplier_2: 'Lyophilized formulation with proper storage and cold-chain documentation',
    about_supplier_3: 'Compliance with 21 CFR Part 11 and applicable research chemical regulations',
    about_supplier_4: 'Transparent sourcing and synthetic route documentation',
    about_supplier_5: 'No marketing of compounds as dietary supplements, cosmetics, or pharmaceuticals',
    about_storage_title: 'Storage & Handling',
    about_storage_intro: 'Proper peptide storage is essential to preserve integrity and experimental validity:',
    about_storage_1: 'Lyophilized peptides: stable at room temp for weeks; refrigerate at 4°C for months; freeze at -80°C for years',
    about_storage_2: 'Avoid repeated freeze-thaw — aliquot into separate vials for each experiment',
    about_storage_3: 'Minimize air exposure — reseal under dry inert gas after use',
    about_storage_4: 'Cys/Met/Trp sequences are especially prone to oxidation',
    about_storage_5: 'Solution storage: sterile buffers at pH 5-6, refrigerated, max 30 days',
    about_browse_cta: 'Browse the Directory',

    // Provider page
    provider_badge: 'Provider Network',
    provider_title: 'Connect with a Provider',
    provider_desc: 'AJKO Group partners with licensed health professionals and research clinics. Enter your location to find verified partners near you.',
    provider_placeholder: 'Enter ZIP code or city',
    provider_search: 'Find',
    provider_searching: 'Searching...',
    provider_showing: 'Showing',
    provider_near: 'verified partners near',
    provider_mock_note: 'Results are illustrative — live API integration required',
    provider_request: 'Request Consultation',
    provider_empty_title: 'Verified Partners',
    provider_empty_desc: 'All clinics vetted for licensing and compliance.',
    provider_research_focus: 'Research Focus',
    provider_research_desc: 'Providers understand in-vitro and clinical peptide protocols.',
    provider_growing: 'Growing Network',
    provider_growing_desc: 'Expanding across FL, TX, CA, NY, and nationwide.',
    provider_empty_prompt: 'Enter your location above to find verified partners in the AJKO network.',

    // Category page
    cat_back: 'Directory',
    cat_forms: 'form',
    cat_forms_plural: 's',

    // Peptide page
    peptide_not_found: 'Peptide not found',
    peptide_back: 'Back to Directory',
    peptide_alert: 'Research Use Only.',
    peptide_alert_desc: 'This compound is furnished for in-vitro studies only. Not approved by the FDA for human consumption, treatment, or diagnosis. Bodily introduction into humans or animals is strictly forbidden by law.',
    peptide_overview: 'Research Overview',
    peptide_forms_title: 'Available Research Forms',
    peptide_interest_title: 'Interested in this compound?',
    peptide_interest_desc: 'AJKO Group connects researchers with verified suppliers and licensed health partners in your area. No pricing displayed. All inquiries are routed through our approved partner network.',
    peptide_connect_cta: 'Connect with a Provider',
    peptide_disclaimer: 'Disclaimer:',
    peptide_disclaimer_text: 'All information on this page is provided for informational and educational purposes only. The products listed are furnished for in-vitro studies (performed outside of the body) and are not medicines or drugs. They have not been approved by the U.S. Food and Drug Administration (FDA) to prevent, treat, or cure any medical condition, ailment, or disease. AJKO Group does not provide medical advice, diagnosis, or treatment recommendations.',

    // Chat
    chat_title: 'AJKO Assistant',
    chat_subtitle: 'Research info only — not medical advice',
    chat_welcome: "Hi there! I'm the AJKO research assistant. I can answer questions about our peptide directory, research categories, and connect you with verified providers.\n\n⚠️ I cannot provide medical advice, dosing guidance, or treatment recommendations.\n\nHow can I help you today?",
    chat_placeholder: 'Ask about peptides, providers, or AJKO...',
    chat_input_disclaimer: 'Not medical advice. For research information only.',
    chat_refusal_title: 'Medical Advice Not Available',
    chat_refusal: "I can't provide medical advice, dosing guidance, or treatment recommendations. I'm a research information assistant only. If you need clinical guidance, I can connect you with a licensed provider in our network.",
    chat_lead_title: 'Request a callback from AJKO Group',
    chat_lead_name: 'Your name',
    chat_lead_email: 'Email address',
    chat_lead_phone: 'Phone (optional)',
    chat_lead_interest: 'What are you researching? (optional)',
    chat_lead_submit: 'Request Callback',
    chat_lead_thanks: 'Thanks',
    chat_lead_followup: "I've logged your request. The AJKO team will reach out within 24 hours at",
    chat_lead_browse: 'In the meantime, feel free to keep browsing the directory.',

    // Language toggle
    lang_en: 'English',
    lang_es: 'Español',
    // Age verification
    age_title: 'Age Verification Required',
    age_desc: 'This website contains information about research peptides intended for laboratory use only. You must be at least 21 years of age to access this site.',
    age_yes: 'YES',
    age_no: 'NO',
    age_footer: 'By clicking YES, you confirm you are over 21 and agree to our Terms of Service.',

    // Compound Profile page keys
    research_applications: 'Research Applications',
    areas_of_investigation: 'Areas of Investigation',
    compound_profile: 'Compound Profile',
    technical_specs: 'Technical specifications',
    molecular_profile: 'Molecular Profile',
    storage_stability: 'Storage & Stability',
    regulatory_status: 'Regulatory & Research Status',
    fda_disclaimer_heading: 'FDA Disclaimer',
    fda_disclaimer_body: 'The statements made within this website have not been evaluated by the US Food and Drug Administration. The statements and the products of this company are not intended to diagnose, treat, cure or prevent any disease. All products are for laboratory developmental research USE ONLY. Products are not for human consumption.',

    // Product trust badges
    badge_third_party: 'Third-Party Test',
    badge_quality: 'Proven Quality',
    badge_purity: '≥99% Purity',
    badge_qc: 'QC Tested',
    badge_shipping: 'Fast U.S. Shipping',
    badge_fast: 'Reliable Delivery',

    // Legal pages
    legal_terms_title: 'Terms of Service',
    legal_privacy_title: 'Privacy Policy',
    legal_refund_title: 'Refund Policy',
    legal_shipping_title: 'Shipping Policy',
    last_updated: 'Last Updated',
    back_home: 'Back to Home',

    // Competitor table
    comp_feature: 'Feature',
    comp_ajko: 'AJKO',
    comp_ecommerce: 'E-commerce checkout',
    comp_pricing: 'Product pricing visible',
    comp_chatbot: 'Compliance chatbot',
    comp_blog: 'Research blog',
    comp_age_gate: 'Age verification gate',
    comp_provider_dir: 'Provider directory',
    comp_star_ratings: 'Star ratings on products',
    comp_coa: 'COA / purity documentation',
    comp_llms_txt: 'llms.txt for AI crawlers',
    comp_schema_markup: 'Schema.org markup',
    comp_bilingual: 'Bilingual (EN/ES)',
    comp_perpetual_sale: 'Perpetual "SALE" pricing',

    // Blog
    blog_title: 'Research Blog',
    blog_subtitle: 'Educational articles for the peptide research community',
    blog_read_more: 'Read More →',
    blog_posted: 'Posted',
    blog_topics: 'Topics',

  },

  es: {
    // Age verification
    age_title: 'Verificación de Edad Requerida',
    age_desc: 'Este sitio web contiene información sobre péptidos de investigación destinados únicamente para uso en laboratorio. Debes tener al menos 21 años para acceder a este sitio.',
    age_yes: 'SÍ',
    age_no: 'NO',
    age_footer: 'Al hacer clic en SÍ, confirmas que tienes más de 21 años y aceptas nuestros Términos de Servicio.',

    // Research Applications
    research_applications: 'Aplicaciones de Investigación',
    areas_of_investigation: 'Áreas de Investigación',
    compound_profile: 'Perfil del Compuesto',
    technical_specs: 'Especificaciones técnicas',
    molecular_profile: 'Perfil Molecular',
    storage_stability: 'Almacenamiento & Estabilidad',
    regulatory_status: 'Estado Regulatorio & de Investigación',
    fda_disclaimer_heading: 'Descargo de la FDA',
    fda_disclaimer_body: 'Las declaraciones hechas en este sitio web no han sido evaluadas por la Administración de Alimentos y Medicamentos de EE.UU. Las declaraciones y los productos de esta empresa no están destinados a diagnosticar, tratar, curar o prevenir ninguna enfermedad. Todos los productos son SOLO para investigación de desarrollo en laboratorio. Los productos no son para consumo humano.',

    // Product trust badges
    badge_third_party: 'Prueba de Terceros',
    badge_quality: 'Calidad Probada',
    badge_purity: 'Pureza ≥99%',
    badge_qc: 'QC Testeado',
    badge_shipping: 'Envío Rápido EE.UU.',
    badge_fast: 'Entrega Confiable',

    // Legal pages
    legal_terms_title: 'Términos de Uso',
    legal_privacy_title: 'Política de Privacidad',
    legal_refund_title: 'Política de Reembolso',
    legal_shipping_title: 'Política de Envío',
    last_updated: 'Última Actualización',
    back_home: 'Volver al Inicio',

    // Competitor table
    comp_feature: 'Característica',
    comp_ajko: 'AJKO',
    comp_ecommerce: 'Checkout de e-commerce',
    comp_pricing: 'Precios de productos visibles',
    comp_chatbot: 'Chatbot de cumplimiento',
    comp_blog: 'Blog de investigación',
    comp_age_gate: 'Verificación de edad',
    comp_provider_dir: 'Directorio de proveedores',
    comp_star_ratings: 'Calificaciones por estrellas',
    comp_coa: 'Documentación COA / pureza',
    comp_llms_txt: 'llms.txt para rastreadores de IA',
    comp_schema_markup: 'Marcado Schema.org',
    comp_bilingual: 'Bilingüe (EN/ES)',
    comp_perpetual_sale: 'Precios "VENTA" perpetuos',

    // Blog
    blog_title: 'Blog de Investigación',
    blog_subtitle: 'Artículos educativos para la comunidad de investigación de péptidos',
    blog_read_more: 'Leer Más →',
    blog_posted: 'Publicado',
    blog_topics: 'Tópicos',

    // Nav
    nav_categories: 'Categorías',
    nav_about: 'Nosotros',
    nav_provider: 'Encontrar Proveedor',
    nav_connect: 'Conectar Ahora',
    nav_directory: 'Directorio',
    nav_company: 'Empresa',
    nav_legal: 'Legal',
    nav_become_partner: 'Ser Socio',
    nav_research_blog: 'Blog de Investigación',
    nav_terms: 'Términos de Uso',
    nav_privacy: 'Política de Privacidad',
    nav_disclosures: 'Divulgaciones de Investigación',
    nav_compliance: 'Cumplimiento de Socios',

    // Hero
    hero_badge: 'Red de Distribución Solo para Investigación',
    hero_title_1: 'Investigación de Péptidos de Confianza.',
    hero_title_2: 'Proveedores Verificados.',
    hero_desc: 'AJKO Group conecta investigadores con proveedores de péptidos verificados y profesionales de la salud licenciados. Sin precios. Sin recetas. Directorio y referencia de grado investigación pura.',
    hero_cta_primary: 'Encontrar Proveedor',
    hero_cta_secondary: 'Conocer AJKO',
    hero_view_all: 'Ver las 7 categorías →',

    // Trust bar
    trust_compounds: 'Compuestos de',
    trust_compounds_sub: 'grado investigación catalogados',
    trust_purity: 'Pureza 99%+',
    trust_purity_sub: 'verificada por HPLC/MS',
    trust_count: '50+ péptidos',
    trust_count_sub: 'en 7 categorías',
    trust_network: 'Red de proveedores',
    trust_network_sub: 'conectando investigadores',

    // Why AJKO
    why_title: 'Por qué los investigadores confían en la red AJKO',
    why_subtitle: 'Proveedores verificados, socios profesionales licenciados e integridad investigadora inquebrantable.',
    why_purity_title: 'Estándares de Pureza Verificados',
    why_purity_desc: 'Cada proveedor en nuestra red proporciona verificación HPLC/MS, COAs de pureza >99% y documentación sintética transparente.',
    why_provider_title: 'Red de Proveedores Licenciados',
    why_provider_desc: 'Nos asociamos con clínicos certificados e instituciones de investigación evaluados por conocimiento en terapia de péptidos y cumplimiento.',
    why_research_title: 'Enfoque en Investigación Primero',
    why_research_desc: 'Sin consejos médicos. Sin guías de dosificación. Sin ventas de productos. Existimos para conectar la comunidad investigadora con recursos verificados.',
    why_coverage_title: 'Cobertura Nacional de Socios',
    why_coverage_desc: 'Red en crecimiento en FL, TX, CA, NY, AZ, CO y expansión. Encuentre un proveedor verificado cerca de su instalación de investigación.',

    // Categories
    cat_title: 'Categorías de Investigación de Péptidos',
    cat_subtitle: 'Explorar compuestos por área terapéutica de investigación',
    cat_explore: 'Explorar',
    cat_compounds: 'compuestos',

    // How it works
    how_title: 'Cómo funciona',
    how_subtitle: 'Tres simples pasos para conectar con recursos de péptidos verificados',
    how_step1_label: 'Paso 1',
    how_step1_title: 'Explora nuestro directorio de péptidos por categoría de investigación',
    how_step1_desc: 'Explora 50+ péptidos de grado investigación organizados por área terapéutica — manejo de peso, recuperación, longevidad, optimización hormonal, y más.',
    how_step1_cta: 'Explorar Directorio',
    how_step2_label: 'Paso 2',
    how_step2_title: 'Revisa los detalles del compuesto y las formas de investigación disponibles',
    how_step2_desc: 'Cada tarjeta de péptido muestra concentraciones disponibles, volúmenes y contexto de investigación. Sin precios. Sin reclamos médicos. Información científica pura.',
    how_step2_cta: 'Ver Categorías',
    how_step3_label: 'Paso 3',
    how_step3_title: 'Conecta con un proveedor verificado en tu área',
    how_step3_desc: 'AJKO se asocia con clínicas licenciadas e instituciones de investigación. Ingresa tu ubicación para encontrar proveedores aprobados que puedan discutir protocolos de investigación.',
    how_step3_cta: 'Encontrar Proveedor',

    // Providers
    providers_title: 'Encuentra tu proveedor',
    providers_subtitle: 'Profesionales certificados en la red de socios AJKO',
    providers_view_all: 'Ver todos los proveedores',

    // Testimonials
    testimonials_title: 'Escucha de la comunidad investigadora',
    testimonial_1: 'AJKO me conectó con una clínica que entendió mis objetivos de investigación. Sin presión, sin tácticas de venta — solo integridad científica.',
    testimonial_1_author: 'Michael R.',
    testimonial_1_role: 'Coordinador de Investigación',
    testimonial_2: 'El directorio facilitó encontrar exactamente lo que necesitaba para nuestros protocolos de laboratorio. La red de proveedores está evaluada y es profesional.',
    testimonial_2_author: 'Dra. Lisa Chen',
    testimonial_2_role: 'Investigadora Principal',
    testimonial_3: 'Finalmente un recurso de péptidos que no intenta venderme nada. Información pura, proveedores reales, descargos de responsabilidad apropiados.',
    testimonial_3_author: 'James T.',
    testimonial_3_role: 'Biohacker / Investigador',

    // FAQ
    faq_title: '¿Tienes preguntas?',
    faq_q1: '¿Qué es AJKO Group?',
    faq_a1: 'AJKO Group es una red de distribución de péptidos aprobada. Conectamos investigadores y profesionales de la salud calificados con proveedores de péptidos verificados que cumplen con nuestros estándares de pureza y documentación. No vendemos productos directamente, mostramos precios ni proporcionamos orientación médica.',
    faq_q2: '¿Estos péptidos están aprobados para uso humano?',
    faq_a2: 'No. Cada péptido listado se proporciona solo para uso en investigación in-vitro. No han sido aprobados por la FDA para prevenir, tratar o curar ninguna condición médica. La introducción corporal está estrictamente prohibida por ley.',
    faq_q3: '¿Cómo me conecto con un proveedor?',
    faq_a3: 'Usa nuestra herramienta Encontrar Proveedor para buscar por código ZIP o ciudad. Nos asociamos con clínicas licenciadas e instituciones de investigación que pueden discutir protocolos de investigación y opciones de suministro.',
    faq_q4: '¿Qué estándares de pureza requieren?',
    faq_a4: 'Todos los proveedores de la red deben proporcionar pureza >99% vía análisis HPLC/MS con COAs específicos por lote, documentación adecuada de cadena de frío e información transparente de ruta sintética.',
    faq_q5: '¿Proporcionan guía de dosificación o administración?',
    faq_a5: 'No. AJKO Group no proporciona consejo médico, diagnóstico ni recomendaciones de tratamiento. Cualquier decisión relacionada con la salud debe tomarse con un proveedor de salud licenciado.',

    // Final CTA
    cta_title: 'Mejor investigación comienza aquí',
    cta_desc: 'Conecta con proveedores de péptidos verificados y profesionales de la salud licenciados en la red AJKO.',
    cta_primary: 'Encontrar Proveedor',
    cta_secondary: 'Aprender Más',

    // Footer
    footer_tagline: 'Red de Distribución de Péptidos Aprobada',
    footer_copyright: 'Todos los productos listados son solo para investigación in-vitro. No aprobados por la FDA.',
    footer_disclaimer: 'No es consejo médico. No para consumo humano.',

    // About page
    about_position: 'Nuestra Posición',
    about_position_desc: 'AJKO Group opera como una red de distribución aprobada — no una farmacia, no una clínica, y no un asesor médico. Conectamos investigadores y profesionales de la salud calificados con proveedores de péptidos verificados que cumplen con nuestros estándares de pureza y documentación. No vendemos productos directamente, mostramos precios ni proporcionamos orientación médica.',
    about_research_title: 'Solo para Uso en Investigación',
    about_research_desc1: 'Cada péptido listado en este directorio se proporciona solo para estudios in-vitro. Los estudios in-vitro (Latín: "en vidrio") se realizan fuera del cuerpo. Estos productos no son medicamentos ni drogas y no han sido aprobados por la FDA para prevenir, tratar o curar ninguna condición médica, enfermedad o dolencia. La introducción corporal de cualquier tipo en humanos o animales está estrictamente prohibida por ley.',
    about_research_desc2: 'Los investigadores, clínicos e instituciones que obtienen recursos a través de nuestra red son responsables de garantizar que su uso cumpla con todas las regulaciones federales, estatales y locales aplicables que gobiernan la investigación de péptidos.',
    about_no_medical: 'Sin Consejo Médico',
    about_no_medical_desc: 'AJKO Group no proporciona consejo médico, diagnóstico ni recomendaciones de tratamiento. La información en este sitio web es solo para fines educativos e informativos. Cualquier decisión relacionada con la salud debe tomarse en consulta con un proveedor de salud licenciado.',
    about_supplier_title: 'Estándares de Proveedores',
    about_supplier_intro: 'Todos los proveedores en la red AJKO deben cumplir con los siguientes criterios base:',
    about_supplier_1: 'Verificación de pureza >99% vía análisis HPLC/MS con COAs específicos por lote',
    about_supplier_2: 'Formulación liofilizada con documentación adecuada de almacenamiento y cadena de frío',
    about_supplier_3: 'Cumplimiento con 21 CFR Part 11 y regulaciones aplicables de productos químicos de investigación',
    about_supplier_4: 'Documentación transparente de fuente y ruta sintética',
    about_supplier_5: 'Sin comercialización de compuestos como suplementos dietéticos, cosméticos o farmacéuticos',
    about_storage_title: 'Almacenamiento y Manejo',
    about_storage_intro: 'El almacenamiento adecuado de péptidos es esencial para preservar la integridad y validez experimental:',
    about_storage_1: 'Péptidos liofilizados: estables a temperatura ambiente por semanas; refrigerar a 4°C por meses; congelar a -80°C por años',
    about_storage_2: 'Evitar ciclos repetidos de congelación-descongelación — dividir en viales separados para cada experimento',
    about_storage_3: 'Minimizar la exposición al aire — resellar bajo gas inerte seco después del uso',
    about_storage_4: 'Secuencias con Cys/Met/Trp son especialmente propensas a la oxidación',
    about_storage_5: 'Almacenamiento en solución: buffers estériles a pH 5-6, refrigerados, máximo 30 días',
    about_browse_cta: 'Explorar el Directorio',

    // Provider page
    provider_badge: 'Red de Proveedores',
    provider_title: 'Conectar con un Proveedor',
    provider_desc: 'AJKO Group se asocia con profesionales de la salud licenciados y clínicas de investigación. Ingresa tu ubicación para encontrar socios verificados cerca de ti.',
    provider_placeholder: 'Ingresa código ZIP o ciudad',
    provider_search: 'Buscar',
    provider_searching: 'Buscando...',
    provider_showing: 'Mostrando',
    provider_near: 'socios verificados cerca de',
    provider_mock_note: 'Resultados ilustrativos — integración de API en vivo requerida',
    provider_request: 'Solicitar Consulta',
    provider_empty_title: 'Socios Verificados',
    provider_empty_desc: 'Todas las clínicas evaluadas para licencias y cumplimiento.',
    provider_research_focus: 'Enfoque en Investigación',
    provider_research_desc: 'Los proveedores entienden protocolos de péptidos in-vitro y clínicos.',
    provider_growing: 'Red en Crecimiento',
    provider_growing_desc: 'Expansión en FL, TX, CA, NY y a nivel nacional.',
    provider_empty_prompt: 'Ingresa tu ubicación arriba para encontrar socios verificados en la red AJKO.',

    // Category page
    cat_back: 'Directorio',
    cat_forms: 'forma',
    cat_forms_plural: 's',

    // Peptide page
    peptide_not_found: 'Péptido no encontrado',
    peptide_back: 'Volver al Directorio',
    peptide_alert: 'Solo para Uso en Investigación.',
    peptide_alert_desc: 'Este compuesto se proporciona solo para estudios in-vitro. No aprobado por la FDA para consumo humano, tratamiento o diagnóstico. La introducción corporal en humanos o animales está estrictamente prohibida por ley.',
    peptide_overview: 'Resumen de Investigación',
    peptide_forms_title: 'Formas de Investigación Disponibles',
    peptide_interest_title: '¿Interesado en este compuesto?',
    peptide_interest_desc: 'AJKO Group conecta investigadores con proveedores verificados y socios de salud licenciados en tu área. Sin precios mostrados. Todas las consultas se dirigen a través de nuestra red de socios aprobados.',
    peptide_connect_cta: 'Conectar con Proveedor',
    peptide_disclaimer: 'Descargo:',
    peptide_disclaimer_text: 'Toda la información en esta página se proporciona solo con fines informativos y educativos. Los productos listados se proporcionan para estudios in-vitro (realizados fuera del cuerpo) y no son medicamentos ni drogas. No han sido aprobados por la Administración de Alimentos y Medicamentos (FDA) de EE.UU. para prevenir, tratar o curar ninguna condición médica, enfermedad o dolencia. AJKO Group no proporciona consejo médico, diagnóstico ni recomendaciones de tratamiento.',

    // Chat
    chat_title: 'Asistente AJKO',
    chat_subtitle: 'Solo información de investigación — no consejo médico',
    chat_welcome: "¡Hola! Soy el asistente de investigación de AJKO. Puedo responder preguntas sobre nuestro directorio de péptidos, categorías de investigación y conectarte con proveedores verificados.\n\n⚠️ No puedo proporcionar consejo médico, guía de dosificación ni recomendaciones de tratamiento.\n\n¿Cómo puedo ayudarte hoy?",
    chat_placeholder: 'Pregunta sobre péptidos, proveedores o AJKO...',
    chat_input_disclaimer: 'No es consejo médico. Solo para información de investigación.',
    chat_refusal_title: 'Consejo Médico No Disponible',
    chat_refusal: "No puedo proporcionar consejo médico, guía de dosificación ni recomendaciones de tratamiento. Soy solo un asistente de información de investigación. Si necesitas orientación clínica, puedo conectarte con un proveedor licenciado en nuestra red.",
    chat_lead_title: 'Solicitar devolución de llamada de AJKO Group',
    chat_lead_name: 'Tu nombre',
    chat_lead_email: 'Correo electrónico',
    chat_lead_phone: 'Teléfono (opcional)',
    chat_lead_interest: '¿Qué estás investigando? (opcional)',
    chat_lead_submit: 'Solicitar Devolución',
    chat_lead_thanks: 'Gracias',
    chat_lead_followup: "He registrado tu solicitud. El equipo de AJKO se comunicará dentro de 24 horas en",
    chat_lead_browse: 'Mientras tanto, siéntete libre de seguir explorando el directorio.',

    // Language toggle
    lang_en: 'English',
    lang_es: 'Español',
  },
}

const LangContext = createContext({ lang: 'en', setLang: () => {}, t: () => '' })

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en')
  const t = (key) => translations[lang][key] || key
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
