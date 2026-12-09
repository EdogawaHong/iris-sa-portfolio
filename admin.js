// Admin CMS Application for Iris Sa (Phượng Nguyễn) Portfolio
import { USERNAME_EMAIL_DOMAIN } from "./firebase-config.js?v=2";
import {
  observeAuth,
  loginWithGoogle,
  loginWithEmail,
  logoutUser,
  checkIsAdmin,
  getRawAdminData,
  buildDefaultSettings,
  saveSettings,
  saveCollectionItem,
  deleteCollectionItem,
  updateInquiryStatus,
  seedInitialPortfolio,
  compressImageFile
} from "./firebase-service.js?v=2";

const PRESET_IMAGES = [
  "assets/images/installation-triptych.jpg",
  "assets/images/installation-nocturne.jpg",
  "assets/images/exhibition-art021.jpg",
  "assets/images/painting-triptych-waves.jpg",
  "assets/images/painting-winged-offering.jpg",
  "assets/images/painting-lotus-pond.jpg",
  "assets/images/ceramics-installation.jpg",
  "assets/images/painting-fox-reclining.jpg",
  "assets/images/ceramic-egg-vessel.jpg",
  "assets/images/painting-moon-voyage.jpg"
];

const state = {
  user: null,
  tab: "overview",
  permissionError: null,
  data: {
    settings: null,
    banners: [],
    artworks: [],
    collections: [],
    articles: [],
    exhibitions: [],
    inquiries: []
  }
};

// DOM refs
const authLoading = document.getElementById("auth-loading");
const loginScreen = document.getElementById("login-screen");
const unauthScreen = document.getElementById("unauthorized-screen");
const adminShell = document.getElementById("admin-shell");
const tabContent = document.getElementById("tab-content");
const loginError = document.getElementById("login-error");
const editorModal = document.getElementById("editor-modal");
const editorTitle = document.getElementById("editor-title");
const editorForm = document.getElementById("editor-form");
const toastEl = document.getElementById("toast");

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
}

function showScreen(name) {
  authLoading.style.display = name === "loading" ? "flex" : "none";
  loginScreen.style.display = name === "login" ? "flex" : "none";
  unauthScreen.style.display = name === "unauth" ? "flex" : "none";
  adminShell.style.display = name === "admin" ? "grid" : "none";
}

function openEditor(title, html, onSubmit) {
  editorTitle.textContent = title;
  editorForm.innerHTML = html;
  editorModal.classList.add("open");
  editorModal.setAttribute("aria-hidden", "false");

  // Bind image upload pickers inside modal
  bindImagePickers(editorForm);

  editorForm.onsubmit = async (e) => {
    e.preventDefault();
    const saveBtn = editorForm.querySelector("button[type='submit']");
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.textContent = "Đang lưu...";
    }
    try {
      await onSubmit(editorForm);
      closeEditor();
      await refreshData();
      showToast("Đã lưu thay đổi lên Firebase!");
    } catch (err) {
      console.error(err);
      showToast("Lỗi lưu dữ liệu: " + (err.message || err));
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = "Lưu thay đổi";
      }
    }
  };
}

function closeEditor() {
  editorModal.classList.remove("open");
  editorModal.setAttribute("aria-hidden", "true");
  editorForm.innerHTML = "";
}

