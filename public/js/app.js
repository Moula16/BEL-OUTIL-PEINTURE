import { SITE_CONFIG } from './config.js';

const DATA_URL = '/data/products.json';
const WILAYAS_URL = '/data/wilayas.json';
const COMMUNES_URL = '/data/communes.json';
const PAGE_SIZE = 20;

const I18N = {
  fr: {
    freeDelivery:'Livraison gratuite dans toutes les wilayas d’Algérie',home:'Accueil',allProducts:'Tous les produits',categories:'Catégories',contact:'Contact',cart:'Panier',menu:'Menu',toggleTheme:'Mode sombre',
    heroEyebrow:'L’univers professionnel de la peinture',heroText:'Découvrez notre large gamme d’outils et d’équipements de peinture, où nous vous proposons une qualité supérieure, des prix compétitifs et un service à la hauteur de vos attentes.',heroQuality:'Qualité & choix',heroPrice:'Prix compétitifs',heroService:'Service de confiance',discoverProducts:'Découvrir les produits',contactUs:'Nous contacter',heroVisualLabel:'Outils & équipements de peinture',wilayasShort:'wilayas',deliveryShort:'Livraison offerte',
    browseBy:'Parcourir',shopCategories:'Nos catégories',seeAll:'Voir tout',ourSelection:'Notre sélection',searchPlaceholder:'Rechercher par nom ou code produit…',filterCategory:'Catégorie',allCategories:'Toutes les catégories',sortBy:'Trier par',defaultOrder:'Ordre de la boutique',priceAsc:'Prix croissant',priceDesc:'Prix décroissant',
    noResults:'Aucun produit trouvé',soonTitle:'Notre catalogue arrive bientôt',variants:'références',fromPrice:'À partir de',chooseHelp:'Choisissez une ou plusieurs références et indiquez la quantité souhaitée pour chacune.',filterVariants:'Filtrer les références (ex. N25)',referenceCol:'Référence',availabilityCol:'Disponibilité',quantityCol:'Quantité',lineTotalCol:'Total',inCart:'Dans le panier',addSelection:'Ajouter la sélection au panier',selectAtLeastOne:'Indiquez une quantité pour au moins une référence.',fixQuantities:'Corrigez les quantités signalées avant d’ajouter.',addedToCart:'Ajouté au panier',choose:'Choisir',totalLabel:'Total',soonText:'Nous mettons à jour nos produits. Contactez-nous directement pour connaître nos articles et nos prix.',changeSearch:'Essayez un autre nom ou une autre catégorie.',unitPrice:'Prix unitaire',minimum:'Minimum',units:'unités',inStock:'Disponible',limitedStock:'Quantité limitée',outOfStock:'Indisponible',unlimitedStock:'Quantité illimitée',addToCart:'Ajouter au panier',addUnavailable:'En attente du stock',productCode:'Code produit',zoomImage:'Cliquer pour agrandir',downloadImage:'Télécharger l’image',downloadError:'Impossible de préparer l’image avec le filigrane.',similarProducts:'Produits de la même catégorie',shareWhatsApp:'Partager sur WhatsApp',
    needHelp:'Besoin d’aide ?',contactTitle:'Parlons de votre prochain projet.',contactText:'Notre équipe est à votre disposition pour vous orienter et répondre à vos questions.',email:'E-mail',callUs:'Appelez-nous',footerBlurb:'Votre partenaire pour les outils et équipements de peinture.',quickLinks:'Liens rapides',payment:'Paiement',socialTitle:'Suivez-nous',cashOnDelivery:'Paiement à la livraison',rights:'Tous droits réservés.',
    emptyCartTitle:'Votre panier est vide',emptyCartBody:'Parcourez le catalogue et ajoutez les articles dont vous avez besoin.',continueShopping:'Continuer les achats',cartTitle:'Votre panier',clearCart:'Vider le panier',subtotal:'Sous-total',delivery:'Livraison',free:'Gratuite',total:'Total à payer',checkout:'Passer à la commande',cartCountLabel:'produits différents',
    checkoutTitle:'Finaliser votre commande',customerName:'Nom et prénom',phone:'Numéro de téléphone',emailOptional:'E-mail (facultatif)',wilaya:'Wilaya',selectWilaya:'Choisir une wilaya',commune:'Commune',selectCommune:'Choisir une commune',address:'Adresse détaillée',notes:'Notes complémentaires (facultatif)',orderSummary:'Récapitulatif de la commande',sendWhatsApp:'Préparer sur WhatsApp',prepareEmail:'Préparer par e-mail',loadingCommunes:'Chargement des communes…',communeLoadError:'Impossible de charger la liste des communes. Rechargez la page.',chooseWilayaFirst:'Choisissez d’abord une wilaya.',selectCommunePrompt:'Sélectionnez une commune',
    orderPrepared:'Votre commande est prête à être envoyée. Elle n’est pas encore confirmée. Le magasin vous contactera pour la confirmer.',notSent:'Aucun message n’a été envoyé automatiquement. Appuyez sur Envoyer dans WhatsApp ou dans votre application e-mail.',cancelOrder:'Annuler la commande',cancelOrderConfirm:'Annuler cette étape et revenir au panier ? Vos produits resteront dans le panier et rien ne sera envoyé.',requiredError:'Veuillez remplir tous les champs obligatoires.',phoneError:'Numéro de téléphone invalide (ex. 0556277881).',orderRef:'Réf. commande',cartInvalid:'Certains articles ne respectent pas la quantité minimale ou le stock. Corrigez le panier.',stockMissing:'Le stock n’est pas encore renseigné pour cet article.',notOrderable:'Cet article n’est pas encore ouvert à la commande.',minimumError:'La quantité minimale pour cet article est de',stockError:'La quantité demandée dépasse le stock disponible.',
    emptyFiltered:'Aucun article dans cette catégorie.',backToProducts:'Retour aux produits',notFound:'Article introuvable',
  },
  ar: {
    freeDelivery:'توصيل مجاني إلى جميع ولايات الجزائر',home:'الرئيسية',allProducts:'جميع المنتجات',categories:'التصنيفات',contact:'اتصل بنا',cart:'السلة',menu:'القائمة',toggleTheme:'الوضع الداكن',
    heroEyebrow:'عالم أدوات الطلاء والدهان الاحترافية',heroText:'اكتشفوا مجموعتنا الواسعة من أدوات ومعدات الطلاء والدهان، حيث نجمع لكم بين الجودة العالية، والأسعار التنافسية، والخدمة التي تستحقونها.',heroQuality:'الجودة والتنوع',heroPrice:'أسعار تنافسية',heroService:'خدمة موثوقة',discoverProducts:'اكتشفوا المنتجات',contactUs:'تواصلوا معنا',heroVisualLabel:'أدوات ومعدات الطلاء',wilayasShort:'ولاية',deliveryShort:'التوصيل مجاني',
    browseBy:'تصفّح حسب',shopCategories:'تصنيفات المتجر',seeAll:'عرض الكل',ourSelection:'تشكيلة المتجر',searchPlaceholder:'ابحث باسم المنتج أو رمزه…',filterCategory:'التصنيف',allCategories:'جميع التصنيفات',sortBy:'ترتيب حسب',defaultOrder:'ترتيب المتجر',priceAsc:'السعر من الأقل للأعلى',priceDesc:'السعر من الأعلى للأقل',
    noResults:'لم يتم العثور على منتجات',soonTitle:'كتالوج المنتجات قريباً',variants:'خيارات',fromPrice:'ابتداءً من',chooseHelp:'اختاروا مقاساً أو أكثر وحدّدوا الكمية المطلوبة لكل واحد.',filterVariants:'ابحثوا في الخيارات (مثال: N25)',referenceCol:'الصنف',availabilityCol:'التوفر',quantityCol:'الكمية',lineTotalCol:'المجموع',inCart:'في السلة',addSelection:'أضف الاختيار إلى السلة',selectAtLeastOne:'حدّدوا كمية لخيار واحد على الأقل.',fixQuantities:'صحّحوا الكميات المشار إليها قبل الإضافة.',addedToCart:'تمت الإضافة إلى السلة',choose:'اختيار',totalLabel:'المجموع',soonText:'نقوم حالياً بتحديث منتجاتنا. تواصلوا معنا مباشرة لمعرفة المنتجات والأسعار.',changeSearch:'جرّب اسماً آخر أو تصنيفاً مختلفاً.',unitPrice:'سعر الوحدة',minimum:'الحد الأدنى',units:'وحدات',inStock:'متوفر',limitedStock:'كمية محدودة',outOfStock:'غير متوفر',unlimitedStock:'كمية غير محدودة',addToCart:'أضف إلى السلة',addUnavailable:'بانتظار بيانات المخزون',productCode:'رمز المنتج',zoomImage:'اضغط لتكبير الصورة',downloadImage:'تحميل الصورة',downloadError:'تعذر تجهيز الصورة بالعلامة المائية. حاول مرة أخرى.',similarProducts:'منتجات من التصنيف نفسه',shareWhatsApp:'مشاركة عبر واتساب',
    needHelp:'هل تحتاج إلى مساعدة؟',contactTitle:'لنتحدث عن مشروعك القادم.',contactText:'فريقنا مستعد لتوجيهك والإجابة عن استفساراتك.',email:'البريد الإلكتروني',callUs:'اتصل بنا',footerBlurb:'شريككم في أدوات ومعدات الطلاء والدهان.',quickLinks:'روابط سريعة',payment:'الدفع',socialTitle:'تابعونا',cashOnDelivery:'الدفع عند الاستلام',rights:'جميع الحقوق محفوظة.',
    emptyCartTitle:'سلة التسوق فارغة',emptyCartBody:'تصفح الكتالوج وأضف المنتجات التي تحتاجها.',continueShopping:'متابعة التسوق',cartTitle:'سلة التسوق',clearCart:'إفراغ السلة',subtotal:'المجموع الفرعي',delivery:'التوصيل',free:'مجاني',total:'الإجمالي للدفع',checkout:'إتمام الطلب',cartCountLabel:'منتجات مختلفة',
    checkoutTitle:'إتمام الطلب',customerName:'الاسم واللقب',phone:'رقم الهاتف',emailOptional:'البريد الإلكتروني (اختياري)',wilaya:'الولاية',selectWilaya:'اختر الولاية',commune:'البلدية',selectCommune:'اختر البلدية',address:'العنوان بالتفصيل',notes:'ملاحظات إضافية (اختياري)',orderSummary:'ملخص الطلب',sendWhatsApp:'تجهيز الطلب عبر واتساب',prepareEmail:'تجهيز الطلب عبر البريد',loadingCommunes:'جارٍ تحميل البلديات…',communeLoadError:'تعذر تحميل قائمة البلديات. أعد تحميل الصفحة.',chooseWilayaFirst:'اختر الولاية أولاً.',selectCommunePrompt:'اختر البلدية',
    orderPrepared:'تم تجهيز طلبك بنجاح. طلبك غير مؤكد بعد، وستتواصل معك إدارة المتجر لتأكيده.',notSent:'لم تُرسل أي رسالة تلقائياً. اضغط على إرسال بنفسك داخل واتساب أو تطبيق البريد.',cancelOrder:'إلغاء الطلبية',cancelOrderConfirm:'هل تريد إلغاء متابعة الطلب والعودة إلى السلة؟ ستبقى المنتجات محفوظة ولن يتم إرسال أي شيء.',requiredError:'يرجى ملء جميع الحقول الإلزامية.',phoneError:'رقم هاتف غير صحيح (مثال: 0556277881).',orderRef:'مرجع الطلب',cartInvalid:'بعض المنتجات لا تحترم الحد الأدنى أو المخزون. صحّح السلة.',stockMissing:'لم تُسجل كمية المخزون لهذا المنتج بعد.',notOrderable:'هذا المنتج غير متاح للطلب حالياً.',minimumError:'الحد الأدنى لطلب هذا المنتج هو',stockError:'الكمية المطلوبة تتجاوز المخزون المتاح.',
    emptyFiltered:'لا توجد منتجات في هذا التصنيف.',backToProducts:'العودة إلى المنتجات',notFound:'المنتج غير موجود',
  }
};

