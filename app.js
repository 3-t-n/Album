import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, collection, addDoc, onSnapshot, query, orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* ==========================================================================
   1. CẤU HÌNH NGÀY KỶ NIỆM CỦA 3TN & CHINMEOW
   ========================================================================== */
// Thay đổi ngày hai bạn chính thức quen nhau tại đây (Định dạng YYYY-MM-DDTHH:mm:ss)
const ANNIVERSARY_DATE = "2025-10-22T00:00:00";

/* ==========================================================================
   2. CẤU HÌNH FIREBASE PROJECT
   ========================================================================== */
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID"
};

let db = null;
let memoriesRef = null;

try {
  if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    memoriesRef = collection(db, "album_3tn_chinmeow");
  }
} catch (err) {
  console.warn("Chưa cấu hình Firebase hoặc cấu hình đang dùng mẫu. Đang dùng bộ nhớ cục bộ.", err);
}

/* ==========================================================================
   3. BỘ DỮ LIỆU CỘT MỐC CỦA 3TN VÀ CHINMEOW (11 CỘT MỐC HÀNH TRÌNH)
   Hiển thị trọn vẹn 11 cột mốc tình yêu đáng nhớ.
   ========================================================================== */
const DEFAULT_MEMORIES = [
  {
    id: "milestone-1",
    milestoneNum: "01",
    icon: "☕",
    title: "FirstDate",
    eventTag: "FirstDate ( October )",
    capturedAt: "2025-10-10T15:30:00",
    story: "Lần đầu tụi mình đi chơi với nhau ở Aeon Tân Phú, hình như hôm này cũng là 1 fes Artist Day thì phải. Lần đầu anh được công khai nắm tay và cùng em đi dạo và chơi khắp nơi công khai như vậy. Thật lòng, lúc đó anh cực kỳ hạnh phúc luôn =))",
    imageData: "images/firstdate.jpg"
  },
  {
    id: "milestone-2",
    milestoneNum: "02",
    icon: "🎂",
    title: "My Birthday",
    eventTag: "My Birthday",
    capturedAt: "2025-12-22T19:00:00",
    story: "Sinh nhật của anh. Hôm đó anh tưởng em sẽ không tới nhưng em vẫn bất chập mệt mỏi mà qua với anh, còn có cả quà cho anh nữa. Hôm đó anh rất xúc động và vui, vì em vì anh tới. T.T",
    imageData: "images/mybirthday.jpg"
  },
  {
    id: "milestone-3",
    milestoneNum: "03",
    icon: "🎄",
    title: "Christmas",
    eventTag: "Christmas",
    capturedAt: "2025-12-24T20:30:00",
    story: "Đêm giáng sinh đầu tiên của 2 đứa, tụi mình dắt tay nhau đi Nhà thờ Đức Bà chơi, đi dạo phố sách. Đi chụp hình và checkin quá trời đã luôn. Hôm đó tụi mình còn được nổi tiếng do page trường chụp lại nữa, cười vl=)))",
    imageData: "images/christmas.jpg"
  },
  {
    id: "milestone-4",
    milestoneNum: "04",
    icon: "🌸",
    title: "SpringDate",
    eventTag: "SpringDate",
    capturedAt: "2026-02-01T10:12:18",
    story: "Mùa xuân tới, mỗi đứa phải về nhà rồi thăm quê 2 đứa riêng, lần này là lần đầu tụi mình yêu xa tại 2 đứa về nhà T.T",
    imageData: "images/springdate.jpg"
  },
  {
    id: "milestone-5",
    milestoneNum: "05",
    icon: "🎭",
    title: "Cosplay together",
    eventTag: "Cosplay together",
    capturedAt: "2026-04-18T10:30:00",
    story: "Lần đầu đi cos với em, này là fes Cofi đúng k nhỉ. Hôm đó vui lắm, đi với em, được mn chụp hình và khen tụi mình dễ thương. Anh còn đc hun gái đẹp Nhật Anh nx, hhihihihihihihih (Cấm quên kèo cos Furina-Allecchino với tui :< )",
    imageData: "images/cosplay.jpg"
  },
  {
    id: "milestone-6",
    milestoneNum: "06",
    icon: "🌊",
    title: "Vung Tau Vacation",
    eventTag: "Vung Tau Vacation",
    capturedAt: "2026-06-12T18:11:29",
    story: "Chuyến đi vũng tàu của 2 đứa mình, dù hè kiểu gì cũng đi mà lại trốn đi chơi trước, haha. Đợt đi này vừa mệt vừa vui, anh sẽ luôn nhớ chuyến đi này, vì lần đầu anh chở em đi chơi xa vậy mà <3 Lần sau sẽ là Đà Lạt haha",
    imageData: "images/vungtau1.jpg"
  },
  {
    id: "milestone-7",
    milestoneNum: "07",
    icon: "🌅",
    title: "Vung Tau Second Vacation",
    eventTag: "Vung Tau Second Vacation",
    capturedAt: "2026-07-19T15:10:30",
    story: "Chuyến lần này là đi với gia đình em nè, tụi mình đi lên chỗ Hồ Mây ở Vũng Tàu chơi, vui quá trời luôn haha. Xong còn đi ăn ốc với nhà em nx. Nhớ đêm trước đi ngủ lại nhà em hồi hộp quá tr, hóng đi",
    imageData: "images/vungtau2.jpg"
  },
  {
    id: "milestone-8",
    milestoneNum: "08",
    icon: "🌴",
    title: "Phan Thiet Vacation",
    eventTag: "Phan Thiet Vacation",
    capturedAt: "2026-08-14T20:38:09",
    story: "Chuyến đi Phan Thiết với gia đình anh, có đứa trốn ba má đi Phan Thiết với tui haha. Nma đi tắm biển với ăn ngon quá tr, nhớ phòng KS 3 sao xịn xò qua",
    imageData: "images/phanthiet.jpg"
  },
  {
    id: "milestone-9",
    milestoneNum: "09",
    icon: "💍",
    title: "Our 1st Anniversary (22/10)",
    eventTag: "Our 1st Anniversary (22/10)",
    capturedAt: "2026-10-22T21:58:59",
    story: "Vì ngày hôm nay anh đã tiết kiệm rữ lắm hihi, nhưng mà đáng. Đáng lẽ quà phải là bữa đi ăn này với web này nhưng mà sắp thi nên anh toàn delay tới bây giờ mới hoàn thành :< uhuhu",
    imageData: "images/anniversary.jpg"
  },
  {
    id: "milestone-10",
    milestoneNum: "10",
    icon: "✉️",
    title: "Your Violet Evergarden cosplay",
    eventTag: "Your Violet Evergarden cosplay",
    capturedAt: "2026-11-15T17:11:55",
    story: "hihi, vk yêu cos waifu. x2 vợ, hihihi. Yêu nhắm. Cos xinh làm tui thèm hun quá tr nma đông quá ngại. hôm này sao xuyến điên, mún hun violet nữa :> ",
    imageData: "images/violet.jpg"
  },
  {
    id: "milestone-11",
    milestoneNum: "11",
    icon: "✨",
    title: "Now and future",
    eventTag: "Now and future",
    capturedAt: "2026-11-28T12:00:00",
    story: "Sau này anh mong tụi mình sẽ còn nhiều kỉ niệm với nhau hơn. Anh sẽ tập chụp hình đẹp hơn, anh sẽ chụp hình tụi mình nhìu hơn, anh sẽ cố kiếm tiền để dắt em đi chơi nhìu hơn. Anh yêu em nhiều lắm T.T huhu đừng bỏ tui nha, tui khóc đó",
    imageData: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop"
  }
];

