/* ==========================================================================
   ملف المنطق البرمجي JavaScript لمتجر (موسيقاتي) - نسخة الطالب الموثقة
   ========================================================================== */

// ----------------------------------------------------
//  ١. قواعد البيانات الافتراضية (مصفوفات البيانات)
// ----------------------------------------------------

// مصفوفة المنتجات الأساسية للمتجر (أعواد، قيثارات، بيانو، طبول، استوديو)
const PRODUCTS = [
    {
        id: 'oud-classic',
        title: 'عود شرقي كلاسيكي فاخر',
        category: 'oud',
        categoryAr: 'العود الشرقي',
        price: 350,
        rating: 4.8,
        reviewsCount: 34,
        icon: 'fa-music',
        description: 'عود مصنوع يدويًا من خشب الزان، صوت دافئ ورنين ممتاز للمبتدئين والهواة.',
        badge: 'الأكثر طلباً'
    },
    {
        id: 'oud-pro',
        title: 'عود احترافي من خشب الجوز الممتاز',
        category: 'oud',
        categoryAr: 'العود الشرقي',
        price: 720,
        rating: 4.9,
        reviewsCount: 19,
        icon: 'fa-music',
        description: 'عود ذو مواصفات خاصة للمحترفين، أوتار أصلية وتناسق نغمي رائع.',
        badge: 'صنع يدوي'
    },
    {
        id: 'guitar-classic',
        title: 'جيتار كلاسيكي ياماها C40 الأصلي',
        category: 'guitar',
        categoryAr: 'القيثارات',
        price: 160,
        rating: 4.7,
        reviewsCount: 88,
        icon: 'fa-guitar',
        description: 'جيتار خفيف الوزن وسهل العزف، مثالي لتعلم النوتات الأساسية.',
        badge: 'خيار الطلاب'
    },
    {
        id: 'guitar-electric',
        title: 'جيتار كهربائي فندر متميز',
        category: 'guitar',
        categoryAr: 'القيثارات',
        price: 950,
        rating: 4.9,
        reviewsCount: 42,
        icon: 'fa-guitar',
        description: 'جيتار كهربائي قوي ذو نغمات حادة ومفاتيح تحكم متعددة بالصوت.',
        badge: 'شحن مجاني'
    },
    {
        id: 'piano-digital',
        title: 'بيانو رقمي رولاند ذكي مع بلوتوث',
        category: 'piano',
        categoryAr: 'البيانو والأورج',
        price: 640,
        rating: 4.8,
        reviewsCount: 29,
        icon: 'fa-keyboard',
        description: 'بيانو إلكتروني بمفاتيح تحاكي ملمس البيانو الحقيقي مع إمكانية التسجيل.',
        badge: 'تكنولوجيا حديثة'
    },
    {
        id: 'keyboard-yamaha',
        title: 'أورج كيبورد ياماها شرقي PSR',
        category: 'piano',
        categoryAr: 'البيانو والأورج',
        price: 290,
        rating: 4.6,
        reviewsCount: 56,
        icon: 'fa-keyboard',
        description: 'يحتوي على المقامات الشرقية ونظام الربع تون مع إيقاعات جاهزة للمبتدئين.',
        badge: 'نسخة شرقية'
    },
    {
        id: 'drums-electronic',
        title: 'طقم درمز إلكتروني هادئ للمنازل',
        category: 'drums',
        categoryAr: 'الطبول والإيقاع',
        price: 890,
        rating: 4.9,
        reviewsCount: 15,
        icon: 'fa-circle',
        description: 'درمز رقمي متكامل للتمرين الصامت عبر سماعات الرأس دون إزعاج الآخرين.',
        badge: 'عزف صامت'
    },
    {
        id: 'darbuka-pearl',
        title: 'دربكة مصرية مرصعة بصدف طبيعي',
        category: 'drums',
        categoryAr: 'الطبول والإيقاع',
        price: 130,
        rating: 4.8,
        reviewsCount: 37,
        icon: 'fa-drum',
        description: 'مصنوعة من الألمنيوم ومرصعة بالصدف يدوياً بنغمة إيقاعية رنانة وقوية.',
        badge: 'زخرفة يدوية'
    },
    {
        id: 'studio-card',
        title: 'كرت صوت فوكسرايت سكارلت 2i2 للتسجيل',
        category: 'studio',
        categoryAr: 'معدات استوديو',
        price: 195,
        rating: 4.8,
        reviewsCount: 112,
        icon: 'fa-sliders',
        description: 'مبدل الإشارات الصوتية لتسجيل الجيتار والمايكروفون على الحاسوب بدقة عالية.',
        badge: 'الأكثر شهرة'
    },
    {
        id: 'studio-mic',
        title: 'مايكروفون مكثف رود NT1-A الاحترافي',
        category: 'studio',
        categoryAr: 'معدات استوديو',
        price: 220,
        rating: 4.8,
        reviewsCount: 94,
        icon: 'fa-microphone',
        description: 'مايك احترافي لتسجيل الأصوات البشرية والأدوات الموسيقية بنقاء تام.',
        badge: 'حزمة كاملة'
    }
];