function renderImagePickerField(name, label, value = "") {
  return `
    <div class="field">
      <span>${label}</span>
      <div class="image-picker" data-img-picker="${name}">
        <div class="image-picker-row">
          <img class="image-preview" src="${escapeHtml(value || PRESET_IMAGES[0])}" alt="Preview" />
          <div style="flex:1;display:flex;flex-direction:column;gap:8px;">
            <input type="text" name="${name}" value="${escapeHtml(value)}" placeholder="Dán link ảnh https://... hoặc đường dẫn assets/images/..." />
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <label class="upload-label">
                Tải ảnh từ máy (tự nén miễn phí)
                <input type="file" accept="image/*" data-file-for="${name}" />
              </label>
              <select data-preset-for="${name}" style="width:auto;padding:5px 8px;font-size:12px;">
                <option value="">Hoặc chọn ảnh có sẵn...</option>
                ${PRESET_IMAGES.map((p) => `<option value="${p}">${p.replace("assets/images/", "")}</option>`).join("")}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindImagePickers(root) {
  root.querySelectorAll("[data-img-picker]").forEach((box) => {
    const fieldName = box.dataset.imgPicker;
    const textInput = box.querySelector(`input[name="${fieldName}"]`);
    const preview = box.querySelector(".image-preview");
    const fileInput = box.querySelector(`input[data-file-for="${fieldName}"]`);
    const presetSelect = box.querySelector(`select[data-preset-for="${fieldName}"]`);

    textInput.addEventListener("input", () => {
      if (textInput.value.trim()) preview.src = textInput.value.trim();
    });

    presetSelect.addEventListener("change", () => {
      if (presetSelect.value) {
        textInput.value = presetSelect.value;
        preview.src = presetSelect.value;
      }
    });

    fileInput.addEventListener("change", async () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      try {
        showToast("Đang nén ảnh...");
        const dataUrl = await compressImageFile(file);
        textInput.value = dataUrl;
        preview.src = dataUrl;
        showToast("Đã tải & tối ưu ảnh sẵn sàng lưu!");
      } catch (err) {
        showToast("Lỗi xử lý ảnh: " + err.message);
      }
    });
  });
}

async function refreshData() {
  state.permissionError = null;
  try {
    state.data = await getRawAdminData();
  } catch (err) {
    console.warn("[Admin CMS] Firestore read error:", err);
    state.permissionError = err?.message || "Missing or insufficient permissions.";
  }
  const unread = state.data.inquiries.filter((i) => i.status === "new").length;
  const badge = document.getElementById("badge-inquiries");
  if (badge) {
    badge.textContent = String(unread);
    badge.style.display = unread > 0 ? "inline-block" : "none";
  }
  renderActiveTab();
}

function renderActiveTab() {
  document.querySelectorAll(".side-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === state.tab);
  });

  switch (state.tab) {
    case "overview":
      renderOverview();
      break;
    case "settings":
      renderSettingsTab();
      break;
    case "banners":
      renderBannersTab();
      break;
    case "artworks":
      renderArtworksTab();
      break;
    case "collections":
      renderCollectionsTab();
      break;
    case "articles":
      renderArticlesTab();
      break;
    case "exhibitions":
      renderExhibitionsTab();
      break;
    case "inquiries":
      renderInquiriesTab();
      break;
  }
}

// ===========================================================================
// TAB 1: OVERVIEW & SEED
// ===========================================================================
function renderOverview() {
  const d = state.data;
  const isSeeded = Boolean(d.settings) || d.artworks.length > 0;

  tabContent.innerHTML = `
    <div class="panel-header">
      <div>
        <h1>Tổng quan hệ thống</h1>
        <p class="panel-sub">Dự án Firebase: <strong>iris-sa-art</strong> · Website: <a href="https://irissa.web.app" target="_blank" style="text-decoration:underline;">https://irissa.web.app</a></p>
      </div>
      <button type="button" id="seed-btn" class="btn-primary">
        ${isSeeded ? "Khôi phục / Đồng bộ lại dữ liệu mẫu" : "Khởi tạo dữ liệu mẫu Iris Sa lên Firestore"}
      </button>
    </div>

    ${
      state.permissionError
        ? `<div class="card-box" style="border-color:var(--danger);background:#fef3f2;">
            <h2 style="color:var(--danger);border-bottom-color:#fecdca;">Cần kích hoạt Firestore Security Rules (1 lần duy nhất)</h2>
            <p style="margin:0 0 12px;color:var(--ink-soft);">Bạn đã đăng nhập thành công vào Admin (<strong>${escapeHtml(state.user?.email || "")}</strong>), nhưng Cloud Firestore trên dự án <code>iris-sa-art</code> đang từ chối đọc/ghi (<code>${escapeHtml(state.permissionError)}</code>) vì chưa bấm <strong>Publish</strong> cho file <code>firestore.rules</code> trên Firebase Console.</p>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a href="https://console.firebase.google.com/project/iris-sa-art/firestore/rules" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">Mở Firebase Firestore Rules ↗</a>
              <button type="button" id="retry-firestore-btn" class="btn-outline btn-sm">Đã Publish → Tải lại dữ liệu</button>
            </div>
          </div>`
        : ""
    }

    ${
      !state.permissionError && !isSeeded
        ? `<div class="card-box" style="border-color:#000;">
            <h2>Bước đầu tiên: Khởi tạo dữ liệu lên Cloud Firestore</h2>
            <p style="margin:0;color:var(--ink-soft);">Cơ sở dữ liệu Firestore hiện đang trống. Hãy bấm nút <strong>“Khởi tạo dữ liệu mẫu Iris Sa lên Firestore”</strong> ở góc trên để đẩy toàn bộ mô tả, 3 banner, 10 tác phẩm, 5 bộ sưu tập, 3 bài viết và 3 triển lãm lên Firebase — sau đó bạn có thể tự do chỉnh sửa mọi mục tại đây.</p>
          </div>`
        : ""
    }

    <div class="stats-grid">
      <div class="stat-card"><p class="stat-num">${d.banners.length}</p><p class="stat-label">Banner Hero</p></div>
      <div class="stat-card"><p class="stat-num">${d.artworks.length}</p><p class="stat-label">Tác phẩm</p></div>
      <div class="stat-card"><p class="stat-num">${d.collections.length}</p><p class="stat-label">Bộ sưu tập</p></div>
      <div class="stat-card"><p class="stat-num">${d.articles.length}</p><p class="stat-label">Tin tức &amp; Thư viện</p></div>
      <div class="stat-card"><p class="stat-num">${d.exhibitions.length}</p><p class="stat-label">Triển lãm</p></div>
      <div class="stat-card"><p class="stat-num">${d.inquiries.length}</p><p class="stat-label">Tin nhắn liên hệ</p></div>
    </div>

    <div class="card-box">
      <h2>Hướng dẫn sử dụng nhanh</h2>
      <ul style="margin:0;padding-left:18px;color:var(--ink-soft);display:flex;flex-direction:column;gap:8px;">
        <li>Mọi thay đổi bạn bấm <strong>Lưu</strong> trong các mục bên trái sẽ cập nhật trực tiếp lên Cloud Firestore và hiển thị ngay khi tải lại trang web công khai.</li>
        <li>Mỗi trường hình ảnh đều hỗ trợ <strong>tải ảnh trực tiếp từ máy tính</strong> (tự nén gọn miễn phí), dán link ảnh từ bên ngoài, hoặc chọn ảnh có sẵn trong dự án.</li>
        <li>Form Liên hệ trên website công khai tự động gửi tin nhắn về tab <strong>Tin nhắn Liên hệ</strong> (chỉ tài khoản Admin mới có quyền đọc).</li>
      </ul>
    </div>
  `;

  const retryBtn = document.getElementById("retry-firestore-btn");
  if (retryBtn) {
    retryBtn.addEventListener("click", async () => {
      retryBtn.disabled = true;
      retryBtn.textContent = "Đang kiểm tra...";
      await refreshData();
      if (!state.permissionError) {
        showToast("Kết nối Firestore thành công!");
      }
    });
  }

  document.getElementById("seed-btn").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    if (isSeeded && !confirm("Thao tác này sẽ ghi đè các mục mặc định về dữ liệu mẫu ban đầu của Iris Sa. Tiếp tục?")) {
      return;
    }
    btn.disabled = true;
    btn.textContent = "Đang đồng bộ lên Firestore...";
    try {
      await seedInitialPortfolio(SITE_DATA);
      await refreshData();
      showToast("Đã khởi tạo toàn bộ dữ liệu Iris Sa lên Firestore!");
    } catch (err) {
      console.error(err);
      showToast("Lỗi khởi tạo: " + (err.message || err));
      btn.disabled = false;
      btn.textContent = "Thử lại";
    }
  });
}

// ===========================================================================
// TAB 2: SETTINGS / BIO / ANNOUNCEMENT / FOOTER / CV
// ===========================================================================
function renderSettingsTab() {
  const s = state.data.settings || buildDefaultSettings(SITE_DATA);
  const soloText = (s.cv?.solo || []).map((i) => `${i.year} | ${i.vi} | ${i.en}`).join("\n");
  const groupText = (s.cv?.group || []).map((i) => `${i.year} | ${i.vi} | ${i.en}`).join("\n");
  const pressText = (s.cv?.press || []).map((i) => `${i.year} | ${i.publication} | ${i.title}`).join("\n");

  tabContent.innerHTML = `
    <div class="panel-header">
      <div>
        <h1>Mô tả, Tiểu sử &amp; Thông tin chung</h1>
        <p class="panel-sub">Cập nhật đoạn giới thiệu trang chủ, tiểu sử nghệ sĩ, thông báo triển lãm nổi bật, chân trang và CV.</p>
      </div>
    </div>

    <form id="settings-form" class="stack-form">
      <div class="card-box">
        <h2>1. Thông tin cơ bản &amp; Giới thiệu ngắn (Trang chủ)</h2>
        <div class="grid-3">
          <label class="field"><span>Nghệ danh hiển thị</span><input type="text" name="artistName" value="${escapeHtml(s.artist?.name)}" required /></label>
          <label class="field"><span>Tên đầy đủ</span><input type="text" name="artistFullName" value="${escapeHtml(s.artist?.fullName)}" required /></label>
          <label class="field"><span>Năm sinh</span><input type="text" name="birthYear" value="${escapeHtml(s.artist?.birthYear)}" /></label>
        </div>
        <div class="grid-2" style="margin-top:16px;">
          <label class="field"><span>Đoạn giới thiệu Trang chủ (Tiếng Việt)</span><textarea name="homeAboutVi">${escapeHtml(s.home?.aboutLead?.vi)}</textarea></label>
          <label class="field"><span>Homepage About Lead (English)</span><textarea name="homeAboutEn">${escapeHtml(s.home?.aboutLead?.en)}</textarea></label>
        </div>
      </div>

      <div class="card-box">
        <h2>2. Trang Giới thiệu (About) &amp; Ghi chú giám tuyển</h2>
        <div class="grid-2">
          <label class="field"><span>Tiêu đề trang Giới thiệu (VI)</span><input type="text" name="aboutTitleVi" value="${escapeHtml(s.about?.title?.vi)}" /></label>
          <label class="field"><span>About Title (EN)</span><input type="text" name="aboutTitleEn" value="${escapeHtml(s.about?.title?.en)}" /></label>
          <label class="field"><span>Phụ đề (VI)</span><input type="text" name="aboutSubVi" value="${escapeHtml(s.about?.subtitle?.vi)}" /></label>
          <label class="field"><span>Subtitle (EN)</span><input type="text" name="aboutSubEn" value="${escapeHtml(s.about?.subtitle?.en)}" /></label>
        </div>
        <div class="grid-2" style="margin-top:16px;">
          <label class="field"><span>Các đoạn tiểu sử (VI — cách nhau bằng 1 dòng trống)</span><textarea name="bioVi" style="min-height:170px;">${escapeHtml((s.about?.bioParagraphs?.vi || []).join("\n\n"))}</textarea></label>
          <label class="field"><span>Biography paragraphs (EN — separate by blank line)</span><textarea name="bioEn" style="min-height:170px;">${escapeHtml((s.about?.bioParagraphs?.en || []).join("\n\n"))}</textarea></label>
        </div>
        <div class="grid-2" style="margin-top:16px;">
          <label class="field"><span>Trích dẫn giám tuyển (VI)</span><textarea name="quoteVi">${escapeHtml(s.about?.curatorialQuote?.vi)}</textarea></label>
          <label class="field"><span>Curatorial Quote (EN)</span><textarea name="quoteEn">${escapeHtml(s.about?.curatorialQuote?.en)}</textarea></label>
          <label class="field"><span>Nguồn trích dẫn (VI)</span><input type="text" name="quoteAuthorVi" value="${escapeHtml(s.about?.curatorialAuthor?.vi)}" /></label>
          <label class="field"><span>Quote Attribution (EN)</span><input type="text" name="quoteAuthorEn" value="${escapeHtml(s.about?.curatorialAuthor?.en)}" /></label>
        </div>
        <div style="margin-top:16px;">
          ${renderImagePickerField("portraitImage", "Ảnh đại diện trang Giới thiệu", s.about?.portraitImage || "assets/images/installation-nocturne.jpg")}
        </div>
      </div>

      <div class="card-box">
        <h2>3. Mục Thông báo Triển lãm nổi bật (Trang chủ)</h2>
        <div class="grid-2">
          <label class="field"><span>Loại sự kiện (VI)</span><input type="text" name="annTypeVi" value="${escapeHtml(s.home?.announcementType?.vi)}" /></label>
          <label class="field"><span>Event Type (EN)</span><input type="text" name="annTypeEn" value="${escapeHtml(s.home?.announcementType?.en)}" /></label>
          <label class="field"><span>Tên triển lãm (VI)</span><input type="text" name="annTitleVi" value="${escapeHtml(s.home?.announcementTitle?.vi)}" /></label>
          <label class="field"><span>Exhibition Title (EN)</span><input type="text" name="annTitleEn" value="${escapeHtml(s.home?.announcementTitle?.en)}" /></label>
          <label class="field"><span>Dòng phụ / Giám tuyển (VI)</span><input type="text" name="annSubVi" value="${escapeHtml(s.home?.announcementSub?.vi)}" /></label>
          <label class="field"><span>Subtitle / Curator (EN)</span><input type="text" name="annSubEn" value="${escapeHtml(s.home?.announcementSub?.en)}" /></label>
          <label class="field"><span>Địa điểm (VI)</span><input type="text" name="annVenueVi" value="${escapeHtml(s.home?.announcementVenue?.vi)}" /></label>
          <label class="field"><span>Venue (EN)</span><input type="text" name="annVenueEn" value="${escapeHtml(s.home?.announcementVenue?.en)}" /></label>
          <label class="field"><span>Thời gian (VI)</span><input type="text" name="annDateVi" value="${escapeHtml(s.home?.announcementDate?.vi)}" /></label>
          <label class="field"><span>Dates (EN)</span><input type="text" name="annDateEn" value="${escapeHtml(s.home?.announcementDate?.en)}" /></label>
        </div>
      </div>

      <div class="card-box">
        <h2>4. Chân trang (Footer) &amp; Liên hệ</h2>
        <div class="grid-2">
          <label class="field"><span>Địa chỉ Studio (VI)</span><input type="text" name="studioVi" value="${escapeHtml(s.footer?.studioAddress?.vi)}" /></label>
          <label class="field"><span>Studio Address (EN)</span><input type="text" name="studioEn" value="${escapeHtml(s.footer?.studioAddress?.en)}" /></label>
          <label class="field"><span>Email liên hệ</span><input type="email" name="email" value="${escapeHtml(s.footer?.email)}" /></label>
          <label class="field"><span>Link Instagram</span><input type="url" name="instagramUrl" value="${escapeHtml(s.footer?.instagramUrl)}" /></label>
          <label class="field"><span>Bản quyền (VI)</span><input type="text" name="copyrightVi" value="${escapeHtml(s.footer?.copyright?.vi)}" /></label>
          <label class="field"><span>Copyright (EN)</span><input type="text" name="copyrightEn" value="${escapeHtml(s.footer?.copyright?.en)}" /></label>
        </div>
      </div>

      <div class="card-box">
        <h2>5. Danh sách CV nghệ sĩ (mỗi dòng theo định dạng: Năm | Nội dung VI | Nội dung EN)</h2>
        <div class="stack-form">
          <label class="field"><span>Triển lãm cá nhân (Solo)</span><textarea name="cvSolo">${escapeHtml(soloText)}</textarea></label>
          <label class="field"><span>Triển lãm nhóm &amp; Hội chợ (Group)</span><textarea name="cvGroup">${escapeHtml(groupText)}</textarea></label>
          <label class="field"><span>Báo chí nổi bật (Năm | Tên báo | Tiêu đề)</span><textarea name="cvPress">${escapeHtml(pressText)}</textarea></label>
        </div>
      </div>

      <div>
        <button type="submit" class="btn-primary">Lưu toàn bộ thông tin chung</button>
      </div>
    </form>
  `;

  const form = document.getElementById("settings-form");
  bindImagePickers(form);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    btn.disabled = true;
    btn.textContent = "Đang lưu...";

    const parseLines = (txt) =>
      txt
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .map((line) => {
          const [a = "", b = "", c = ""] = line.split("|").map((x) => x.trim());
          return { year: a, vi: b, en: c || b };
        });

    const parsePress = (txt) =>
      txt
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .map((line) => {
          const [a = "", b = "", c = ""] = line.split("|").map((x) => x.trim());
          return { year: a, publication: b, title: c };
        });

    const splitParas = (txt) =>
      txt
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);

    const payload = {
      artist: {
        name: form.artistName.value.trim(),
        fullName: form.artistFullName.value.trim(),
        birthYear: form.birthYear.value.trim(),
        city: s.artist?.city || { vi: "Hà Nội, Việt Nam", en: "Hanoi, Vietnam" }
      },
      home: {
        aboutLead: { vi: form.homeAboutVi.value.trim(), en: form.homeAboutEn.value.trim() },
        announcementType: { vi: form.annTypeVi.value.trim(), en: form.annTypeEn.value.trim() },
        announcementTitle: { vi: form.annTitleVi.value.trim(), en: form.annTitleEn.value.trim() },
        announcementSub: { vi: form.annSubVi.value.trim(), en: form.annSubEn.value.trim() },
        announcementVenue: { vi: form.annVenueVi.value.trim(), en: form.annVenueEn.value.trim() },
        announcementDate: { vi: form.annDateVi.value.trim(), en: form.annDateEn.value.trim() }
      },
      about: {
        title: { vi: form.aboutTitleVi.value.trim(), en: form.aboutTitleEn.value.trim() },
        subtitle: { vi: form.aboutSubVi.value.trim(), en: form.aboutSubEn.value.trim() },
        bioParagraphs: { vi: splitParas(form.bioVi.value), en: splitParas(form.bioEn.value) },
        curatorialQuote: { vi: form.quoteVi.value.trim(), en: form.quoteEn.value.trim() },
        curatorialAuthor: { vi: form.quoteAuthorVi.value.trim(), en: form.quoteAuthorEn.value.trim() },
        portraitImage: form.portraitImage.value.trim(),
        portraitCaption: s.about?.portraitCaption || { vi: "", en: "" }
      },
      footer: {
        studioAddress: { vi: form.studioVi.value.trim(), en: form.studioEn.value.trim() },
        representation: s.footer?.representation || { vi: "Thực hành hội họa & gốm đương đại", en: "Contemporary Painting & Ceramics" },
        email: form.email.value.trim(),
        instagramUrl: form.instagramUrl.value.trim(),
        copyright: { vi: form.copyrightVi.value.trim(), en: form.copyrightEn.value.trim() }
      },
      cv: {
        solo: parseLines(form.cvSolo.value),
        group: parseLines(form.cvGroup.value),
        press: parsePress(form.cvPress.value)
      }
    };

    try {
      await saveSettings(payload);
      await refreshData();
      showToast("Đã cập nhật thông tin chung & tiểu sử!");
    } catch (err) {
      console.error(err);
      showToast("Lỗi lưu thông tin: " + (err.message || err));
      btn.disabled = false;
      btn.textContent = "Lưu toàn bộ thông tin chung";
    }
  });
}

// ===========================================================================
// TAB 3: HERO BANNERS
// ===========================================================================
function renderBannersTab() {
  const list = state.data.banners;
  tabContent.innerHTML = `
    <div class="panel-header">
      <div>
        <h1>Danh sách Banner Hero</h1>
        <p class="panel-sub">Các slide ảnh toàn màn hình và câu trích dẫn hiển thị trên đầu trang chủ.</p>
      </div>
      <button type="button" id="add-banner-btn" class="btn-primary">+ Thêm Banner</button>
    </div>

    <div class="item-grid">
      ${list
        .map(
          (b) => `
        <div class="item-card">
          <img class="item-thumb" src="${escapeHtml(b.image)}" alt="" />
          <div class="item-body">
            <h3 class="item-title">#${b.order ?? 1} · ${escapeHtml(b.caption?.vi || b.alt || "Banner")}</h3>
            <p class="item-meta">${escapeHtml(b.quote?.vi || "")}</p>
            <div style="margin-bottom:10px;">
              <span class="tag ${b.visible === false ? "" : "tag-ok"}">${b.visible === false ? "Đang ẩn" : "Đang hiển thị"}</span>
            </div>
            <div class="item-actions">
              <button type="button" class="btn-outline btn-sm" data-edit-banner="${b.id}">Sửa</button>
              <button type="button" class="btn-danger btn-sm" data-del-banner="${b.id}">Xóa</button>
            </div>
          </div>
        </div>`
        )
        .join("") || `<p class="panel-sub">Chưa có banner nào trong Firestore. Bấm “+ Thêm Banner” hoặc vào Tổng quan để khởi tạo dữ liệu mẫu.</p>`}
    </div>
  `;

  document.getElementById("add-banner-btn").addEventListener("click", () => openBannerEditor(null));
  tabContent.querySelectorAll("[data-edit-banner]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = list.find((x) => x.id === btn.dataset.editBanner);
      openBannerEditor(item);
    });
  });
  tabContent.querySelectorAll("[data-del-banner]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("Xóa banner này?")) return;
      await deleteCollectionItem("banners", btn.dataset.delBanner);
      await refreshData();
      showToast("Đã xóa banner!");
    });
  });
}

function openBannerEditor(item) {
  const isEdit = Boolean(item);
  openEditor(
    isEdit ? "Chỉnh sửa Banner" : "Thêm Banner mới",
    `
      ${renderImagePickerField("image", "Ảnh Banner", item?.image || PRESET_IMAGES[0])}
      <div class="grid-2">
        <label class="field"><span>Thứ tự hiển thị</span><input type="number" name="order" value="${item?.order ?? state.data.banners.length + 1}" required /></label>
        <label class="field"><span>Mô tả ảnh (Alt)</span><input type="text" name="alt" value="${escapeHtml(item?.alt || "Iris Sa Banner")}" required /></label>
      </div>
      <div class="grid-2">
        <label class="field"><span>Câu trích dẫn (Tiếng Việt)</span><textarea name="quoteVi">${escapeHtml(item?.quote?.vi || "")}</textarea></label>
        <label class="field"><span>Quote (English)</span><textarea name="quoteEn">${escapeHtml(item?.quote?.en || "")}</textarea></label>
      </div>
      <div class="grid-2">
        <label class="field"><span>Chú thích góc dưới (VI)</span><input type="text" name="captionVi" value="${escapeHtml(item?.caption?.vi || "")}" /></label>
        <label class="field"><span>Bottom Caption (EN)</span><input type="text" name="captionEn" value="${escapeHtml(item?.caption?.en || "")}" /></label>
      </div>
      <label class="checkbox-row">
        <input type="checkbox" name="visible" ${item?.visible !== false ? "checked" : ""} />
        Hiển thị banner này trên trang chủ
      </label>
      <div class="editor-footer">
        <button type="button" class="btn-outline" id="cancel-editor">Hủy</button>
        <button type="submit" class="btn-primary">Lưu thay đổi</button>
      </div>
    `,
    async (form) => {
      await saveCollectionItem("banners", item?.id || null, {
        order: Number(form.order.value) || 1,
        image: form.image.value.trim(),
        alt: form.alt.value.trim(),
        quote: { vi: form.quoteVi.value.trim(), en: form.quoteEn.value.trim() },
        caption: { vi: form.captionVi.value.trim(), en: form.captionEn.value.trim() },
        visible: form.visible.checked
      });
    }
  );
  document.getElementById("cancel-editor").onclick = closeEditor;
}

// ===========================================================================
// TAB 4: ARTWORKS
// ===========================================================================
function renderArtworksTab() {
  const list = state.data.artworks;
  tabContent.innerHTML = `
    <div class="panel-header">
      <div>
        <h1>Danh sách Tác phẩm</h1>
        <p class="panel-sub">Quản lý tranh sơn dầu, tác phẩm gốm và ảnh không gian sắp đặt.</p>
      </div>
      <button type="button" id="add-work-btn" class="btn-primary">+ Thêm Tác phẩm</button>
    </div>

    <div class="item-grid">
      ${list
        .map(
          (w) => `
        <div class="item-card">
          <img class="item-thumb" src="${escapeHtml(w.image)}" alt="" />
          <div class="item-body">
            <h3 class="item-title">#${w.order ?? 1} · ${escapeHtml(w.title?.vi || w.title?.en)}</h3>
            <p class="item-meta">${escapeHtml(w.medium?.vi || "")} · ${escapeHtml(w.dimensions)} · ${escapeHtml(w.year)}</p>
            <div style="margin-bottom:10px;">
              <span class="tag">${escapeHtml(w.category)}</span>
              ${w.featuredOnHome ? `<span class="tag tag-ok">Trang chủ</span>` : ""}
            </div>
            <div class="item-actions">
              <button type="button" class="btn-outline btn-sm" data-edit-work="${w.id}">Sửa</button>
              <button type="button" class="btn-danger btn-sm" data-del-work="${w.id}">Xóa</button>
            </div>
          </div>
        </div>`
        )
        .join("") || `<p class="panel-sub">Chưa có tác phẩm nào trong Firestore.</p>`}
    </div>
  `;

  document.getElementById("add-work-btn").addEventListener("click", () => openArtworkEditor(null));
  tabContent.querySelectorAll("[data-edit-work]").forEach((btn) => {
    btn.addEventListener("click", () => openArtworkEditor(list.find((x) => x.id === btn.dataset.editWork)));
  });
  tabContent.querySelectorAll("[data-del-work]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("Xóa tác phẩm này?")) return;
      await deleteCollectionItem("artworks", btn.dataset.delWork);
      await refreshData();
      showToast("Đã xóa tác phẩm!");
    });
  });
}

function openArtworkEditor(item) {
  const collections = state.data.collections.length ? state.data.collections : SITE_DATA.collections;
  openEditor(
    item ? "Chỉnh sửa Tác phẩm" : "Thêm Tác phẩm mới",
    `
      ${renderImagePickerField("image", "Ảnh tác phẩm (Thumbnail & Gallery)", item?.image || PRESET_IMAGES[4])}
      ${renderImagePickerField("fullImage", "Ảnh phóng to Lightbox (để giống ảnh trên nếu không cần khác)", item?.fullImage || item?.image || PRESET_IMAGES[4])}
      <div class="grid-3">
        <label class="field"><span>Thứ tự</span><input type="number" name="order" value="${item?.order ?? state.data.artworks.length + 1}" required /></label>
        <label class="field">
          <span>Thể loại</span>
          <select name="category">
            <option value="painting" ${item?.category === "painting" ? "selected" : ""}>Hội họa (painting)</option>
            <option value="ceramic" ${item?.category === "ceramic" ? "selected" : ""}>Gốm & Điêu khắc (ceramic)</option>
            <option value="installation" ${item?.category === "installation" ? "selected" : ""}>Sắp đặt (installation)</option>
          </select>
        </label>
        <label class="field">
          <span>Thuộc Bộ sưu tập</span>
          <select name="collectionSlug">
            <option value="">-- Không gắn --</option>
            ${collections.map((c) => `<option value="${escapeHtml(c.slug)}" ${(item?.collectionSlug || "") === c.slug ? "selected" : ""}>${escapeHtml(c.title?.vi || c.slug)}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="grid-2">
        <label class="field"><span>Tên tác phẩm (VI)</span><input type="text" name="titleVi" value="${escapeHtml(item?.title?.vi || "")}" required /></label>
        <label class="field"><span>Artwork Title (EN)</span><input type="text" name="titleEn" value="${escapeHtml(item?.title?.en || "")}" required /></label>
        <label class="field"><span>Chất liệu (VI)</span><input type="text" name="mediumVi" value="${escapeHtml(item?.medium?.vi || "Sơn dầu trên toan")}" required /></label>
        <label class="field"><span>Medium (EN)</span><input type="text" name="mediumEn" value="${escapeHtml(item?.medium?.en || "Oil on canvas")}" required /></label>
        <label class="field"><span>Kích thước</span><input type="text" name="dimensions" value="${escapeHtml(item?.dimensions || "120 × 150 cm")}" required /></label>
        <label class="field"><span>Năm sáng tác</span><input type="text" name="year" value="${escapeHtml(item?.year || "2026")}" required /></label>
      </div>
      <div class="grid-2">
        <label class="field"><span>Ghi chú tác phẩm (VI)</span><textarea name="noteVi">${escapeHtml(item?.note?.vi || "")}</textarea></label>
        <label class="field"><span>Artwork Note (EN)</span><textarea name="noteEn">${escapeHtml(item?.note?.en || "")}</textarea></label>
      </div>
      <label class="checkbox-row">
        <input type="checkbox" name="featuredOnHome" ${item?.featuredOnHome !== false ? "checked" : ""} />
        Hiển thị trong lưới Tác phẩm tiêu biểu ở Trang chủ
      </label>
      <div class="editor-footer">
        <button type="button" class="btn-outline" id="cancel-editor">Hủy</button>
        <button type="submit" class="btn-primary">Lưu thay đổi</button>
      </div>
    `,
    async (form) => {
      const imgVal = form.image.value.trim();
      const fullVal = form.fullImage.value.trim() || imgVal;
      await saveCollectionItem("artworks", item?.id || null, {
        order: Number(form.order.value) || 1,
        image: imgVal,
        fullImage: fullVal,
        category: form.category.value,
        collectionSlug: form.collectionSlug.value,
        featuredOnHome: form.featuredOnHome.checked,
        title: { vi: form.titleVi.value.trim(), en: form.titleEn.value.trim() },
        medium: { vi: form.mediumVi.value.trim(), en: form.mediumEn.value.trim() },
        dimensions: form.dimensions.value.trim(),
        year: form.year.value.trim(),
        note: { vi: form.noteVi.value.trim(), en: form.noteEn.value.trim() }
      });
    }
  );
  document.getElementById("cancel-editor").onclick = closeEditor;
}

// ===========================================================================
// TAB 5: COLLECTIONS
// ===========================================================================
function renderCollectionsTab() {
  const list = state.data.collections;
  tabContent.innerHTML = `
    <div class="panel-header">
      <div>
        <h1>Bộ sưu tập (Collections)</h1>
        <p class="panel-sub">Các chuỗi tác phẩm theo chủ đề. Tác phẩm sẽ tự động hiển thị trong bộ sưu tập trùng slug.</p>
      </div>
      <button type="button" id="add-col-btn" class="btn-primary">+ Thêm Bộ sưu tập</button>
    </div>

    <div class="item-grid">
      ${list
        .map(
          (c) => `
        <div class="item-card">
          <img class="item-thumb" src="${escapeHtml(c.cover)}" alt="" />
          <div class="item-body">
            <h3 class="item-title">#${c.order ?? 1} · ${escapeHtml(c.title?.vi || c.slug)}</h3>
            <p class="item-meta">${escapeHtml(c.subtitle?.vi || "")} · ${escapeHtml(c.year)} · slug: <code>${escapeHtml(c.slug)}</code></p>
            <div class="item-actions">
              <button type="button" class="btn-outline btn-sm" data-edit-col="${c.id}">Sửa</button>
              <button type="button" class="btn-danger btn-sm" data-del-col="${c.id}">Xóa</button>
            </div>
          </div>
        </div>`
        )
        .join("") || `<p class="panel-sub">Chưa có bộ sưu tập nào.</p>`}
    </div>
  `;

  document.getElementById("add-col-btn").addEventListener("click", () => openCollectionEditor(null));
  tabContent.querySelectorAll("[data-edit-col]").forEach((btn) => {
    btn.addEventListener("click", () => openCollectionEditor(list.find((x) => x.id === btn.dataset.editCol)));
  });
  tabContent.querySelectorAll("[data-del-col]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("Xóa bộ sưu tập này?")) return;
      await deleteCollectionItem("collections", btn.dataset.delCol);
      await refreshData();
      showToast("Đã xóa bộ sưu tập!");
    });
  });
}

