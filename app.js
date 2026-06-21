// --- Musically Application Logic ---

// --- 1. Mock Database & Seeding ---
const INITIAL_MUSICALS = [
    {
        id: "phantom",
        title: "오페라의 유령 (The Phantom of the Opera)",
        genres: ["Drama", "Thriller"],
        synopsis: "파리 오페라 하우스 지하, 가면 뒤에 흉측한 외모를 숨긴 채 살아가는 천재 음악가 '유령'.\n그는 신예 소프라노 크리스틴을 사모하여 그녀를 새로운 디바로 만들기 위해 집착 섞인 비밀 지도를 시작한다.\n하지만 크리스틴이 귀족 청년 라울과 사랑에 빠지자, 유령은 광기에 사로잡혀 오페라 하우스를 공포로 몰아넣는데...",
        poster: "assets/phantom.png",
        cast: ["조승우", "최재림", "김주택", "손지수", "송은혜"],
        status: "Showing"
    },
    {
        id: "wicked",
        title: "위키드 (Wicked)",
        genres: ["Fantasy", "Comedy"],
        synopsis: "오즈의 마법사에 등장하는 두 마녀의 숨겨진 이야기.\n초록색 피부를 가지고 태어나 오해와 편견 속에 자랐지만 누구보다 똑똑하고 열정적인 마녀 '엘파바'와, 눈부신 외모와 대중의 인기를 독차지하는 착한 마녀 '글린다'.\n성격도 외모도 전혀 다른 두 소녀가 쉬즈 대학에서 룸메이트로 만나 깊은 우정을 나누며 진짜 마녀가 되어가는 여정을 그린다.",
        poster: "assets/wicked.png",
        cast: ["옥주현", "정선아", "송원근", "박혜나", "서경수"],
        status: "Showing"
    },
    {
        id: "chicago",
        title: "시카고 (Chicago)",
        genres: ["Crime", "Comedy"],
        synopsis: "재즈와 범죄, 그리고 배신이 가득한 1920년대 시카고.\n화려한 무대의 디바 벨마 켈리와 남편을 살해해 교도소에 수감된 코러스걸 록시 하트.\n이들은 언론의 관심을 모아 무죄 판결을 받아내고 쇼비즈니스계의 스타가 되기 위해 최고의 변호사 빌리 플린을 선임하여 치열한 미디어 전쟁을 벌인다.",
        poster: "assets/chicago.png",
        cast: ["최정원", "아이비", "박건형", "민경아", "윤공주"],
        status: "Showing"
    },
    {
        id: "jekyll",
        title: "지킬 앤 하이드 (Jekyll & Hyde)",
        genres: ["Drama", "Thriller"],
        synopsis: "정신분열을 앓고 있는 아버지를 치료하기 위해 인간의 성선과 성악을 분리하는 실험을 계획하는 의사 헨리 지킬.\n이사회의 반대로 실험이 무산되자 지킬은 자기 자신을 임상실험 대상으로 삼아 선악 분리 약물을 주입한다.\n그로 인해 탄생한 내면의 순수한 악의 인격 '에드워드 하이드'는 런던 밤거리를 피로 물들인다.",
        poster: "assets/jekyll.png",
        cast: ["홍광호", "박은태", "신영숙", "윤공주", "민우혁"],
        status: "Showing"
    },
    {
        id: "elizabeth",
        title: "엘리자벳 (Elisabeth)",
        genres: ["Biography", "Drama"],
        synopsis: "오스트리아 제국의 마지막 황후 엘리자벳의 일생과 그녀를 평생 스토킹한 매혹적인 존재 '죽음(Der Tod)'.\n자유로운 삶을 꿈꾸던 소녀 엘리자벳은 황제 요제프와 결혼하며 숨 막히는 황실 생활에 갇힌다.\n그런 그녀의 곁을 맴돌며 죽음은 끊임없이 진정한 자유(죽음)를 제안하고, 비극적인 역사 속에서 그녀의 운명은 점차 파국을 향해 치닫는다.",
        poster: "assets/elizabeth.png",
        cast: ["옥주현", "김준수", "이지혜", "박은태", "노민우"],
        status: "Closed"
    }
];