let localMemories = [...DEFAULT_MEMORIES];

/* ==========================================================================
   4. BỘ ĐẾM THỜI GIAN ĐÃ BÊN NHAU (DAYS TOGETHER LIVE COUNTER)
   ========================================================================== */
function initDaysCounter() {
  const startDate = new Date(ANNIVERSARY_DATE).getTime();
  const displayEl = document.getElementById("anniversary-display");
  if (displayEl) {
    const d = new Date(startDate);
    displayEl.textContent = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  }

  function tick() {
    const now = Date.now();
    const diff = Math.max(0, now - startDate);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const elDays = document.getElementById("cd-days");
    const elHours = document.getElementById("cd-hours");
    const elMinutes = document.getElementById("cd-minutes");
    const elSeconds = document.getElementById("cd-seconds");

    if (elDays) elDays.textContent = days;
    if (elHours) elHours.textContent = String(hours).padStart(2, "0");
    if (elMinutes) elMinutes.textContent = String(minutes).padStart(2, "0");
    if (elSeconds) elSeconds.textContent = String(seconds).padStart(2, "0");
  }

  tick();
  setInterval(tick, 1000);
}

/* ==========================================================================
   5. ĐỌC NGÀY GIỜ EXIF & NÉN ẢNH
   ========================================================================== */
