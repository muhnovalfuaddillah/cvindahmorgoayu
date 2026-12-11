const WHATSAPP_NUMBER = '6281931447338'; // Nomor WhatsApp resmi CV Indah Margoayu

let currentLang = localStorage.getItem('im_lang') || 'id';
let activeCategory = 'all';
let rfqList = JSON.parse(localStorage.getItem('im_rfq') || '[]');

const translations = {
  id: {
    brand_sub: 'Kayu Eksotis & Kerajinan',
    nav_home: 'Beranda',
    nav_about: 'Tentang Kami',
    nav_catalog: 'Katalog Produk',
    nav_portfolio: 'Portofolio',
    nav_export: 'Standar Ekspor',
    nav_contact: 'Kontak',
    btn_rfq: 'Keranjang',
    hero_badge: 'Eksportir Kayu Eksotis & Kerajinan Indonesia',
    hero_title: 'Keindahan Kayu Eksotis & Kerajinan Nusantara untuk Dunia',
    hero_desc: 'CV Indah Margoayu menghadirkan kayu burl langka (Amboyna, Gembol Jati), pen blanks, gagang pisau (knife scales), live-edge slab, dan kerajinan kayu eksotis siap ekspor dengan legalitas SVLK.',
    hero_cta_catalog: 'Jelajahi Katalog',
    hero_cta_contact: 'Hubungi Tim Ekspor',
    stat_1: 'Legalitas Kayu Terverifikasi',
    stat_2: 'Kadar Air Kiln Dried (KD)',
    stat_3: 'Pengiriman Domestik & Ekspor',
    stat_4: 'Ukuran & Potongan Custom',
    about_label: 'Tentang Perusahaan',
    about_title: 'Spesialis Kayu Eksotis, Burl & Kerajinan Berkualitas Tinggi',
    about_p1: 'CV Indah Margoayu adalah perusahaan asal Indonesia yang berfokus pada penyediaan kayu eksotis berkarakter unik—seperti Amboyna Burl (Gembol Angsana), Gembol Jati, Kayu Hitam (Ebony), Spalted Tamarind, serta produk kerajinan kayu bernilai seni tinggi.',
    about_p2: 'Kami melayani pengrajin, kolektor, produsen pisau custom, pembuat pulpen (pen turners), hingga desainer interior di dalam negeri maupun pasar internasional (AS, Eropa, Jepang, dan Timur Tengah).',
    about_f1_t: 'Seleksi Serat & Burl Terbaik',
    about_f1_d: 'Setiap blok kayu dipilih berdasarkan keunikan mata burl, warna alami, dan kepadatan serat.',
    about_f2_t: 'Dokumen Ekspor Lengkap',
    about_f2_d: 'V-Legal/SVLK, Phytosanitary, Fumigation ISPM-15, dan Courier/Air Freight Ready.',
    cat_label: 'Katalog Kayu Eksotis & Kerajinan',
    cat_title: 'Koleksi Kayu Burl, Blanks, Slab & Kerajinan',
    exp_label: 'Standar Internasional',
    exp_title: 'Proses & Kepatuhan Ekspor',
    exp_desc: 'Kami mempermudah pembelian untuk buyer luar negeri (DHL/FedEx Air Freight maupun Kontainer) serta pengiriman lokal ke seluruh Indonesia.',
    exp_1_t: 'Legalitas SVLK & V-Legal',
    exp_1_d: 'Seluruh kayu eksotis dan kerajinan berasal dari sumber legal bersertifikat untuk kelancaran bea cukai internasional.',
    exp_2_t: 'Kiln Dry & Stabilisasi',
    exp_2_d: 'Pengeringan terkontrol (MC 8–12%) dan perlakuan anti-jamur/rayap agar kayu stabil untuk kerajinan presisi.',
    exp_3_t: 'Pengiriman Udara & Laut',
    exp_3_d: 'Melayani pengiriman paket kecil via DHL/FedEx untuk pen blanks & knife scales, hingga kontainer 20ft/40ft untuk slab.',
    con_label: 'Hubungi Kami',
    con_title: 'Konsultasikan Kebutuhan Kayu Eksotis Anda',
    con_desc: 'Kirimkan spesifikasi ukuran, jenis burl/kayu, atau desain kerajinan yang Anda cari. Tim kami siap memberikan foto stok terbaru dan penawaran harga.',
    form_title: 'Permintaan Penawaran (RFQ)',
    form_name: 'Nama / Perusahaan',
    form_dest: 'Negara / Kota Tujuan',
    form_msg: 'Detail Produk & Jumlah',
    form_submit: 'Kirim via WhatsApp',
    btn_close: 'Tutup',
    btn_add_rfq: 'Tambah ke Keranjang',
    btn_detail: 'Detail',
    rfq_title: 'Keranjang Belanja',
    rfq_send_wa: 'Pesan Sekarang via WhatsApp',
    rfq_empty: 'Keranjang Anda masih kosong. Tambahkan produk kayu eksotis atau kerajinan dari katalog.',
    search_placeholder: 'Cari burl, jenis kayu, atau kerajinan...'
  },
  en: {
    brand_sub: 'Exotic Woods & Woodcraft',
    nav_home: 'Home',
    nav_about: 'About Us',
    nav_catalog: 'Product Catalog',
    nav_portfolio: 'Portfolio',
    nav_export: 'Export Standards',
    nav_contact: 'Contact',
    btn_rfq: 'Cart',
    hero_badge: 'Indonesian Exotic Timber & Craft Exporter',
    hero_title: 'Rare Indonesian Exotic Woods & Artisanal Crafts',
    hero_desc: 'CV Indah Margoayu supplies rare burl woods (Amboyna, Teak Burl), pen blanks, knife handle scales, live-edge slabs, and handcrafted wooden art with SVLK legality certification.',
    hero_cta_catalog: 'Explore Catalog',
    hero_cta_contact: 'Contact Export Team',
    stat_1: 'Verified Legal Timber',
    stat_2: 'Kiln Dried Moisture Content',
    stat_3: 'Domestic & Global Shipping',
    stat_4: 'Custom Cuts & Dimensions',
    about_label: 'About Company',
    about_title: 'Specialist in Exotic Woods, Burls & Fine Woodcraft',
    about_p1: 'CV Indah Margoayu is an Indonesian company dedicated to sourcing and crafting rare exotic woods—including Amboyna Burl, Teak Burl, Makassar Ebony, Spalted Tamarind, and artisanal wooden crafts.',
    about_p2: 'We serve custom knifemakers, pen turners, luthiers, furniture makers, and collectors both domestically and worldwide (USA, Europe, Japan, and the Middle East).',
    about_f1_t: 'Premium Burl & Grain Selection',
    about_f1_d: 'Every block is hand-selected for tight burl eyes, vibrant natural colors, and density.',
    about_f2_t: 'Complete Export Docs',
    about_f2_d: 'V-Legal/SVLK, Phytosanitary, ISPM-15 Fumigation, Air & Sea Freight Ready.',
    cat_label: 'Exotic Wood & Craft Catalog',
    cat_title: 'Burl Blocks, Blanks, Slabs & Handicrafts',
    exp_label: 'International Standards',
    exp_title: 'Export Process & Compliance',
    exp_desc: 'We streamline global shipping via DHL/FedEx Air Freight for small turning blanks or 20ft/40ft containers for slabs and bulk orders.',
    exp_1_t: 'SVLK & V-Legal Certified',
    exp_1_d: 'All exotic woods and crafts are legally sourced with verified certification for smooth customs clearance.',
    exp_2_t: 'Kiln Dry & Stabilization Ready',
    exp_2_d: 'Controlled drying (MC 8–12%) and anti-pest treatment ensuring dimensional stability for precision craft.',
    exp_3_t: 'Air Courier & Sea Freight',
    exp_3_d: 'Serving express air parcels via DHL/FedEx for pen blanks & knife scales, up to full container loads.',
    con_label: 'Contact Us',
    con_title: 'Discuss Your Exotic Wood Requirements',
    con_desc: 'Send us your desired dimensions, wood species, or craft specifications. Our team will reply with current stock photos and a quotation.',
    form_title: 'Request for Quotation (RFQ)',
    form_name: 'Name / Company',
    form_dest: 'Destination Country / City',
    form_msg: 'Product Details & Quantity',
    form_submit: 'Send via WhatsApp',
    btn_close: 'Close',
    btn_add_rfq: 'Add to Cart',
    btn_detail: 'Details',
    rfq_title: 'Shopping Cart',
    rfq_send_wa: 'Order Now via WhatsApp',
    rfq_empty: 'Your cart is empty. Add exotic woods or crafts from the catalog.',
    search_placeholder: 'Search burl, wood species, or crafts...'
  },
  ja: {
    brand_sub: '銘木・木工クラフト輸出',
    nav_home: 'ホーム',
    nav_about: '会社概要',
    nav_catalog: '製品カタログ',
    nav_portfolio: '輸出実績',
    nav_export: '輸出基準',
    nav_contact: 'お問い合わせ',
    btn_rfq: 'カート',
    hero_badge: 'インドネシア産 銘木・木工品輸出',
    hero_title: '希少なインドネシア銘木と職人技を世界へ',
    hero_desc: 'CV Indah Margoayuは、アンボイナバールやチークバール、ペンブランク、ナイフハンドル材、ライブエッジスラブ、木工クラフトをSVLK認証付きで輸出しています。',
    hero_cta_catalog: 'カタログを見る',
    hero_cta_contact: '輸出チームに相談',
    stat_1: 'SVLK合法木材認証',
    stat_2: '人工乾燥 (KD 8–12%)',
    stat_3: '国内・海外発送対応',
    stat_4: 'カスタムサイズ対応',
    about_label: '会社概要',
    about_title: '希少銘木・バール材・高級木工品の専門パートナー',
    about_p1: 'CV Indah Margoayuは、アンボイナバール、チークバール、マカッサルエボニー、スポルテッドタマリンドなどの希少銘木と木工クラフトを提供するインドネシア企業です。',
    about_p2: '世界中のナイフ職人、ペンターナー、家具メーカー、コレクターに向けて高品質な木材をお届けしています。',
    about_f1_t: '厳選された杢目・バール',
    about_f1_d: 'すべてのブロックを緻密な杢目と自然な発色で厳選。',
    about_f2_t: '輸出書類完備',
    about_f2_d: 'V-Legal/SVLK、植物検疫証明書、ISPM-15燻蒸証明対応。',
    cat_label: '銘木・木工クラフトカタログ',
    cat_title: 'バール材・ブランク材・スラブ・工芸品',
    exp_label: '国際基準',
    exp_title: '輸出プロセスと品質管理',
    exp_desc: 'DHL/FedEx航空便から20ft/40ftコンテナ輸送まで、スムーズな通関と配送をサポートします。',
    exp_1_t: 'SVLK & V-Legal認証',
    exp_1_d: 'すべての木材は合法認証を取得しており、海外通関も安心です。',
    exp_2_t: 'Kiln Dry & 防虫処理',
    exp_2_d: '含水率8–12%の乾燥管理により、反りや割れを防ぎます。',
    exp_3_t: '航空便・海上コンテナ対応',
    exp_3_d: '小口ブランク材はDHL/FedEx、大口スラブは海上コンテナで発送。',
    con_label: 'お問い合わせ',
    con_title: '銘木・木工品のご相談はこちら',
    con_desc: 'ご希望のサイズ、樹種、数量をお知らせください。最新在庫写真とお見積りをご案内します。',
    form_title: 'お見積り・お問い合わせ',
    form_name: 'お名前 / 会社名',
    form_dest: '配送先の国・都市',
    form_msg: '製品詳細・数量',
    form_submit: 'WhatsAppで送信',
    btn_close: '閉じる',
    btn_add_rfq: 'カートに追加',
    btn_detail: '詳細',
    rfq_title: 'ショッピングカート',
    rfq_send_wa: 'WhatsAppで注文する',
    rfq_empty: 'カートは空です。カタログから製品を追加してください。',
    search_placeholder: 'バール材、樹種、工芸品を検索...'
  }
};