// مصفوفة إكسسوارات الهدايا
const GIFT_ACCESSORIES = [
    {
        id: 'gift-strings',
        title: 'طقم أوتار عود كورشير التركية الفاخرة',
        price: 25,
        rating: 4.9,
        icon: 'fa-music',
        description: 'أوتار عالية الشد توفر رنيناً شرقياً جميلاً وعمراً طويلاً.'
    },
    {
        id: 'gift-tuner',
        title: 'دوزان رقمي ذكي للعود والجيتار',
        price: 15,
        rating: 4.7,
        icon: 'fa-wave-square',
        description: 'جهاز صغير يثبت على رأس الآلة لضبط النغمات بدقة عبر شاشة مضيئة.'
    },
    {
        id: 'gift-reisha',
        title: 'علبة ريش عود فاخرة (٥ قطع ملونة)',
        price: 10,
        rating: 4.8,
        icon: 'fa-receipt',
        description: 'ريش مصنعة من مواد مرنة تحاكي ريش النسر الطبيعي لضرب الأوتار بسلاسة.'
    },
    {
        id: 'gift-stand',
        title: 'حامل جيتار خشبي يعلق على الجدار',
        price: 35,
        rating: 4.8,
        icon: 'fa-anchor',
        description: 'حامل جداري من الخشب الطبيعي المبطن لحماية الآلة من الخدوش والسقوط.'
    }
];

// مصفوفة الباقات الخاصة الموفرة
const BUNDLES = [
    {
        id: 'bundle-beginner',
        title: 'باقة العازف المبتدئ الكاملة',
        desc: 'كل ما تحتاجه لتبدأ رحلة عزف الجيتار فوراً وبأقل تكلفة.',
        price: 199,
        originalPrice: 280,
        badge: 'عرض المبتدئين',
        stockLeft: 4,
        totalStock: 20,
        items: [
            'جيتار كلاسيكي ذو نغمة دافئة',
            'حقيبة ظهر مبطنة للحماية',
            'دوزان إلكتروني شاشة ملونة',
            'مجموعة ريش عزف ملونة'
        ]
    },
    {
        id: 'bundle-studio',
        title: 'باقة تسجيل الصوت المتكاملة',
        desc: 'ابدأ برنامجك الإذاعي أو سجل نغماتك بجودة عالية جداً.',
        price: 540,
        originalPrice: 780,
        badge: 'أقوى توفير',
        stockLeft: 7,
        totalStock: 15,
        items: [
            'كرت صوت Scarlett 2i2 الاحترافي',
            'مايكروفون مكثف Rode NT1-A نقي',
            'سماعة رأس لمراقبة الصوت والميكساج',
            'حامل مايك معدني وفلتر هواء'
        ]
    }
];

// ----------------------------------------------------
//  ٢. المتغيرات العامة لحالة الموقع (Application State)
// ----------------------------------------------------
let cart = [];               // مصفوفة تخزين عناصر سلة التسوق
let activeCategory = 'all';  // الفئة النشطة حالياً في المتجر للتصفية
let couponDiscount = 0;      // نسبة الخصم المطبق (مثال: 0.2 تعني 20%)
let activeCouponCode = '';   // كود الخصم الفعال حالياً
let hasStatsAnimated = false; // التحقق مما إذا كانت الأرقام في الصفحة الرئيسية قد تحركت سابقاً

// ----------------------------------------------------
//  ٣. نظام تشغيل الصوت والبيانو التفاعلي (Web Audio API)
// ----------------------------------------------------
let audioCtx = null; // تعريف سياق الصوت للويب