async function getPhotoDate(file) {
  try {
    if (window.exifr) {
      const exif = await window.exifr.parse(file, ["DateTimeOriginal", "CreateDate"]);
      const rawDate = exif?.DateTimeOriginal || exif?.CreateDate;
      if (rawDate) return { date: new Date(rawDate), source: "EXIF ảnh gốc" };
    }
  } catch (_) {}
  return { date: new Date(file.lastModified || Date.now()), source: "Ngày của tệp" };
}

function compressImage(file, maxWidth = 1200) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
  });
}

/* ==========================================================================
   6. HIỆU ỨNG CUỘN TRANG (INTERSECTION OBSERVER)
   ========================================================================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

/* ==========================================================================
   7. RENDER GIAO DIỆN CHÍNH
   - Milestone Navigation Ribbon (11 Milestones)
   - Chapter 01: Dòng Thời Gian Trượt Ngang (Horizontal Sliding Window)
   - Hero Slideshow (Ken Burns)
   ========================================================================== */
let slideTimer = null;

function renderAlbum(memories) {
  // Sắp xếp theo trình tự thời gian tăng dần (Chronological: từ ngày đầu đến hiện tại)
  const sorted = [...memories].sort((a, b) => new Date(a.capturedAt) - new Date(b.capturedAt));

  renderMilestoneNav(sorted);
  renderTimeline(sorted);
  renderHeroSlideshow(sorted);
}

/* 7.0. Render Thanh Điều Hướng 11 Cột Mốc (Milestone Navigation Ribbon) */
function renderMilestoneNav(memories) {
  const navContainer = document.getElementById("milestone-nav");
  if (!navContainer) return;
  navContainer.innerHTML = "";

  // Nút xem tất cả
  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = "milestone-pill active";
  allBtn.innerHTML = `<span class="pill-icon">✦</span><span class="pill-text">Tất cả (${memories.length})</span>`;
  allBtn.onclick = () => {
    document.querySelectorAll(".milestone-pill").forEach(p => p.classList.remove("active"));
    allBtn.classList.add("active");
    const wrapper = document.getElementById("timeline-wrapper");
    if (wrapper) {
      wrapper.scrollTo({ left: 0, behavior: "smooth" });
    }
  };
  navContainer.appendChild(allBtn);

  memories.forEach((item, index) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "milestone-pill";
    const num = item.milestoneNum || String(index + 1).padStart(2, "0");
    const icon = item.icon || "✦";
    const cardId = item.id || `timeline-item-${index}`;

    pill.innerHTML = `
      <span class="pill-num">${num}</span>
      <span class="pill-icon">${icon}</span>
      <span class="pill-text">${item.title}</span>
    `;

    pill.onclick = () => {
      document.querySelectorAll(".milestone-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      pill.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });

      const targetCard = document.getElementById(cardId);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        targetCard.classList.remove("highlight");
        void targetCard.offsetWidth; // Trigger reflow to restart animation
        targetCard.classList.add("highlight");
        setTimeout(() => targetCard.classList.remove("highlight"), 2500);
      }
    };

    navContainer.appendChild(pill);
  });
}

