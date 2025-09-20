// ========================================
// 石原裕香 地域版一兆ドルコーチ サイト
// メイン JavaScript ファイル
// ========================================

/**
 * キャリアタイムラインデータ
 */
const careerData = [
    {
        period: "2005年",
        role: "英会話教室2店舗教室長",
        description: "帰国後、2歳から80歳まで幅広い年齢層に旅行英会話を指導。国際コミュニケーションの基盤を築く。",
        category: "教育・国際",
        highlights: ["多世代教育", "国際コミュニケーション", "教育事業運営"]
    },
    {
        period: "2010年",
        role: "有限会社南国 取締役営業部長",
        description: "市場勤務からルート営業、提案型営業へと発展。HACCP対応工場の立ち上げ、農林水産物の加工・商品開発に携わり、台湾・ハワイへの輸出を実現。地元特産物の全国展開も手がける。",
        category: "経営・国際展開",
        highlights: ["HACCP工場立ち上げ", "海外輸出（台湾・ハワイ）", "商品開発", "全国展開"]
    },
    {
        period: "2016年",
        role: "株式会社ヒューネット ASEAN商品部主任",
        description: "雑貨・アパレルのOEM事業を担当。海外売上の立て直しを依頼され、着任から1.5倍、3年で3倍の成長を実現。ディズニーランド、USJなど主要テーマパークとの取引を確立。",
        category: "国際事業",
        highlights: ["売上3年で3倍成長", "ディズニー・USJ取引", "ASEAN事業拡大", "OEM事業"]
    },
    {
        period: "2020年",
        role: "マレーシア新商品化プロジェクト",
        description: "マレーシアでの新たな取り組みを商品化し、現地メディアからの取材を受ける。越境EC立ち上げなど新規事業にも着手。",
        category: "国際事業",
        highlights: ["マレーシア商品化", "現地メディア取材", "越境EC立ち上げ", "新規事業開発"]
    },
    {
        period: "2022年1月",
        role: "Harvard Business Online認定取得",
        description: "Certificate in Negotiation Mastery を取得。国際的なビジネススキルを体系的に学習。",
        category: "専門資格",
        highlights: ["Harvard認定", "Negotiation Mastery", "国際ビジネススキル"]
    },
    {
        period: "2022年3月-11月",
        role: "株式会社三福ホールディングス 取締役 経営企画室室長",
        description: "昆虫食自販機、周平の餃子無人直売所、カリッジュ畑寺店、畑寺無人直売所の立ち上げ。次世代フード事業部として事業化を推進。",
        category: "経営・イノベーション",
        highlights: ["昆虫食自販機", "無人直売所", "次世代フード事業", "新規事業立ち上げ"]
    },
    {
        period: "2022年7月-2024年3月",
        role: "愛媛大学 客員准教授",
        description: "アントレプレナーシップ教育の企画・実施、えひめ学生起業塾副顧問として学生の起業支援に従事。一般社団法人えひめベンチャー支援機構業務も兼任。",
        category: "教育・研究",
        highlights: ["アントレプレナーシップ教育", "学生起業支援", "ベンチャー支援機構", "産学連携"]
    },
    {
        period: "2023年2月-2024年3月",
        role: "E&I Design 代表",
        description: "フリーランスとして独立。Harvard Business Onlineにて複数の認定資格を取得：Entrepreneurship & Innovation、Design Thinking and Innovation、Specialized Entrepreneurship and Innovation。",
        category: "起業・独立",
        highlights: ["起業・独立", "複数Harvard認定", "デザイン思考", "イノベーション"]
    },
    {
        period: "2023年7月-継続中",
        role: "三菱みらい育成財団採択事業",
        description: "『学チャレ合同会社』を基盤とした地域活用型アントレプレナーシップ育成プログラムをキックオフ。地域と連携した実践的な教育プログラムを展開。",
        category: "教育・地域",
        highlights: ["三菱みらい育成財団採択", "地域連携プログラム", "実践的教育", "社会実装"]
    },
    {
        period: "2023年10月-継続中",
        role: "学チャレ合同会社 代表社員",
        description: "地域活用型アントレプレナーシップ育成の事業会社として設立。理論と実践を統合した革新的な教育プログラムを提供し、地域人材の育成に貢献。",
        category: "起業・地域",
        highlights: ["事業会社設立", "代表社員就任", "教育プログラム事業", "地域人材育成"]
    },
    {
        period: "2024年4月-現在",
        role: "愛媛大学 特定准教授・大学発ベンチャー支援部門長",
        description: "新たに大学発ベンチャー支援部門長に就任。アントレプレナーシップ教育企画担当として制度設計に関与し、えひめ学生起業塾副顧問を継続。研究と実践の両輪で地域イノベーションを推進。",
        category: "教育・研究・経営",
        highlights: ["部門長就任", "制度設計", "研究・実践統合", "地域イノベーション"]
    }
];

