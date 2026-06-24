// Available screenshots list (loaded dynamically from images/ directory)
let availableImages = [];

async function fetchAvailableImages() {
    try {
        const response = await fetch('images/');
        if (!response.ok) throw new Error("Could not fetch directory listing");
        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const links = doc.querySelectorAll('a');
        const images = [];
        links.forEach(link => {
            const href = decodeURIComponent(link.getAttribute('href'));
            // Filter image files (avoid parent directory links like '../' or '.DS_Store')
            if (href.match(/\.(png|jpe?g|PNG|JPG|JPEG)$/i) && !href.startsWith('..')) {
                images.push(href);
            }
        });
        return images;
    } catch (e) {
        console.warn("Directory listing not available or failed. Falling back to default list.", e);
        return [
            "IMG_6993 2.PNG",
            "IMG_7002.PNG",
            "IMG_7546.PNG",
            "Simulator Screenshot - iPhone 17 Pro - 2026-06-02 at 21.46.37.png",
            "Simulator Screenshot - iPhone 17 Pro - 2026-06-02 at 23.01.14.png",
            "Simulator Screenshot - iPhone 17 Pro - 2026-06-02 at 23.03.22.png",
            "Simulator Screenshot - iPhone 17 Pro - 2026-06-02 at 23.22.52.png",
            "Simulator Screenshot - iPhone 17 Pro - 2026-06-02 at 23.27.37.png",
            "Simulator Screenshot - iPhone 17 Pro - 2026-06-02 at 23.32.01.png",
            "Simulator Screenshot - iPhone 17 Pro - 2026-06-02 at 23.43.36.png",
            "Simulator Screenshot - iPhone 17 Pro - 2026-06-02 at 23.47.29.png",
            "查看最近的照片 2.png"
        ];
    }
}

// Presets data for Screenshot Generator
const presets = {
    "1": {
        title: "探索宇宙社交星轨",
        subtitle: "基于沟通频次与亲密热度，可视化你的人际星空",
        titleColor: "#FFFFFF",
        subColor: "#8BAFBA",
        gradient: "cosmic",
        color1: "#07131B",
        color2: "#1B3541",
        image: "IMG_6993 2.PNG",
        deviceColor: "titanium-silver",
        scale: 76,
        yOffset: 120,
        rotate: 0,
        textPosition: "top"
    },
    "2": {
        title: "情感时空信箱",
        subtitle: "寄一封写给未来的信，让思念与感动如期而至",
        titleColor: "#FFFFFF",
        subColor: "#D6B4C8",
        gradient: "sunset",
        color1: "#16112c",
        color2: "#3b1d31",
        image: "把英文去掉_2K_202605080253.jpeg",
        deviceColor: "titanium-gold",
        scale: 76,
        yOffset: 120,
        rotate: 0,
        textPosition: "top"
    },
    "3": {
        title: "卡片式深度交流记录",
        subtitle: "记录点滴相处的瞬间，为日常交流打分情感温度",
        titleColor: "#FFFFFF",
        subColor: "#8BC8C5",
        gradient: "cyan",
        color1: "#05161c",
        color2: "#0d383b",
        image: "留言.jpg",
        deviceColor: "titanium-black",
        scale: 76,
        yOffset: 120,
        rotate: 0,
        textPosition: "top"
    },
    "4": {
        title: "心愿清单与贴心待办",
        subtitle: "不错过任何重要纪念日，为最亲密的人备忘待办",
        titleColor: "#FFFFFF",
        subColor: "#9BC5B3",
        gradient: "aurora",
        color1: "#091916",
        color2: "#123d30",
        image: "标签.jpg",
        deviceColor: "titanium-blue",
        scale: 76,
        yOffset: 120,
        rotate: 0,
        textPosition: "top"
    }
};

// Default Workspace Draft (Metadata & ASO & Checklist)
const defaultDraft = {
    appName: "SocialGraphy",
    subtitle: "宇宙人际关系网",
    promoText: "可视化人际引力星网，给未来的时空信箱。留存每一次深度相处与感动。",
    description: `【可视化的宇宙人际星轨】
将通讯录中的关系，通过精妙的轨道引力与行星模型进行可视化呈现。基于你与好友的交流与感悟频度，智能计算星球的大小与亮度，直观理清你的社交引力中心。

【情感日志与心有灵犀】
为每一次有深度的相处、留言、回忆撰写信件与感悟。提供“感激”、“温暖”、“中立”等情感温度打分，留存当下最真实的关系底色，绘制你们专属的情感轨迹。

【寄给未来的时空信箱】
独具仪式感的写信设计。支持设置未来的解锁时间（可以是一个月、一年或数年后），信件在到达投递日之前将保持封存状态，让思念与期望交予时间来开启。

【重要纪念日与贴心待办】
为最亲密的核心好友创建纪念日备忘和日常待办。不错过每一个生日、节日与约定，为你最牵挂的行星打理好每一项心愿清单。

【纯本地与iCloud隐私保障】
您的社交人际网完全属于您。SocialGraphy 依靠 iCloud (CloudKit) 进行多端同步，数据存放在用户自己的个人 iCloud 盘中，开发者无法访问、共享或收集任何联系人隐私，安全无忧。`,
    keywords: "社交,人际关系,时间胶囊,心愿单,纪念日,日历备忘,通讯录备份,人脉管理,情感记录",
    supportUrl: "https://github.com/arcade/socialgraphy2/issues",
    privacyUrl: "https://arcade.github.io/socialgraphy2/privacy.html",
    demoUser: "reviewer@socialgraphy.app",
    demoPass: "Reviewer2026!",
    reviewNotes: "审核账号中已经预置了一批人际关系示例，包括“核心家庭”、“同事”等轨道，并附带了若干封未来的时空信件以供直接体验和审核。",
    policyEmail: "support@socialgraphy.app",
    checkedTasks: []
};