// دالة لإنشاء سياق الصوت عند أول تفاعل للمستخدم (أمان المتصفحات)
function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// دالة لتوليد نغمة موسيقية إلكترونية حقيقية عبر كود برمجيات المتصفح
function playSound(noteId) {
    initAudio(); // التأكد من عمل سياق الصوت
    if (!audioCtx) return;
    
    if (audioCtx.state === 'suspended') {
        audioCtx.resume(); // استئناف الصوت إذا كان متوقفاً
    }

    const freq = noteFreqs[noteId];
    if (!freq) return;

    // ١. إنشاء مذبذب نغمي (Oscillator)
    const osc = audioCtx.createOscillator();
    // ٢. إنشاء وحدة تحكم بالصوت (Gain Node) لتعديل مستوى الصوت والصدى
    const gainNode = audioCtx.createGain();

    osc.type = 'triangle'; // نوع الموجة: موجة مثلثية تعطي صوتاً خشبياً دافئاً شبيه بالآلات النفخية
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime); // تحديد تردد النغمة (مثال: 261.63 هرتز لنغمة دو)

    // ضبط صدى وتلاشي الصوت تدريجياً (صدى الصوت كآلة حقيقية)
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime); // رفع الصوت إلى 30% عند البدء
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8); // خفض الصوت للصفر خلال 0.8 ثانية

    // ربط المكونات ببعضها
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination); // ربط الصوت بمكبرات الصوت للجهاز

    osc.start(); // تشغيل الصوت
    osc.stop(audioCtx.currentTime + 0.8); // إيقاف المذبذب بعد تلاشي الصوت

    // تفعيل الرسوم التوضيحية داخل الكانفاس بالتزامن مع النغمة
    addCanvasPulse(noteId);

    // إضافة تأثير بصري مرحلي لزر المفتاح الذي تم الضغط عليه
    const keys = document.querySelectorAll('.piano-key');
    keys.forEach(key => {
        if (key.getAttribute('data-sound') === String(noteId)) {
            key.classList.add('playing');
            setTimeout(() => key.classList.remove('playing'), 200);
        }
    });
}

// الترددات الصوتية لنغمات السلم الموسيقي الأساسي
const noteFreqs = {
    1: 261.63, // دو (Do / C4)
    2: 293.66, // ري (Re / D4)
    3: 329.63, // مي (Mi / E4)
    4: 349.23, // فا (Fa / F4)
    5: 392.00, // صول (Sol / G4)
    6: 440.00, // لا (La / A4)
    7: 493.88  // سي (Si / B4)
};

// ----------------------------------------------------
//  ٤. نظام الرسم المتحرك التفاعلي (HTML5 Canvas Drawing)
// ----------------------------------------------------
let canvas, ctx;
let canvasWidth, canvasHeight;
let ripples = []; // مصفوفة لتخزين حلقات النبضات الصوتية

function setupCanvas() {
    canvas = document.getElementById('visualizerCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    // تحديد أبعاد لوحة الرسم
    resizeCanvas();
    
    // ضبط تحديث الحجم عند تكبير أو تصغير المتصفح
    window.addEventListener('resize', resizeCanvas);

    // إضافة مستمع لحركة الماوس فوق الكانفاس لرسم أمواج تفاعلية
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mX = e.clientX - rect.left;
        const mY = e.clientY - rect.top;
        
        // رسم دوائر صغيرة متلاشية خلف المؤشر
        if (Math.random() > 0.5) {
            ripples.push({
                x: mX,
                y: mY,
                r: 2,
                maxR: 30,
                color: `hsl(${Math.random() * 360}, 70%, 60%)`,
                alpha: 1
            });
        }
    });

    // بدء حلقة رسم الرسوم المتحركة
    requestAnimationFrame(renderCanvasLoop);
}

function resizeCanvas() {
    const parentRect = canvas.parentNode.getBoundingClientRect();
    canvasWidth = parentRect.width || 400;
    canvasHeight = parentRect.height || 220;
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
}

// دالة لإضافة دائرة نبض كبيرة عند الضغط على مفتاح عزف
function addCanvasPulse(noteId) {
    const colors = {
        1: '#9c27b0', 2: '#ba68c8', 3: '#2196f3',
        4: '#00bcd4', 5: '#4caf50', 6: '#ffb300', 7: '#ff5722'
    };
    
    ripples.push({
        x: canvasWidth / 2,
        y: canvasHeight / 2,
        r: 10,
        maxR: 120,
        color: colors[noteId] || '#9c27b0',
        alpha: 1
    });
}