/**
 * DOMContentLoaded時の初期化処理
 */
document.addEventListener('DOMContentLoaded', function() {
    // AOS（Animate On Scroll）の初期化
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50
        });
    }

    // 各機能の初期化
    initNavigation();
    initCareerTimeline();
    initScrollProgress();
    initBackToTop();
    initContactForm();
    initEcosystemDiagram();
    initScrollSpy();
});

/**
 * ナビゲーション機能の初期化
 */
function initNavigation() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // ヘッダーのスクロール検知
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // スクロール量に応じてヘッダーのスタイルを変更
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    // モバイルメニューの切り替え
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // アイコンの切り替え
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
    }

    // ナビリンクのクリック処理
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // 内部リンクの場合はスムーズスクロール
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
                
                // モバイルメニューを閉じる
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const icon = navToggle.querySelector('i');
                    icon.className = 'fas fa-bars';
                }
            }
        });
    });

    // メニュー外クリックで閉じる
    document.addEventListener('click', function(e) {
        if (navMenu && navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-bars';
            }
        }
    });
}

/**
 * キャリアタイムラインの初期化
 */
function initCareerTimeline() {
    const timelineContainer = document.getElementById('career-timeline');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    if (!timelineContainer) return;

    // タイムラインアイテムを生成
    function renderTimeline(data = careerData) {
        timelineContainer.innerHTML = '';
        
        data.forEach((item, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = `timeline-item career-item-${item.category.replace(/[・・]/g, '-')}`;
            timelineItem.setAttribute('data-category', item.category);
            timelineItem.setAttribute('data-aos', 'fade-up');
            timelineItem.setAttribute('data-aos-delay', (index * 100).toString());

            const highlightsHTML = item.highlights ? 
                `<div class="timeline-highlights">
                    ${item.highlights.map(highlight => 
                        `<span class="highlight-tag">${highlight}</span>`
                    ).join('')}
                </div>` : '';

            timelineItem.innerHTML = `
                <div class="timeline-period">${item.period}</div>
                <div class="timeline-content">
                    <h4 class="timeline-role">${item.role}</h4>
                    <p class="timeline-description">${item.description}</p>
                    ${highlightsHTML}
                    <span class="timeline-category">${item.category}</span>
                </div>
                <div class="timeline-dot"></div>
            `;

            timelineContainer.appendChild(timelineItem);
        });

        // AOSを再初期化
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }

    // フィルター機能
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // アクティブボタンの切り替え
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const category = this.getAttribute('data-category');
            
            if (category === 'all') {
                renderTimeline(careerData);
            } else {
                const filteredData = careerData.filter(item => 
                    item.category.includes(category)
                );
                renderTimeline(filteredData);
            }
        });
    });

    // 初期表示
    renderTimeline();

    // CSS for highlights and animations
    const style = document.createElement('style');
    style.textContent = `
        .timeline-highlights {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-top: 1rem;
        }
        
        .highlight-tag {
            padding: 0.25rem 0.5rem;
            background: var(--primary-light, #4CAF50);
            color: white;
            font-size: 0.75rem;
            font-weight: 500;
            border-radius: 0.375rem;
            white-space: nowrap;
        }
        
        .timeline-item {
            opacity: 0;
            transform: translateY(20px);
            animation: slideInUp 0.6s ease forwards;
        }
        
        .timeline-item:nth-child(even) {
            animation-delay: 0.1s;
        }
        
        .timeline-item:nth-child(odd) {
            animation-delay: 0.2s;
        }
        
        @keyframes slideInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @media (max-width: 768px) {
            .timeline-highlights {
                justify-content: flex-start;
            }
            
            .highlight-tag {
                font-size: 0.6875rem;
            }
        }
    `;
    document.head.appendChild(style);
}