const INITIAL_REVIEWS = [
    // Phantom
    { id: "rev_1", musicalId: "phantom", username: "조승우최고", rating: 5, content: "조승우 배우의 연기력과 가창력은 정말 소름 돋습니다. 무대 연출도 웅장하고 완전히 압도당했습니다.", favActor: "조승우", age: "20s", gender: "Female", date: "2026-06-15", sentiment: "Positive", prodNotes: "" },
    { id: "rev_2", musicalId: "phantom", username: "뮤덕라울", rating: 5, content: "최재림 유령 성량 폭발이네요! 손지수 배우의 크리스틴 고음도 너무 맑고 웅장함 그 자체였습니다.", favActor: "최재림", age: "30s", gender: "Male", date: "2026-06-16", sentiment: "Positive", prodNotes: "음향 밸런스가 아주 만족스럽다는 피드백. 현 상태 유지 요망." },
    { id: "rev_3", musicalId: "phantom", username: "오페라매니아", rating: 4, content: "공연 완성도가 정말 높습니다. 다만 2층 구석 좌석이라 음향이 살짝 아쉬웠지만 웅장한 넘버들은 좋았습니다.", favActor: "조승우", age: "40s", gender: "Female", date: "2026-06-17", sentiment: "Positive", prodNotes: "2층 측면 사이드 스피커 밸런스 조정 체크 필요." },
    { id: "rev_4", musicalId: "phantom", username: "클래식럽", rating: 3, content: "스토리가 다소 올드하지만 음악과 무대장치는 최고입니다. 김주택 유령 목소리 성악 톤이 도드라지네요.", favActor: "김주택", age: "20s", gender: "Male", date: "2026-06-18", sentiment: "Neutral", prodNotes: "" },
    { id: "rev_5", musicalId: "phantom", username: "실망러", rating: 2, content: "무대 디자인은 화려한데 오케스트라 템포가 가끔 배우와 안 맞아서 몰입이 깨졌네요.", favActor: "손지수", age: "20s", gender: "Female", date: "2026-06-19", sentiment: "Negative", prodNotes: "지휘자와 오케스트라 템포 싱크 점검 요청." },
    
    // Wicked
    { id: "rev_6", musicalId: "wicked", username: "DefyingGravity", rating: 5, content: "옥주현 엘파바는 신의 목소리입니다. 정선아 글린다와의 케미가 정말 완벽하고 환상적인 무대였습니다.", favActor: "옥주현", age: "20s", gender: "Female", date: "2026-06-14", sentiment: "Positive", prodNotes: "옥정 페어의 반응이 압도적으로 우수함. 캐스팅 일정 추가 조율 검토." },
    { id: "rev_7", musicalId: "wicked", username: "글린다러버", rating: 5, content: "정선아 글린다 너무 러블리하고 코미디 연기 최고! 무대 연출과 오즈 나라 조명이 아주 신나고 환상적입니다.", favActor: "정선아", age: "10s", gender: "Female", date: "2026-06-16", sentiment: "Positive", prodNotes: "" },
    { id: "rev_8", musicalId: "wicked", username: "그린스킨", rating: 4, content: "오랜만에 봤는데 여전히 넘버들이 신나고 감동적입니다. 송원근 배우 피에로도 매력적이네요.", favActor: "송원근", age: "30s", gender: "Female", date: "2026-06-17", sentiment: "Positive", prodNotes: "" },
    { id: "rev_9", musicalId: "wicked", username: "대중성갑", rating: 4, content: "환상적인 연출로 아이들과 보기 좋습니다. 티켓팅이 너무 힘든 것 빼고는 아주 좋았네요.", favActor: "박혜나", age: "40s", gender: "Male", date: "2026-06-19", sentiment: "Positive", prodNotes: "" },

    // Chicago
    { id: "rev_10", musicalId: "chicago", username: "JazzNight", rating: 5, content: "아이비 록시 정말 섹시하고 위트 넘칩니다. 재즈 밴드의 라이브 세션 연주가 아주 돋보이는 훌륭한 쇼!", favActor: "아이비", age: "30s", gender: "Male", date: "2026-06-12", sentiment: "Positive", prodNotes: "라이브 밴드 연주 연출 강조 마케팅 활용 가능." },
    { id: "rev_11", musicalId: "chicago", username: "VelmaLove", rating: 4, content: "최정원 벨마의 카리스마는 독보적이네요. 풍자적인 스토리라인도 현대 사회랑 잘 맞아서 몰입했습니다.", favActor: "최정원", age: "40s", gender: "Female", date: "2026-06-15", sentiment: "Positive", prodNotes: "" },
    { id: "rev_12", musicalId: "chicago", username: "민록시팬", rating: 3, content: "무대는 미니멀하지만 음악이 끝내줍니다. 빌리 플린 캐스팅이 조금 더 묵직했으면 좋았겠다는 아쉬움이 드네요.", favActor: "민경아", age: "20s", gender: "Female", date: "2026-06-17", sentiment: "Neutral", prodNotes: "빌리 플린 캐릭터 무게감 연출 보완 논의." },

    // Jekyll
    { id: "rev_13", musicalId: "jekyll", username: "홍지킬찬양", rating: 5, content: "홍광호 배우의 '지금 이 순간' 듣고 소름 돋아서 울었습니다. 성량 폭발하고 연기 몰입감 미쳤습니다.", favActor: "홍광호", age: "20s", gender: "Female", date: "2026-06-15", sentiment: "Positive", prodNotes: "홍광호 회차 티켓 매진 및 압도적 긍정 평가 지속." },
    { id: "rev_14", musicalId: "jekyll", username: "하이드공포", rating: 5, content: "박은태 배우의 지킬과 하이드 반전 목소리 톤 변화에 전율이 흘렀습니다. 비극적이고 웅장한 연출 최고.", favActor: "박은태", age: "30s", gender: "Male", date: "2026-06-17", sentiment: "Positive", prodNotes: "" },
    { id: "rev_15", musicalId: "jekyll", username: "어두운매력", rating: 4, content: "신영숙 루시 가창력이 대박이네요. 하이드 악역 씬들의 몰입감과 어두운 조명이 잘 어우러집니다.", favActor: "신영숙", age: "20s", gender: "Female", date: "2026-06-18", sentiment: "Positive", prodNotes: "" },
    { id: "rev_16", musicalId: "jekyll", username: "연극러", rating: 2, content: "하이드 폭력적인 묘사가 너무 직설적이어서 눈살이 찌푸려졌습니다. 사운드 볼륨이 너무 큽니다.", favActor: "윤공주", age: "40s", gender: "Female", date: "2026-06-20", sentiment: "Negative", prodNotes: "음향 데시벨 조율 및 관람 주의 문구 표기 검토." },

    // Elizabeth
    { id: "rev_17", musicalId: "elizabeth", username: "토드팬", rating: 5, content: "김준수 샤토드는 역시 독보적입니다. 죽음의 춤 안무가 소름 돋게 섹시하고 무대 의상도 화려해요.", favActor: "김준수", age: "20s", gender: "Female", date: "2026-06-10", sentiment: "Positive", prodNotes: "" },
    { id: "rev_18", musicalId: "elizabeth", username: "황실비극", rating: 4, content: "옥주현 엘리자벳의 가창력이야 뭐 입만 아프죠. 화려한 샹들리에와 드레스, 웅장한 무대가 환상적.", favActor: "옥주현", age: "30s", gender: "Female", date: "2026-06-11", sentiment: "Positive", prodNotes: "" },
    { id: "rev_19", musicalId: "elizabeth", username: "은토드", rating: 3, content: "음악은 좋으나 오스트리아 역사적 배경 지식 없이는 스토리가 다소 매끄럽지 않게 느껴질 수 있겠네요.", favActor: "박은태", age: "40s", gender: "Male", date: "2026-06-14", sentiment: "Neutral", prodNotes: "프로그램 북에 시대적 배경 해설 추가 제안." }
];