// الحلقة اللانهائية لتحديث ورسم العناصر داخل الكانفاس (Animation Loop)
function renderCanvasLoop() {
    // مسح الإطار السابق للرسم
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // ١. رسم خط موجي متحرك يمثل الموجة الصوتية للمتجر (Sine Wave)
    ctx.strokeStyle = 'rgba(156, 39, 176, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, canvasHeight / 2);
    
    for (let x = 0; x < canvasWidth; x += 10) {
        // حساب المعادلة الجيبية لرسم التموج
        const angle = x * 0.02 + Date.now() * 0.003;
        const y = (canvasHeight / 2) + Math.sin(angle) * 15;
        ctx.lineTo(x, y);
    }
    ctx.stroke();

    // ٢. تحديث ورسم النبضات المخزنة في المصفوفة
    for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.r += 2; // تكبير قطر الدائرة
        rip.alpha -= 0.025; // تقليل الشفافية

        // إزالة الدائرة من المصفوفة إذا تلاشت تماماً لتوفير ذاكرة المتصفح
        if (rip.alpha <= 0 || rip.r >= rip.maxR) {
            ripples.splice(i, 1);
            continue;
        }

        ctx.strokeStyle = rip.color;
        ctx.globalAlpha = rip.alpha;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.stroke();
    }
    ctx.globalAlpha = 1.0; // إعادة الشفافية الافتراضية

    // طلب الإطار التالي للرسم من المتصفح
    requestAnimationFrame(renderCanvasLoop);
}

// ----------------------------------------------------
//  ٥. نظام التنقل والتبديل بين الصفحات (SPA Routing)
// ----------------------------------------------------
function navigateTo(sectionId, event) {
    if (event) {
        event.preventDefault(); // منع المتصفح من الانتقال التلقائي للروابط لتجنب التحديث
    }

    // إخفاء كافة الأقسام بإزالة الكلاس active
    const sections = document.querySelectorAll('.site-section');
    sections.forEach(sec => sec.classList.remove('active'));

    // إظهار القسم المطلوب بإضافة الكلاس active
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // تحديث شكل الروابط الفعالة في القائمة العلوية
    const navItems = document.querySelectorAll('.nav-item, .mobile-nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
        }
    });

    // تحديث عنوان الرابط في المتصفح دون إعادة تحميل
    window.history.pushState(null, null, `#${sectionId}`);

    // التمرير إلى أعلى الصفحة بسلاسة
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // تشغيل حركات الأرقام التفاعلية عند الدخول للصفحة الرئيسية
    if (sectionId === 'home' && !hasStatsAnimated) {
        animateStatsCounters();
        hasStatsAnimated = true;
    } else if (sectionId === 'store') {
        // إعادة تهيئة الكانفاس ليتناسب مع الحجم الجديد للحاوية
        setTimeout(resizeCanvas, 100);
    }
}

// للوصول للمتجر مع تحديد فئة معينة من الصفحة الرئيسية
function navigateToStoreWithCategory(category) {
    navigateTo('store');
    setProductCategory(category);
}

// فتح وإغلاق القائمة الجانبية في شاشات الهاتف
function toggleMobileMenu() {
    const nav = document.getElementById('mobileNavbar');
    const icon = document.getElementById('menuToggleIcon');
    if (!nav) return;

    if (nav.classList.contains('active')) {
        nav.classList.remove('active');
        icon.className = 'fa-solid fa-bars';
    } else {
        nav.classList.add('active');
        icon.className = 'fa-solid fa-xmark';
    }
}

// ----------------------------------------------------
//  ٦. حركة الأرقام الديناميكية في الرئيسية (Stats Counter)
// ----------------------------------------------------
function animateStatsCounters() {
    const counters = document.querySelectorAll('.counter-number');
    
    counters.forEach(counter => {
        const targetValueStr = counter.getAttribute('data-target');
        const isDecimal = targetValueStr.includes('.');
        const targetValue = parseFloat(targetValueStr);
        let currentValue = 0;
        const animationDuration = 2000; // المدة الإجمالية للحركة بالملي ثانية
        const frameTime = 30; // زمن كل فريم
        const steps = animationDuration / frameTime;
        const increment = targetValue / steps;
        
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(timer); // إيقاف العداد عند الوصول للهدف
            }
            
            // تحويل وعرض الأرقام باللغة العربية المناسبة
            if (isDecimal) {
                counter.innerText = currentValue.toLocaleString('ar-EG', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                });
            } else {
                counter.innerText = '+' + Math.floor(currentValue).toLocaleString('ar-EG');
            }
        }, frameTime);
    });
}