function openCollectionEditor(item) {
  openEditor(
    item ? "Chỉnh sửa Bộ sưu tập" : "Thêm Bộ sưu tập mới",
    `
      ${renderImagePickerField("cover", "Ảnh bìa Bộ sưu tập", item?.cover || PRESET_IMAGES[0])}
      <div class="grid-3">
        <label class="field"><span>Thứ tự</span><input type="number" name="order" value="${item?.order ?? state.data.collections.length + 1}" required /></label>
        <label class="field"><span>Slug đường dẫn (không dấu)</span><input type="text" name="slug" value="${escapeHtml(item?.slug || "")}" placeholder="vd: new-works" required /></label>
        <label class="field"><span>Năm</span><input type="text" name="year" value="${escapeHtml(item?.year || "2026")}" required /></label>
      </div>
      <div class="grid-2">
        <label class="field"><span>Tên bộ sưu tập (VI)</span><input type="text" name="titleVi" value="${escapeHtml(item?.title?.vi || "")}" required /></label>
        <label class="field"><span>Collection Title (EN)</span><input type="text" name="titleEn" value="${escapeHtml(item?.title?.en || "")}" required /></label>
        <label class="field"><span>Phụ đề (VI)</span><input type="text" name="subVi" value="${escapeHtml(item?.subtitle?.vi || "")}" /></label>
        <label class="field"><span>Subtitle (EN)</span><input type="text" name="subEn" value="${escapeHtml(item?.subtitle?.en || "")}" /></label>
      </div>
      <div class="grid-2">
        <label class="field"><span>Mô tả chi tiết (VI)</span><textarea name="descVi">${escapeHtml(item?.description?.vi || "")}</textarea></label>
        <label class="field"><span>Description (EN)</span><textarea name="descEn">${escapeHtml(item?.description?.en || "")}</textarea></label>
      </div>
      <div class="editor-footer">
        <button type="button" class="btn-outline" id="cancel-editor">Hủy</button>
        <button type="submit" class="btn-primary">Lưu thay đổi</button>
      </div>
    `,
    async (form) => {
      const slug = form.slug.value.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-");
      await saveCollectionItem("collections", item?.id || slug, {
        order: Number(form.order.value) || 1,
        slug,
        cover: form.cover.value.trim(),
        year: form.year.value.trim(),
        title: { vi: form.titleVi.value.trim(), en: form.titleEn.value.trim() },
        subtitle: { vi: form.subVi.value.trim(), en: form.subEn.value.trim() },
        description: { vi: form.descVi.value.trim(), en: form.descEn.value.trim() }
      });
    }
  );
  document.getElementById("cancel-editor").onclick = closeEditor;
}