// --- 2. Initialize State ---
let currentUser = null;
let musicals = [];
let reviews = [];
let activeView = "auth";
let currentMusicalId = null;
let selectedGenreFilter = "All";
let chartInstances = {};

// On Load
document.addEventListener("DOMContentLoaded", () => {
    initDatabase();
    checkAuthSession();
    lucide.createIcons();
});

// Seed DB if empty
function initDatabase() {
    if (!localStorage.getItem("musically_musicals")) {
        localStorage.setItem("musically_musicals", JSON.stringify(INITIAL_MUSICALS));
    }
    if (!localStorage.getItem("musically_reviews")) {
        localStorage.setItem("musically_reviews", JSON.stringify(INITIAL_REVIEWS));
    }
    musicals = JSON.parse(localStorage.getItem("musically_musicals"));
    reviews = JSON.parse(localStorage.getItem("musically_reviews"));
}

function saveDatabase() {
    localStorage.setItem("musically_musicals", JSON.stringify(musicals));
    localStorage.setItem("musically_reviews", JSON.stringify(reviews));
}

// --- 3. Authentication ---
function checkAuthSession() {
    const savedUser = localStorage.getItem("musically_current_user");
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        loginUserSession(currentUser);
    } else {
        navigateToView("auth");
    }
}

function loginUserSession(user) {
    currentUser = user;
    localStorage.setItem("musically_current_user", JSON.stringify(user));
    
    // UI update for Sidebar Info
    document.getElementById("current-user-name").textContent = user.name;
    document.getElementById("current-user-role").textContent = 
        user.role === "producer" ? "제작사 / 프로듀서" : "일반 관객";
        
    // Show navigation sections accordingly
    const fanNav = document.getElementById("fan-nav");
    const prodNav = document.getElementById("producer-nav");
    
    if (user.role === "producer") {
        prodNav.classList.remove("hidden");
        fanNav.classList.remove("hidden"); // Producers can also browse musicals
        navigateToView("prod-dashboard");
    } else {
        prodNav.classList.add("hidden");
        fanNav.classList.remove("hidden");
        navigateToView("fan-search");
    }
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    
    // Simulating login: Create a session with email username prefix
    const name = email.split("@")[0];
    const role = email.includes("producer") ? "producer" : "fan"; // Auto role mapping for easy testing
    
    const user = { name: name.toUpperCase(), email, role };
    loginUserSession(user);
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const roleElement = document.querySelector('input[name="signup-role"]:checked');
    const role = roleElement ? roleElement.value : "fan";
    
    const user = { name, email, role };
    loginUserSession(user);
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem("musically_current_user");
    
    // Reset forms
    document.getElementById("login-form").reset();
    document.getElementById("signup-form").reset();
    
    navigateToView("auth");
}

function quickLogin(role) {
    const user = role === "producer" 
        ? { name: "오디컴퍼니 (김대표)", email: "producer@odcompany.com", role: "producer" }
        : { name: "뮤덕 김지혜", email: "fan@gmail.com", role: "fan" };
    loginUserSession(user);
}

function switchAuthTab(tab) {
    const tabLogin = document.getElementById("tab-login");
    const tabSignup = document.getElementById("tab-signup");
    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");
    
    if (tab === "login") {
        tabLogin.classList.add("active");
        tabSignup.classList.remove("active");
        loginForm.classList.remove("hidden");
        signupForm.classList.add("hidden");
    } else {
        tabLogin.classList.remove("active");
        tabSignup.classList.add("active");
        loginForm.classList.add("hidden");
        signupForm.classList.remove("hidden");
    }
}

// --- 4. Navigation & Routing ---
function navigateTo(viewName) {
    // Role check logic
    if ((viewName === "prod-dashboard" || viewName === "prod-reviews") && (!currentUser || currentUser.role !== "producer")) {
        alert("⚠️ 제작자 권한이 필요한 분석 메뉴입니다. 프로듀서 계정으로 로그인해 주세요.");
        return;
    }
    navigateToView(viewName);
}

