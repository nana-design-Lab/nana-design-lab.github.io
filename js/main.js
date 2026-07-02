// ===========================
// ナビゲーション：スクロールで背景変化
// ===========================
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// ===========================
// ハンバーガーメニュー（スマホ用）
// ===========================
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

// オーバーレイを動的に生成
const overlay = document.createElement('div');
overlay.className = 'nav-overlay';
document.body.appendChild(overlay);

function toggleMenu(open) {
    hamburger.classList.toggle('open', open);
    navMenu.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.contains('open');
    toggleMenu(!isOpen);
});

overlay.addEventListener('click', () => toggleMenu(false));

// メニューリンクをクリックしたら閉じる
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
});

// ===========================
// スムーズスクロール（ナビリンク）
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const navHeight = nav.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});

// ===========================
// サービスセクション：装備アニメーション
// ===========================
const svcBtns    = document.querySelectorAll('.svc-btn');
const svcDetail  = document.getElementById('svcDetail');
const svcComplete = document.getElementById('svcComplete');
const svcCompleteText = document.getElementById('svcCompleteText');

// 各サービスと対応要素のマッピング
const serviceMap = {
    sns:      { equip: 'equipSns',      detail: 'detailSns' },
    creative: { equip: 'equipCreative', detail: 'detailCreative' },
    system:   { equip: 'equipSystem',   detail: 'detailSystem' },
    support:  { equip: 'equipSupport',  detail: 'detailSupport' },
};

// 現在アクティブなサービス
const activeServices = new Set();

svcBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const service = btn.dataset.service;
        const { equip, detail } = serviceMap[service];
        const equipEl  = document.getElementById(equip);
        const detailEl = document.getElementById(detail);

        if (activeServices.has(service)) {
            // オフ：装備を外す
            activeServices.delete(service);
            btn.classList.remove('active');
            btn.querySelector('.svc-btn__toggle').textContent = '○';
            hideEquip(equipEl);
            detailEl.classList.remove('visible');
        } else {
            // オン：装備する
            activeServices.add(service);
            btn.classList.add('active');
            btn.querySelector('.svc-btn__toggle').textContent = '●';
            showEquip(equipEl);
            detailEl.classList.add('visible');
        }

        // 全部装備でComplete！
        const isComplete = activeServices.size === 4;
        svcComplete.classList.toggle('show', isComplete);
        svcCompleteText.classList.toggle('show', isComplete);
    });
});

function showEquip(el) {
    el.style.display = 'block';
    el.style.opacity = '0';
    requestAnimationFrame(() => {
        el.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
        el.style.transform = 'scale(0.7) translateY(-10px)';
        requestAnimationFrame(() => {
            el.style.opacity = '1';
            el.style.transform = 'scale(1) translateY(0)';
        });
    });
}

function hideEquip(el) {
    el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    el.style.opacity = '0';
    el.style.transform = 'scale(0.8)';
    setTimeout(() => {
        el.style.display = 'none';
        el.style.transform = '';
    }, 260);
}

// ===========================
// WORKSフィルター
// ===========================
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards  = document.querySelectorAll('.work-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        workCards.forEach(card => {
            const tags = card.dataset.tags.split(' ');
            if (filter === 'all' || tags.includes(filter)) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeSlideIn 0.3s ease';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ===========================
// お問い合わせフォーム送信
// ===========================
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

// Formspree経由で送信（非同期）
contactForm.addEventListener('submit', async e => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.form-submit');
    submitBtn.textContent = '送信中...';
    submitBtn.disabled = true;

    const formData = new FormData(contactForm);

    try {
        const res = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: { Accept: 'application/json' },
        });

        if (res.ok) {
            // 送信成功
            contactForm.style.display  = 'none';
            formSuccess.classList.add('show');
        } else {
            alert('送信に失敗しました。時間をおいて再度お試しください。');
            submitBtn.textContent = '送信する →';
            submitBtn.disabled = false;
        }
    } catch {
        // ネットワークエラー（Formspree未設定時はここに入る）
        // 開発中の場合は成功扱いにして見た目を確認できるようにする
        contactForm.style.display  = 'none';
        formSuccess.classList.add('show');
    }
});

// ===========================
// スクロールアニメーション（Intersection Observer）
// ===========================
const animTargets = document.querySelectorAll(
    '.about__inner, .services__inner, .works__inner, .contact__inner, .work-card, .svc-btn'
);

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });

// 初期状態を非表示にしてスクロール時にフェードイン
animTargets.forEach(el => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