const categories = [
  { id: 'all', label_id: 'Semua Produk', label_en: 'All Products' },
  { id: 'burl', label_id: 'Kayu Burl & Gembol', label_en: 'Burl & Figured Wood' },
  { id: 'blanks', label_id: 'Pen Blanks & Knife Scales', label_en: 'Pen Blanks & Knife Scales' },
  { id: 'slabs', label_id: 'Slab & Papan Eksotis', label_en: 'Exotic Slabs' },
  { id: 'craft', label_id: 'Kerajinan Kayu Eksotis', label_en: 'Exotic Woodcraft' }
];

const products = [
  {
    id: 1,
    category: 'burl',
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=900&q=80',
    name_id: 'Amboyna Burl (Gembol Angsana Merah & Emas)',
    name_en: 'Red & Golden Amboyna Burl Blocks',
    species: 'Pterocarpus indicus (Amboyna Burl)',
    mc: '8–10% (Kiln Dried)',
    size: 'Custom Block / 40x40x150 mm – Slab',
    moq: '10 Blocks / Custom Order',
    desc_id: 'Kayu burl langka dengan corak mata burung (birdseye) yang sangat rapat dan warna merah keemasan alami. Favorit kolektor dunia untuk gagang pisau, pulpen mewah, dan inlay.',
    desc_en: 'Rare Indonesian burl featuring tight birdseye figure and rich natural red-to-golden tones. Prized worldwide for custom knife handles, luxury pens, and inlays.'
  },
  {
    id: 2,
    category: 'blanks',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80',
    name_id: 'Knife Handle Scales & Pen Turning Blanks',
    name_en: 'Exotic Knife Scales & Pen Blanks',
    species: 'Amboyna Burl / Ebony / Teak Burl',
    mc: '8–10% (Kiln Dried)',
    size: 'Scales: 10x40x130 mm | Pen: 20x20x130 mm',
    moq: '20 Pairs / 50 Blanks (Air Freight Ready)',
    desc_id: 'Potongan presisi siap pakai untuk pengrajin pisau (knifemaker) dan woodturner. Tersedia dalam kondisi natural maupun siap stabilisasi.',
    desc_en: 'Precision-cut blanks ready for custom knifemakers and pen turners. Available in natural kiln-dried or stabilization-ready grade.'
  },
  {
    id: 3,
    category: 'burl',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80',
    name_id: 'Gembol Jati & Spalted Tamarind (Asam Jawa)',
    name_en: 'Teak Burl & Spalted Tamarind Blocks',
    species: 'Tectona grandis / Tamarindus indica',
    mc: '10–12% (Kiln Dried)',
    size: 'Custom Block & Turning Squares',
    moq: '50 kg / 10 Blocks',
    desc_id: 'Kombinasi serat unik garis hitam alami (spalted) pada kayu Asam Jawa dan pusaran serat emas pada Gembol Jati untuk karya seni bubut dan ukir.',
    desc_en: 'Unique natural black ink-line spalting in Tamarind and swirling golden grain in Teak Burl for woodturning and fine carving.'
  },
  {
    id: 4,
    category: 'slabs',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80',
    name_id: 'Live Edge Burl Slab (Resin Table Ready)',
    name_en: 'Live Edge Exotic Burl & Resin Slabs',
    species: 'Amboyna / Trembesi / Jati',
    mc: '10–12% (Kiln Dried)',
    size: 'Thickness 40–80 mm x Custom Width',
    moq: '2 Slabs / LCL / 20ft Container',
    desc_id: 'Papan slab tepi alami dengan karakter burl dramatis, sangat cocok untuk pembuatan meja epoxy resin, coffee table, dan panel dinding mewah.',
    desc_en: 'Dramatic live-edge burl slabs ideal for epoxy river tables, luxury coffee tables, and architectural statement walls.'
  },
  {
    id: 5,
    category: 'craft',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80',
    name_id: 'Mangkuk, Nampan & Dekorasi Kayu Eksotis',
    name_en: 'Handcrafted Exotic Wood Bowls & Decor',
    species: 'Jati / Sonokeling / Burl',
    mc: '8–10% (Kiln Dried)',
    size: 'Custom Design & OEM Branding',
    moq: '50 pcs / Mixed Craft Order',
    desc_id: 'Kerajinan tangan (handicraft) berupa mangkuk bubut, nampan saji, kotak perhiasan, dan dekorasi interior dengan finishing food-grade natural oil.',
    desc_en: 'Artisanal turned bowls, serving trays, jewelry boxes, and home decor finished with food-safe natural oils.'
  },
  {
    id: 6,
    category: 'craft',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
    name_id: 'Ukiran & Patung Kayu Eksotis Custom',
    name_en: 'Custom Exotic Wood Carvings & Sculptures',
    species: 'Jati / Ebony / Cendana',
    mc: '10–12% (Kiln Dried)',
    size: 'Custom Size (15 cm – 200 cm)',
    moq: '1 pc (Collector) / Bulk Export',
    desc_id: 'Karya ukir tangan oleh pengrajin berpengalaman untuk galeri seni, hotel, resort, dan kolektor mancanegara.',
    desc_en: 'Hand-carved wooden sculptures and architectural reliefs by master artisans for galleries, luxury resorts, and collectors.'
  }
];

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('im_lang', lang);
  document.documentElement.lang = lang;

  const btnId = document.getElementById('lang-id');
  const btnEn = document.getElementById('lang-en');
  const btnJa = document.getElementById('lang-ja');
  const activeCls = 'px-1.5 py-0.5 rounded text-xs font-semibold bg-teak-600 text-white transition';
  const idleCls = 'px-1.5 py-0.5 rounded text-xs font-semibold text-gray-300 hover:text-white transition';
  if (btnId) btnId.className = lang === 'id' ? activeCls : idleCls;
  if (btnEn) btnEn.className = lang === 'en' ? activeCls : idleCls;
  if (btnJa) btnJa.className = lang === 'ja' ? activeCls : idleCls;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.placeholder = translations[lang].search_placeholder;
  }

  if (document.getElementById('category-filters')) renderCategories();
  if (document.getElementById('product-grid')) renderCatalog();
  if (document.getElementById('rfq-items')) renderRfqDrawer();
}