// State Object
let state = {
    draft: JSON.parse(JSON.stringify(defaultDraft)),
    screenshots: {
        title: "探索宇宙社交星轨",
        subtitle: "基于沟通频次与亲密热度，可视化你的人际星空",
        titleColor: "#FFFFFF",
        subColor: "#8BAFBA",
        gradient: "cosmic",
        color1: "#07131B",
        color2: "#1B3541",
        imageName: "IMG_6993 2.PNG",
        deviceColor: "titanium-silver",
        scale: 76,
        yOffset: 120,
        rotate: 0,
        textPosition: "top"
    }
};

// Image caches and stars
let currentImage = null; 
const loadedImagesCache = {}; 
let starPositions = []; 

// ==================== DOM ELEMENTS ====================
// Tab buttons & Panels
const tabButtons = document.querySelectorAll(".tab-btn");
const sidebarPanels = document.querySelectorAll(".sidebar-panel");
const previewPanels = document.querySelectorAll(".preview-pane");

// Tab 1 Elements (Screenshot)
const canvas = document.getElementById("screenshot-canvas");
const ctx = canvas.getContext("2d");
const inputTitle = document.getElementById("input-title");
const inputSubtitle = document.getElementById("input-subtitle");
const inputTitleColor = document.getElementById("input-title-color");
const inputSubColor = document.getElementById("input-sub-color");
const bgGradColor1 = document.getElementById("bg-color-1");
const bgGradColor2 = document.getElementById("bg-color-2");
const toggleStars = document.getElementById("toggle-stars");
const toggleGlow = document.getElementById("toggle-glow");
const deviceColor = document.getElementById("device-color");
const deviceScale = document.getElementById("device-scale");
const scaleVal = document.getElementById("scale-val");
const deviceYOffset = document.getElementById("device-y-offset");
const yVal = document.getElementById("y-val");
const deviceRotate = document.getElementById("device-rotate");
const rotateVal = document.getElementById("rotate-val");
const exportResolution = document.getElementById("export-resolution");
const previewResTag = document.getElementById("preview-res-tag");
const btnExport = document.getElementById("btn-export");
const fileInput = document.getElementById("file-input");
const screenshotPool = document.getElementById("screenshot-pool");

// Tab 2 Elements (Metadata & ASO)
const metaAppName = document.getElementById("meta-app-name");
const metaSubtitle = document.getElementById("meta-subtitle");
const metaPromo = document.getElementById("meta-promo");
const metaDesc = document.getElementById("meta-desc");
const metaKeywords = document.getElementById("meta-keywords");
const metaSupport = document.getElementById("meta-support");
const metaPrivacy = document.getElementById("meta-privacy");
const metaDemoUser = document.getElementById("meta-demo-user");
const metaDemoPass = document.getElementById("meta-demo-pass");
const metaNotes = document.getElementById("meta-notes");

const cntAppName = document.getElementById("cnt-app-name");
const cntSubtitle = document.getElementById("cnt-subtitle");
const cntKeywords = document.getElementById("cnt-keywords");
const cntPromo = document.getElementById("cnt-promo");
const cntDesc = document.getElementById("cnt-desc");
const asoAnalyzer = document.getElementById("aso-analyzer");

// Tab 2 Mockup Binding Targets
const mockBindAppNameList = document.querySelectorAll(".mock-bind-appname");
const mockBindSubtitleList = document.querySelectorAll(".mock-bind-subtitle");
const mockBindPromo = document.querySelector(".mock-bind-promo");
const mockBindDesc = document.querySelector(".mock-bind-desc");
const mockStoreScreenshot1 = document.getElementById("mock-store-screenshot-1");

// Tab 3 Elements (Checklist & Policy)
const policyEmail = document.getElementById("policy-email");
const policyTextOutput = document.getElementById("policy-text-output");
const btnCopyPolicy = document.getElementById("btn-copy-policy");

// Backup & Load actions
const btnExportDraft = document.getElementById("btn-export-draft");
const btnImportDraft = document.getElementById("btn-import-draft");
const draftFileInput = document.getElementById("draft-file-input");