/* Tạo ảnh placeholder pastel khi chưa có file ảnh thật trong thư mục images/ */
function createFallbackImage(item) {
  const icon = item?.icon || "☁️";
  const title = (item?.title || "Kỷ niệm").replace(/[<>&"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e3eff9"/>
        <stop offset="50%" stop-color="#f2f7fc"/>
        <stop offset="100%" stop-color="#fddde7"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#bg)"/>
    <circle cx="150" cy="110" r="70" fill="#ffffff" fill-opacity="0.55"/>
    <circle cx="650" cy="390" r="95" fill="#ffffff" fill-opacity="0.5"/>
    <text x="400" y="220" font-size="72" text-anchor="middle" dominant-baseline="middle">${icon}</text>
    <text x="400" y="305" font-family="Georgia, serif" font-size="28" font-weight="600" fill="#3b87be" text-anchor="middle">${title}</text>
    <text x="400" y="345" font-family="sans-serif" font-size="16" fill="#5e728b" text-anchor="middle">3TN ♥ ChinMeow</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* 7.1. Render Dòng Thời Gian (Timeline Progression - Horizontal Sliding Window) */
function renderTimeline(memories) {
  const container = document.getElementById("timeline-events");
  if (!container) return;
  container.innerHTML = "";

  memories.forEach((item, index) => {
    const dateObj = new Date(item.capturedAt);
    const formattedDate = dateObj.toLocaleDateString("vi-VN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    const num = item.milestoneNum || String(index + 1).padStart(2, "0");
    const icon = item.icon || "🎀";
    const cardId = item.id || `timeline-item-${index}`;

    const card = document.createElement("article");
    card.className = "timeline-card";
    card.id = cardId;
    card.innerHTML = `
      <div class="timeline-card-inner">
        <div class="timeline-card-media">
          <img src="${item.imageData}" alt="${item.title}" loading="lazy" />
          <span class="timeline-event-tag">${icon} ${item.eventTag || "Cột mốc"}</span>
        </div>
        <div class="timeline-card-body">
          <div class="timeline-milestone-badge">
            <span>✦ Cột mốc #${num}</span>
          </div>
          <span class="timeline-date-chip">📅 ${formattedDate}</span>
          <h3 class="timeline-card-title">${item.title}</h3>
          <p class="timeline-card-story">${item.story || ""}</p>
        </div>
      </div>
    `;

    const img = card.querySelector(".timeline-card-media img");
    if (img) {
      img.addEventListener("error", () => {
        img.src = createFallbackImage(item);
      }, { once: true });
    }

    container.appendChild(card);
    revealObserver.observe(card);
    setTimeout(() => card.classList.add("visible"), 40 * index);
  });

  if (typeof updateTimelineProgress === "function") {
    updateTimelineProgress();
  }
}

/* 7.2. Render Slideshow Hero */
function renderHeroSlideshow(memories) {
  const slideTrack = document.getElementById("slide-track");
  const captionEl = document.getElementById("slide-caption");
  const dateEl = document.getElementById("slide-date");
  if (!slideTrack || memories.length === 0) return;

  slideTrack.innerHTML = "";

  memories.forEach((item, idx) => {
    const slide = document.createElement("div");
    slide.className = `slide-item ${idx === 0 ? "active" : ""}`;
    slide.innerHTML = `<img src="${item.imageData}" alt="${item.title}" />`;
    const img = slide.querySelector("img");
    if (img) {
      img.addEventListener("error", () => {
        img.src = createFallbackImage(item);
      }, { once: true });
    }
    slideTrack.appendChild(slide);
  });

  const updateCaption = (idx) => {
    const currentItem = memories[idx];
    if (captionEl && currentItem) captionEl.textContent = currentItem.title;
    if (dateEl && currentItem) {
      dateEl.textContent = `✦ ${new Date(currentItem.capturedAt).toLocaleDateString("vi-VN")} · ${currentItem.eventTag || "Khoảnh khắc"}`;
    }
  };

  updateCaption(0);

  if (slideTimer) clearInterval(slideTimer);
  let current = 0;
  slideTimer = setInterval(() => {
    const slides = document.querySelectorAll(".slide-item");
    if (!slides.length) return;
    slides[current]?.classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current]?.classList.add("active");
    updateCaption(current);
  }, 5500);
}

/* ==========================================================================
   8. KẾT NỐI REALTIME FIRESTORE HOẶC FALLBACK DEMO
   ========================================================================== */
function setupDataListener() {
  if (memoriesRef) {
    onSnapshot(query(memoriesRef, orderBy("capturedAt", "asc")), (snapshot) => {
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      if (list.length > 0) {
        renderAlbum(list);
      } else {
        renderAlbum(localMemories);
      }
    }, (error) => {
      console.warn("Lỗi Firestore listener, chuyển sang dữ liệu mẫu:", error);
      renderAlbum(localMemories);
    });
  } else {
    // Không có kết nối Firebase -> Hiển thị bộ dữ liệu mẫu
    renderAlbum(localMemories);
  }
}

/* ==========================================================================
   9. XỬ LÝ FORM TẢI ẢNH & MODAL
   ========================================================================== */
function setupModalAndForm() {
  const modal = document.getElementById("upload-modal");
  const btnOpen = document.getElementById("btn-open-modal");
  const btnClose = document.getElementById("btn-close-modal");
  const btnCancel = document.getElementById("btn-cancel-modal");
  const photoInput = document.getElementById("photo-input");
  const previewContainer = document.getElementById("image-preview-container");
  const previewImg = document.getElementById("image-preview");
  const fileLabel = document.getElementById("file-label");
  const exifPreview = document.getElementById("exif-preview");
  const form = document.getElementById("memory-form");

  if (btnOpen && modal) btnOpen.onclick = () => modal.showModal();
  if (btnClose && modal) btnClose.onclick = () => modal.close();
  if (btnCancel && modal) btnCancel.onclick = () => modal.close();

  // Đóng modal khi click ra ngoài vùng nền mờ
  if (modal) {
    modal.addEventListener("click", (e) => {
      const rect = modal.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width
      );
      if (!isInDialog) modal.close();
    });
  }

  // Khi chọn tệp ảnh: đọc EXIF và hiển thị preview
  if (photoInput) {
    photoInput.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (fileLabel) fileLabel.textContent = file.name;

      // Preview ảnh
      if (previewContainer && previewImg) {
        previewImg.src = URL.createObjectURL(file);
        previewContainer.hidden = false;
      }

      // Trích xuất ngày giờ từ EXIF
      const { date, source } = await getPhotoDate(file);
      const localISO = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16);
      
      const dateInput = document.getElementById("date-input");
      if (dateInput) dateInput.value = localISO;
      if (exifPreview) exifPreview.textContent = `✨ Đã nhận diện thời gian chụp (${source})`;
    });
  }

  // Submit form kỷ niệm mới
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const file = photoInput?.files[0];
      if (!file) return;

      const submitBtn = document.getElementById("btn-submit-memory");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>☁️ Đang lưu...</span>`;
      }

      try {
        const compressedData = await compressImage(file);
        const newMemory = {
          imageData: compressedData,
          eventTag: document.getElementById("event-input")?.value || "Kỷ niệm",
          capturedAt: new Date(document.getElementById("date-input")?.value || Date.now()).toISOString(),
          title: document.getElementById("title-input")?.value || "Khoảnh khắc bên em",
          story: document.getElementById("story-input")?.value || ""
        };

        if (memoriesRef) {
          await addDoc(memoriesRef, newMemory);
        } else {
          // Thêm tạm vào bộ nhớ cục bộ và re-render ngay
          localMemories.push({ id: `local-${Date.now()}`, ...newMemory });
          renderAlbum(localMemories);
        }

        form.reset();
        if (previewContainer) previewContainer.hidden = true;
        if (fileLabel) fileLabel.textContent = "Nhấp hoặc kéo thả ảnh vào đây nha";
        if (exifPreview) exifPreview.textContent = "✨ Chọn ảnh để tự động nhận diện ngày giờ chụp từ EXIF...";
        modal.close();
      } catch (err) {
        console.error("Lỗi khi lưu kỷ niệm:", err);
        alert("Đã xảy ra lỗi khi lưu ảnh. Vui lòng thử lại!");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span class="star-icon">✦</span> Lưu vào kỷ niệm`;
        }
      }
    });
  }
}