const CATEGORY_ICONS = {gra:'▱',lis:'▰',pin:'✎',rou:'◉',acc:'↗',dec:'✧'};
let language = (navigator.language || 'fr').toLowerCase().startsWith('ar') ? 'ar' : 'fr';
let theme = 'light'; // A new page visit always begins in light mode.
let catalogue = null;
let wilayas = [];
let communesAll = null;
let page = 1;
let selectedCategory = 'all';
let sortMode = 'default';
let searchTerm = '';
let toastTimer = null;
let originalHomeMarkup = '';
let lastRoute = '';

const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];
const t = key => I18N[language]?.[key] ?? I18N.fr[key] ?? key;
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const money = value => `${new Intl.NumberFormat(language === 'ar' ? 'ar-DZ' : 'fr-FR').format(value)} ${language === 'ar' ? 'دج' : 'DA'}`;
const NO_IMAGE = '/assets/no-image.svg';
const familyCover = p => ((catalogue.families||[]).find(f=>f.id===p.familyId)||{}).image||null;
const getImage = p => encodeURI(p.image || familyCover(p) || NO_IMAGE);

/* لم يتم تغيير شروط الطلب أو التحقق من المخزون */
const canOrder = p => p.publishState === 'published' && !p.priceNeedsReview && Number.isFinite(p.priceDzd) && Number.isInteger(p.stockQty) && p.stockQty > 0 && ['available','limited'].includes(p.availability);

/* إضافة unlimited للعرض في الكتالوج فقط، دون السماح بالطلب تلقائياً */
const visibleProducts = () => catalogue.products.filter(p => p.publishState === 'published' && !p.priceNeedsReview && Number.isFinite(p.priceDzd) && Number.isInteger(p.stockQty) && p.stockQty >= 0 && ['available','limited','unavailable','unlimited'].includes(p.availability));

const getCart = () => { try { return JSON.parse(sessionStorage.getItem('lgup-cart') || '{}'); } catch { return {}; } };
const saveCart = cart => { sessionStorage.setItem('lgup-cart', JSON.stringify(cart)); updateCartCount(); };
const cartItems = () => Object.entries(getCart()).map(([id, quantity]) => ({product:catalogue.products.find(p=>p.id===id), quantity:Number(quantity)})).filter(x=>x.product && canOrder(x.product) && x.quantity>0);
const cartCount = () => cartItems().length;
const updateCartCount = () => { const el=$('#cartCount'); if(el) el.textContent=cartCount(); };
const minimumFor = p => Number.isInteger(p.minimumOrder) && p.minimumOrder>0 ? p.minimumOrder : p.categoryId==='rou'?20:['gra','pin'].includes(p.categoryId)?12:10;

function liveFamilies(){
  const metas=new Map((catalogue.families||[]).map(f=>[f.id,f]));
  const byId=new Map();
  for(const p of visibleProducts()){
    const fid=p.familyId||('single-'+p.id);
    let f=byId.get(fid);
    if(!f){const m=metas.get(fid);f={id:fid,name:m?.name||p.name,categoryId:m?.categoryId||p.categoryId,sortOrder:m?.sortOrder??p.sortOrder,variants:[]};byId.set(fid,f);}
    f.variants.push(p);
  }
  return [...byId.values()].map(f=>{
    f.variants.sort((a,b)=>a.sortOrder-b.sortOrder);
    const prices=f.variants.map(v=>v.priceDzd);
    f.minPrice=Math.min(...prices);f.maxPrice=Math.max(...prices);
    f.orderable=f.variants.some(canOrder);
    f.cover=metas.get(f.id)?.image||null;
    f.image=f.cover||(f.variants.find(v=>v.image)||f.variants[0]).image||null;
    f.single=f.variants.length===1;
    return f;
  });
}

const familyIdOf = p => p.familyId||('single-'+p.id);
const variantLabel = p => p.variantLabel||p.name;
const toast = message => { const el=$('#toast'); if(!el)return; el.textContent=message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2800); };

let site={...SITE_CONFIG};