// ==================== TAB NAVIGATION LOGIC ====================
tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        
        // Update nav buttons
        tabButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        // Update body state class without wiping theme
        document.body.classList.remove("tab-screenshots-active", "tab-metadata-active", "tab-checklist-active");
        document.body.classList.add(`tab-${tab}-active`);
        
        // Update panels visibility
        sidebarPanels.forEach(p => p.classList.remove("active"));
        previewPanels.forEach(p => p.classList.remove("active"));
        
        document.getElementById(`panel-${tab}`).classList.add("active");
        
        if (tab === 'screenshots') {
            document.getElementById("preview-panel-screenshots").classList.add("active");
            draw();
        } else if (tab === 'metadata') {
            document.getElementById("preview-panel-metadata").classList.add("active");
            // Render current canvas snapshot as first mockup thumbnail
            mockStoreScreenshot1.src = canvas.toDataURL("image/png");
        } else if (tab === 'checklist') {
            document.getElementById("preview-panel-checklist").classList.add("active");
            generatePrivacyPolicy();
        }
    });
});

// ==================== SEEDED BACKGROUND STARS ====================
function initStars(count) {
    starPositions = [];
    for (let i = 0; i < count; i++) {
        starPositions.push({
            x: Math.random(),
            y: Math.random(),
            radius: Math.random() * 1.8 + 0.8,
            opacity: Math.random() * 0.5 + 0.15
        });
    }
}

// ==================== DRAFT LOAD & PERSISTENCE ====================
function saveDraftToStorage() {
    // Collect Metadata inputs
    state.draft.appName = metaAppName.value;
    state.draft.subtitle = metaSubtitle.value;
    state.draft.promoText = metaPromo.value;
    state.draft.description = metaDesc.value;
    state.draft.keywords = metaKeywords.value;
    state.draft.supportUrl = metaSupport.value;
    state.draft.privacyUrl = metaPrivacy.value;
    state.draft.demoUser = metaDemoUser.value;
    state.draft.demoPass = metaDemoPass.value;
    state.draft.reviewNotes = metaNotes.value;
    state.draft.policyEmail = policyEmail.value;
    
    // Collect Checklist
    state.draft.checkedTasks = [];
    document.querySelectorAll(".checklist-items input[type='checkbox']").forEach(cb => {
        if (cb.checked) {
            state.draft.checkedTasks.push(cb.dataset.task);
        }
    });

    // Collect Screenshot configurations
    state.screenshots.title = inputTitle.value;
    state.screenshots.subtitle = inputSubtitle.value;
    state.screenshots.titleColor = inputTitleColor.value;
    state.screenshots.subColor = inputSubColor.value;
    state.screenshots.gradient = document.querySelector(".grad-dot.active")?.dataset.grad || "cosmic";
    state.screenshots.color1 = bgGradColor1.value;
    state.screenshots.color2 = bgGradColor2.value;
    state.screenshots.imageName = currentImageName;
    state.screenshots.deviceColor = deviceColor.value;
    state.screenshots.scale = parseInt(deviceScale.value);
    state.screenshots.yOffset = parseInt(deviceYOffset.value);
    state.screenshots.rotate = parseInt(deviceRotate.value);
    state.screenshots.textPosition = document.querySelector(`input[name="text-position"]:checked`).value;

    localStorage.setItem("socialgraphy_submission_draft", JSON.stringify(state));
}

function loadDraftFromStorage() {
    const raw = localStorage.getItem("socialgraphy_submission_draft");
    if (raw) {
        try {
            const parsed = JSON.parse(raw);
            if (parsed.draft) state.draft = parsed.draft;
            if (parsed.screenshots) {
                state.screenshots = parsed.screenshots;
                // If saved titles are empty due to the initial empty state bug, load preset 1 defaults
                if (!state.screenshots.title && !state.screenshots.subtitle) {
                    state.screenshots.title = presets["1"].title;
                    state.screenshots.subtitle = presets["1"].subtitle;
                    state.screenshots.titleColor = presets["1"].titleColor;
                    state.screenshots.subColor = presets["1"].subColor;
                }
            }
        } catch (e) {
            console.error("Failed to load draft from localStorage. Using defaults.", e);
        }
    } else {
        // First load, populate screenshots with Preset 1 defaults
        state.screenshots = JSON.parse(JSON.stringify(presets["1"]));
        state.screenshots.imageName = presets["1"].image;
    }
    applyDraftToUI();
}