// ===========================================================================
// TAB 6: ARTICLES (NEWSROOM & LIBRARY)
// ===========================================================================
function renderArticlesTab() {
  const list = state.data.articles;
  tabContent.innerHTML = `
    <div class="panel-header">
      <div>
        <h1>Tin tức &amp; Thư viện (Newsroom / Library)</h1>
        <p class="panel-sub">Quản lý bài viết giám tuyển, phê bình mỹ thuật và tin tức báo chí.</p>
      </div>
      <button type="button" id="add-art-btn" class="btn-primary">+ Thêm Bài viết</button>
    </div>

    <div class="stack-form">
      ${list
        .map(
          (a) => `
        <div class="item-card">
          <div class="item-body">
            <p class="item-meta">#${a.order ?? 1} · ${escapeHtml(a.date)} · ${escapeHtml(a.source)}</p>
            <h3 class="item-title">${escapeHtml(a.title?.vi || a.title?.en)}</h3>
            <p class="item-meta">${escapeHtml(a.excerpt?.vi || "")}</p>
            <div class="item-actions">
              <button type="button" class="btn-outline btn-sm" data-edit-art="${a.id}">Sửa bài viết</button>
              <button type="button" class="btn-danger btn-sm" data-del-art="${a.id}">Xóa</button>
            </div>
          </div>
        </div>`
        )
        .join("") || `<p class="panel-sub">Chưa có bài viết nào.</p>`}
    </div>
  `;

  document.getElementById("add-art-btn").addEventListener("click", () => openArticleEditor(null));
  tabContent.querySelectorAll("[data-edit-art]").forEach((btn) => {
    btn.addEventListener("click", () => openArticleEditor(list.find((x) => x.id === btn.dataset.editArt)));
  });
  tabContent.querySelectorAll("[data-del-art]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("Xóa bài viết này?")) return;
      await deleteCollectionItem("articles", btn.dataset.delArt);
      await refreshData();
      showToast("Đã xóa bài viết!");
    });
  });
}