async function loadData(){
  const [productsRes,wilayasRes,siteRes]=await Promise.all([fetch(DATA_URL),fetch(WILAYAS_URL),fetch('/data/site.json')]);
  if(!productsRes.ok||!wilayasRes.ok) throw new Error('Catalogue files could not be loaded');
  catalogue=await productsRes.json(); wilayas=await wilayasRes.json();
  // Keep non-identity settings from site.json, while SITE_CONFIG remains the one editable source
  // for the store name, phone, WhatsApp, email and social accounts.
  let storedSite={};
  if(siteRes.ok){try{storedSite=await siteRes.json();}catch(error){console.warn('site.json could not be parsed; using config.js',error);}}
  site={...storedSite,...SITE_CONFIG,social:{...(storedSite.social||{}),...(SITE_CONFIG.social||{})}};
}

function normalizedPhoneLink(){
  return String(site.phone||'').replace(/[^\d+]/g,'');
}

function safeExternalUrl(value){
  const raw=String(value||'').trim();
  if(!raw)return '';
  try{const parsed=new URL(raw);return ['https:','http:'].includes(parsed.protocol)?parsed.href:'';}catch{return '';}
}

function socialIconSvg(network){
  if(network==='facebook')return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8h3.4z"/></svg>';
  if(network==='instagram')return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.1" y="3.1" width="17.8" height="17.8" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.7" cy="6.6" r="1.2" fill="currentColor"/></svg>';
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.8 8.2a6.6 6.6 0 0 1-4.1-2.5v8.1a5.4 5.4 0 1 1-5.4-5.4c.4 0 .8 0 1.2.1v3a2.5 2.5 0 1 0 1.7 2.4V2.8h3a6.6 6.6 0 0 0 3.6 3.1z"/></svg>';
}

function renderSocialLinks(){
  const host=$('#footerSocialLinks');if(!host)return;
  const items=[
    {id:'facebook',label:'Facebook',className:'social-facebook'},
    {id:'instagram',label:'Instagram',className:'social-instagram'},
    {id:'tiktok',label:'TikTok',className:'social-tiktok'},
  ];
  host.innerHTML=items.map(item=>{
    const settings=site.social?.[item.id]||{};
    const accountName=String(settings.accountName||'').trim()||site.storeName;
    const url=safeExternalUrl(settings.url);
    const disabled=!url;
    const hint=disabled?(language==='ar'?'أضف رابط الحساب في public/js/config.js':'Ajoutez le lien dans public/js/config.js'):'';
    const tag=url?'a':'div';
    const linkAttrs=url?`href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"`:`aria-disabled="true" title="${escapeHtml(hint)}"`;
    return `<${tag} class="social-link ${item.className}${disabled?' is-unconfigured':''}" ${linkAttrs}><span class="social-icon">${socialIconSvg(item.id)}</span><span class="social-copy"><strong>${item.label}</strong><small>${escapeHtml(accountName)}</small></span>${url?'<span class="social-arrow" aria-hidden="true">↗</span>':''}</${tag}>`;
  }).join('');
}

function applySiteConfig(){
  const storeName=String(site.storeName||SITE_CONFIG.storeName).trim()||SITE_CONFIG.storeName;
  site.storeName=storeName;
  const parts=storeName.split(/\s+/).filter(Boolean);
  const line1=parts.length>1?parts.slice(0,-1).join(' '):(parts[0]||storeName);
  const line2=parts.length>1?parts[parts.length-1]:'';
  const phoneDisplay=String(site.phone||SITE_CONFIG.phone);
  const phoneHref=normalizedPhoneLink();
  const phoneDigits=String(site.whatsappNumber||site.phone||'').replace(/\D/g,'');
  const email=String(site.email||'').trim();

  $$('[data-site-brand-line1]').forEach(el=>el.textContent=line1);
  $$('[data-site-brand-line2]').forEach(el=>{el.textContent=line2;el.hidden=!line2;});
  $$('[data-site-store-name]').forEach(el=>el.textContent=storeName);
  $$('[data-site-brand]').forEach(el=>el.setAttribute('aria-label',storeName));
  const title=$('title');if(title)title.textContent=storeName;
  const ogTitle=$('meta[property="og:title"]');if(ogTitle)ogTitle.content=storeName;
  const description=$('meta[name="description"]');if(description)description.content=`${storeName} — outils et équipements de peinture, commande et livraison gratuite dans les wilayas d'Algérie.`;
  const ogDescription=$('meta[property="og:description"]');if(ogDescription)ogDescription.content=`${storeName} — outils et équipements de peinture.`;

  $$('[data-site-phone]').forEach(el=>{el.href=phoneHref?'tel:'+phoneHref:'#';el.textContent=phoneDisplay;});
  $$('[data-site-phone-link]').forEach(el=>{el.href=phoneHref?'tel:'+phoneHref:'#';});
  $$('[data-site-phone-value]').forEach(el=>el.textContent=phoneDisplay);
  $$('[data-site-email]').forEach(el=>{el.href=email?'mailto:'+email:'#';el.textContent=email;});
  $$('[data-site-email-link]').forEach(el=>{el.href=email?'mailto:'+email:'#';});
  $$('[data-site-email-value]').forEach(el=>el.textContent=email);
  $$('[data-site-whatsapp]').forEach(el=>{el.href=phoneDigits?'https://wa.me/'+phoneDigits:'#';if(!phoneDigits)el.setAttribute('aria-disabled','true');});
  const year=$('#currentYear');if(year)year.textContent=String(new Date().getFullYear());
  renderSocialLinks();
}