function applyDraftToUI() {
    // 1. Metadata
    metaAppName.value = state.draft.appName;
    metaSubtitle.value = state.draft.subtitle;
    metaPromo.value = state.draft.promoText;
    metaDesc.value = state.draft.description;
    metaKeywords.value = state.draft.keywords;
    metaSupport.value = state.draft.supportUrl;
    metaPrivacy.value = state.draft.privacyUrl;
    metaDemoUser.value = state.draft.demoUser;
    metaDemoPass.value = state.draft.demoPass;
    metaNotes.value = state.draft.reviewNotes;
    policyEmail.value = state.draft.policyEmail;

    // 2. Checklist checkboxes
    document.querySelectorAll(".checklist-items input[type='checkbox']").forEach(cb => {
        cb.checked = state.draft.checkedTasks.includes(cb.dataset.task);
    });

    // 3. Screenshots Control values
    inputTitle.value = state.screenshots.title;
    inputSubtitle.value = state.screenshots.subtitle;
    inputTitleColor.value = state.screenshots.titleColor;
    inputSubColor.value = state.screenshots.subColor;
    bgGradColor1.value = state.screenshots.color1;
    bgGradColor2.value = state.screenshots.color2;
    deviceColor.value = state.screenshots.deviceColor;
    deviceScale.value = state.screenshots.scale;
    scaleVal.textContent = `${state.screenshots.scale}%`;
    deviceYOffset.value = state.screenshots.yOffset;
    yVal.textContent = state.screenshots.yOffset;
    deviceRotate.value = state.screenshots.rotate;
    rotateVal.textContent = `${state.screenshots.rotate}°`;

    document.querySelectorAll(`input[name="text-position"]`).forEach(radio => {
        radio.checked = radio.value === state.screenshots.textPosition;
    });

    document.querySelectorAll(".grad-dot").forEach(dot => {
        if (dot.dataset.grad === state.screenshots.gradient) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });

    // Sync input character limits and store preview mapping
    updateMetadataStats();
    
    // Select correct screenshot thumbnail
    let targetImage = state.screenshots.imageName;
    if (!availableImages.includes(targetImage) && availableImages.length > 0) {
        targetImage = availableImages[0];
    }

    selectScreenshot(targetImage, () => {
        document.querySelectorAll(".img-thumb").forEach(thumb => {
            if (thumb.dataset.name === targetImage) {
                thumb.classList.add("active");
            } else {
                thumb.classList.remove("active");
            }
        });
    });
}

// Export draft JSON file
btnExportDraft.addEventListener("click", () => {
    saveDraftToStorage();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const link = document.createElement("a");
    link.setAttribute("href", dataStr);
    link.setAttribute("download", `socialgraphy_submission_draft_${new Date().toISOString().slice(0,10)}.json`);
    link.click();
});

// Import draft JSON file
btnImportDraft.addEventListener("click", () => {
    draftFileInput.click();
});

draftFileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const parsed = JSON.parse(event.target.result);
            if (parsed.draft && parsed.screenshots) {
                state = parsed;
                applyDraftToUI();
                saveDraftToStorage();
                alert("上架草稿备份导入成功！");
            } else {
                alert("无效的备份文件结构！");
            }
        } catch (e) {
            alert("文件解析错误！请输入正确的 JSON 备份文件。");
        }
    };
    reader.readAsText(file);
});

// ==================== METADATA & ASO STATISTICS ====================
function updateMetadataStats() {
    const appName = metaAppName.value;
    const subtitle = metaSubtitle.value;
    const promo = metaPromo.value;
    const desc = metaDesc.value;
    const keywords = metaKeywords.value;

    // Character counters
    cntAppName.textContent = `${appName.length} / 30`;
    cntAppName.className = appName.length > 30 ? "counter warn" : "counter";

    cntSubtitle.textContent = `${subtitle.length} / 30`;
    cntSubtitle.className = subtitle.length > 30 ? "counter warn" : "counter";

    cntPromo.textContent = `${promo.length} / 170`;
    cntPromo.className = promo.length > 170 ? "counter warn" : "counter";

    cntDesc.textContent = `${desc.length} / 4000`;
    cntDesc.className = desc.length > 4000 ? "counter warn" : "counter";

    cntKeywords.textContent = `${keywords.length} / 100 字符`;
    cntKeywords.className = keywords.length > 100 ? "counter warn" : "counter";

    // Bind metadata to iOS App Store UI mockups
    mockBindAppNameList.forEach(el => el.textContent = appName || "SocialGraphy");
    mockBindSubtitleList.forEach(el => el.textContent = subtitle || "宇宙人际星轨");
    mockBindPromo.textContent = promo || "这是应用宣传文案内容。无需发版随时更新。";
    mockBindDesc.textContent = desc || "应用详细说明介绍文案...";

    // ASO Keywords Check
    analyzeKeywords(keywords);
}