function openArticleEditor(item) {
  openEditor(
    item ? "Chỉnh sửa Bài viết" : "Thêm Bài viết mới",
    `
      <div class="grid-3">
        <label class="field"><span>Thứ tự</span><input type="number" name="order" value="${item?.order ?? state.data.articles.length + 1}" required /></label>
        <label class="field"><span>Thời gian (vd: 10.2026)</span><input type="text" name="date" value="${escapeHtml(item?.date || "2026")}" required /></label>
        <label class="field"><span>Nguồn / Chuyên mục</span><input type="text" name="source" value="${escapeHtml(item?.source || "Exhibition Essay")}" required /></label>
      </div>
      <div class="grid-2">
        <label class="field"><span>Tiêu đề (VI)</span><input type="text" name="titleVi" value="${escapeHtml(item?.title?.vi || "")}" required /></label>
        <label class="field"><span>Article Title (EN)</span><input type="text" name="titleEn" value="${escapeHtml(item?.title?.en || "")}" required /></label>
      </div>
      <div class="grid-2">
        <label class="field"><span>Tóm tắt (VI)</span><textarea name="excerptVi">${escapeHtml(item?.excerpt?.vi || "")}</textarea></label>
        <label class="field"><span>Excerpt (EN)</span><textarea name="excerptEn">${escapeHtml(item?.excerpt?.en || "")}</textarea></label>
      </div>
      <div class="grid-2">
        <label class="field"><span>Nội dung chi tiết (VI — cách đoạn bằng 1 dòng trống)</span><textarea name="bodyVi" style="min-height:170px;">${escapeHtml((item?.body?.vi || []).join("\n\n"))}</textarea></label>
        <label class="field"><span>Full Article Body (EN — separate paragraphs by blank line)</span><textarea name="bodyEn" style="min-height:170px;">${escapeHtml((item?.body?.en || []).join("\n\n"))}</textarea></label>
      </div>
      <div class="editor-footer">
        <button type="button" class="btn-outline" id="cancel-editor">Hủy</button>
        <button type="submit" class="btn-primary">Lưu thay đổi</button>
      </div>
    `,
    async (form) => {
      const splitParas = (txt) =>
        txt
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);

      await saveCollectionItem("articles", item?.id || null, {
        order: Number(form.order.value) || 1,
        date: form.date.value.trim(),
        source: form.source.value.trim(),
        title: { vi: form.titleVi.value.trim(), en: form.titleEn.value.trim() },
        excerpt: { vi: form.excerptVi.value.trim(), en: form.excerptEn.value.trim() },
        body: { vi: splitParas(form.bodyVi.value), en: splitParas(form.bodyEn.value) }
      });
    }
  );
  document.getElementById("cancel-editor").onclick = closeEditor;
}