function navigateToView(viewName) {
    activeView = viewName;
    
    // Screen container toggles
    const authScreen = document.getElementById("auth-screen");
    const mainPlatform = document.getElementById("main-platform");
    
    if (viewName === "auth") {
        authScreen.classList.remove("hidden");
        mainPlatform.classList.add("hidden");
        return;
    }
    
    authScreen.classList.add("hidden");
    mainPlatform.classList.remove("hidden");
    
    // Views visibility toggling
    const views = {
        "fan-search": document.getElementById("view-fan-search"),
        "musical-detail": document.getElementById("view-musical-detail"),
        "prod-dashboard": document.getElementById("view-prod-dashboard"),
        "prod-reviews": document.getElementById("view-prod-reviews")
    };
    
    Object.keys(views).forEach(key => {
        if (key === viewName) {
            views[key].classList.remove("hidden");
        } else {
            views[key].classList.add("hidden");
        }
    });
    
    // Sidebar Active Highlights
    const navItems = {
        "fan-search": document.getElementById("btn-fan-search"),
        "prod-dashboard": document.getElementById("btn-prod-dashboard"),
        "prod-reviews": document.getElementById("btn-prod-reviews")
    };
    
    Object.keys(navItems).forEach(key => {
        if (navItems[key]) {
            if (key === viewName) {
                navItems[key].classList.add("active");
            } else {
                navItems[key].classList.remove("active");
            }
        }
    });
    
    // Render view-specific dynamically loaded features
    if (viewName === "fan-search") {
        renderMusicalsGrid();
    } else if (viewName === "prod-dashboard") {
        initProducerDashboard();
    } else if (viewName === "prod-reviews") {
        initProducerReviewsStream();
    }
    
    // Re-create icons for new elements
    lucide.createIcons();
}