// ----------------------------------------------------
//  ٧. بناء وعرض منتجات المتجر وفلترتها (Store Catalog)
// ----------------------------------------------------
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    // فلترة المنتجات حسب القسم المختار
    const filtered = PRODUCTS.filter(prod => {
        return activeCategory === 'all' || prod.category === activeCategory;
    });

    grid.innerHTML = ''; // تفريغ الشبكة لبنائها من جديد

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: span 12; text-align: center; padding: 40px;">
                <p style="color: var(--color-text-muted);">لم يتم العثور على نتائج تطابق هذا القسم.</p>
            </div>
        `;
        return;
    }

    // بناء الكروت وإضافتها للشبكة
    filtered.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-id', prod.id);

        card.innerHTML = `
            <div class="product-image-container">
                <div class="product-image-placeholder">
                    <i class="fa-solid ${prod.icon}"></i>
                </div>
                ${prod.badge ? `<span class="product-badge">${prod.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <span class="product-category">${prod.categoryAr}</span>
                <h3 class="product-title">${prod.title}</h3>
                <p class="product-description">${prod.description}</p>
                <div class="product-rating">
                    <i class="fa-solid fa-star"></i>
                    <span>${prod.rating.toLocaleString('ar-EG')} (${prod.reviewsCount.toLocaleString('ar-EG')} تقييم)</span>
                </div>
                <div class="product-footer">
                    <span class="price-current">${prod.price.toLocaleString('ar-EG')} $</span>
                    <button class="btn-add-cart" onclick="addItemToCart('${prod.id}', '${prod.title}', ${prod.price}, '${prod.icon}', false)" aria-label="أضف إلى السلة">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// تصفية المنتجات عند كتابة نص في حقل البحث
function filterProducts() {
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    const cards = document.querySelectorAll('#productsGrid .product-card');

    cards.forEach(card => {
        const prodId = card.getAttribute('data-id');
        const prod = PRODUCTS.find(p => p.id === prodId);
        if (!prod) return;

        // التحقق من مطابقة النص مع العنوان أو الوصف أو القسم
        const matches = prod.title.toLowerCase().includes(query) || 
                        prod.description.toLowerCase().includes(query) || 
                        prod.categoryAr.toLowerCase().includes(query);

        if (matches) {
            card.style.display = 'flex'; // إظهار
        } else {
            card.style.display = 'none';  // إخفاء
        }
    });
}

// تغيير القسم النشط وإعادة الفلترة
function setProductCategory(category) {
    activeCategory = category;
    
    // تفعيل الكلاس النشط للزر المختار
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });

    renderProducts();
    filterProducts();
}

// ----------------------------------------------------
//  ٨. بناء وعرض الهدايا والإكسسوارات (Gifts Page)
// ----------------------------------------------------
function renderGiftsPage() {
    const grid = document.getElementById('accessoriesGrid');
    if (!grid) return;

    grid.innerHTML = '';
    GIFT_ACCESSORIES.forEach(item => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        card.innerHTML = `
            <div class="product-image-container">
                <div class="product-image-placeholder">
                    <i class="fa-solid ${item.icon}"></i>
                </div>
                <span class="product-badge" style="background-color: var(--color-gold); color: black;">إكسسوار هدية</span>
            </div>
            <div class="product-info">
                <span class="product-category" style="color: var(--color-gold);">إكسسوارات</span>
                <h3 class="product-title">${item.title}</h3>
                <p class="product-description">${item.description}</p>
                <div class="product-rating">
                    <i class="fa-solid fa-star"></i>
                    <span>${item.rating.toLocaleString('ar-EG')}</span>
                </div>
                <div class="product-footer">
                    <span class="price-current">${item.price.toLocaleString('ar-EG')} $</span>
                    <button class="btn-add-cart" onclick="addItemToCart('${item.id}', '${item.title}', ${item.price}, '${item.icon}', true)" aria-label="أضف للسلة">
                        <i class="fa-solid fa-gift" style="color: var(--color-gold);"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function addGiftToCart(id, title, price, tier) {
    const icons = { 'silver': 'fa-ticket', 'gold': 'fa-ticket', 'platinum': 'fa-ticket' };
    addItemToCart(id, title, price, icons[tier] || 'fa-ticket', true);
}

// ----------------------------------------------------
//  ٩. العداد التنازلي وباقات العروض (Offers Page)
// ----------------------------------------------------
function setupOffersCountdown() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!daysEl) return;

    // تعيين تاريخ انتهاء العرض ليكون دائماً بعد ٣ أيام من لحظة تشغيل الموقع
    let endTimestamp = localStorage.getItem('offers_end_timestamp');
    if (!endTimestamp) {
        endTimestamp = new Date().getTime() + (3 * 24 * 60 * 60 * 1000);
        localStorage.setItem('offers_end_timestamp', endTimestamp);
    } else {
        endTimestamp = parseInt(endTimestamp);
        // إعادة تعيين المؤقت إذا كان الزمن السابق قد انتهى
        if (endTimestamp < new Date().getTime()) {
            endTimestamp = new Date().getTime() + (3 * 24 * 60 * 60 * 1000);
            localStorage.setItem('offers_end_timestamp', endTimestamp);
        }
    }

    function calculateTime() {
        const now = new Date().getTime();
        const difference = endTimestamp - now;

        if (difference <= 0) {
            clearInterval(timerInterval);
            return;
        }

        // حساب الأيام والساعات والدقائق والثواني
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        // كتابة الأرقام بالصيغة الثنائية (مثل: 05)
        daysEl.innerText = String(d).padStart(2, '0');
        hoursEl.innerText = String(h).padStart(2, '0');
        minutesEl.innerText = String(m).padStart(2, '0');
        secondsEl.innerText = String(s).padStart(2, '0');
    }

    calculateTime();
    const timerInterval = setInterval(calculateTime, 1000);
}