// ===========================================================================
// TAB 7: EXHIBITIONS
// ===========================================================================
function renderExhibitionsTab() {
  const list = state.data.exhibitions;
  tabContent.innerHTML = `
    <div class="panel-header">
      <div>
        <h1>Triển lãm &amp; Hội chợ nghệ thuật</h1>
        <p class="panel-sub">Cập nhật triển lãm cá nhân, triển lãm nhóm và hội chợ nghệ thuật quốc tế.</p>
      </div>
      <button type="button" id="add-exh-btn" class="btn-primary">+ Thêm Triển lãm</button>
    </div>

    <div class="item-grid">
      ${list
        .map(
          (ex) => `
        <div class="item-card">
          <img class="item-thumb" src="${escapeHtml(ex.image)}" alt="" />
          <div class="item-body">
            <h3 class="item-title">#${ex.order ?? 1} · ${escapeHtml(ex.title?.vi || ex.title?.en)}</h3>
            <p class="item-meta">${escapeHtml(ex.type?.vi || "")} · ${escapeHtml(ex.date?.vi || "")}<br/>${escapeHtml(ex.venue?.vi || "")}</p>
            <div class="item-actions">
              <button type="button" class="btn-outline btn-sm" data-edit-exh="${ex.id}">Sửa</button>
              <button type="button" class="btn-danger btn-sm" data-del-exh="${ex.id}">Xóa</button>
            </div>
          </div>
        </div>`
        )
        .join("") || `<p class="panel-sub">Chưa có triển lãm nào.</p>`}
    </div>
  `;

  document.getElementById("add-exh-btn").addEventListener("click", () => openExhibitionEditor(null));
  tabContent.querySelectorAll("[data-edit-exh]").forEach((btn) => {
    btn.addEventListener("click", () => openExhibitionEditor(list.find((x) => x.id === btn.dataset.editExh)));
  });
  tabContent.querySelectorAll("[data-del-exh]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("Xóa triển lãm này?")) return;
      await deleteCollectionItem("exhibitions", btn.dataset.delExh);
      await refreshData();
      showToast("Đã xóa triển lãm!");
    });
  });
}