function applyLanguage(){
  document.documentElement.lang=language; document.documentElement.dir=language==='ar'?'rtl':'ltr';
  document.body.dir=language==='ar'?'rtl':'ltr';
  $$('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(t(key))el.textContent=t(key)});
  $$('[data-i18n-placeholder]').forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
  const langButton=$('#languageToggle'); if(langButton)langButton.textContent=language==='ar'?'Français':'العربية';
  const drawerButton=$('#drawerLanguage'); if(drawerButton)drawerButton.textContent=language==='ar'?'Français':'العربية';
  const themeButton=$('#drawerTheme'); if(themeButton)themeButton.textContent=theme==='light'?(language==='ar'?'الوضع الداكن':'Mode sombre'):(language==='ar'?'الوضع الفاتح':'Mode clair');
  const themeSymbol=$('.theme-symbol'); if(themeSymbol)themeSymbol.textContent=theme==='light'?'☾':'☀';
}

function setTheme(next){theme=next;document.body.classList.toggle('theme-dark',theme==='dark');document.body.classList.toggle('theme-light',theme==='light');applyLanguage();}
function categoryName(cat){ if(language==='ar')return cat.nameAr || cat.name; return cat.name; }

function renderCategories(){
  const grid=$('#categoryGrid'); if(!grid)return;
  grid.innerHTML=catalogue.categories.slice().sort((a,b)=>a.sortOrder-b.sortOrder).map(c=>{
    const count=liveFamilies().filter(f=>f.categoryId===c.id).length;
    if(!count)return '';
    return `<a class="category-card" href="#category/${encodeURIComponent(c.id)}"><span class="category-icon">${CATEGORY_ICONS[c.id]||'◈'}</span><span class="category-arrow">↗</span><span><strong>${escapeHtml(categoryName(c))}</strong><small>${count} ${language==='ar'?'منتجاً':'produits'}</small></span></a>`;
  }).join('');
  const filter=$('#categoryFilter'); if(filter){const current=filter.value||'all';filter.innerHTML=`<option value="all">${escapeHtml(t('allCategories'))}</option>`+catalogue.categories.filter(c=>liveFamilies().some(f=>f.categoryId===c.id)).map(c=>`<option value="${c.id}">${escapeHtml(categoryName(c))}</option>`).join('');filter.value=catalogue.categories.some(c=>c.id===current)?current:'all';}
}

/* حالات التوفر وأسماء أصنافها */
function productStatus(p){
  if(p.availability==='unlimited') return t('unlimitedStock');
  if(p.availability==='unavailable') return t('outOfStock');
  if(p.availability==='limited') return t('limitedStock');

  if(p.availability==='available' && p.stockQty>0 && p.publishState==='published'){
    return p.stockQty<=5 ? t('limitedStock') : t('inStock');
  }

  return t('outOfStock');
}

function productStatusClass(p){
  if(p.availability==='unlimited') return 'status-unlimited';
  if(p.availability==='unavailable') return 'status-unavailable';
  if(p.availability==='limited') return 'status-limited';

  if(p.availability==='available' && p.stockQty>0 && p.publishState==='published'){
    return p.stockQty<=5 ? 'status-limited' : 'status-available';
  }

  return 'status-unavailable';
}

function familyCard(f){
  const one=f.single?f.variants[0]:null;
  const href=`#family/${encodeURIComponent(f.id)}`;
  const img=encodeURI(f.image||NO_IMAGE);
  const priceText=money(f.minPrice);
  const priceLabel=one||f.minPrice===f.maxPrice?t('unitPrice'):t('fromPrice');
  const status=one?productStatus(one):(f.orderable?t('inStock'):t('outOfStock'));
  const statusClass=one?productStatusClass(one):(f.orderable?'status-available':'status-unavailable');

  const action=one&&canOrder(one)
    ?`<button class="product-add" type="button" data-add="${one.id}" aria-label="${escapeHtml(t('addToCart'))}" title="${escapeHtml(t('addToCart'))}">+</button>`
    :`<a class="product-add product-choose" href="${href}" aria-label="${escapeHtml(t('choose'))}" title="${escapeHtml(t('choose'))}">›</a>`;

  return `<article class="product-card">
    <a class="product-image" href="${href}" aria-label="${escapeHtml(f.name)}"><img src="${img}" alt="${escapeHtml(f.name)}" loading="lazy" onerror="this.onerror=null;this.src='/assets/no-image.svg'"></a>
    <div class="product-body">
      <span class="product-code">${one?escapeHtml(one.code):`${f.variants.length} ${escapeHtml(t('variants'))}`}</span>
      <a href="${href}" class="product-name">${escapeHtml(f.name)}</a>
      <div class="product-foot"><div><span class="price-label">${escapeHtml(priceLabel)}</span><span class="product-price">${escapeHtml(priceText)}${one?` <small>/ ${language==='ar'?'للوحدة':'unité'}</small>`:''}</span></div>${action}</div>
      <div class="card-bottom"><span class="status-pill ${statusClass}">${escapeHtml(status)}</span><span class="min-note">${one?`${escapeHtml(t('minimum'))} ${minimumFor(one)}`:`${f.variants.length} ${escapeHtml(t('variants'))}`}</span></div>
    </div>
  </article>`;
}

function filteredFamilies(){
  let list=liveFamilies().filter(f=>selectedCategory==='all'||f.categoryId===selectedCategory);
  const q=normalize(searchTerm);
  if(q)list=list.filter(f=>normalize(f.name).includes(q)||f.variants.some(v=>normalize(v.name).includes(q)||normalize(v.code).includes(q)||normalize(v.variantLabel).includes(q)));
  if(sortMode==='price-asc')list.sort((a,b)=>a.minPrice-b.minPrice||a.sortOrder-b.sortOrder);
  else if(sortMode==='price-desc')list.sort((a,b)=>b.maxPrice-a.maxPrice||a.sortOrder-b.sortOrder);
  else list.sort((a,b)=>a.sortOrder-b.sortOrder);
  return list;
}

function normalize(s){return String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();}

function renderProducts(){
  const grid=$('#productGrid'); if(!grid)return;
  const list=filteredFamilies(); const totalPages=Math.max(1,Math.ceil(list.length/PAGE_SIZE)); page=Math.min(page,totalPages);
  const start=(page-1)*PAGE_SIZE; const slice=list.slice(start,start+PAGE_SIZE);
  grid.innerHTML=slice.map(familyCard).join('');
  const none=!liveFamilies().length; const empty=$('#emptyProducts');
  for(const sel of ['.catalog-toolbar','#categories','#productTotal']){const el=$(sel); if(el)el.hidden=none;}
  if(none){const phoneDigits=String(site.whatsappNumber||site.phone||'').replace(/\D/g,'');const phoneLink=normalizedPhoneLink();empty.innerHTML=`<div class="empty-mark"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="7" y="9" width="40" height="17" rx="6" fill="#f47d20"/><path d="M47 17.5h7a2 2 0 0 1 2 2V33a2 2 0 0 1-2 2H34v6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="29" y="41" width="10" height="17" rx="4" fill="currentColor"/></svg></div><h3>${escapeHtml(t('soonTitle'))}</h3><p>${escapeHtml(t('soonText'))}</p><div class="empty-actions"><a class="button button-primary" href="https://wa.me/${phoneDigits}" target="_blank" rel="noopener">WhatsApp</a><a class="button button-ghost" href="tel:${escapeHtml(phoneLink)}">${escapeHtml(site.phone||'')}</a></div>`;}
  $('#emptyProducts').hidden=!!list.length; $('#pagination').hidden=list.length<=PAGE_SIZE;
  $('#productTotal').textContent=`${list.length} ${language==='ar'?'منتج':'produits'}`;
  $('#pagination').innerHTML=list.length>PAGE_SIZE?[
    `<button class="page-button" data-page="${page-1}" ${page===1?'disabled':''}>‹</button>`,
    ...Array.from({length:totalPages},(_,i)=>`<button class="page-button ${page===i+1?'active':''}" data-page="${i+1}" aria-current="${page===i+1?'page':'false'}">${i+1}</button>`),
    `<button class="page-button" data-page="${page+1}" ${page===totalPages?'disabled':''}>›</button>`
  ].join(''):'';
  const filter=$('#categoryFilter'); if(filter)filter.value=selectedCategory;
  const sort=$('#sortSelect'); if(sort)sort.value=sortMode;
}

function renderHome(){
  $('#app').innerHTML=originalHomeMarkup;
  applyLanguage();
  $('#currentYear').textContent=new Date().getFullYear();
  renderCategories();
  const search=$('#productSearch'); if(search)search.value=searchTerm;
  renderProducts(); updateCartCount();
}

function renderBreadcrumb(f){const cat=catalogue.categories.find(c=>c.id===f.categoryId);return `<div class="breadcrumbs"><a href="#home">${escapeHtml(t('home'))}</a><span>›</span><a href="#products">${escapeHtml(t('allProducts'))}</a><span>›</span><a href="#category/${encodeURIComponent(f.categoryId)}">${escapeHtml(categoryName(cat||{name:f.categoryId,nameAr:f.categoryId}))}</a><span>›</span><strong>${escapeHtml(f.name)}</strong></div>`;}

function variantRow(v,cart,highlight){
  const existing=Number(cart[v.id]||0), ok=canOrder(v), min=minimumFor(v), label=variantLabel(v);
  const own=v.image?encodeURI(v.image):''; const img=own||getImage(v);
  const qty=ok?`<div class="quantity-control mini"><button type="button" data-vq="minus" aria-label="-">−</button><input type="number" inputmode="numeric" min="0" step="1" value="0" data-vqty="${v.id}" aria-label="${escapeHtml(t('quantityCol')+' '+label)}"><button type="button" data-vq="plus" aria-label="+">+</button></div>`:`<span class="muted">${escapeHtml(t('outOfStock'))}</span>`;

  return `<div class="variant-row ${ok?'':'is-off'} ${highlight===v.id?'is-highlight':''}" data-variant="${v.id}" data-avail="${v.availability}" data-min="${existing>0?1:min}" data-minfull="${min}" data-max="${v.stockQty}" data-existing="${existing}" data-price="${v.priceDzd}" data-search="${escapeHtml(normalize(label+' '+v.name+' '+v.code))}">
    <button type="button" class="variant-thumb" data-variant-image="${own}" aria-label="${escapeHtml(label)}"><img src="${img}" alt="" loading="lazy" onerror="this.onerror=null;this.src='/assets/no-image.svg'"></button>
    <div class="variant-name"><strong>${escapeHtml(label)}</strong><small>${escapeHtml(v.code)} · ${escapeHtml(t('minimum'))} ${min}</small>${existing?`<em class="in-cart">${escapeHtml(t('inCart'))} : ${existing}</em>`:''}</div>
    <div class="variant-price"><b>${escapeHtml(money(v.priceDzd))}</b><small>/ ${language==='ar'?'للوحدة':'unité'}</small></div>
    <div class="variant-status"><span class="status-pill ${productStatusClass(v)}">${escapeHtml(productStatus(v))}</span></div>
    <div class="variant-qty">${qty}</div>
    <div class="variant-total" data-vtotal>—</div>
    <div class="variant-error" role="alert" hidden></div>
  </div>`;
}

function renderFamily(id,highlight){
  const f=liveFamilies().find(x=>x.id===id); if(!f){renderNotFound();return;}
  const related=liveFamilies().filter(x=>x.categoryId===f.categoryId&&x.id!==f.id).slice(0,4);
  const cart=getCart(); const first=f.variants.find(v=>v.id===highlight)||f.variants.find(v=>v.image)||f.variants[0];
  const img=highlight&&first.image?encodeURI(first.image):encodeURI(f.image||first.image||NO_IMAGE);

  $('#app').innerHTML=`<section class="page-shell"><div class="container">${renderBreadcrumb(f)}<div class="detail-layout family-layout" data-family="${escapeHtml(f.id)}">
    <div class="detail-image-wrap" id="familyImageWrap" data-zoom="${img}"><img id="familyImage" src="${img}" alt="${escapeHtml(f.name)}" onerror="this.onerror=null;this.src='/assets/no-image.svg'"><span class="zoom-hint">${escapeHtml(t('zoomImage'))}</span></div>
    <div class="detail-info"><span class="detail-code">${f.variants.length} ${escapeHtml(t('variants'))}</span><h1>${escapeHtml(f.name)}</h1><p class="family-help">${escapeHtml(t('chooseHelp'))}</p>
      ${f.variants.length>8?`<input class="variant-filter" id="variantFilter" type="search" autocomplete="off" placeholder="${escapeHtml(t('filterVariants'))}">`:''}
      <div class="variant-table" id="variantTable" role="table">
        <div class="variant-head"><span></span><span>${escapeHtml(t('referenceCol'))}</span><span>${escapeHtml(t('unitPrice'))}</span><span>${escapeHtml(t('availabilityCol'))}</span><span>${escapeHtml(t('quantityCol'))}</span><span>${escapeHtml(t('lineTotalCol'))}</span></div>
        ${f.variants.map(v=>variantRow(v,cart,highlight)).join('')}
      </div>
      <div class="selection-bar" id="selectionBar"><div class="selection-info"><span id="selSummary"></span><strong id="selTotal"></strong></div><button class="detail-add" type="button" id="selAdd" data-add-selection="1" disabled>${escapeHtml(t('addSelection'))}</button></div>
      <a class="detail-whatsapp" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(f.name+' — '+location.href)}">↗ ${escapeHtml(t('shareWhatsApp'))}</a>
    </div></div>${related.length?`<div class="related-section"><h2>${escapeHtml(t('similarProducts'))}</h2><div class="product-grid">${related.map(familyCard).join('')}</div></div>`:''}</div></section>`;

  updateSelection();
  if(highlight)setTimeout(()=>document.querySelector('.variant-row.is-highlight')?.scrollIntoView({block:'center',behavior:'smooth'}),60);
}

function validateRow(row){
  const input=row.querySelector('[data-vqty]'); const err=row.querySelector('.variant-error'); if(!input)return {q:0,msg:''};
  const q=Number(input.value||0), min=Number(row.dataset.min), existing=Number(row.dataset.existing), max=Number(row.dataset.max);
  let msg='';
  if(q>0){ if(!Number.isInteger(q)||q<min)msg=`${t('minimumError')} ${min}.`; else if(existing+q>max)msg=t('stockError'); }
  err.textContent=msg; err.hidden=!msg; row.classList.toggle('has-error',!!msg);
  return {q,msg};
}

function updateRow(row){
  const {q,msg}=validateRow(row);
  row.querySelector('[data-vtotal]').textContent=q>0&&!msg?money(Number(row.dataset.price)*q):'—';
  row.classList.toggle('is-selected',q>0&&!msg);
  updateSelection();
}

function stepRow(row,dir){
  const input=row.querySelector('[data-vqty]'); if(!input)return;
  const cur=Number(input.value)||0, min=Number(row.dataset.min), max=Number(row.dataset.max)-Number(row.dataset.existing);
  let next=dir>0?(cur===0?min:cur+1):(cur<=min?0:cur-1);
  if(next>max){toast(t('stockError'));next=cur;}
  input.value=next; updateRow(row);
}

function updateSelection(){
  const bar=$('#selectionBar'); if(!bar)return;
  let refs=0,units=0,total=0,invalid=false;
  $$('.variant-row').forEach(row=>{const input=row.querySelector('[data-vqty]');if(!input)return;const q=Number(input.value||0);if(q<=0)return;if(row.classList.contains('has-error')){invalid=true;return;}refs++;units+=q;total+=q*Number(row.dataset.price);});
  $('#selSummary').textContent=refs?(language==='ar'?`${refs} خيار · ${units} وحدة`:`${refs} référence${refs>1?'s':''} · ${units} unités`):t('selectAtLeastOne');
  $('#selTotal').textContent=refs?`${t('totalLabel')} : ${money(total)}`:'';
  $('#selAdd').disabled=!refs||invalid;
  bar.classList.toggle('has-selection',refs>0);
}

function addSelection(){
  const lines=[]; let bad=false;
  $$('.variant-row').forEach(row=>{const input=row.querySelector('[data-vqty]');if(!input)return;const q=Number(input.value||0);if(q<=0)return;const {msg}=validateRow(row);if(msg){bad=true;return;}lines.push({id:row.dataset.variant,q});});
  if(bad){toast(t('fixQuantities'));return;}
  if(!lines.length){toast(t('selectAtLeastOne'));return;}
  const cart=getCart();
  for(const l of lines){
    const p=catalogue.products.find(x=>x.id===l.id); if(!p||!canOrder(p)){toast(t('notOrderable'));return;}
    const existing=Number(cart[l.id]||0);
    if(!Number.isInteger(l.q)||l.q<1||existing+l.q<minimumFor(p)){toast(`${t('minimumError')} ${minimumFor(p)}.`);return;}
    if(existing+l.q>p.stockQty){toast(t('stockError'));return;}
  }
  lines.forEach(l=>{cart[l.id]=Number(cart[l.id]||0)+l.q;}); saveCart(cart);
  showQuick(lines.map(l=>({p:catalogue.products.find(x=>x.id===l.id),quantity:l.q})));
  const fam=document.querySelector('[data-family]')?.dataset.family; if(fam)renderFamily(fam);
}

function renderNotFound(){ $('#app').innerHTML=`<section class="page-shell"><div class="container"><div class="panel empty-cart"><div class="empty-mark">⌕</div><h2>${escapeHtml(t('notFound'))}</h2><a class="button button-primary" href="#products">${escapeHtml(t('backToProducts'))}</a></div></div></section>`; }

function renderSummary(lines){
  const subtotal=lines.reduce((sum,x)=>sum+x.product.priceDzd*x.quantity,0);
  return `<div class="panel"><h2>${escapeHtml(t('orderSummary'))}</h2>${lines.map(x=>`<div class="summary-row"><span>${escapeHtml(x.product.name)}<small class="summary-unit">${escapeHtml(money(x.product.priceDzd))} × ${x.quantity}</small></span><strong>${escapeHtml(money(x.product.priceDzd*x.quantity))}</strong></div>`).join('')}<div class="summary-row"><span>${escapeHtml(t('subtotal'))}</span><strong>${escapeHtml(money(subtotal))}</strong></div><div class="summary-row"><span>${escapeHtml(t('delivery'))}</span><strong>${escapeHtml(t('free'))}</strong></div><div class="summary-row summary-total"><span>${escapeHtml(t('total'))}</span><strong>${escapeHtml(money(subtotal))}</strong></div><p class="summary-note">${escapeHtml(t('cashOnDelivery'))}. ${escapeHtml(t('freeDelivery'))}.</p></div>`;
}

function renderCart(){
  const lines=cartItems();
  if(!lines.length){$('#app').innerHTML=`<section class="page-shell"><div class="container"><div class="panel empty-cart"><div class="empty-mark">🛒</div><h2>${escapeHtml(t('emptyCartTitle'))}</h2><p>${escapeHtml(t('emptyCartBody'))}</p><a class="button button-primary" href="#products">${escapeHtml(t('continueShopping'))}</a></div></div></section>`;return;}
  const subtotal=lines.reduce((s,x)=>s+x.product.priceDzd*x.quantity,0);
  $('#app').innerHTML=`<section class="page-shell"><div class="container"><div class="section-heading"><div><span class="section-kicker">${escapeHtml(t('cart'))}</span><h2>${escapeHtml(t('cartTitle'))}</h2></div><span class="product-total">${lines.length} ${escapeHtml(t('cartCountLabel'))}</span></div><div class="cart-layout"><div class="panel"><div class="cart-list">${lines.map(({product:p,quantity:q})=>`<div class="cart-line"><img src="${getImage(p)}" alt="${escapeHtml(p.name)}"><div><h3>${escapeHtml(p.name)}</h3><small>${escapeHtml(p.code)} · ${escapeHtml(money(p.priceDzd))} / ${language==='ar'?'للوحدة':'unité'}</small><div class="cart-line-actions"><div class="quantity-control"><button data-cart-delta="${p.id}" data-delta="-1" type="button">−</button><input type="number" min="${minimumFor(p)}" max="${p.stockQty}" value="${q}" data-cart-quantity="${p.id}"><button data-cart-delta="${p.id}" data-delta="1" type="button">+</button></div><button class="remove-button" type="button" data-remove="${p.id}">× ${language==='ar'?'حذف':'Retirer'}</button></div></div><strong class="cart-line-total">${escapeHtml(money(p.priceDzd*q))}</strong></div>`).join('')}</div><button class="secondary-button" data-clear-cart="1" type="button">${escapeHtml(t('clearCart'))}</button><a class="text-link" href="#products" style="margin-top:16px">← ${escapeHtml(t('continueShopping'))}</a></div><div>${renderSummary(lines)}<button class="full-button" type="button" data-go-checkout="1">${escapeHtml(t('checkout'))}</button></div></div></div></section>`;
}

async function loadCommunesForWilaya(code, select){
  if(!select)return;
  if(!code){select.innerHTML=`<option value="">${escapeHtml(t('chooseWilayaFirst'))}</option>`;select.disabled=true;return;}
  select.innerHTML=`<option value="">${escapeHtml(t('loadingCommunes'))}</option>`;select.disabled=true;
  try{
    if(!communesAll){
      const response=await fetch(COMMUNES_URL);
      if(!response.ok)throw new Error('communes.json HTTP '+response.status);
      communesAll=(await response.json()).communes;
    }
    const rows=communesAll[code]||[];
    if(!rows.length)throw new Error('No municipality rows for '+code);
    select.innerHTML=`<option value="">${escapeHtml(t('selectCommune'))}</option>`+rows.map(r=>`<option value="${escapeHtml(r.c)}" data-fr="${escapeHtml(r.fr)}" data-ar="${escapeHtml(r.ar)}">${escapeHtml(language==='ar'?r.ar:r.fr)}</option>`).join('');
    select.disabled=false;
  }catch(err){console.error(err);select.innerHTML=`<option value="">${escapeHtml(t('communeLoadError'))}</option>`;select.disabled=true;}
}

function renderCheckout(){
  const lines=cartItems();
  if(!lines.length){renderCart();return;}
  const invalid=lines.filter(x=>!canOrder(x.product)||x.quantity<minimumFor(x.product)||x.quantity>x.product.stockQty);
  const ready=!invalid.length;
  $('#app').innerHTML=`<section class="page-shell"><div class="container"><div class="section-heading"><div><span class="section-kicker">${escapeHtml(t('cart'))}</span><h2>${escapeHtml(t('checkoutTitle'))}</h2></div></div><div class="checkout-layout"><div class="panel"><form id="checkoutForm" novalidate><div class="checkout-form"><div class="form-field full"><label for="customerName">${escapeHtml(t('customerName'))} *</label><input id="customerName" name="customerName" autocomplete="name" required></div><div class="form-field"><label for="customerPhone">${escapeHtml(t('phone'))} *</label><input id="customerPhone" name="phone" type="tel" autocomplete="tel" required></div><div class="form-field"><label for="customerEmail">${escapeHtml(t('emailOptional'))}</label><input id="customerEmail" name="email" type="email" autocomplete="email"></div><div class="form-field"><label for="wilayaSelect">${escapeHtml(t('wilaya'))} *</label><select id="wilayaSelect" name="wilaya" required><option value="">${escapeHtml(t('selectWilaya'))}</option>${wilayas.map(w=>`<option value="${w.code}">${escapeHtml(language==='ar'?w.nameAr:w.nameFr)} (${w.code})</option>`).join('')}</select></div><div class="form-field"><label for="communeSelect">${escapeHtml(t('commune'))} *</label><select id="communeSelect" name="commune" disabled required><option value="">${escapeHtml(t('chooseWilayaFirst'))}</option></select></div><div class="form-field full"><label for="customerAddress">${escapeHtml(t('address'))} *</label><input id="customerAddress" name="address" autocomplete="street-address" required></div><div class="form-field full"><label for="customerNotes">${escapeHtml(t('notes'))}</label><textarea id="customerNotes" name="notes"></textarea></div></div><div class="checkout-actions"><button class="full-button" type="button" data-order-method="whatsapp" ${ready?'':'disabled'}>${escapeHtml(t('sendWhatsApp'))}</button><button class="secondary-button" type="button" data-order-method="email" ${ready?'':'disabled'}>${escapeHtml(t('prepareEmail'))}</button><button class="cancel-order-button" type="button" data-cancel-checkout="1">${escapeHtml(t('cancelOrder'))}</button></div><p class="form-help">${escapeHtml(t('notSent'))}</p><div class="order-result" id="orderResult" hidden></div></form></div><div>${renderSummary(lines)}${ready?'':`<p class="summary-note">${escapeHtml(t('notOrderable'))}</p>`}</div></div></div></section>`;
}

function renderRoute(){
  const hash=decodeURIComponent(location.hash.slice(1)||'home');
  lastRoute=hash;
  if(hash.startsWith('family/')){renderFamily(hash.slice(7));return;}
  if(hash.startsWith('product/')){const p=visibleProducts().find(x=>x.id===hash.slice(8));if(!p){renderNotFound();return;}renderFamily(familyIdOf(p),p.id);return;}
  if(hash==='cart'){renderCart();return;}
  if(hash==='checkout'){renderCheckout();return;}
  if(hash.startsWith('category/')){selectedCategory=hash.slice(9)||'all';page=1;searchTerm='';renderHome();setTimeout(()=>$('#products')?.scrollIntoView({behavior:'smooth'}),30);return;}
  renderHome();
  const target=['home','products','categories','contact'].includes(hash)?hash:'home';
  if(target!=='home')setTimeout(()=>document.getElementById(target)?.scrollIntoView({behavior:'smooth'}),20);
}

function snapshotCheckout(){const f=$('#checkoutForm');if(!f)return null;const g=id=>f.querySelector(id)?.value||'';return {name:g('#customerName'),phone:g('#customerPhone'),email:g('#customerEmail'),wilaya:g('#wilayaSelect'),commune:g('#communeSelect'),address:g('#customerAddress'),notes:g('#customerNotes')};}

async function restoreCheckout(v){if(!v||!$('#checkoutForm'))return;const set=(id,val)=>{const el=$(id);if(el)el.value=val;};set('#customerName',v.name);set('#customerPhone',v.phone);set('#customerEmail',v.email);set('#customerAddress',v.address);set('#customerNotes',v.notes);if(v.wilaya){set('#wilayaSelect',v.wilaya);await loadCommunesForWilaya(v.wilaya,$('#communeSelect'));set('#communeSelect',v.commune);}}

function openBackdrop(){ $('#modalBackdrop').hidden=false; }
function closeQuick(){ $('#quickModal').hidden=true;$('#modalBackdrop').hidden=true; }

function showQuick(lines){
  const total=lines.reduce((sum,l)=>sum+l.p.priceDzd*l.quantity,0);
  $('#quickContent').innerHTML=`<div class="quick-body"><h3 id="quickTitle">${escapeHtml(t('addedToCart'))}</h3><div class="quick-lines">${lines.map(l=>`<div class="quick-line"><img src="${getImage(l.p)}" alt="" onerror="this.onerror=null;this.src='/assets/no-image.svg'"><div><strong>${escapeHtml(l.p.name)}</strong><span>${escapeHtml(l.quantity+' '+t('units'))} × ${escapeHtml(money(l.p.priceDzd))}</span></div><b>${escapeHtml(money(l.p.priceDzd*l.quantity))}</b></div>`).join('')}</div>${lines.length>1?`<div class="quick-total">${escapeHtml(t('totalLabel'))} : <strong>${escapeHtml(money(total))}</strong></div>`:''}<div class="quick-modal-actions"><a href="#cart" id="quickGoCart">${escapeHtml(t('cart'))}</a><button type="button" class="secondary" id="quickContinue">${escapeHtml(t('continueShopping'))}</button></div></div>`;
  $('#quickModal').hidden=false;openBackdrop();
}

function addProduct(id,requested){
  const p=catalogue.products.find(x=>x.id===id);if(!p)return;
  if(!canOrder(p)){toast(p.stockQty==null?t('stockMissing'):t('notOrderable'));return;}
  const min=minimumFor(p);const cart=getCart();const existing=Number(cart[id]||0);const q=Number(requested??min);if(!Number.isInteger(q)||q<1||existing+q<min){toast(`${t('minimumError')} ${min}.`);return;}
  const next=existing+q;if(next>p.stockQty){toast(t('stockError'));return;}
  cart[id]=next;saveCart(cart);showQuick([{p,quantity:q}]);
}

function updateCartQuantity(id,newQuantity,partial=false){
  const p=catalogue.products.find(x=>x.id===id);if(!p||!canOrder(p)){toast(t('notOrderable'));if(partial){const input=$(`[data-cart-quantity=\"${id}\"]`);if(input)input.value=getCart()[id]||minimumFor(p||{});}else renderCart();return;}
  const q=Number(newQuantity),min=minimumFor(p);
  if(!Number.isInteger(q)||q<min){toast(`${t('minimumError')} ${min}.`);if(partial){const input=$(`[data-cart-quantity=\"${id}\"]`);if(input)input.value=getCart()[id]??min;}else renderCart();return;}
  if(q>p.stockQty){toast(t('stockError'));if(partial){const input=$(`[data-cart-quantity=\"${id}\"]`);if(input)input.value=getCart()[id]??min;}else renderCart();return;}
  const cart=getCart();cart[id]=q;saveCart(cart);
  if(partial){
    const input=$(`[data-cart-quantity=\"${id}\"]`);const line=input?.closest('.cart-line');
    const lineTotal=line?.querySelector('.cart-line-total');if(lineTotal)lineTotal.textContent=money(p.priceDzd*q);
    const summaryColumn=$('.cart-layout > div:last-child');if(summaryColumn)summaryColumn.innerHTML=`${renderSummary(cartItems())}<button class=\"full-button\" type=\"button\" data-go-checkout=\"1\">${escapeHtml(t('checkout'))}</button>`;
  }else renderCart();
}

function newOrderRef(){const d=new Date();const pad=n=>String(n).padStart(2,'0');return `LGUP-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;}

function selectedCommune(form){const o=form.querySelector('#communeSelect')?.selectedOptions?.[0];return o?{fr:o.dataset.fr||'',ar:o.dataset.ar||''}:{fr:'',ar:''};}

function orderText(form,lines,ref){
  const data=new FormData(form);const w=wilayas.find(x=>x.code===data.get('wilaya'));
  const items=lines.map(x=>`- ${x.product.name} (${x.product.code}) : ${money(x.product.priceDzd)} × ${x.quantity} = ${money(x.product.priceDzd*x.quantity)}`).join('\n');
  const total=lines.reduce((s,x)=>s+x.product.priceDzd*x.quantity,0);
  const cm=selectedCommune(form);return `${site.storeName}\nCommande à confirmer\nRéf : ${ref}\n\nNom : ${data.get('customerName')}\nTéléphone : ${data.get('phone')}\nE-mail : ${data.get('email')||'—'}\nWilaya : ${language==='ar'?w?.nameAr:w?.nameFr}\nCommune : ${language==='ar'?cm.ar:cm.fr}\nAdresse : ${data.get('address')}\n\nProduits :\n${items}\n\nTotal : ${money(total)}\nLivraison : GRATUITE\nPaiement : ${language==='ar'?'الدفع عند الاستلام':'Paiement à la livraison'}\nNotes : ${data.get('notes')||'—'}\n\n${language==='ar'?'الطلب غير مؤكد بعد، يرجى التواصل لتأكيده.':'Cette demande n’est pas confirmée. Merci de nous contacter pour confirmation.'}`;
}

function submitOrder(method){
  const form=$('#checkoutForm');if(!form)return;
  if(!form.reportValidity()){toast(t('requiredError'));return;}
  const lines=cartItems();if(!lines.length||lines.some(x=>!canOrder(x.product)||x.quantity<minimumFor(x.product)||x.quantity>x.product.stockQty)){toast(t('notOrderable'));return;}
  const phoneRaw=String(new FormData(form).get('phone')||'').replace(/[\s.\-()]/g,'');if(!/^(\+213|00213|0)\d{8,9}$/.test(phoneRaw)){toast(t('phoneError'));$('#customerPhone')?.focus();return;}
  const ref=newOrderRef();const text=orderText(form,lines,ref);const result=$('#orderResult');result.hidden=false;result.innerHTML=`<strong>${escapeHtml(t('orderPrepared'))}</strong><br>${escapeHtml(t('orderRef'))} : ${escapeHtml(ref)}<br>${escapeHtml(t('notSent'))}`;
  if(method==='whatsapp'){
    const url=`https://wa.me/${String(site.whatsappNumber||site.phone||'').replace(/\D/g,'')}?text=${encodeURIComponent(text)}`;const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';document.body.appendChild(link);link.click();link.remove();
  }else{
    const subject=encodeURIComponent('Commande — '+site.storeName);const body=encodeURIComponent(text);window.location.href=`mailto:${site.email||''}?subject=${subject}&body=${body}`;
  }
}