// --- 5. Fan Portal - Musicals Grid Search & Detail ---
function renderMusicalsGrid() {
    const grid = document.getElementById("musicals-grid");
    const searchVal = document.getElementById("search-input").value.toLowerCase();
    
    grid.innerHTML = "";
    
    const filtered = musicals.filter(m => {
        const matchesSearch = m.title.toLowerCase().includes(searchVal) || 
                              m.genres.some(g => g.toLowerCase().includes(searchVal));
        const matchesGenre = selectedGenreFilter === "All" || m.genres.includes(selectedGenreFilter);
        return matchesSearch && matchesGenre;
    });
    
    if (filtered.length === 0) {
        grid.innerHTML = `<div class="glass-panel" style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-muted);">
            <i data-lucide="help-circle" style="width: 48px; height: 48px; margin-bottom: 16px;"></i>
            <p>검색 결과가 없습니다. 다른 작품명을 입력해 보세요.</p>
        </div>`;
        lucide.createIcons();
        return;
    }
    
    filtered.forEach(m => {
        const mReviews = reviews.filter(r => r.musicalId === m.id);
        const avg = mReviews.length > 0 
            ? (mReviews.reduce((sum, r) => sum + r.rating, 0) / mReviews.length).toFixed(1)
            : "0.0";
        const widthPct = (parseFloat(avg) / 5) * 100;
        
        const card = document.createElement("div");
        card.className = "musical-card glass-panel";
        card.onclick = () => viewMusicalDetail(m.id);
        
        card.innerHTML = `
            <div class="card-poster-wrapper">
                <img src="${m.poster}" alt="${m.title}" class="card-poster">
                <span class="status-badge ${m.status === 'Closed' ? 'closed' : ''}">
                    ${m.status === 'Closed' ? '공연 종료' : '공연 중'}
                </span>
            </div>
            <div class="card-overlay">
                <span class="card-genres">${m.genres.join(" • ")}</span>
                <h3 class="card-title">${m.title}</h3>
                <div class="rating-display">
                    <div class="stars-outer">
                        <div class="stars-inner" style="width: ${widthPct}%;"></div>
                    </div>
                    <span class="rating-number">${avg} (${mReviews.length}평)</span>
                </div>
                <button class="btn-primary card-btn">피드백 & 분석 보기</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function handleSearch() {
    renderMusicalsGrid();
}

function filterGenre(genre, element) {
    selectedGenreFilter = genre;
    
    // Toggle active chip classes
    const chips = document.querySelectorAll(".filter-chip");
    chips.forEach(c => c.classList.remove("active"));
    element.classList.add("active");
    
    renderMusicalsGrid();
}

// Detail View
function viewMusicalDetail(musicalId) {
    currentMusicalId = musicalId;
    const m = musicals.find(item => item.id === musicalId);
    if (!m) return;
    
    navigateToView("musical-detail");
    
    // Set poster and text
    document.getElementById("detail-poster").src = m.poster;
    document.getElementById("detail-poster").alt = m.title;
    document.getElementById("detail-title").textContent = m.title;
    document.getElementById("detail-genres").textContent = m.genres.join(" • ");
    document.getElementById("detail-synopsis").textContent = m.synopsis;
    
    // Status Badge Customization
    const statusBadge = document.getElementById("detail-status");
    if (m.status === "Closed") {
        statusBadge.textContent = "공연 종료";
        statusBadge.className = "status-badge closed";
    } else {
        statusBadge.textContent = "공연 중";
        statusBadge.className = "status-badge";
    }

    // Cast list
    const castContainer = document.getElementById("detail-cast");
    castContainer.innerHTML = "";
    m.cast.forEach(actor => {
        const actorCard = document.createElement("div");
        actorCard.className = "cast-card";
        actorCard.innerHTML = `
            <div class="cast-avatar">${actor[0]}</div>
            <span class="cast-name">${actor}</span>
        `;
        castContainer.appendChild(actorCard);
    });

    // Load dynamic analysis details
    renderMusicalAnalysis(musicalId);
    renderMusicalReviews(musicalId);
}

function goBackToSearch() {
    navigateToView("fan-search");
}

// Dynamic Analysis on Detail page
function renderMusicalAnalysis(musicalId) {
    const m = musicals.find(item => item.id === musicalId);
    const mReviews = reviews.filter(r => r.musicalId === musicalId);
    
    // Calculate Average Rating
    const avg = mReviews.length > 0 
        ? (mReviews.reduce((sum, r) => sum + r.rating, 0) / mReviews.length).toFixed(1)
        : "0.0";
    document.getElementById("detail-rating-num").textContent = `${avg} / 5.0`;
    document.getElementById("detail-stars-inner").style.width = `${(parseFloat(avg) / 5) * 100}%`;
    
    // Calculate Sentiment ratio
    const total = mReviews.length;
    const positiveCount = mReviews.filter(r => r.sentiment === "Positive").length;
    const posPercent = total > 0 ? Math.round((positiveCount / total) * 100) : 0;
    
    document.getElementById("detail-insight-pos-rate").textContent = `${posPercent}%`;

    // Calculate Favorite Actor
    const actorVotes = {};
    m.cast.forEach(act => actorVotes[act] = 0);
    mReviews.forEach(r => {
        if (actorVotes[r.favActor] !== undefined) {
            actorVotes[r.favActor]++;
        }
    });
    
    let favActor = "-";
    let maxVotes = -1;
    Object.keys(actorVotes).forEach(act => {
        if (actorVotes[act] > maxVotes && actorVotes[act] > 0) {
            maxVotes = actorVotes[act];
            favActor = act;
        }
    });
    document.getElementById("detail-insight-fav-actor").textContent = favActor;

    // Render Mini Sentiment Chart (Doughnut)
    renderDetailSentimentChart(mReviews);
    
    // Render dynamic Keyword Tags (Count matching keyword triggers in reviews)
    renderDynamicKeywords(mReviews, musicalId);
}

function renderDetailSentimentChart(mReviews) {
    const ctx = document.getElementById("detail-sentiment-chart").getContext("2d");
    
    const pos = mReviews.filter(r => r.sentiment === "Positive").length;
    const neu = mReviews.filter(r => r.sentiment === "Neutral").length;
    const neg = mReviews.filter(r => r.sentiment === "Negative").length;
    
    if (chartInstances["detail-sentiment"]) {
        chartInstances["detail-sentiment"].destroy();
    }
    
    chartInstances["detail-sentiment"] = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["긍정", "중립", "부정"],
            datasets: [{
                data: [pos, neu, neg],
                backgroundColor: ["#10b981", "#6b7280", "#ef4444"],
                borderColor: "rgba(7, 8, 15, 0.95)",
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "right",
                    labels: { color: "#9ca3af", font: { family: "Outfit" } }
                }
            },
            cutout: "70%"
        }
    });
}

function renderDynamicKeywords(mReviews, musicalId) {
    const container = document.getElementById("detail-keywords");
    container.innerHTML = "";
    
    // Keyword catalogs per musical
    const dict = {
        phantom: ["가창력", "웅장하다", "감동", "소름", "연출", "오케스트라", "가면"],
        wicked: ["환상적", "신나는", "무대", "우정", "초록", "마법", "감동"],
        chicago: ["재즈", "섹시", "풍자", "라이브밴드", "쇼비즈니스", "유머", "관능"],
        jekyll: ["소름", "몰입감", "비극적", "이중인격", "박력", "반전", "폭력"],
        elizabeth: ["죽음", "화려하다", "드레스", "역사", "비극", "고혹", "토드"]
    };
    
    const defaultKeywords = dict[musicalId] || ["무대", "노래", "감동", "배우"];
    const counts = {};
    defaultKeywords.forEach(k => counts[k] = 0);
    
    mReviews.forEach(r => {
        defaultKeywords.forEach(k => {
            if (r.content.includes(k)) {
                counts[k]++;
            }
        });
    });
    
    // Sort and grab top 4
    const sorted = Object.keys(counts).sort((a,b) => counts[b] - counts[a]);
    const topKeywords = sorted.slice(0, 4);
    
    topKeywords.forEach(kw => {
        const tag = document.createElement("span");
        tag.className = "keyword-tag";
        tag.textContent = `#${kw} (${counts[kw] || 0}건)`;
        container.appendChild(tag);
    });
}

function renderMusicalReviews(musicalId) {
    const container = document.getElementById("detail-reviews-list");
    container.innerHTML = "";
    
    const mReviews = reviews.filter(r => r.musicalId === musicalId).reverse(); // Latest reviews first
    
    if (mReviews.length === 0) {
        container.innerHTML = `<p style="padding: 20px; text-align: center; color: var(--text-muted); font-size: 13px;">첫 번째 리뷰를 남겨 보세요!</p>`;
        return;
    }
    
    mReviews.forEach(r => {
        const widthPct = (r.rating / 5) * 100;
        const reviewEl = document.createElement("div");
        reviewEl.className = "review-item";
        
        // Check if there is a producer note to show
        let prodNotesHTML = "";
        if (r.prodNotes && r.prodNotes.trim() !== "") {
            prodNotesHTML = `
                <div class="prod-action-note">
                    <span class="prod-note-header"><i data-lucide="info"></i>제작자 Action Note</span>
                    <p class="prod-note-text">"${r.prodNotes}"</p>
                </div>
            `;
        }
        
        reviewEl.innerHTML = `
            <div class="review-meta">
                <div class="reviewer-info">
                    <span class="reviewer-name">${r.username}</span>
                    <span class="reviewer-demographics">${translateAge(r.age)} • ${translateGender(r.gender)}</span>
                </div>
                <span class="review-date">${r.date}</span>
            </div>
            <div class="rating-display">
                <div class="stars-outer">
                    <div class="stars-inner" style="width: ${widthPct}%;"></div>
                </div>
                <span class="sentiment-badge ${r.sentiment.toLowerCase()}">${translateSentiment(r.sentiment)}</span>
            </div>
            <p class="review-text">${r.content}</p>
            <div class="review-footer">
                <span class="review-fav-badge"><i data-lucide="user"></i>선호 캐스트: ${r.favActor}</span>
            </div>
            ${prodNotesHTML}
        `;
        container.appendChild(reviewEl);
    });
    lucide.createIcons();
}