function analyzeKeywords(keywordsText) {
    asoAnalyzer.innerHTML = "";
    if (!keywordsText.trim()) return;

    // Split keywords
    const rawList = keywordsText.split(/[,，]/); // Allow English and Chinese commas
    const list = rawList.map(w => w.trim()).filter(w => w.length > 0);

    const dupes = [];
    const tooLong = [];
    const seen = new Set();

    list.forEach(word => {
        if (seen.has(word.toLowerCase())) {
            dupes.push(word);
        } else {
            seen.add(word.toLowerCase());
        }

        if (word.length > 30) {
            tooLong.push(word);
        }
    });

    // Render Duplicates Warnings
    if (dupes.length > 0) {
        const dupeAlert = document.createElement("div");
        dupeAlert.className = "aso-alert";
        dupeAlert.innerHTML = `⚠️ <strong>发现重复词汇：</strong> ${dupes.join(', ')}。重复输入没有额外权重，会占用宝贵的 100 字符限制。`;
        asoAnalyzer.appendChild(dupeAlert);
    }

    // Render length warning (Single terms max 30 chars)
    if (tooLong.length > 0) {
        const lengthAlert = document.createElement("div");
        lengthAlert.className = "aso-alert";
        lengthAlert.innerHTML = `⚠️ <strong>词汇过长 (>30字)：</strong> ${tooLong.join(', ')}。苹果单词检索长度限制为 30 个字。`;
        asoAnalyzer.appendChild(lengthAlert);
    }

    // Success Info
    if (dupes.length === 0 && tooLong.length === 0) {
        const successInfo = document.createElement("div");
        successInfo.className = "aso-success-info";
        successInfo.innerHTML = `✨ 关键词结构良好！已解析 <strong>${list.length}</strong> 个索引词，字符长度安全。`;
        asoAnalyzer.appendChild(successInfo);
    }
}

// Bind input listeners for meta fields
[metaAppName, metaSubtitle, metaPromo, metaDesc, metaKeywords, metaSupport, metaPrivacy, metaDemoUser, metaDemoPass, metaNotes].forEach(el => {
    el.addEventListener("input", () => {
        updateMetadataStats();
        saveDraftToStorage();
    });
});

// ==================== CHECKLIST LOGIC ====================
document.querySelectorAll(".checklist-items input[type='checkbox']").forEach(cb => {
    cb.addEventListener("change", () => {
        saveDraftToStorage();
    });
});

// ==================== PRIVACY POLICY GENERATOR ====================
function generatePrivacyPolicy() {
    const appName = metaAppName.value || "SocialGraphy";
    const email = policyEmail.value || "support@socialgraphy.app";
    const dateStr = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '-');

    const markdown = `# ${appName} 隐私政策

本隐私政策适用于由 Arcade 开发的移动应用程序 "${appName}"（以下简称“本服务”）。

本政策更新于：${dateStr}

## 1. 我们的隐私理念
我们高度重视您的隐私。我们的核心开发理念是 **数据所有权归用户所有**。因此，本服务被设计为纯本地运行的人际关系记录与时间信件助手。

## 2. 数据收集与存储
本服务使用您的个人苹果 iCloud 账户（通过 **Apple CloudKit** 服务）在您的不同 iOS/macOS 设备之间安全同步数据。
*   **个人人际网络与数据**：包括联系人姓名、生日、留言记录、关系温度打分、心愿单和待办列表。这些数据直接存放于本服务本地沙盒数据库中。
*   **云端备份与同步**：在开启同步的情况下，所有数据存储在您个人的私有 iCloud 数据库中。
*   **开发者不拥有访问权**：我们（开发者）不设立任何外部服务器，不收集、不缓存、不读取、也无法接触到您的任何社交关系或信件记录。

## 3. 第三方服务与共享
本服务不会向任何第三方转售、共享、分享或披露您的社交关系数据，因为我们根本无法获取这些数据。

## 4. 数据保留与删除
您在应用中记录的所有数据在本地和您的 iCloud 备份中保留，除非您手动删除。您可以随时在应用内执行删除，或在苹果系统设置的“iCloud - 管理储存空间”中完全清除本服务的数据备份。

## 5. 联系我们
如果您对本服务或本隐私政策有任何疑问，请通过以下电子邮件与我们联系：
📧 **${email}**`;

    policyTextOutput.value = markdown;
}

policyEmail.addEventListener("input", () => {
    generatePrivacyPolicy();
    saveDraftToStorage();
});

btnCopyPolicy.addEventListener("click", () => {
    policyTextOutput.select();
    document.execCommand("copy");
    alert("隐私政策 Markdown 文本已复制到剪贴板！");
});

// ==================== SCREENSHOT POOL & DRAWING ====================
function loadThumbnails() {
    screenshotPool.innerHTML = "";
    availableImages.forEach(imgName => {
        const thumb = document.createElement("div");
        thumb.className = "img-thumb";
        thumb.style.backgroundImage = `url('images/${encodeURIComponent(imgName)}')`;
        thumb.dataset.name = imgName;
        thumb.title = imgName;

        thumb.addEventListener("click", () => {
            document.querySelectorAll(".img-thumb").forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");
            selectScreenshot(imgName);
        });

        screenshotPool.appendChild(thumb);
    });
}