async function downloadWatermarkedImage(){
  const image=$('#zoomImage');
  const button=$('#downloadZoomImage');
  if(!image||!image.complete||!image.naturalWidth||!image.naturalHeight){toast(t('downloadError'));return;}
  const storeName=String(site.storeName||SITE_CONFIG.storeName||'').trim();
  if(!storeName){toast(t('downloadError'));return;}
  if(button)button.disabled=true;
  try{
    const width=image.naturalWidth,height=image.naturalHeight;
    const canvas=document.createElement('canvas');
    canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d');
    if(!ctx)throw new Error('Canvas is not available');
    // Elegant text-only paint watermark
const watermarkName = String(
  site.storeName || SITE_CONFIG.storeName || ''
).trim();

if (watermarkName) {
  ctx.save();

  let fontSize = Math.max(16, Math.min(42, width * 0.034));
  const brush = '🖌️';

  const margin = width * 0.025;
  const paddingX = fontSize * 0.75;
  const paddingY = fontSize * 0.55;
  const gap = fontSize * 0.38;

  // Decorative typography
  const setFonts = () => {
    ctx.font = `italic bold ${fontSize}px Georgia, "Times New Roman", serif`;
  };

  setFonts();

  const iconFont = ` ${Math.round(fontSize * 0.95)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
  ctx.font = iconFont;
  const iconWidth = ctx.measureText(brush).width;

  setFonts();
  const textWidth = ctx.measureText(watermarkName).width;

  const totalWidth =
    paddingX * 2 + iconWidth * 2 + gap * 2 + textWidth;

  const scale = Math.min(1, (width * 0.90) / totalWidth);
  fontSize *= scale;

  setFonts();

  ctx.font = iconFont.replace(
    /\d+px/,
    `${Math.round(fontSize * 0.95)}px`
  );

  const finalIconWidth = ctx.measureText(brush).width;

  setFonts();
  const finalTextWidth = ctx.measureText(watermarkName).width;

  const badgeWidth =
    paddingX * 2 + finalIconWidth * 2 + gap * 2 + finalTextWidth;

  const badgeHeight = fontSize + paddingY * 2;

  // Bottom-right placement
  const x = width - badgeWidth - margin;
  const y = height - badgeHeight - margin;
  const radius = badgeHeight / 2;

  // Premium navy background
  ctx.beginPath();
  ctx.roundRect(x, y, badgeWidth, badgeHeight, radius);

  const gradient = ctx.createLinearGradient(x, y, x + badgeWidth, y);
  gradient.addColorStop(0, 'rgba(15, 35, 61, 0.88)');
  gradient.addColorStop(0.5, 'rgba(20, 45, 76, 0.94)');
  gradient.addColorStop(1, 'rgba(15, 35, 61, 0.88)');

  ctx.fillStyle = gradient;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.30)';
  ctx.shadowBlur = fontSize * 0.4;
  ctx.shadowOffsetY = 2;
  ctx.fill();

  // Orange and gold border
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.lineWidth = Math.max(1, fontSize * 0.045);
  ctx.strokeStyle = '#f4a340';
  ctx.stroke();

  const centerY = y + badgeHeight / 2;

  // Paintbrush before the store name
  ctx.font = iconFont.replace(
    /\d+px/,
    `${Math.round(fontSize * 0.95)}px`
  );
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(brush, x + paddingX, centerY);

  // Decorative store name
  const textX = x + paddingX + finalIconWidth + gap;

  setFonts();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff1d2';
  ctx.shadowColor = 'rgba(244, 125, 32, 0.45)';
  ctx.shadowBlur = fontSize * 0.18;

  ctx.direction = /[\u0590-\u08FF]/.test(watermarkName)
    ? 'rtl'
    : 'ltr';

  ctx.fillText(
    watermarkName,
    textX,
    centerY,
    finalTextWidth
  );

  // Paintbrush after the store name
  ctx.shadowBlur = 0;
  ctx.font = iconFont.replace(
    /\d+px/,
    `${Math.round(fontSize * 0.95)}px`
  );

  ctx.fillText(
    brush,
    textX + finalTextWidth + gap,
    centerY
  );

  ctx.restore();
}

    const pathname=new URL(image.currentSrc||image.src,location.href).pathname.toLowerCase();
    const preferredType=pathname.endsWith('.png')||pathname.endsWith('.svg')?'image/png':pathname.endsWith('.webp')?'image/webp':'image/jpeg';
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(result=>result?resolve(result):reject(new Error('Could not create image file')),preferredType,.93));
    const extension=blob.type==='image/webp'?'webp':blob.type==='image/png'?'png':'jpg';
    const blobUrl=URL.createObjectURL(blob);
    const link=document.createElement('a');
    link.href=blobUrl;
    const safeStoreName=storeName.replace(/[\\/:*?"<>|\u0000-\u001F]+/g,'-').trim().replace(/\s+/g,'-').slice(0,80)||'store';
    link.download=`${safeStoreName}-watermarked.${extension}`;
    document.body.appendChild(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(blobUrl),1500);
  }catch(error){
    console.error('Watermarked image download failed:',error);
    toast(t('downloadError'));
  }finally{
    if(button)button.disabled=false;
  }
}

function toggleDrawer(open){const drawer=$('#mobileDrawer'),backdrop=$('#mobileBackdrop');drawer.classList.toggle('open',open);backdrop.classList.toggle('open',open);drawer.setAttribute('aria-hidden',String(!open));}

document.addEventListener('click',event=>{
  const target=event.target;
  if(target.closest('#downloadZoomImage')){downloadWatermarkedImage();return;}
  const add=target.closest('[data-add]');if(add){addProduct(add.dataset.add);return;}
  if(target.closest('[data-add-selection]')){addSelection();return;}
  const vq=target.closest('[data-vq]');if(vq){stepRow(vq.closest('.variant-row'),vq.dataset.vq==='plus'?1:-1);return;}
  const vimg=target.closest('[data-variant-image]');if(vimg){const src=vimg.dataset.variantImage;const im=$('#familyImage');if(im&&src){im.src=src;$('#familyImageWrap').dataset.zoom=src;}$$('.variant-row.is-highlight').forEach(r=>r.classList.remove('is-highlight'));vimg.closest('.variant-row').classList.add('is-highlight');return;}
  const pageButton=target.closest('[data-page]');if(pageButton){page=Number(pageButton.dataset.page);renderProducts();return;}
  const cartDelta=target.closest('[data-cart-delta]');if(cartDelta){const id=cartDelta.dataset.cartDelta;const input=$(`[data-cart-quantity="${id}"]`);if(input)updateCartQuantity(id,Number(input.value)+Number(cartDelta.dataset.delta));return;}
  const remove=target.closest('[data-remove]');if(remove){const cart=getCart();delete cart[remove.dataset.remove];saveCart(cart);renderCart();return;}
  if(target.closest('[data-clear-cart]')){saveCart({});renderCart();return;}
  if(target.closest('[data-go-checkout]')){const bad=cartItems().some(x=>x.quantity<minimumFor(x.product)||x.quantity>x.product.stockQty);if(bad){toast(t('cartInvalid'));return;}location.hash='#checkout';return;}
  const cancelCheckout=target.closest('[data-cancel-checkout]');if(cancelCheckout){if(window.confirm(t('cancelOrderConfirm')))location.hash='#cart';return;}
  const order=target.closest('[data-order-method]');if(order){submitOrder(order.dataset.orderMethod);return;}
  const zoom=target.closest('[data-zoom]');if(zoom){$('#zoomImage').src=zoom.dataset.zoom;$('#zoomModal').hidden=false;openBackdrop();return;}
  if(target.closest('#headerCart')){location.hash='#cart';return;}
  if(target.closest('#languageToggle')||target.closest('#drawerLanguage')){const fromDrawer=!!target.closest('#drawerLanguage');const saved=snapshotCheckout();language=language==='fr'?'ar':'fr';if(fromDrawer)toggleDrawer(false);applyLanguage();renderRoute();restoreCheckout(saved);return;}
  if(target.closest('#themeToggle')||target.closest('#drawerTheme')){setTheme(theme==='light'?'dark':'light');return;}
  if(target.closest('#menuToggle')){toggleDrawer(true);return;}
  if(target.closest('#closeMenu')||target.closest('#mobileBackdrop')){toggleDrawer(false);return;}
  if(target.closest('#closeQuick')||target.closest('#quickContinue')){closeQuick();return;}
  if(target.closest('#closeZoom')){$('#zoomModal').hidden=true;$('#modalBackdrop').hidden=true;return;}
  if(target.closest('#modalBackdrop')){closeQuick();$('#zoomModal').hidden=true;return;}
  if(target.closest('#quickGoCart')){closeQuick();return;}
  const drawerLink=target.closest('#mobileDrawer a');if(drawerLink)toggleDrawer(false);
});

document.addEventListener('input',event=>{
  if(event.target.matches('[data-vqty]')){updateRow(event.target.closest('.variant-row'));return;}
  if(event.target.id==='variantFilter'){const q=normalize(event.target.value);$$('.variant-row').forEach(r=>{r.hidden=!!q&&!r.dataset.search.includes(q);});return;}
  if(event.target.id==='productSearch'){searchTerm=event.target.value;page=1;renderProducts();const input=$('#productSearch');if(input){input.focus();input.setSelectionRange(searchTerm.length,searchTerm.length);} }
});

document.addEventListener('change',async event=>{
  if(event.target.id==='categoryFilter'){selectedCategory=event.target.value;page=1;renderProducts();}
  if(event.target.id==='sortSelect'){sortMode=event.target.value;page=1;renderProducts();}
  if(event.target.id==='wilayaSelect'){await loadCommunesForWilaya(event.target.value,$('#communeSelect'));}
  if(event.target.matches('[data-cart-quantity]')){const id=event.target.dataset.cartQuantity;updateCartQuantity(id,event.target.value,true);}
});

document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeQuick();const z=$('#zoomModal');if(z)z.hidden=true;toggleDrawer(false);}});
window.addEventListener('hashchange',()=>{toggleDrawer(false);renderRoute();});

(async function init(){
  try{
    await loadData();
    applySiteConfig();
    originalHomeMarkup=$('#app').innerHTML;
    applyLanguage();setTheme('light');
    renderRoute();
    updateCartCount();
  }catch(error){
    console.error(error);
    $('#app').innerHTML='<section class="page-shell"><div class="container panel"><h1>Unable to load the catalogue</h1><p>Please verify that the site is being served from its local web server and that the data files are present.</p></div></section>';
  }
})();