function renderBundles() {
    const grid = document.getElementById('bundlesGrid');
    if (!grid) return;

    grid.innerHTML = '';
    BUNDLES.forEach(bundle => {
        const card = document.createElement('div');
        card.className = 'bundle-card-box';
        
        // حساب النسبة المئوية للمبيعات الافتراضية لعرضها في شريط التقدم
        const salesPct = Math.round(((bundle.totalStock - bundle.stockLeft) / bundle.totalStock) * 100);

        // إنشاء قائمة العناصر المشمولة في الباقة
        let itemsListHTML = '';
        bundle.items.forEach(item => {
            itemsListHTML += `<li><i class="fa-solid fa-circle-check"></i> <span>${item}</span></li>`;
        });

        card.innerHTML = `
            <span class="b-tag">${bundle.badge}</span>
            <h3>${bundle.title}</h3>
            <p>${bundle.desc}</p>
            <ul class="bundle-list">
                ${itemsListHTML}
            </ul>
            <div class="bundle-stock-status">
                <div class="stock-labels">
                    <span>معدل الشراء: ${salesPct.toLocaleString('ar-EG')}%</span>
                    <span>متبقي: <span style="color: var(--color-danger); font-weight: 700;">${bundle.stockLeft.toLocaleString('ar-EG')} باقات</span></span>
                </div>
                <div class="progress-track">
                    <div class="progress-fill" style="width: ${salesPct}%"></div>
                </div>
            </div>
            <div class="bundle-footer-area">
                <div style="display: flex; flex-direction: column;">
                    <span class="price-original-cross">${bundle.originalPrice.toLocaleString('ar-EG')} $</span>
                    <span class="price-current" style="color: var(--color-danger);">${bundle.price.toLocaleString('ar-EG')} $</span>
                </div>
                <button class="std-btn btn-fill" onclick="addItemToCart('${bundle.id}', '${bundle.title}', ${bundle.price}, 'fa-box-open', false)">
                    أضف العرض
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ----------------------------------------------------
//  ١٠. سلة المشتريات الجانبية الديناميكية (Cart Logic)
// ----------------------------------------------------
function toggleCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (!drawer) return;

    if (drawer.classList.contains('active')) {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
    } else {
        drawer.classList.add('active');
        overlay.classList.add('active');
        renderCartItems(); // إعادة تحديث بناء عناصر السلة
    }
}

// إضافة منتج إلى مصفوفة السلة
function addItemToCart(id, title, price, icon, isGift) {
    // التحقق مما إذا كان المنتج مضافاً سابقاً لزيادة الكمية فقط
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        // إضافة عنصر جديد
        cart.push({
            id: id,
            title: title,
            price: price,
            icon: icon,
            qty: 1,
            isGift: isGift
        });
    }

    updateCartBadge();
    showToast(`تمت إضافة "${title}" إلى السلة!`);
}

// إزالة منتج بالكامل من السلة
function removeCartItem(id) {
    const index = cart.findIndex(item => item.id === id);
    if (index !== -1) {
        const title = cart[index].title;
        cart.splice(index, 1); // حذف العنصر من المصفوفة
        updateCartBadge();
        renderCartItems();
        showToast(`تم إزالة "${title}" من السلة.`, false);
    }
}

// تعديل كمية المنتج (+ أو -)
function updateItemQuantity(id, change) {
    const item = cart.find(itm => itm.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            removeCartItem(id); // الحذف التلقائي إذا وصلت الكمية لصفر
        } else {
            updateCartBadge();
            renderCartItems();
        }
    }
}

// تحديث الرقم الظاهر على أيقونة السلة
function updateCartBadge() {
    const badge = document.getElementById('cartBadgeCount');
    if (!badge) return;
    const totalQty = cart.reduce((total, item) => total + item.qty, 0);
    badge.innerText = totalQty.toLocaleString('ar-EG');
}

// بناء وعرض محتويات السلة في الدرج الجانبي
function renderCartItems() {
    const container = document.getElementById('cartItemsContainer');
    const emptyState = document.getElementById('cartEmptyState');
    const footer = document.getElementById('cartFooter');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '';
        container.appendChild(emptyState);
        emptyState.style.display = 'flex';
        footer.style.display = 'none'; // إخفاء الفاتورة والدفع
        return;
    }

    emptyState.style.display = 'none';
    footer.style.display = 'block'; // إظهار الفاتورة

    container.innerHTML = '';
    
    // بناء الأكواد البرمجية لكل عنصر في السلة
    cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'cart-item-card';
        row.innerHTML = `
            <div class="cart-item-pic">
                <i class="fa-solid ${item.icon}"></i>
            </div>
            <div class="cart-item-info">
                <h4 title="${item.title}">${item.title}</h4>
                <div class="cart-qty-spinner">
                    <button class="qty-btn" onclick="updateItemQuantity('${item.id}', -1)">-</button>
                    <span class="qty-value">${item.qty.toLocaleString('ar-EG')}</span>
                    <button class="qty-btn" onclick="updateItemQuantity('${item.id}', 1)">+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <span class="cart-item-price">${(item.price * item.qty).toLocaleString('ar-EG')} $</span>
                <button class="item-delete-btn" onclick="removeCartItem('${item.id}')"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;
        container.appendChild(row);
    });

    calculateCartSummary();
}