/* ==========================================================================
   10. ĐIỀU KHIỂN DÒNG THỜI GIAN TRƯỢT NGANG (HORIZONTAL SLIDING WINDOW)
   - Lăn chuột giữa (middle mouse / wheel) để lướt ngang mượt mà
   - Kéo thả chuột (drag to slide)
   - Nút bấm điều hướng mũi tên trái/phải
   - Thanh tiến trình cuộn ngang
   ========================================================================== */
let updateTimelineProgress = () => {};

function setupHorizontalTimeline() {
  const wrapper = document.getElementById("timeline-wrapper");
  const prevBtn = document.getElementById("btn-slide-prev");
  const nextBtn = document.getElementById("btn-slide-next");
  const progressFill = document.getElementById("timeline-progress");
  if (!wrapper) return;

  // 1. Cuộn chuột giữa / con lăn chuột (Translate vertical wheel to horizontal slide)
  wrapper.addEventListener("wheel", (e) => {
    if (e.deltaY !== 0) {
      e.preventDefault();
      wrapper.scrollLeft += e.deltaY * 1.25;
      updateProgress();
    }
  }, { passive: false });

  // 2. Kéo thả chuột để lướt (Drag to slide)
  let isDown = false;
  let startX = 0;
  let scrollLeftStart = 0;

  wrapper.addEventListener("mousedown", (e) => {
    isDown = true;
    wrapper.classList.add("active-drag");
    startX = e.pageX - wrapper.offsetLeft;
    scrollLeftStart = wrapper.scrollLeft;
  });

  window.addEventListener("mouseup", () => {
    if (isDown) {
      isDown = false;
      wrapper.classList.remove("active-drag");
    }
  });

  wrapper.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - wrapper.offsetLeft;
    const walk = (x - startX) * 1.4;
    wrapper.scrollLeft = scrollLeftStart - walk;
    updateProgress();
  });

  // 3. Hỗ trợ vuốt bằng ngón tay trên điện thoại (Touch swipe)
  let touchStartX = 0;
  let touchScrollStart = 0;

  wrapper.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
    touchScrollStart = wrapper.scrollLeft;
    wrapper.classList.add("active-drag");
  }, { passive: true });

  wrapper.addEventListener("touchmove", (e) => {
    const dx = touchStartX - e.touches[0].clientX;
    wrapper.scrollLeft = touchScrollStart + dx;
    updateProgress();
  }, { passive: true });

  wrapper.addEventListener("touchend", () => {
    wrapper.classList.remove("active-drag");
  }, { passive: true });

  // 4. Nút bấm mũi tên điều hướng (Previous / Next)
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      wrapper.scrollBy({ left: -360, behavior: "smooth" });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      wrapper.scrollBy({ left: 360, behavior: "smooth" });
    });
  }

  // 5. Cập nhật thanh tiến trình cuộn ngang
  function updateProgress() {
    if (!progressFill) return;
    const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
    if (maxScroll <= 0) {
      progressFill.style.width = "100%";
      return;
    }
    const percent = Math.min(100, Math.max(0, (wrapper.scrollLeft / maxScroll) * 100));
    progressFill.style.width = `${percent}%`;
  }

  updateTimelineProgress = updateProgress;
  wrapper.addEventListener("scroll", updateProgress, { passive: true });
  setTimeout(updateProgress, 300);
}

/* ==========================================================================
   11. KHỞI CHẠY KHI TẢI TRANG
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initDaysCounter();
  setupModalAndForm();
  setupDataListener();
  setupHorizontalTimeline();
});