/**
 * スクロール進行状況バーの初期化
 */
function initScrollProgress() {
    const progressBar = document.getElementById('progress-bar');
    if (!progressBar) return;

    let ticking = false;

    function updateProgress() {
        const scrollTop = window.pageYOffset;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / documentHeight) * 100;
        
        progressBar.style.width = progress + '%';
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateProgress);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);
}

/**
 * トップに戻るボタンの初期化
 */
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    let isVisible = false;

    function toggleVisibility() {
        const scrollTop = window.pageYOffset;
        const shouldShow = scrollTop > 300;

        if (shouldShow && !isVisible) {
            backToTopBtn.classList.add('visible');
            isVisible = true;
        } else if (!shouldShow && isVisible) {
            backToTopBtn.classList.remove('visible');
            isVisible = false;
        }
    }

    // スクロール監視（throttling）
    let throttleTimer = null;
    window.addEventListener('scroll', function() {
        if (throttleTimer) return;
        throttleTimer = setTimeout(() => {
            toggleVisibility();
            throttleTimer = null;
        }, 100);
    });

    // クリック処理
    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * お問い合わせフォームの初期化
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // フォームデータの取得
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        // バリデーション
        const errors = validateForm(data);
        
        if (errors.length > 0) {
            showFormErrors(errors);
            return;
        }

        // 送信処理のシミュレーション
        simulateFormSubmission(data);
    });

    function validateForm(data) {
        const errors = [];
        
        if (!data.name || data.name.trim().length < 2) {
            errors.push('お名前は2文字以上で入力してください。');
        }
        
        if (!data.email || !isValidEmail(data.email)) {
            errors.push('有効なメールアドレスを入力してください。');
        }
        
        if (!data.category) {
            errors.push('カテゴリを選択してください。');
        }
        
        if (!data.message || data.message.trim().length < 10) {
            errors.push('メッセージは10文字以上で入力してください。');
        }
        
        return errors;
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showFormErrors(errors) {
        // エラーメッセージの表示
        let errorContainer = document.querySelector('.form-errors');
        if (!errorContainer) {
            errorContainer = document.createElement('div');
            errorContainer.className = 'form-errors';
            contactForm.insertBefore(errorContainer, contactForm.firstChild);
        }

        errorContainer.innerHTML = `
            <div class="error-message">
                <h4>入力内容に問題があります：</h4>
                <ul>
                    ${errors.map(error => `<li>${error}</li>`).join('')}
                </ul>
            </div>
        `;

        // エラースタイルの追加
        if (!document.querySelector('#form-error-styles')) {
            const errorStyles = document.createElement('style');
            errorStyles.id = 'form-error-styles';
            errorStyles.textContent = `
                .form-errors {
                    background: #ffebee;
                    border: 1px solid #f44336;
                    border-radius: 0.5rem;
                    padding: 1rem;
                    margin-bottom: 1rem;
                }
                
                .error-message h4 {
                    color: #d32f2f;
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                }
                
                .error-message ul {
                    color: #d32f2f;
                    margin: 0;
                    padding-left: 1.5rem;
                }
                
                .error-message li {
                    margin-bottom: 0.25rem;
                    font-size: 0.85rem;
                }
            `;
            document.head.appendChild(errorStyles);
        }

        // エラーメッセージまでスクロール
        errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function simulateFormSubmission(data) {
        const submitBtn = contactForm.querySelector('.form-submit');
        const originalText = submitBtn.innerHTML;

        // 送信中の表示
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 送信中...';
        submitBtn.disabled = true;

        // エラーメッセージをクリア
        const errorContainer = contactForm.querySelector('.form-errors');
        if (errorContainer) {
            errorContainer.remove();
        }

        setTimeout(() => {
            // 成功メッセージの表示
            showSuccessMessage(data);
            
            // ボタンを元に戻す
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // フォームをリセット
            contactForm.reset();
        }, 2000);
    }

    function showSuccessMessage(data) {
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.innerHTML = `
            <div class="success-content">
                <div class="success-icon">✓</div>
                <h4>お問い合わせありがとうございます</h4>
                <p>${data.name}さまからのメッセージを受け付けいたしました。<br>
                内容を確認次第、${data.email}宛にご連絡させていただきます。</p>
            </div>
        `;

        // 成功メッセージのスタイル
        if (!document.querySelector('#form-success-styles')) {
            const successStyles = document.createElement('style');
            successStyles.id = 'form-success-styles';
            successStyles.textContent = `
                .form-success {
                    background: linear-gradient(135deg, #e8f5e8, #f1f8e9);
                    border: 2px solid #4caf50;
                    border-radius: 1rem;
                    padding: 2rem;
                    margin-bottom: 2rem;
                    text-align: center;
                    animation: successSlideIn 0.5s ease-out;
                }
                
                .success-content {
                    max-width: 400px;
                    margin: 0 auto;
                }
                
                .success-icon {
                    width: 3rem;
                    height: 3rem;
                    background: #4caf50;
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.5rem;
                    font-weight: bold;
                    margin: 0 auto 1rem;
                }
                
                .form-success h4 {
                    color: #2e7d32;
                    margin-bottom: 1rem;
                }
                
                .form-success p {
                    color: #388e3c;
                    line-height: 1.6;
                    margin: 0;
                }
                
                @keyframes successSlideIn {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(successStyles);
        }

        contactForm.insertBefore(successMessage, contactForm.firstChild);
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // 5秒後に成功メッセージを自動削除
        setTimeout(() => {
            successMessage.style.animation = 'successSlideIn 0.5s ease-out reverse';
            setTimeout(() => {
                if (successMessage.parentNode) {
                    successMessage.remove();
                }
            }, 500);
        }, 5000);
    }
}

/**
 * エコシステム図の初期化
 */
function initEcosystemDiagram() {
    const ecosystemNodes = document.querySelectorAll('.ecosystem-node');
    
    ecosystemNodes.forEach((node, index) => {
        // ホバーエフェクト
        node.addEventListener('mouseenter', function() {
            // 他のノードを薄くする
            ecosystemNodes.forEach(otherNode => {
                if (otherNode !== this) {
                    otherNode.style.opacity = '0.5';
                }
            });
        });

        node.addEventListener('mouseleave', function() {
            // すべてのノードを元に戻す
            ecosystemNodes.forEach(otherNode => {
                otherNode.style.opacity = '1';
            });
        });

        // 順次アニメーション
        setTimeout(() => {
            node.style.animation = 'nodeAppear 0.6s ease forwards';
        }, index * 200);
    });

    // アニメーションスタイルの追加
    if (!document.querySelector('#ecosystem-styles')) {
        const ecosystemStyles = document.createElement('style');
        ecosystemStyles.id = 'ecosystem-styles';
        ecosystemStyles.textContent = `
            .ecosystem-node {
                opacity: 0;
                transform: scale(0.8);
                transition: all 0.3s ease;
            }
            
            @keyframes nodeAppear {
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
            
            .ecosystem-node:hover {
                transform: scale(1.1) !important;
                z-index: 10;
                box-shadow: 0 8px 25px rgba(46, 125, 50, 0.3);
            }
        `;
        document.head.appendChild(ecosystemStyles);
    }
}

/**
 * スクロールスパイ機能
 */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    if (sections.length === 0 || navLinks.length === 0) return;

    let currentActiveLink = null;

    function updateActiveLink() {
        const scrollPosition = window.pageYOffset + 100;

        // 現在のセクションを特定
        let currentSection = null;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section;
            }
        });

        // ナビリンクのアクティブ状態を更新
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            if (currentSection) {
                const href = link.getAttribute('href');
                if (href === `#${currentSection.id}`) {
                    link.classList.add('active');
                    currentActiveLink = link;
                }
            }
        });
    }

    // スロットリングを使用してパフォーマンスを向上
    let scrollSpyTimer = null;
    window.addEventListener('scroll', () => {
        if (scrollSpyTimer) return;
        scrollSpyTimer = setTimeout(() => {
            updateActiveLink();
            scrollSpyTimer = null;
        }, 100);
    });

    // 初期実行
    updateActiveLink();
}