// دالة حساب المجموع المالي وتطبيق كوبون الخصم
function calculateCartSummary() {
    const subtotalEl = document.getElementById('cartSubtotal');
    const discountEl = document.getElementById('cartDiscountAmount');
    const discountRow = document.getElementById('cartDiscountRow');
    const totalEl = document.getElementById('cartTotal');
    const percentEl = document.getElementById('couponPercent');

    const subtotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
    const discount = subtotal * couponDiscount;
    const finalTotal = subtotal - discount;

    subtotalEl.innerText = `${subtotal.toLocaleString('ar-EG')} $`;
    
    if (couponDiscount > 0) {
        discountRow.style.display = 'flex';
        discountEl.innerText = `-${discount.toLocaleString('ar-EG')} $`;
        percentEl.innerText = (couponDiscount * 100).toLocaleString('ar-EG');
    } else {
        discountRow.style.display = 'none';
    }

    totalEl.innerText = `${finalTotal.toLocaleString('ar-EG')} $`;
}

// دالة تطبيق قسيمة الخصم عند الضغط على زر تطبيق
function applyCoupon() {
    const input = document.getElementById('couponInput');
    const msg = document.getElementById('couponMessage');
    
    if (!input || !msg) return;

    const code = input.value.trim().toUpperCase();
    
    if (code === '') {
        msg.className = 'coupon-output-msg error';
        msg.innerText = 'الرجاء إدخال رمز الخصم.';
        return;
    }

    // أكواد الخصم المقبولة في المشروع الدراسي
    if (code === 'MUSIC20') {
        couponDiscount = 0.20; // 20% خصم
        activeCouponCode = code;
        msg.className = 'coupon-output-msg success';
        msg.innerText = 'تم تطبيق خصم ٢٠% بنجاح! 🎉';
    } else if (code === 'GIFT10') {
        couponDiscount = 0.10; // 10% خصم
        activeCouponCode = code;
        msg.className = 'coupon-output-msg success';
        msg.innerText = 'تم تطبيق خصم ١٠% بنجاح! 🎁';
    } else {
        msg.className = 'coupon-output-msg error';
        msg.innerText = 'الكوبون غير صحيح أو غير مفعل حالياً.';
        couponDiscount = 0;
        activeCouponCode = '';
    }

    calculateCartSummary();
}