// Translations
function translateSentiment(sentiment) {
    if (sentiment === "Positive") return "긍정";
    if (sentiment === "Neutral") return "중립";
    return "부정";
}

function translateAge(age) {
    const map = { "10s": "10대", "20s": "20대", "30s": "30대", "40s": "40대", "50s_above": "50대 이상" };
    return map[age] || age;
}

function translateGender(gender) {
    const map = { "Female": "여성", "Male": "남성", "Other": "기타" };
    return map[gender] || gender;
}

// --- 6. Writing Reviews Modal ---
function openReviewModal() {
    if (!currentMusicalId) return;
    const m = musicals.find(item => item.id === currentMusicalId);
    
    // Clear and prepare inputs
    document.getElementById("review-form").reset();
    document.getElementById("review-musical-id").value = currentMusicalId;
    
    // Populate favorite cast select
    const actorSelect = document.getElementById("review-fav-actor");
    actorSelect.innerHTML = '<option value="" disabled selected>선택하세요...</option>';
    m.cast.forEach(actor => {
        const opt = document.createElement("option");
        opt.value = actor;
        opt.textContent = actor;
        actorSelect.appendChild(opt);
    });
    
    document.getElementById("review-modal").classList.remove("hidden");
    lucide.createIcons();
}

function closeReviewModal() {
    document.getElementById("review-modal").classList.add("hidden");
}

function submitReview(event) {
    event.preventDefault();
    
    const mId = document.getElementById("review-musical-id").value;
    const ratingElement = document.querySelector('input[name="review-rating"]:checked');
    const rating = ratingElement ? parseInt(ratingElement.value) : 5;
    const favActor = document.getElementById("review-fav-actor").value;
    const content = document.getElementById("review-content").value.trim();
    const age = document.getElementById("review-age").value;
    const gender = document.getElementById("review-gender").value;
    
    const username = currentUser ? currentUser.name : "익명의 관객";
    const date = new Date().toISOString().split("T")[0];
    
    // Determine sentiment simple rule
    let sentiment = "Neutral";
    if (rating >= 4) sentiment = "Positive";
    else if (rating <= 2) sentiment = "Negative";
    
    const newRev = {
        id: "rev_" + (reviews.length + 1) + "_" + Date.now(),
        musicalId: mId,
        username,
        rating,
        content,
        favActor,
        age,
        gender,
        date,
        sentiment,
        prodNotes: ""
    };
    
    reviews.push(newRev);
    saveDatabase();
    
    closeReviewModal();
    
    // Refresh Detail views
    viewMusicalDetail(mId);
}

// --- 7. Producer Portal - Analytics Dashboard ---
function initProducerDashboard() {
    // Populate Musical Selector
    const select = document.getElementById("dashboard-musical-select");
    select.innerHTML = '<option value="All">전체 작품</option>';
    musicals.forEach(m => {
        const opt = document.createElement("option");
        opt.value = m.id;
        opt.textContent = m.title;
        select.appendChild(opt);
    });
    
    updateDashboard();
}