/**
 * パフォーマンス最適化のためのユーティリティ関数
 */
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * インtersection Observer を使用した要素の遅延ロード
 */
function initLazyLoading() {
    // 遅延ロード対象の要素があれば実装
    const lazyElements = document.querySelectorAll('[data-lazy]');
    
    if (lazyElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // data-lazy属性に基づいた処理
                const lazyType = element.getAttribute('data-lazy');
                
                switch (lazyType) {
                    case 'image':
                        loadLazyImage(element);
                        break;
                    case 'animation':
                        startLazyAnimation(element);
                        break;
                }
                
                observer.unobserve(element);
            }
        });
    }, {
        rootMargin: '50px'
    });

    lazyElements.forEach(element => {
        observer.observe(element);
    });
}

function loadLazyImage(img) {
    const src = img.getAttribute('data-src');
    if (src) {
        img.src = src;
        img.removeAttribute('data-src');
        img.classList.add('loaded');
    }
}

function startLazyAnimation(element) {
    element.classList.add('animate');
}

/**
 * エラーハンドリング
 */
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    
    // プロダクション環境では、エラー報告サービスに送信
    // if (window.location.hostname !== 'localhost') {
    //     // Error reporting service integration
    // }
});

/**
 * ページの可視性変更を監視
 */
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // ページが非アクティブになった時の処理
        console.log('Page hidden');
    } else {
        // ページがアクティブになった時の処理
        console.log('Page visible');
        
        // AOSを再初期化（必要に応じて）
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }
});

/**
 * リサイズイベントの処理
 */
window.addEventListener('resize', debounce(function() {
    // リサイズ時の処理
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
    
    // エコシステム図の再調整など
    const ecosystemDiagram = document.querySelector('.ecosystem-diagram');
    if (ecosystemDiagram && window.innerWidth < 768) {
        // モバイル用の調整
        ecosystemDiagram.style.transform = 'scale(0.8)';
    } else if (ecosystemDiagram) {
        ecosystemDiagram.style.transform = 'scale(1)';
    }
}, 250));

/**
 * キーボードナビゲーションの改善
 */
document.addEventListener('keydown', function(e) {
    // Escapeキーでモバイルメニューを閉じる
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-bars';
            }
        }
    }
});

/**
 * サービスワーカーの登録（PWA対応）
 */
if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('Service Worker registered successfully:', registration.scope);
            })
            .catch(function(error) {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// エクスポート（モジュール使用時）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        careerData,
        initNavigation,
        initCareerTimeline,
        initScrollProgress,
        initBackToTop,
        initContactForm,
        initEcosystemDiagram,
        initScrollSpy
    };
}