function selectScreenshot(imgName, callback) {
    currentImageName = imgName;
    
    if (loadedImagesCache[imgName]) {
        currentImage = loadedImagesCache[imgName];
        draw();
        saveDraftToStorage();
        if (callback) callback();
        return;
    }

    const img = new Image();
    img.src = `images/${imgName}`;
    img.onload = () => {
        loadedImagesCache[imgName] = img;
        currentImage = img;
        draw();
        saveDraftToStorage();
        if (callback) callback();
    };
    img.onerror = () => {
        console.error("Failed to load image:", imgName);
    };
}

fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
            currentImageName = "custom_" + file.name;
            currentImage = img;
            document.querySelectorAll(".img-thumb").forEach(t => t.classList.remove("active"));
            draw();
            saveDraftToStorage();
        };
    };
    reader.readAsDataURL(file);
});

// Presets Template clicks
document.querySelectorAll(".btn-preset").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".btn-preset").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        applyPreset(btn.dataset.preset);
    });
});

function applyPreset(presetId) {
    const data = presets[presetId];
    if (!data) return;

    inputTitle.value = data.title;
    inputSubtitle.value = data.subtitle;
    inputTitleColor.value = data.titleColor;
    inputSubColor.value = data.subColor;
    bgGradColor1.value = data.color1;
    bgGradColor2.value = data.color2;
    deviceColor.value = data.deviceColor;
    deviceScale.value = data.scale;
    scaleVal.textContent = `${data.scale}%`;
    deviceYOffset.value = data.yOffset;
    yVal.textContent = data.yOffset;
    deviceRotate.value = data.rotate;
    rotateVal.textContent = `${data.rotate}°`;
    
    document.querySelectorAll(`input[name="text-position"]`).forEach(radio => {
        radio.checked = radio.value === data.textPosition;
    });

    document.querySelectorAll(".grad-dot").forEach(dot => {
        if (dot.dataset.grad === data.gradient) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });

    let targetImage = data.image;
    if (!availableImages.includes(targetImage) && availableImages.length > 0) {
        targetImage = availableImages[0];
    }

    const thumbs = document.querySelectorAll(".img-thumb");
    thumbs.forEach(thumb => {
        if (thumb.dataset.name === targetImage) {
            thumb.classList.add("active");
        } else {
            thumb.classList.remove("active");
        }
    });

    selectScreenshot(targetImage);
}

// Background preset dots
document.querySelectorAll(".grad-dot").forEach(dot => {
    dot.addEventListener("click", () => {
        document.querySelectorAll(".grad-dot").forEach(d => d.classList.remove("active"));
        dot.classList.add("active");
        
        let c1, c2;
        switch(dot.dataset.grad) {
            case "cosmic": c1 = "#07131B"; c2 = "#1B3541"; break;
            case "sunset": c1 = "#16112c"; c2 = "#3b1d31"; break;
            case "cyan": c1 = "#05161c"; c2 = "#0d383b"; break;
            case "aurora": c1 = "#091916"; c2 = "#123d30"; break;
            case "dark": c1 = "#0b0c10"; c2 = "#1f2833"; break;
        }
        bgGradColor1.value = c1;
        bgGradColor2.value = c2;
        draw();
        saveDraftToStorage();
    });
});

// Inputs change drawing trigger
[inputTitle, inputSubtitle, inputTitleColor, inputSubColor, bgGradColor1, bgGradColor2, toggleStars, toggleGlow, deviceColor].forEach(el => {
    el.addEventListener("input", () => {
        draw();
        saveDraftToStorage();
    });
});

deviceScale.addEventListener("input", (e) => {
    scaleVal.textContent = `${e.target.value}%`;
    draw();
    saveDraftToStorage();
});

deviceYOffset.addEventListener("input", (e) => {
    yVal.textContent = e.target.value;
    draw();
    saveDraftToStorage();
});

deviceRotate.addEventListener("input", (e) => {
    rotateVal.textContent = `${e.target.value}°`;
    draw();
    saveDraftToStorage();
});

document.querySelectorAll(`input[name="text-position"]`).forEach(radio => {
    radio.addEventListener("change", () => {
        draw();
        saveDraftToStorage();
    });
});

exportResolution.addEventListener("change", (e) => {
    const val = e.target.value;
    if (val === "6.7") {
        canvas.width = 1290;
        canvas.height = 2796;
        previewResTag.textContent = "1290 × 2796 px";
    } else if (val === "6.5") {
        canvas.width = 1242;
        canvas.height = 2688;
        previewResTag.textContent = "1242 × 2688 px";
    } else if (val === "5.5") {
        canvas.width = 1242;
        canvas.height = 2208;
        previewResTag.textContent = "1242 × 2208 px";
    }
    draw();
});