function updateDashboard() {
    const selectedId = document.getElementById("dashboard-musical-select").value;
    
    // Filter reviews
    const filteredReviews = selectedId === "All" 
        ? reviews
        : reviews.filter(r => r.musicalId === selectedId);
        
    // Calculate KPI values
    const totalReviews = filteredReviews.length;
    const avgRating = totalReviews > 0 
        ? (filteredReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
        : "0.0";
        
    const positiveReviews = filteredReviews.filter(r => r.sentiment === "Positive").length;
    const negativeReviews = filteredReviews.filter(r => r.sentiment === "Negative").length;
    const sentimentScore = totalReviews > 0 
        ? Math.round(((positiveReviews - negativeReviews) / totalReviews) * 100)
        : 0;
        
    // Top Keyword calculation
    let topKeyword = "-";
    if (totalReviews > 0) {
        const kws = ["가창력", "웅장", "감동", "소름", "재즈", "섹시", "무대", "화려", "스토리", "연출", "음향", "오케스트라"];
        const counts = {};
        kws.forEach(k => counts[k] = 0);
        filteredReviews.forEach(r => {
            kws.forEach(k => {
                if (r.content.includes(k)) counts[k]++;
            });
        });
        const sorted = Object.keys(counts).sort((a,b) => counts[b] - counts[a]);
        topKeyword = counts[sorted[0]] > 0 ? sorted[0] : "-";
    }

    // Set KPI texts
    document.getElementById("kpi-total-reviews").textContent = totalReviews;
    document.getElementById("kpi-avg-rating").textContent = avgRating;
    document.getElementById("kpi-stars-inner").style.width = `${(parseFloat(avgRating) / 5) * 100}%`;
    document.getElementById("kpi-sentiment-score").textContent = (sentimentScore >= 0 ? "+" : "") + sentimentScore + "%";
    document.getElementById("kpi-top-keyword").textContent = topKeyword;
    
    // Render Dashboard Charts
    renderTrendsChart(filteredReviews);
    renderSentimentChart(filteredReviews);
    renderActorsPreferenceChart(filteredReviews, selectedId);
    renderDemographicsChart(filteredReviews);
}

// Chart 1: Feedback Trends (Line Chart)
function renderTrendsChart(filteredReviews) {
    const ctx = document.getElementById("chart-trends").getContext("2d");
    
    // Sort reviews by date and group by date
    const dateGroups = {};
    filteredReviews.forEach(r => {
        if (!dateGroups[r.date]) {
            dateGroups[r.date] = { pos: 0, neg: 0 };
        }
        if (r.sentiment === "Positive") dateGroups[r.date].pos++;
        if (r.sentiment === "Negative") dateGroups[r.date].neg++;
    });
    
    // Get past 7 sorted dates
    const sortedDates = Object.keys(dateGroups).sort().slice(-7);
    
    const posData = sortedDates.map(d => dateGroups[d].pos);
    const negData = sortedDates.map(d => dateGroups[d].neg);
    
    if (chartInstances["dashboard-trends"]) {
        chartInstances["dashboard-trends"].destroy();
    }
    
    chartInstances["dashboard-trends"] = new Chart(ctx, {
        type: "line",
        data: {
            labels: sortedDates,
            datasets: [
                {
                    label: "긍정 피드백 수",
                    data: posData,
                    borderColor: "#10b981",
                    backgroundColor: "rgba(16, 185, 129, 0.1)",
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3
                },
                {
                    label: "부정 피드백 수",
                    data: negData,
                    borderColor: "#ef4444",
                    backgroundColor: "rgba(239, 68, 68, 0.1)",
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: "#9ca3af", font: { family: "Outfit" } } }
            },
            scales: {
                x: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255, 255, 255, 0.05)" } },
                y: { ticks: { color: "#9ca3af", stepSize: 1 }, grid: { color: "rgba(255, 255, 255, 0.05)" } }
            }
        }
    });
}

// Chart 2: Sentiment share (Doughnut Chart)
function renderSentimentChart(filteredReviews) {
    const ctx = document.getElementById("chart-sentiment").getContext("2d");
    
    const pos = filteredReviews.filter(r => r.sentiment === "Positive").length;
    const neu = filteredReviews.filter(r => r.sentiment === "Neutral").length;
    const neg = filteredReviews.filter(r => r.sentiment === "Negative").length;
    
    if (chartInstances["dashboard-sentiment"]) {
        chartInstances["dashboard-sentiment"].destroy();
    }
    
    chartInstances["dashboard-sentiment"] = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["긍정", "중립", "부정"],
            datasets: [{
                data: [pos, neu, neg],
                backgroundColor: ["#10b981", "#6b7280", "#ef4444"],
                borderColor: "rgba(7, 8, 15, 0.95)",
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: { color: "#9ca3af", font: { family: "Outfit" } }
                }
            },
            cutout: "65%"
        }
    });
}

// Chart 3: Cast Preference Ranking (Horizontal Bar Chart)
function renderActorsPreferenceChart(filteredReviews, selectedId) {
    const ctx = document.getElementById("chart-actors").getContext("2d");
    
    // Determine eligible cast list
    let eligibleActors = [];
    if (selectedId === "All") {
        // Collect all cast names across all musicals
        const set = new Set();
        musicals.forEach(m => m.cast.forEach(c => set.add(c)));
        eligibleActors = Array.from(set);
    } else {
        const m = musicals.find(item => item.id === selectedId);
        eligibleActors = m ? m.cast : [];
    }
    
    // Count votes
    const votes = {};
    eligibleActors.forEach(act => votes[act] = 0);
    filteredReviews.forEach(r => {
        if (votes[r.favActor] !== undefined) {
            votes[r.favActor]++;
        }
    });
    
    // Sort actors by votes descending
    const sortedActors = eligibleActors.sort((a,b) => votes[b] - votes[a]).slice(0, 6);
    const votesData = sortedActors.map(act => votes[act]);
    
    if (chartInstances["dashboard-actors"]) {
        chartInstances["dashboard-actors"].destroy();
    }
    
    chartInstances["dashboard-actors"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: sortedActors,
            datasets: [{
                label: "최선호 투표수",
                data: votesData,
                backgroundColor: "rgba(139, 92, 246, 0.65)",
                borderColor: "#8b5cf6",
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { ticks: { color: "#9ca3af", stepSize: 1 }, grid: { color: "rgba(255, 255, 255, 0.05)" } },
                y: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255, 255, 255, 0.05)" } }
            }
        }
    });
}

// Chart 4: Demographics Age & Gender distribution (Grouped Bar Chart)
function renderDemographicsChart(filteredReviews) {
    const ctx = document.getElementById("chart-demographics").getContext("2d");
    
    const ages = ["10s", "20s", "30s", "40s", "50s_above"];
    const labels = ["10대", "20대", "30대", "40대", "50대 이상"];
    
    const femaleData = ages.map(age => filteredReviews.filter(r => r.age === age && r.gender === "Female").length);
    const maleData = ages.map(age => filteredReviews.filter(r => r.age === age && r.gender === "Male").length);
    
    if (chartInstances["dashboard-demographics"]) {
        chartInstances["dashboard-demographics"].destroy();
    }
    
    chartInstances["dashboard-demographics"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "여성",
                    data: femaleData,
                    backgroundColor: "rgba(236, 72, 153, 0.65)",
                    borderColor: "#ec4899",
                    borderWidth: 1,
                    borderRadius: 4
                },
                {
                    label: "남성",
                    data: maleData,
                    backgroundColor: "rgba(14, 165, 233, 0.65)",
                    borderColor: "#0ea5e9",
                    borderWidth: 1,
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: "#9ca3af" } }
            },
            scales: {
                x: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255, 255, 255, 0.05)" } },
                y: { ticks: { color: "#9ca3af", stepSize: 1 }, grid: { color: "rgba(255, 255, 255, 0.05)" } }
            }
        }
    });
}