// دالة محاكاة الدفع وإتمام الشراء
function checkoutCart() {
    showToast('جاري تحويلك لبوابة الدفع الآمنة...');
    
    setTimeout(() => {
        toggleCart();
        cart = []; // تصفير السلة
        couponDiscount = 0;
        activeCouponCode = '';
        
        const input = document.getElementById('couponInput');
        const msg = document.getElementById('couponMessage');
        if (input) input.value = '';
        if (msg) msg.innerText = '';
        
        updateCartBadge();
        
        alert('🎵 تم تسجيل طلبك بنجاح في متجر موسيقاتي!\n\nشكراً لك، تم إرسال معلومات الشحن ورقم الفاتورة الإلكترونية إلى البريد الإلكتروني.');
    }, 1200);
}

// ----------------------------------------------------
//  ١١. معالجة نموذج الاتصال والتحقق منه (Contact Form)
// ----------------------------------------------------
function handleContactSubmit(event) {
    event.preventDefault(); // منع المتصفح من إرسال النموذج وإعادة التحميل

    const form = document.getElementById('contactForm');
    const successBox = document.getElementById('formSuccessMessage');
    if (!form || !successBox) return;

    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;

    if (!name || !email) {
        showToast('يرجى كتابة الاسم والبريد الإلكتروني!', false);
        return;
    }

    // محاكاة إرسال الرسالة إلى السيرفر
    const button = form.querySelector('.submit-btn-style');
    button.disabled = true;
    button.innerHTML = '<span>جاري إرسال الرسالة...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

    setTimeout(() => {
        form.style.display = 'none'; // إخفاء الفورم
        successBox.style.display = 'block'; // إظهار رسالة النجاح
        showToast(`شكراً لك ${name}، تم إرسال رسالتك!`);
        button.disabled = false;
        button.innerHTML = '<span>إرسال الرسالة الآن</span> <i class="fa-solid fa-paper-plane"></i>';
        form.reset(); // تصفير الحقول
    }, 1200);
}

// ----------------------------------------------------
//  ١٢. نظام الإشعارات المنبثقة السريعة (Toast Notification)
// ----------------------------------------------------
function showToast(text, isSuccess = true) {
    const toast = document.getElementById('toastNotification');
    const toastText = document.getElementById('toastText');
    const toastIcon = document.getElementById('toastIcon');

    if (!toast || !toastText) return;

    toastText.innerText = text;
    
    // تعديل الأيقونة حسب نوع الإشعار (نجاح أو خطأ)
    if (isSuccess) {
        toastIcon.className = 'fa-solid fa-circle-check';
        toastIcon.style.color = 'var(--color-primary-light)';
    } else {
        toastIcon.className = 'fa-solid fa-circle-xmark';
        toastIcon.style.color = 'var(--color-danger)';
    }

    toast.classList.add('active'); // إظهار الإشعار

    // إخفاء الإشعار تلقائياً بعد ٣ ثوانٍ
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// ----------------------------------------------------
//  ١٣. حدث بدء التشغيل الأول عند تحميل الصفحة (On Load)
// ----------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
    // ١. قراءة موقع الصفحة الحالي من الرابط (hash) للتوجيه التلقائي
    const hash = window.location.hash.substring(1);
    if (hash && ['home', 'store', 'gifts', 'offers', 'about', 'contact'].includes(hash)) {
        navigateTo(hash);
    } else {
        navigateTo('home');
    }

    // ٢. تهيئة وإعداد الكانفاس للرسم التفاعلي
    setupCanvas();

    // ٣. بناء وعرض محتويات صفحات المتجر
    renderProducts();
    renderGiftsPage();
    renderBundles();

    // ٤. تشغيل مؤقت العروض الخاصة
    setupOffersCountdown();

    // ٥. ربط الضغط على لوحة مفاتيح البيانو بتشغيل الصوت
    const keys = document.querySelectorAll('.piano-key');
    keys.forEach(key => {
        key.addEventListener('click', () => {
            const noteId = key.getAttribute('data-sound');
            playSound(noteId);
        });
    });
});