function openExhibitionEditor(item) {
  openEditor(
    item ? "Chỉnh sửa Triển lãm" : "Thêm Triển lãm mới",
    `
      ${renderImagePickerField("image", "Ảnh không gian chính", item?.image || PRESET_IMAGES[0])}
      ${renderImagePickerField("secondaryImage", "Ảnh không gian phụ (tùy chọn, có thể để trống)", item?.secondaryImage || "")}
      <div class="grid-2">
        <label class="field"><span>Thứ tự</span><input type="number" name="order" value="${item?.order ?? state.data.exhibitions.length + 1}" required /></label>
        <label class="field"><span>Giám tuyển (Curator)</span><input type="text" name="curator" value="${escapeHtml(item?.curator || "")}" required /></label>
        <label class="field"><span>Loại hình (VI)</span><input type="text" name="typeVi" value="${escapeHtml(item?.type?.vi || "Triển lãm cá nhân")}" required /></label>
        <label class="field"><span>Type (EN)</span><input type="text" name="typeEn" value="${escapeHtml(item?.type?.en || "Solo Exhibition")}" required /></label>
        <label class="field"><span>Tên triển lãm (VI)</span><input type="text" name="titleVi" value="${escapeHtml(item?.title?.vi || "")}" required /></label>
        <label class="field"><span>Exhibition Title (EN)</span><input type="text" name="titleEn" value="${escapeHtml(item?.title?.en || "")}" required /></label>
        <label class="field"><span>Địa điểm (VI)</span><input type="text" name="venueVi" value="${escapeHtml(item?.venue?.vi || "")}" required /></label>
        <label class="field"><span>Venue (EN)</span><input type="text" name="venueEn" value="${escapeHtml(item?.venue?.en || "")}" required /></label>
        <label class="field"><span>Thời gian (VI)</span><input type="text" name="dateVi" value="${escapeHtml(item?.date?.vi || "")}" required /></label>
        <label class="field"><span>Dates (EN)</span><input type="text" name="dateEn" value="${escapeHtml(item?.date?.en || "")}" required /></label>
      </div>
      <div class="grid-2">
        <label class="field"><span>Mô tả (VI)</span><textarea name="descVi">${escapeHtml(item?.description?.vi || "")}</textarea></label>
        <label class="field"><span>Description (EN)</span><textarea name="descEn">${escapeHtml(item?.description?.en || "")}</textarea></label>
      </div>
      <div class="editor-footer">
        <button type="button" class="btn-outline" id="cancel-editor">Hủy</button>
        <button type="submit" class="btn-primary">Lưu thay đổi</button>
      </div>
    `,
    async (form) => {
      await saveCollectionItem("exhibitions", item?.id || null, {
        order: Number(form.order.value) || 1,
        type: { vi: form.typeVi.value.trim(), en: form.typeEn.value.trim() },
        title: { vi: form.titleVi.value.trim(), en: form.titleEn.value.trim() },
        curator: form.curator.value.trim(),
        venue: { vi: form.venueVi.value.trim(), en: form.venueEn.value.trim() },
        date: { vi: form.dateVi.value.trim(), en: form.dateEn.value.trim() },
        image: form.image.value.trim(),
        secondaryImage: form.secondaryImage.value.trim(),
        description: { vi: form.descVi.value.trim(), en: form.descEn.value.trim() }
      });
    }
  );
  document.getElementById("cancel-editor").onclick = closeEditor;
}

