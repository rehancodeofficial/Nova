/* ==========================================================================
   Nova Fresh International — Multi-Language Support (EN / ES / JA)
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'novafresh_lang';

  const TRANSLATIONS = {
    es: {
      // Topbar & Navigation
      'Direct Contact: Milton A. Johnson →': 'Contacto Directo: Milton A. Johnson →',
      'Nova Fresh International': 'Nova Fresh International',
      'Business Development & Market Connection': 'Desarrollo de Negocios y Conexión de Mercados',
      'Home': 'Inicio',
      'What We Do': 'Qué Hacemos',
      'Markets & Products': 'Mercados y Productos',
      'About': 'Nosotros',
      'Contact': 'Contacto',
      'Produce Inspection': 'Inspección de Productos',
      'Start Trade Inquiry': 'Iniciar Consulta Comercial',
      'Request Inspection': 'Solicitar Inspección',

      // Hero Section (index.html)
      'International Business Development & Market Connection': 'Desarrollo de Negocios Internacionales y Conexión de Mercados',
      'Connecting Products, Companies &': 'Conectando Productos, Empresas y',
      'Markets Worldwide': 'Mercados en Todo el Mundo',
      'Nova Fresh International helps companies identify international business opportunities, connect with the right partners, and develop new markets. We work with suppliers, producers, buyers, importers, and companies seeking to introduce products into new markets, providing sourcing, market development, coordination, and commercial support.':
        'Nova Fresh International ayuda a las empresas a identificar oportunidades comerciales internacionales, conectarse con los socios adecuados y desarrollar nuevos mercados. Trabajamos con proveedores, productores, compradores, importadores y empresas que buscan introducir productos en nuevos mercados, brindando abastecimiento, desarrollo de mercados, coordinación y soporte comercial.',
      'Suppliers & Buyers': 'Proveedores y Compradores',
      'HAVE A PRODUCT or LOOKING FOR PRODUCT?': '¿TIENE UN PRODUCTO o BUSCA UN PRODUCTO?',
      'Connect with qualified buyers or source fresh, frozen, ingredient, cacao, and specialty food products.':
        'Conéctese con compradores calificados o abastezca productos frescos, congelados, ingredientes, cacao y alimentos especiales.',
      'Trade & Sourcing Inquiry →': 'Consulta Comercial y de Abastecimiento →',
      'Market Development': 'Desarrollo de Mercados',
      'ENTER NEW MARKETS?': '¿ENTRAR EN NUEVOS MERCADOS?',
      'Introduce your products into global markets with end-to-end commercial support.':
        'Introduzca sus productos en mercados globales con soporte comercial integral.',
      'Market Connection →': 'Conexión de Mercados →',
      'Quality & Verification': 'Calidad y Verificación',
      'QUALITY ASSURANCE': 'ASEGURAMIENTO DE CALIDAD',
      'We help verify product quality, origin, inspections, pre-shipment requirements, and compliance before products reach the buyer.':
        'Ayudamos a verificar la calidad del producto, el origen, las inspecciones, los requisitos previos al envío y el cumplimiento antes de que los productos lleguen al comprador.',
      'Quality Verification →': 'Verificación de Calidad →',

      // What We Do Section
      'Our Core Services': 'Nuestros Servicios Principales',
      'International Business Development & Trade Facilitation': 'Desarrollo de Negocios Internacionales y Facilitación Comercial',
      'We bridge the gap between global producers and international buyers through structured sourcing, market entry, and commercial coordination.':
        'Cerramos la brecha entre productores globales y compradores internacionales mediante abastecimiento estructurado, entrada a mercados y coordinación comercial.',
      'Global Sourcing & Procurement': 'Abastecimiento y Compras Globales',
      'Identifying reliable producers, packers, and exporters across key agricultural and food-producing regions worldwide.':
        'Identificamos productores, empacadores y exportadores confiables en las principales regiones agrícolas y productoras de alimentos del mundo.',
      'Market Entry & Expansion': 'Entrada y Expansión de Mercados',
      'Helping companies introduce new products into international markets with buyer introductions and commercial strategy.':
        'Ayudamos a las empresas a introducir nuevos productos en mercados internacionales con presentaciones a compradores y estrategia comercial.',
      'Trade & Logistics Coordination': 'Coordinación Comercial y Logística',
      'Supporting documentation, pre-shipment verification, cold-chain alignment, and smooth cross-border execution.':
        'Apoyamos la documentación, verificación previa al envío, alineación de cadena de frío y ejecución transfronteriza fluida.',
      'Quality & Compliance Oversight': 'Supervisión de Calidad y Cumplimiento',
      'Coordinating independent inspections, origin verification, and food safety compliance to protect both buyers and suppliers.':
        'Coordinamos inspecciones independientes, verificación de origen y cumplimiento de seguridad alimentaria para proteger a compradores y proveedores.',

      // Markets & Products Section
      'Global Reach': 'Alcance Global',
      'Markets & Product Scope': 'Mercados y Alcance de Productos',
      'Connecting key producing origins with high-demand international retail, wholesale, and foodservice markets.':
        'Conectamos orígenes productores clave con mercados internacionales de retail, mayoristas y foodservice de alta demanda.',
      'Fresh Produce': 'Productos Frescos',
      'Avocados, citrus, berries, mangoes, bananas, and seasonal fresh fruits & vegetables.':
        'Aguacates, cítricos, berries, mangos, plátanos y frutas y verduras frescas de temporada.',
      'Frozen & Processed': 'Congelados y Procesados',
      'IQF fruits, pulps, purees, concentrates, and value-added frozen food ingredients.':
        'Frutas IQF, pulpas, purés, concentrados e ingredientes alimentarios congelados de valor agregado.',
      'Cacao & Specialty': 'Cacao y Especialidades',
      'Fine flavor cacao beans, cocoa derivatives, coffee, nuts, and specialty agricultural goods.':
        'Granos de cacao fino de aroma, derivados del cacao, café, frutos secos y productos agrícolas especiales.',
      'Ingredients & Bulk': 'Ingredientes y Granel',
      'Natural food ingredients, dried fruits, oils, and bulk commodities for food manufacturing.':
        'Ingredientes alimentarios naturales, frutas deshidratadas, aceites y materias primas a granel para la industria alimentaria.',

      // About Section
      'About Nova Fresh International': 'Sobre Nova Fresh International',
      'Leadership Built on Trust, Experience & Global Relationships': 'Liderazgo Basado en Confianza, Experiencia y Relaciones Globales',
      'Led by Milton A. Johnson, Nova Fresh International brings decades of hands-on experience in international produce trade, market development, and cross-border commercial operations.':
        'Dirigida por Milton A. Johnson, Nova Fresh International aporta décadas de experiencia práctica en el comercio internacional de productos agrícolas, desarrollo de mercados y operaciones comerciales transfronterizas.',
      'Milton A. Johnson': 'Milton A. Johnson',
      'President, Nova Fresh International': 'Presidente, Nova Fresh International',

      // Contact & Form Section
      'Get In Touch': 'Contáctenos',
      'Start a Conversation with Nova Fresh International': 'Inicie una Conversación con Nova Fresh International',
      'Select your inquiry type below and our team will respond promptly.':
        'Seleccione su tipo de consulta a continuación y nuestro equipo responderá a la brevedad.',
      'I Have a Product (Supplier)': 'Tengo un Producto (Proveedor)',
      'I Need a Product (Buyer)': 'Necesito un Producto (Comprador)',
      'Market Development / General': 'Desarrollo de Mercados / General',
      'Full Name *': 'Nombre Completo *',
      'Company Name *': 'Nombre de la Empresa *',
      'Email Address *': 'Correo Electrónico *',
      'Phone / WhatsApp': 'Teléfono / WhatsApp',
      'Country / Region *': 'País / Región *',
      'Product(s) of Interest *': 'Producto(s) de Interés *',
      'Message & Requirements *': 'Mensaje y Requisitos *',
      'Submit Inquiry →': 'Enviar Consulta →',
      'Send Inquiry →': 'Enviar Consulta →',

      // Footer
      'All rights reserved.': 'Todos los derechos reservados.',
      'Quick Links': 'Enlaces Rápidos',
      'Services': 'Servicios',
      'Contact Information': 'Información de Contacto',

      // Inspection Page (inspection.html)
      'Independent Produce Inspection & Quality Verification': 'Inspección Independiente de Productos y Verificación de Calidad',
      'Protecting Your Shipments Before They Leave Origin': 'Protegiendo Sus Envíos Antes de Que Salgan de Origen',
      'Comprehensive pre-shipment, port, and arrival inspections for fresh produce, frozen goods, and agricultural commodities.':
        'Inspecciones integrales previas al envío, en puerto y en llegada para productos frescos, congelados y materias primas agrícolas.'
    },

    ja: {
      // Topbar & Navigation
      'Direct Contact: Milton A. Johnson →': '直接お問い合わせ: Milton A. Johnson →',
      'Nova Fresh International': 'Nova Fresh International',
      'Business Development & Market Connection': '国際事業開発・市場連携',
      'Home': 'ホーム',
      'What We Do': '事業内容',
      'Markets & Products': '市場・取扱品目',
      'About': '会社概要',
      'Contact': 'お問い合わせ',
      'Produce Inspection': '青果物検査',
      'Start Trade Inquiry': '取引のお問い合わせ',
      'Request Inspection': '検査を依頼する',

      // Hero Section (index.html)
      'International Business Development & Market Connection': '国際事業開発・グローバル市場連携',
      'Connecting Products, Companies &': '世界の製品・企業・',
      'Markets Worldwide': '市場をつなぐ',
      'Nova Fresh International helps companies identify international business opportunities, connect with the right partners, and develop new markets. We work with suppliers, producers, buyers, importers, and companies seeking to introduce products into new markets, providing sourcing, market development, coordination, and commercial support.':
        'Nova Fresh Internationalは、企業の国際的なビジネス機会の発掘、最適なパートナーとの連携、新規市場の開拓を支援します。サプライヤー、生産者、バイヤー、輸入業者、そして新市場への製品展開を目指す企業と連携し、調達、市場開発、調整、商業サポートを提供します。',
      'Suppliers & Buyers': 'サプライヤー・バイヤー',
      'HAVE A PRODUCT or LOOKING FOR PRODUCT?': '製品をお持ちですか？またはお探しですか？',
      'Connect with qualified buyers or source fresh, frozen, ingredient, cacao, and specialty food products.':
        '信頼できるバイヤーとの接続、または生鮮・冷凍・原料・カカオ・特産食品の調達をサポートします。',
      'Trade & Sourcing Inquiry →': '取引・調達のお問い合わせ →',
      'Market Development': '市場開発',
      'ENTER NEW MARKETS?': '新規市場への参入をお考えですか？',
      'Introduce your products into global markets with end-to-end commercial support.':
        '包括的な商業サポートにより、貴社製品をグローバル市場へ展開します。',
      'Market Connection →': '市場連携のお問い合わせ →',
      'Quality & Verification': '品質・検査認証',
      'QUALITY ASSURANCE': '品質保証',
      'We help verify product quality, origin, inspections, pre-shipment requirements, and compliance before products reach the buyer.':
        '製品がバイヤーに届く前に、品質、原産地、検査、出荷前要件、およびコンプライアンスの確認を支援します。',
      'Quality Verification →': '品質検証のお問い合わせ →',

      // What We Do Section
      'Our Core Services': '主要サービス',
      'International Business Development & Trade Facilitation': '国際事業開発・貿易円滑化',
      'We bridge the gap between global producers and international buyers through structured sourcing, market entry, and commercial coordination.':
        '体系的な調達、市場参入支援、商業的調整を通じて、世界の生産者と国際バイヤーの架け橋となります。',
      'Global Sourcing & Procurement': 'グローバル調達・仕入れ',
      'Identifying reliable producers, packers, and exporters across key agricultural and food-producing regions worldwide.':
        '世界中の主要な農業・食品生産地域から、信頼できる生産者、パッカー、輸出業者を発掘します。',
      'Market Entry & Expansion': '市場参入・拡大支援',
      'Helping companies introduce new products into international markets with buyer introductions and commercial strategy.':
        'バイヤー紹介や商業戦略を通じて、企業の新製品を国際市場へ展開する支援を行います。',
      'Trade & Logistics Coordination': '貿易・物流コーディネーション',
      'Supporting documentation, pre-shipment verification, cold-chain alignment, and smooth cross-border execution.':
        '書類作成、出荷前確認、コールドチェーン連携、円滑な越境取引の実行をサポートします。',
      'Quality & Compliance Oversight': '品質・コンプライアンス管理',
      'Coordinating independent inspections, origin verification, and food safety compliance to protect both buyers and suppliers.':
        '独立検査、原産地証明、食品安全コンプライアンスを調整し、バイヤーとサプライヤー双方を保護します。',

      // Markets & Products Section
      'Global Reach': 'グローバルネットワーク',
      'Markets & Product Scope': '対象市場・取扱製品',
      'Connecting key producing origins with high-demand international retail, wholesale, and foodservice markets.':
        '主要な生産地と、需要の高い国際小売・卸売・外食市場を結びつけます。',
      'Fresh Produce': '生鮮青果物',
      'Avocados, citrus, berries, mangoes, bananas, and seasonal fresh fruits & vegetables.':
        'アボカド、柑橘類、ベリー類、マンゴー、バナナ、および季節の新鮮な果物・野菜。',
      'Frozen & Processed': '冷凍・加工食品',
      'IQF fruits, pulps, purees, concentrates, and value-added frozen food ingredients.':
        'IQFフルーツ、パルプ、ピューレ、濃縮果汁、および高付加価値冷凍食品原料。',
      'Cacao & Specialty': 'カカオ・特産品',
      'Fine flavor cacao beans, cocoa derivatives, coffee, nuts, and specialty agricultural goods.':
        'ファインフレーバーカカオ豆、カカオ加工品、コーヒー、ナッツ、特産農産物。',
      'Ingredients & Bulk': '食品原料・バルク',
      'Natural food ingredients, dried fruits, oils, and bulk commodities for food manufacturing.':
        '食品製造向けの天然食品原料、ドライフルーツ、オイル、およびバルク商品。',

      // About Section
      'About Nova Fresh International': 'Nova Fresh Internationalについて',
      'Leadership Built on Trust, Experience & Global Relationships': '信頼・経験・グローバルな関係に基づくリーダーシップ',
      'Led by Milton A. Johnson, Nova Fresh International brings decades of hands-on experience in international produce trade, market development, and cross-border commercial operations.':
        'Milton A. Johnson率いるNova Fresh Internationalは、国際青果物貿易、市場開発、越境商業運営における数十年の実務経験を有しています。',
      'Milton A. Johnson': 'Milton A. Johnson',
      'President, Nova Fresh International': 'Nova Fresh International 社長',

      // Contact & Form Section
      'Get In Touch': 'お問い合わせ',
      'Start a Conversation with Nova Fresh International': 'Nova Fresh Internationalへのお問い合わせ',
      'Select your inquiry type below and our team will respond promptly.':
        '以下よりお問い合わせ種別をお選びください。担当チームより迅速にご連絡いたします。',
      'I Have a Product (Supplier)': '製品を提案したい（サプライヤー）',
      'I Need a Product (Buyer)': '製品を調達したい（バイヤー）',
      'Market Development / General': '市場開発・一般的なお問い合わせ',
      'Full Name *': 'お名前 *',
      'Company Name *': '会社名 *',
      'Email Address *': 'メールアドレス *',
      'Phone / WhatsApp': '電話番号 / WhatsApp',
      'Country / Region *': '国・地域 *',
      'Product(s) of Interest *': 'ご関心のある製品 *',
      'Message & Requirements *': 'メッセージ・ご要望 *',
      'Submit Inquiry →': 'お問い合わせを送信 →',
      'Send Inquiry →': 'お問い合わせを送信 →',

      // Footer
      'All rights reserved.': '無断複写・転載を禁じます。',
      'Quick Links': 'クイックリンク',
      'Services': 'サービス',
      'Contact Information': '連絡先情報',

      // Inspection Page (inspection.html)
      'Independent Produce Inspection & Quality Verification': '独立青果物検査・品質検証',
      'Protecting Your Shipments Before They Leave Origin': '出荷前の産地段階で貨物を保護',
      'Comprehensive pre-shipment, port, and arrival inspections for fresh produce, frozen goods, and agricultural commodities.':
        '生鮮青果物、冷凍食品、農産物に対する包括的な出荷前・港湾・到着時検査を提供します。'
    }
  };

  // Store original English text on first pass
  const originalTextMap = new WeakMap();
  const originalPlaceholderMap = new WeakMap();

  function normalizeText(str) {
    return str.replace(/\s+/g, ' ').trim();
  }

  const LANG_META = {
    en: { flag: 'https://flagcdn.com/w40/us.png', alt: 'US', code: 'EN' },
    es: { flag: 'https://flagcdn.com/w40/es.png', alt: 'ES', code: 'ES' },
    ja: { flag: 'https://flagcdn.com/w40/jp.png', alt: 'JP', code: '日本語' }
  };

  function applyLanguage(lang) {
    const validLang = ['en', 'es', 'ja'].includes(lang) ? lang : 'en';
    localStorage.setItem(STORAGE_KEY, validLang);
    document.documentElement.lang = validLang;

    // Update dropdown toggle display & active option
    const meta = LANG_META[validLang];
    document.querySelectorAll('.lang-dropdown').forEach((dropdown) => {
      const flagEl = dropdown.querySelector('.lang-dropdown-toggle .lang-flag img');
      const codeEl = dropdown.querySelector('.lang-dropdown-toggle .lang-code');
      if (flagEl) {
        flagEl.src = meta.flag;
        flagEl.alt = meta.alt;
      }
      if (codeEl) codeEl.textContent = meta.code;
      dropdown.classList.remove('open');
      const toggle = dropdown.querySelector('.lang-dropdown-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });

    document.querySelectorAll('.lang-option').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === validLang);
    });

    // Walk all text nodes in body
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') {
            return NodeFilter.FILTER_REJECT;
          }
          if (parent.closest('.lang-dropdown')) {
            return NodeFilter.FILTER_REJECT;
          }
          if (!normalizeText(node.nodeValue)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) {
      nodes.push(current);
    }

    nodes.forEach((node) => {
      if (!originalTextMap.has(node)) {
        originalTextMap.set(node, node.nodeValue);
      }
      const orig = originalTextMap.get(node);
      const key = normalizeText(orig);

      if (validLang === 'en') {
        node.nodeValue = orig;
      } else {
        const dict = TRANSLATIONS[validLang];
        if (dict && dict[key]) {
          // Preserve leading/trailing whitespace
          const leading = orig.match(/^\s*/)[0];
          const trailing = orig.match(/\s*$/)[0];
          node.nodeValue = leading + dict[key] + trailing;
        }
      }
    });

    // Translate placeholders
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
      if (!originalPlaceholderMap.has(el)) {
        originalPlaceholderMap.set(el, el.getAttribute('placeholder'));
      }
      const orig = originalPlaceholderMap.get(el);
      if (validLang === 'en') {
        el.setAttribute('placeholder', orig);
      } else {
        const dict = TRANSLATIONS[validLang];
        if (dict && dict[orig]) {
          el.setAttribute('placeholder', dict[orig]);
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Toggle dropdown open/close
    document.querySelectorAll('.lang-dropdown-toggle').forEach((toggle) => {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const dropdown = toggle.closest('.lang-dropdown');
        const isOpen = dropdown.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
      document.querySelectorAll('.lang-dropdown.open').forEach((dropdown) => {
        dropdown.classList.remove('open');
        const toggle = dropdown.querySelector('.lang-dropdown-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Bind click handlers to all language options (desktop + mobile)
    document.querySelectorAll('.lang-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.dataset.lang);
      });
    });

    // Apply saved language on load
    const savedLang = localStorage.getItem(STORAGE_KEY) || 'en';
    if (savedLang !== 'en') {
      applyLanguage(savedLang);
    }
  });
})();
