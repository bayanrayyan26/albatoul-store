
const products = [
    {
        id: 1,
        title: "ادناء ازرار كامل",
        price: "200 شيكل",
        desc: "ادناء شرعي بخامة ممتازة، مريح جداً وعصري ، متوفر مع بنطال عريض او تنورة.",
        sizes: ["S", "M", "L"],
        
        images: [
            "image/تفاصيل ادناء ازرار.jpg", 
            "image/ادناء ازرار اخضر غامق.jpg", 
             "image/ادناء ازرار كامل اخضر.jpg",
              "image/ادناء ازرار كامل خمري.jpg",
               "image/ادناء ازرار لون بيج.jpg",
            "image/ادناء ازرار نهدي غامق.jpg"
        ],
       
    },
    {
        id: 2,
        title: "ادناء سحاب مخفي",
        price: "200 شيكل",
        desc: "ادناء شرعي بخامة ممتازة، مريح جداً وعصري ، متوفر مع بنطال عريض او تنور.",
        sizes: ["S", "M", "L"],
        images: [
            "image/تفاصيل ادناء سحاب.jpg",
            "image/ادناء سحاب كامل زهري.jpg",
            "image/ادناء سحاب مخفي اخضر بارد.jpg",
            "image/ادناء سحاب نهدي.jpg",
            "image/black-abaya.jpg"
        ],
        video: ""
    }
];

let activeProduct = null;
let selectedSize = "";
let slideIndex = 0;
let currentMediaList = [];

// --- 2. بناء معرض المنتجات في الصفحة الرئيسية ---
function initStore() {
    const grid = document.getElementById('mainGrid');
    if(!grid) return;
    grid.innerHTML = ''; // تنظيف الشبكة
    
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openProduct(p.id);
        card.innerHTML = `
            <img src="${p.images[0]}" alt="${p.title}">
            <div class="card-info">
                <p>${p.title}</p>
                <span>عرض التفاصيل ◄</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

// --- 3. فتح نافذة المنتج وتجهيز الميديا ---
function openProduct(id) {
    activeProduct = products.find(p => p.id === id);
    selectedSize = activeProduct.sizes[0]; // اختيار أول مقاس تلقائياً
    
    document.getElementById('pTitle').innerText = activeProduct.title;
    document.getElementById('pPrice').innerText = activeProduct.price;
    document.getElementById('pDesc').innerText = activeProduct.desc;
    
    updateSizeUI();
    prepareMedia(); // تجهيز الصور والفيديو للتقليب
    
    document.getElementById('productPopup').style.display = 'flex';
}

// --- 4. تجهيز الصور والفيديو في قائمة واحدة للتقليب ---
function prepareMedia() {
    currentMediaList = [];
    
    // إضافة كل الصور الموجودة للمنتج
    activeProduct.images.forEach(imgUrl => {
        currentMediaList.push({ type: 'image', url: imgUrl });
    });

    // إضافة الفيديو في النهاية إذا وجد
    if(activeProduct.video && activeProduct.video !== "") {
        currentMediaList.push({ type: 'video', url: activeProduct.video });
    }

    slideIndex = 0;
    renderSlides();
}

// --- 5. عرض الصور/الفيديو الحالي وتحديث العداد ---
function renderSlides() {
    const container = document.getElementById('slides');
    container.innerHTML = '';
    
    currentMediaList.forEach((m, i) => {
        let el;
        if(m.type === 'image') {
            el = document.createElement('img');
        } else {
            el = document.createElement('video');
            el.controls = true;
            el.muted = true;
            el.autoplay = true;
        }
        el.src = m.url;
        if(i === slideIndex) el.className = 'active';
        container.appendChild(el);
    });
    
    document.getElementById('counter').innerText = `${slideIndex + 1} / ${currentMediaList.length}`;
}

// التغيير بين الصور (يمين ويسار)
function changeSlide(n) {
    slideIndex += n;
    if(slideIndex >= currentMediaList.length) slideIndex = 0;
    if(slideIndex < 0) slideIndex = currentMediaList.length - 1;
    renderSlides();
}

// --- 6. تحديث واجهة المقاسات ---
function updateSizeUI() {
    const sizeBox = document.getElementById('sizeOptions');
    if(!sizeBox) return;
    sizeBox.innerHTML = '';
    
    activeProduct.sizes.forEach(s => {
        const btn = document.createElement('div');
        btn.className = `size-btn ${s === selectedSize ? 'active' : ''}`;
        btn.innerText = s;
        btn.onclick = (e) => {
            e.stopPropagation();
            selectedSize = s;
            updateSizeUI();
        };
        sizeBox.appendChild(btn);
    });
}

function closeProduct() {
    document.getElementById('productPopup').style.display = 'none';
}

// --- 7. إرسال الطلب للواتساب ---
function orderWhatsApp() {
    const phone = "962XXXXXXXXX"; // <-- ضعي رقمك هنا بمفتاح الدولة
    const message = `مرحباً البتول للزي الشرعي،
أود طلب الموديل التالي:
المنتج: ${activeProduct.title}
المقاس المطلوب: ${selectedSize}
السعر المذكور: ${activeProduct.price}
(تم الطلب عبر الموقع) ✨`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// تشغيل المتجر عند تحميل الصفحة
window.onload = initStore;