// ===========================================================================
// TAB 8: CONTACT INQUIRIES
// ===========================================================================
function renderInquiriesTab() {
  const list = state.data.inquiries;
  tabContent.innerHTML = `
    <div class="panel-header">
      <div>
        <h1>Tin nhắn Liên hệ</h1>
        <p class="panel-sub">Các lời nhắn khách hàng / nhà sưu tầm gửi từ form Liên hệ trên website.</p>
      </div>
    </div>

    <div class="stack-form">
      ${list
        .map((inq) => {
          const dt = inq.createdAt?.toDate ? inq.createdAt.toDate().toLocaleString("vi-VN") : "";
          return `
          <div class="item-card">
            <div class="item-body">
              <div style="margin-bottom:8px;">
                <span class="tag ${inq.status === "new" ? "tag-new" : "tag-ok"}">${inq.status === "new" ? "Mới" : inq.status === "replied" ? "Đã phản hồi" : "Đã đọc"}</span>
                <span class="item-meta">${escapeHtml(dt)}</span>
              </div>
              <h3 class="item-title">${escapeHtml(inq.firstName)} ${escapeHtml(inq.lastName)} · <a href="mailto:${escapeHtml(inq.email)}" style="text-decoration:underline;">${escapeHtml(inq.email)}</a></h3>
              ${inq.subject ? `<p class="item-meta"><strong>Chủ đề:</strong> ${escapeHtml(inq.subject)}</p>` : ""}
              <p style="margin:8px 0 14px;white-space:pre-line;color:var(--ink-soft);">${escapeHtml(inq.message)}</p>
              <div class="item-actions">
                ${inq.status === "new" ? `<button type="button" class="btn-outline btn-sm" data-mark-inq="${inq.id}" data-status="read">Đánh dấu đã đọc</button>` : ""}
                ${inq.status !== "replied" ? `<button type="button" class="btn-outline btn-sm" data-mark-inq="${inq.id}" data-status="replied">Đã phản hồi</button>` : ""}
                <button type="button" class="btn-danger btn-sm" data-del-inq="${inq.id}">Xóa</button>
              </div>
            </div>
          </div>`;
        })
        .join("") || `<p class="panel-sub">Chưa có tin nhắn liên hệ nào.</p>`}
    </div>
  `;

  tabContent.querySelectorAll("[data-mark-inq]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await updateInquiryStatus(btn.dataset.markInq, btn.dataset.status);
      await refreshData();
      showToast("Đã cập nhật trạng thái tin nhắn!");
    });
  });
  tabContent.querySelectorAll("[data-del-inq]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("Xóa tin nhắn này?")) return;
      await deleteCollectionItem("inquiries", btn.dataset.delInq);
      await refreshData();
      showToast("Đã xóa tin nhắn!");
    });
  });
}

// ===========================================================================
// BOOT & AUTH LISTENERS
// ===========================================================================
document.getElementById("sidebar-nav").addEventListener("click", (e) => {
  const btn = e.target.closest(".side-btn");
  if (!btn) return;
  state.tab = btn.dataset.tab;
  renderActiveTab();
});

document.getElementById("editor-close").addEventListener("click", closeEditor);
editorModal.addEventListener("click", (e) => {
  if (e.target === editorModal) closeEditor();
});

document.getElementById("google-login-btn").addEventListener("click", async () => {
  loginError.style.display = "none";
  try {
    await loginWithGoogle();
  } catch (err) {
    loginError.textContent = err.message || "Đăng nhập Google thất bại.";
    loginError.style.display = "block";
  }
});

document.getElementById("email-login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  loginError.style.display = "none";
  const rawIdentifier = document.getElementById("login-email").value.trim().toLowerCase();
  const rawPassword = document.getElementById("login-password").value.trim();
  const resolvedEmail = rawIdentifier.includes("@")
    ? rawIdentifier
    : `${rawIdentifier}@${USERNAME_EMAIL_DOMAIN}`;
  try {
    await loginWithEmail(resolvedEmail, rawPassword);
  } catch (err) {
    loginError.textContent = "Sai tên đăng nhập/email hoặc mật khẩu (" + (err.code || err.message) + ")";
    loginError.style.display = "block";
  }
});

document.getElementById("logout-btn").addEventListener("click", logoutUser);
document.getElementById("unauth-logout-btn").addEventListener("click", logoutUser);

observeAuth(async (user) => {
  if (!user) {
    state.user = null;
    showScreen("login");
    return;
  }
  const ok = await checkIsAdmin(user);
  if (!ok) {
    document.getElementById("unauthorized-email").textContent = `Đang đăng nhập bằng: ${user.email || user.uid}`;
    showScreen("unauth");
    return;
  }
  state.user = user;
  const displayLabel =
    user.email && user.email.endsWith(`@${USERNAME_EMAIL_DOMAIN}`)
      ? user.email.replace(`@${USERNAME_EMAIL_DOMAIN}`, "")
      : user.email || user.uid;
  document.getElementById("admin-user-email").textContent = `Admin: ${displayLabel}`;
  showScreen("admin");
  await refreshData();
});