function renderCategories() {
  const container = document.getElementById('category-filters');
  if (!container) return;
  container.innerHTML = categories.map(cat => {
    const label = currentLang === 'id' ? cat.label_id : cat.label_en;
    const active = activeCategory === cat.id;
    return `<button onclick="selectCategory('${cat.id}')" class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
      active ? 'bg-forest-800 text-white shadow-sm' : 'bg-sand text-gray-700 hover:bg-gray-200'
    }">${label}</button>`;
  }).join('');
}

function selectCategory(catId) {
  activeCategory = catId;
  renderCategories();
  renderCatalog();
}

function renderCatalog() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  const searchEl = document.getElementById('search-input');
  const query = searchEl ? searchEl.value.toLowerCase() : '';

  const filtered = products.filter(p => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const name = (currentLang === 'id' ? p.name_id : p.name_en).toLowerCase();
    const matchSearch = name.includes(query) || p.species.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-12 text-gray-500">Produk tidak ditemukan / No products found.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const name = currentLang === 'id' ? p.name_id : p.name_en;
    const desc = currentLang === 'id' ? p.desc_id : p.desc_en;
    const catObj = categories.find(c => c.id === p.category);
    const catLabel = currentLang === 'id' ? catObj.label_id : catObj.label_en;

    return `
      <div class="bg-sand rounded-2xl overflow-hidden border border-gray-200 flex flex-col hover:shadow-lg transition">
        <img src="${p.image}" alt="${name}" class="w-full h-52 object-cover" />
        <div class="p-5 flex-1 flex flex-col">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-teak-600">${catLabel}</span>
          <h3 class="font-serif text-lg font-bold text-forest-900 mt-1 mb-2">${name}</h3>
          <p class="text-xs text-gray-600 leading-relaxed mb-4 flex-1">${desc}</p>
          <div class="text-xs text-gray-700 bg-white rounded-lg p-3 mb-4 space-y-1 border border-gray-100">
            <div><strong>Species:</strong> ${p.species}</div>
            <div><strong>Moisture:</strong> ${p.mc}</div>
            <div><strong>MOQ:</strong> ${p.moq}</div>
          </div>
          <div class="flex gap-2">
            <button onclick="openProductModal(${p.id})" class="flex-1 py-2 rounded-lg border border-forest-800 text-forest-800 hover:bg-forest-800 hover:text-white text-xs font-semibold transition">
              ${translations[currentLang].btn_detail}
            </button>
            <button onclick="addToRfq(${p.id})" class="flex-1 py-2 rounded-lg bg-teak-600 hover:bg-teak-500 text-white text-xs font-semibold transition">
              + ${translations[currentLang].btn_add_rfq}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openProductModal(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  const catObj = categories.find(c => c.id === p.category);

  document.getElementById('modal-img').src = p.image;
  document.getElementById('modal-cat').textContent = currentLang === 'id' ? catObj.label_id : catObj.label_en;
  document.getElementById('modal-title').textContent = currentLang === 'id' ? p.name_id : p.name_en;
  document.getElementById('modal-desc').textContent = currentLang === 'id' ? p.desc_id : p.desc_en;
  document.getElementById('modal-specs').innerHTML = `
    <div><strong>Species:</strong> ${p.species}</div>
    <div><strong>Moisture Content:</strong> ${p.mc}</div>
    <div><strong>Dimensions:</strong> ${p.size}</div>
    <div><strong>MOQ:</strong> ${p.moq}</div>
  `;
  document.getElementById('modal-add-btn').onclick = () => {
    addToRfq(p.id);
    closeProductModal();
  };

  const modal = document.getElementById('product-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function addToRfq(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  const name = currentLang === 'id' ? p.name_id : p.name_en;
  if (!rfqList.some(item => item.id === id)) {
    rfqList.push(p);
    localStorage.setItem('im_rfq', JSON.stringify(rfqList));
    showToast(
      currentLang === 'id' ? 'Masuk ke Keranjang!' : 'Added to Cart!',
      name
    );
  } else {
    showToast(
      currentLang === 'id' ? 'Sudah Ada di Keranjang' : 'Already in Cart',
      name
    );
  }
  updateRfqCount();
  renderRfqDrawer();
}

function showToast(title, subtitle = '') {
  let toast = document.getElementById('im-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'im-toast';
    toast.className = 'fixed bottom-20 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] sm:w-auto bg-white text-gray-800 p-4 rounded-2xl shadow-2xl border border-gray-200 flex items-center gap-3.5 transition-all duration-300 transform translate-y-4 opacity-0';
    document.body.appendChild(toast);
  }
  const viewLabel = currentLang === 'id' ? 'Lihat' : 'View';
  toast.innerHTML = `
    <div class="w-9 h-9 rounded-full bg-[#25D366]/15 text-[#1ebe5d] flex items-center justify-center shrink-0">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
    </div>
    <div class="flex-1 min-w-0">
      <div class="text-xs font-bold text-forest-900">${title}</div>
      ${subtitle ? `<div class="text-xs text-gray-500 truncate">${subtitle}</div>` : ''}
    </div>
    <button onclick="toggleRfqDrawer(true)" class="text-xs font-semibold text-teak-600 hover:text-teak-500 px-2 py-1 rounded-lg bg-teak-100 shrink-0 transition">
      ${viewLabel}
    </button>
  `;
  toast.classList.remove('hidden');
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.classList.add('hidden'), 300);
  }, 3500);
}

function removeFromRfq(id) {
  rfqList = rfqList.filter(item => item.id !== id);
  localStorage.setItem('im_rfq', JSON.stringify(rfqList));
  updateRfqCount();
  renderRfqDrawer();
}

function updateRfqCount() {
  const countEl = document.getElementById('rfq-count');
  if (countEl) countEl.textContent = rfqList.length;
}

function renderRfqDrawer() {
  const container = document.getElementById('rfq-items');
  if (!container) return;
  if (rfqList.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 px-4">
        <div class="w-14 h-14 mx-auto mb-4 rounded-full bg-sand flex items-center justify-center text-teak-600">
          <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
        </div>
        <p class="text-sm text-gray-500 leading-relaxed">${translations[currentLang].rfq_empty}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = rfqList.map(p => {
    const name = currentLang === 'id' ? p.name_id : p.name_en;
    return `
      <div class="flex items-center gap-3.5 bg-white p-3 rounded-2xl border border-gray-200 shadow-sm hover:border-teak-500/50 transition">
        <img src="${p.image}" alt="${name}" class="w-16 h-16 rounded-xl object-cover shrink-0 bg-sand" />
        <div class="flex-1 min-w-0">
          <div class="text-sm font-bold text-forest-900 truncate">${name}</div>
          <div class="text-[11px] text-teak-600 font-semibold mt-0.5">${p.species}</div>
          <div class="text-[11px] text-gray-500 truncate mt-0.5">${p.size}</div>
        </div>
        <button onclick="removeFromRfq(${p.id})" title="Hapus" class="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition shrink-0">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        </button>
      </div>
    `;
  }).join('');
}

function toggleRfqDrawer(forceOpen = false) {
  const drawer = document.getElementById('rfq-drawer');
  if (!drawer) return;
  if (forceOpen) {
    drawer.classList.remove('hidden');
    drawer.classList.add('flex');
    return;
  }
  drawer.classList.toggle('hidden');
  drawer.classList.toggle('flex');
}

function sendRfqWhatsApp() {
  if (rfqList.length === 0) return;
  const itemsText = rfqList.map((p, i) => `${i + 1}. ${currentLang === 'id' ? p.name_id : p.name_en} (${p.species})`).join('\n');
  const greeting = currentLang === 'id'
    ? 'Halo CV Indah Margoayu, saya ingin meminta penawaran harga (Quotation) untuk produk berikut:'
    : 'Hello CV Indah Margoayu, I would like to request a quotation for the following products:';
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting + '\n\n' + itemsText)}`;
  window.open(url, '_blank');
}

function submitContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('c-name').value;
  const contact = document.getElementById('c-contact').value;
  const dest = document.getElementById('c-dest').value;
  const msg = document.getElementById('c-msg').value;

  const text = `Halo CV Indah Margoayu,\n\nNama/Perusahaan: ${name}\nKontak: ${contact}\nTujuan Pengiriman: ${dest}\nDetail Kebutuhan:\n${msg}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
updateRfqCount();
setLanguage(currentLang);

function initBestsellerNotification() {
  if (sessionStorage.getItem('im_bestseller_seen')) return;
  const bestseller = products[0]; // Amboyna Burl
  if (!bestseller) return;

  setTimeout(() => {
    const card = document.createElement('div');
    card.id = 'bestseller-popup';
    card.className = 'fixed bottom-20 left-4 right-4 sm:right-auto sm:bottom-5 sm:left-5 sm:max-w-xs z-40 bg-white rounded-2xl shadow-2xl border border-teak-500/30 p-3.5 flex items-center gap-3 transition-all duration-500 transform translate-y-6 opacity-0';

    const badge = currentLang === 'id' ? '🔥 Produk Terlaris' : '🔥 Bestseller';
    const title = currentLang === 'id' ? bestseller.name_id : bestseller.name_en;
    const sub = currentLang === 'id' ? 'Banyak diminati buyer USA & Jepang' : 'Popular with USA & Japan buyers';
    const btnText = currentLang === 'id' ? 'Lihat' : 'View';

    card.innerHTML = `
      <img src="${bestseller.image}" alt="${title}" class="w-14 h-14 rounded-xl object-cover shrink-0" />
      <div class="flex-1 min-w-0">
        <span class="inline-block text-[10px] font-bold uppercase tracking-wider text-teak-600 bg-teak-100 px-2 py-0.5 rounded-full mb-1">${badge}</span>
        <div class="text-xs font-bold text-forest-900 truncate">${title}</div>
        <div class="text-[11px] text-gray-500 truncate">${sub}</div>
      </div>
      <div class="flex flex-col items-end gap-1 shrink-0">
        <button onclick="document.getElementById('bestseller-popup').remove(); sessionStorage.setItem('im_bestseller_seen','1');" class="text-gray-400 hover:text-gray-600 text-xs leading-none p-1">✕</button>
        <a href="katalog.html" onclick="sessionStorage.setItem('im_bestseller_seen','1')" class="text-[11px] font-semibold bg-forest-800 hover:bg-forest-900 text-white px-2.5 py-1 rounded-lg transition">${btnText}</a>
      </div>
    `;
    document.body.appendChild(card);
    requestAnimationFrame(() => {
      card.classList.remove('translate-y-6', 'opacity-0');
    });
  }, 1800);
}

initBestsellerNotification();

// Single All-Languages Selector via Google Translate Widget
function initAllLanguagesWidget() {
  const gtDiv = document.getElementById('google_translate_element');
  if (!gtDiv) return;

  const style = document.createElement('style');
  style.textContent = `
    .goog-te-gadget { font-family: inherit !important; font-size: 0 !important; color: transparent !important; }
    .goog-te-gadget > span, .goog-logo-link { display: none !important; }
    .goog-te-gadget .goog-te-combo {
      background: #1B3B2B !important;
      color: #ffffff !important;
      border: 1px solid rgba(164, 109, 56, 0.6) !important;
      border-radius: 9999px !important;
      padding: 3px 12px !important;
      font-size: 11px !important;
      font-weight: 600 !important;
      cursor: pointer !important;
      outline: none !important;
      margin: 0 !important;
    }
    .goog-te-gadget .goog-te-combo:hover { border-color: #A46D38 !important; }
    .goog-te-banner-frame.skiptranslate, .VIpgJd-ZVi9od-ORHb-OEVmcd { display: none !important; }
    body { top: 0px !important; }
  `;
  document.head.appendChild(style);

  window.googleTranslateElementInit = function () {
    if (window.google && window.google.translate) {
      new window.google.translate.TranslateElement(
        { pageLanguage: 'id', autoDisplay: false },
        'google_translate_element'
      );
    }
  };

  const script = document.createElement('script');
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.async = true;
  document.body.appendChild(script);
}

initAllLanguagesWidget();