// Canvas rendering
function draw() {
    const W = canvas.width;
    const H = canvas.height;

    // 1. Draw Background
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, bgGradColor1.value);
    grad.addColorStop(1, bgGradColor2.value);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // 2. Draw Stars
    if (toggleStars.checked) {
        ctx.save();
        starPositions.forEach(star => {
            ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            ctx.beginPath();
            ctx.arc(star.x * W, star.y * H, star.radius, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.restore();
    }

    const scale = parseInt(deviceScale.value) / 100;
    const yOff = parseInt(deviceYOffset.value);
    const rotationDeg = parseInt(deviceRotate.value);
    const textPos = document.querySelector(`input[name="text-position"]:checked`).value;

    const isClassic = document.getElementById("export-resolution").value === "5.5";
    const devW = 900 * scale;
    const devH = isClassic ? 1879 * scale : 1950 * scale;
    const devX = W / 2;
    let devY = H / 2;
    if (textPos === "top") {
        devY = H * 0.59 + yOff;
    } else {
        devY = H * 0.41 + yOff;
    }

    // 3. Draw Glow Behind Device
    if (toggleGlow.checked) {
        ctx.save();
        const radialGrad = ctx.createRadialGradient(devX, devY, 50, devX, devY, devH * 0.65);
        const glowColor = inputSubColor.value;
        radialGrad.addColorStop(0, hexToRgbA(glowColor, 0.28));
        radialGrad.addColorStop(0.5, hexToRgbA(glowColor, 0.08));
        radialGrad.addColorStop(1, 'transparent');
        
        ctx.fillStyle = radialGrad;
        ctx.beginPath();
        ctx.arc(devX, devY, devH * 0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // 4. Draw Device Mockup
    ctx.save();
    ctx.translate(devX, devY);
    if (rotationDeg !== 0) {
        ctx.rotate((rotationDeg * Math.PI) / 180);
    }
    drawPhoneMockup(ctx, -devW / 2, -devH / 2, devW, devH);
    ctx.restore();

    // 5. Draw Text
    drawCaptions(W, H, textPos);
}

function hexToRgbA(hex, alpha) {
    let c;
    if(/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)){
        c= hex.substring(1).split('');
        if(c.length== 3){
            c= [c[0], c[0], c[1], c[1], c[2], c[2]];
        }
        c= '0x' + c.join('');
        return 'rgba('+[(c>>16)&255, (c>>8)&255, c&255].join(',')+','+alpha+')';
    }
    return `rgba(255, 255, 255, ${alpha})`;
}

// Draw image centered and cropped (like background-size: cover / object-fit: cover)
function drawImageCover(ctx, img, sx, sy, sw, sh) {
    const imgRatio = img.width / img.height;
    const targetRatio = sw / sh;
    
    let cx, cy, cw, ch;
    
    if (imgRatio > targetRatio) {
        // Image is wider than target area (crop sides)
        ch = img.height;
        cw = img.height * targetRatio;
        cx = (img.width - cw) / 2;
        cy = 0;
    } else {
        // Image is taller than target area (crop top/bottom)
        cw = img.width;
        ch = img.width / targetRatio;
        cx = 0;
        cy = (img.height - ch) / 2;
    }
    
    ctx.drawImage(img, cx, cy, cw, ch, sx, sy, sw, sh);
}

function drawPhoneMockup(ctx, x, y, width, height) {
    const isClassic = document.getElementById("export-resolution").value === "5.5";
    
    let rimColor = "#5a5a5c";
    let bodyColor = "#111112";
    
    switch(deviceColor.value) {
        case "titanium-silver":
            rimColor = "#eaeaea";
            bodyColor = "#1f1f20";
            break;
        case "titanium-gold":
            rimColor = "#e6d7c3";
            bodyColor = "#221f1b";
            break;
        case "titanium-blue":
            rimColor = "#546473";
            bodyColor = "#14171c";
            break;
        case "titanium-black":
            rimColor = "#3d3e40";
            bodyColor = "#0f0f10";
            break;
    }

    ctx.save();

    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 45;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 15;

    const cornerRadius = isClassic ? width * 0.12 : width * 0.16;
    ctx.fillStyle = rimColor;
    ctx.beginPath();
    ctx.roundRect(x - 3, y - 3, width + 6, height + 6, cornerRadius + 3);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, cornerRadius);
    ctx.fill();

    ctx.save();
    
    let sx, sy, sw, sh, scr;
    if (isClassic) {
        const sideBezel = width * 0.042;
        const topBottomBezel = height * 0.11;
        sw = width - sideBezel * 2;
        sh = height - topBottomBezel * 2;
        sx = x + sideBezel;
        sy = y + topBottomBezel;
        scr = 6;
    } else {
        const bezelWidth = width * 0.038;
        sw = width - bezelWidth * 2;
        sh = height - bezelWidth * 2;
        sx = x + bezelWidth;
        sy = y + bezelWidth;
        scr = cornerRadius - bezelWidth;
    }

    ctx.beginPath();
    ctx.roundRect(sx, sy, sw, sh, scr);
    ctx.clip();

    if (currentImage) {
        drawImageCover(ctx, currentImage, sx, sy, sw, sh);
    } else {
        ctx.fillStyle = "#0c1821";
        ctx.fillRect(sx, sy, sw, sh);
    }
    
    ctx.restore();

    if (isClassic) {
        const topBottomBezel = height * 0.11;
        const hbX = x + width / 2;
        const hbY = y + height - topBottomBezel / 2;
        const hbRadius = topBottomBezel * 0.28;
        
        ctx.strokeStyle = rimColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(hbX, hbY, hbRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#000000";
        ctx.beginPath();
        ctx.arc(hbX, hbY, hbRadius - 2, 0, Math.PI * 2);
        ctx.fill();

        const spX = x + width / 2;
        const spY = y + topBottomBezel / 2;
        const spW = width * 0.18;
        const spH = 6;
        ctx.fillStyle = "#000000";
        ctx.beginPath();
        ctx.roundRect(spX - spW / 2, spY - spH / 2, spW, spH, spH / 2);
        ctx.fill();

        ctx.fillStyle = "#0f1726";
        ctx.beginPath();
        ctx.arc(spX - spW * 0.8, spY, 5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
        ctx.beginPath();
        ctx.arc(spX - spW * 0.8 + 1, spY - 1, 1.5, 0, Math.PI * 2);
        ctx.fill();
    } else {
        ctx.fillStyle = "#000000";
        const diWidth = sw * 0.32;
        const diHeight = sh * 0.026;
        const diX = sx + (sw - diWidth) / 2;
        const diY = sy + sh * 0.024;
        ctx.beginPath();
        ctx.roundRect(diX, diY, diWidth, diHeight, diHeight / 2);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
        ctx.beginPath();
        ctx.arc(diX + diWidth * 0.15, diY + diHeight / 2, diHeight * 0.28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#0a0a0a";
        ctx.beginPath();
        ctx.roundRect(sx + (sw - sw*0.12)/2, sy + 4, sw*0.12, 3, 1.5);
        ctx.fill();
    }

    ctx.restore();
}

function drawCaptions(W, H, textPos) {
    const titleText = inputTitle.value.trim();
    const subText = inputSubtitle.value.trim();
    
    if (!titleText && !subText) return;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    const titleSize = Math.floor(W * 0.055); 
    const subSize = Math.floor(W * 0.031);   
    const leadingTitle = titleSize * 1.25;
    const leadingSub = subSize * 1.35;
    const textWidth = W * 0.85;

    let titleY = 0;
    if (textPos === "top") {
        titleY = H * 0.08;
    } else {
        titleY = H * 0.81;
    }

    if (titleText) {
        ctx.fillStyle = inputTitleColor.value;
        ctx.font = `900 ${titleSize}px 'Outfit', 'Noto Sans SC', sans-serif`;
        
        ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 4;
        
        const linesDrawn = wrapText(ctx, titleText, W / 2, titleY, textWidth, leadingTitle);
        titleY += linesDrawn * leadingTitle + 24; 
    }

    if (subText) {
        ctx.fillStyle = inputSubColor.value;
        ctx.font = `500 ${subSize}px 'Outfit', 'Noto Sans SC', sans-serif`;
        
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
        
        wrapText(ctx, subText, W / 2, titleY, textWidth, leadingSub);
    }

    ctx.restore();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = text.split('');
    let line = '';
    let lineCount = 0;
    let yPos = y;

    for (let n = 0; n < chars.length; n++) {
        let testLine = line + chars[n];
        let metrics = ctx.measureText(testLine);
        let testWidth = metrics.width;
        
        if (testWidth > maxWidth && n > 0) {
            ctx.fillText(line, x, yPos);
            line = chars[n];
            yPos += lineHeight;
            lineCount++;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, x, yPos);
    lineCount++;
    
    return lineCount;
}

btnExport.addEventListener("click", () => {
    const val = exportResolution.value;
    const resText = `${val}-inch`;
    const filename = `socialgraphy_appstore_${currentImageName.replace(/[\s\(\)\#\.\:\,]/g, '_')}_${resText}.png`;
    
    const link = document.createElement("a");
    link.download = filename;
    link.href = canvas.toDataURL("image/png");
    link.click();
});

// ==================== THEME TOGGLE LOGIC ====================
const btnToggleTheme = document.getElementById("btn-toggle-theme");

function applyTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light-theme");
        btnToggleTheme.textContent = "🌙 深色模式";
    } else {
        document.body.classList.remove("light-theme");
        btnToggleTheme.textContent = "☀️ 浅色模式";
    }
    localStorage.setItem("socialgraphy_theme", theme);
}

btnToggleTheme.addEventListener("click", () => {
    const currentTheme = document.body.classList.contains("light-theme") ? "light" : "dark";
    const newTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(newTheme);
});

// ==================== APP INITIALIZATION ====================
window.addEventListener("DOMContentLoaded", async () => {
    // Load theme setting
    const storedTheme = localStorage.getItem("socialgraphy_theme") || "dark";
    applyTheme(storedTheme);

    initStars(110);
    
    // Fetch screenshots dynamically
    availableImages = await fetchAvailableImages();
    loadThumbnails();
    
    // Load local storage draft or default values
    loadDraftFromStorage();
});