// --- 8. Producer Portal - Feedback Stream Manage ---
function initProducerReviewsStream() {
    // Populate filter selectors
    const select = document.getElementById("filter-stream-musical");
    select.innerHTML = '<option value="All">전체 작품</option>';
    musicals.forEach(m => {
        const opt = document.createElement("option");
        opt.value = m.id;
        opt.textContent = m.title;
        select.appendChild(opt);
    });

    filterReviewsStream();
}

function filterReviewsStream() {
    const selectedMusical = document.getElementById("filter-stream-musical").value;
    const selectedSentiment = document.getElementById("filter-stream-sentiment").value;
    const selectedRating = document.getElementById("filter-stream-rating").value;
    
    const container = document.getElementById("prod-reviews-stream");
    container.innerHTML = "";
    
    const filtered = reviews.filter(r => {
        const matchesMusical = selectedMusical === "All" || r.musicalId === selectedMusical;
        const matchesSentiment = selectedSentiment === "All" || r.sentiment === selectedSentiment;
        
        let matchesRating = true;
        if (selectedRating === "5") matchesRating = r.rating === 5;
        else if (selectedRating === "4") matchesRating = r.rating >= 4;
        else if (selectedRating === "3") matchesRating = r.rating <= 3;
        
        return matchesMusical && matchesSentiment && matchesRating;
    }).reverse(); // Latest reviews first
    
    // Update Stats Card
    document.getElementById("stream-count-filtered").textContent = `${filtered.length}건`;
    const positiveCount = filtered.filter(r => r.sentiment === "Positive").length;
    const posPct = filtered.length > 0 ? Math.round((positiveCount / filtered.length) * 100) : 0;
    document.getElementById("stream-pos-percentage").textContent = `${posPct}%`;
    
    if (filtered.length === 0) {
        container.innerHTML = `<div style="padding: 40px; text-align: center; color: var(--text-muted);">조건에 맞는 피드백 리뷰가 없습니다.</div>`;
        return;
    }
    
    filtered.forEach(r => {
        const m = musicals.find(item => item.id === r.musicalId);
        const widthPct = (r.rating / 5) * 100;
        
        const reviewEl = document.createElement("div");
        reviewEl.className = "review-item";
        
        let prodNotesHTML = "";
        if (r.prodNotes && r.prodNotes.trim() !== "") {
            prodNotesHTML = `
                <div class="prod-action-note">
                    <span class="prod-note-header"><i data-lucide="info"></i>제작자 Action Note</span>
                    <p class="prod-note-text">"${r.prodNotes}"</p>
                </div>
            `;
        }
        
        reviewEl.innerHTML = `
            <div class="review-meta">
                <div class="reviewer-info">
                    <strong style="color: var(--primary-color);">${m ? m.title.split(" (")[0] : ""}</strong>
                    <span class="reviewer-name">| ${r.username}</span>
                    <span class="reviewer-demographics">${translateAge(r.age)} • ${translateGender(r.gender)}</span>
                </div>
                <span class="review-date">${r.date}</span>
            </div>
            <div class="rating-display">
                <div class="stars-outer">
                    <div class="stars-inner" style="width: ${widthPct}%;"></div>
                </div>
                <span class="sentiment-badge ${r.sentiment.toLowerCase()}">${translateSentiment(r.sentiment)}</span>
            </div>
            <p class="review-text">${r.content}</p>
            <div class="review-footer">
                <span>선호 캐스트: ${r.favActor}</span>
                <button class="btn-secondary btn-sm" onclick="openProdNoteModal('${r.id}')">
                    <i data-lucide="edit-3" style="width:14px; margin-right:4px;"></i> 
                    ${r.prodNotes ? '액션 노트 수정' : '액션 노트 작성'}
                </button>
            </div>
            ${prodNotesHTML}
        `;
        container.appendChild(reviewEl);
    });
    lucide.createIcons();
}

// --- 9. Producer Action Notes Modal ---
function openProdNoteModal(reviewId) {
    const r = reviews.find(item => item.id === reviewId);
    if (!r) return;
    
    document.getElementById("prod-note-review-id").value = reviewId;
    document.getElementById("prod-note-content").value = r.prodNotes || "";
    
    document.getElementById("prod-note-modal").classList.remove("hidden");
    lucide.createIcons();
}

function closeProdNoteModal() {
    document.getElementById("prod-note-modal").classList.add("hidden");
}

function submitProdNote(event) {
    event.preventDefault();
    const rId = document.getElementById("prod-note-review-id").value;
    const content = document.getElementById("prod-note-content").value.trim();
    
    const idx = reviews.findIndex(r => r.id === rId);
    if (idx !== -1) {
        reviews[idx].prodNotes = content;
        saveDatabase();
    }
    
    closeProdNoteModal();
    filterReviewsStream(); // Refresh stream
}
