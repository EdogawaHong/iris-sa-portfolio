// Cloud Firestore & Firebase Auth service layer for Iris Sa Portfolio
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { firebaseConfig, ADMIN_EMAILS, ADMIN_UIDS } from "./firebase-config.js?v=2";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

function sortByOrder(items) {
  return [...items].sort((a, b) => (Number(a.order ?? 999) - Number(b.order ?? 999)));
}

/**
 * Build default structured settings document from static SITE_DATA (data.js)
 */
export function buildDefaultSettings(base) {
  return {
    artist: {
      name: base.artist.name,
      fullName: base.artist.fullName,
      birthYear: String(base.artist.birthYear),
      city: { ...base.artist.city }
    },
    home: {
      aboutLead: {
        vi: base.ui.vi.home.aboutLead,
        en: base.ui.en.home.aboutLead
      },
      announcementType: { vi: base.ui.vi.home.announcementType, en: base.ui.en.home.announcementType },
      announcementTitle: { vi: base.ui.vi.home.announcementTitle, en: base.ui.en.home.announcementTitle },
      announcementSub: { vi: base.ui.vi.home.announcementSub, en: base.ui.en.home.announcementSub },
      announcementVenue: { vi: base.ui.vi.home.announcementVenue, en: base.ui.en.home.announcementVenue },
      announcementDate: { vi: base.ui.vi.home.announcementDate, en: base.ui.en.home.announcementDate }
    },
    about: {
      title: { vi: base.ui.vi.about.title, en: base.ui.en.about.title },
      subtitle: { vi: base.ui.vi.about.subtitle, en: base.ui.en.about.subtitle },
      bioParagraphs: {
        vi: [...base.ui.vi.about.bioParagraphs],
        en: [...base.ui.en.about.bioParagraphs]
      },
      curatorialQuote: {
        vi: base.ui.vi.about.curatorialQuote,
        en: base.ui.en.about.curatorialQuote
      },
      curatorialAuthor: {
        vi: base.ui.vi.about.curatorialAuthor,
        en: base.ui.en.about.curatorialAuthor
      },
      portraitImage: "assets/images/installation-nocturne.jpg",
      portraitCaption: {
        vi: "Không gian triển lãm cá nhân “Nơi bóng tối thở” (Where Shadows Breathe), Mơ Art Space, Hà Nội, 2026.",
        en: "Installation view of “Where Shadows Breathe”, Mơ Art Space, Hanoi, 2026."
      }
    },
    footer: {
      studioAddress: { vi: base.ui.vi.footer.studioAddress, en: base.ui.en.footer.studioAddress },
      representation: { vi: base.ui.vi.footer.representation, en: base.ui.en.footer.representation },
      email: "studio@irissa-art.com",
      instagramUrl: "https://www.instagram.com/___irissa/",
      copyright: { vi: base.ui.vi.footer.copyright, en: base.ui.en.footer.copyright }
    },
    cv: {
      solo: base.cvData.solo.map((x) => ({ ...x })),
      group: base.cvData.group.map((x) => ({ ...x })),
      press: base.cvData.press.map((x) => ({ ...x }))
    }
  };
}

/**
 * Merge live Firestore data into SITE_DATA so public site renders dynamically
 * while gracefully keeping fallback data if Firestore has not been seeded yet.
 */
export async function hydrateSiteData(baseData) {
  try {
    const [settingsSnap, bannersSnap, artworksSnap, collectionsSnap, articlesSnap, exhibitionsSnap] =
      await Promise.all([
        getDoc(doc(db, "site_settings", "main")),
        getDocs(collection(db, "banners")),
        getDocs(collection(db, "artworks")),
        getDocs(collection(db, "collections")),
        getDocs(collection(db, "articles")),
        getDocs(collection(db, "exhibitions"))
      ]);

    const merged = structuredClone(baseData);
    merged._source = "static-fallback";

    if (settingsSnap.exists()) {
      const s = settingsSnap.data();
      merged._source = "firestore";
      if (s.artist?.name) merged.artist.name = s.artist.name;
      if (s.artist?.fullName) merged.artist.fullName = s.artist.fullName;
      if (s.artist?.birthYear) merged.artist.birthYear = s.artist.birthYear;
      if (s.artist?.city) merged.artist.city = s.artist.city;

      for (const lang of ["vi", "en"]) {
        if (s.home?.aboutLead?.[lang]) merged.ui[lang].home.aboutLead = s.home.aboutLead[lang];
        if (s.home?.announcementType?.[lang]) merged.ui[lang].home.announcementType = s.home.announcementType[lang];
        if (s.home?.announcementTitle?.[lang]) merged.ui[lang].home.announcementTitle = s.home.announcementTitle[lang];
        if (s.home?.announcementSub?.[lang]) merged.ui[lang].home.announcementSub = s.home.announcementSub[lang];
        if (s.home?.announcementVenue?.[lang]) merged.ui[lang].home.announcementVenue = s.home.announcementVenue[lang];
        if (s.home?.announcementDate?.[lang]) merged.ui[lang].home.announcementDate = s.home.announcementDate[lang];

        if (s.about?.title?.[lang]) merged.ui[lang].about.title = s.about.title[lang];
        if (s.about?.subtitle?.[lang]) merged.ui[lang].about.subtitle = s.about.subtitle[lang];
        if (Array.isArray(s.about?.bioParagraphs?.[lang]) && s.about.bioParagraphs[lang].length) {
          merged.ui[lang].about.bioParagraphs = s.about.bioParagraphs[lang];
        }
        if (s.about?.curatorialQuote?.[lang]) merged.ui[lang].about.curatorialQuote = s.about.curatorialQuote[lang];
        if (s.about?.curatorialAuthor?.[lang]) merged.ui[lang].about.curatorialAuthor = s.about.curatorialAuthor[lang];

        if (s.footer?.studioAddress?.[lang]) merged.ui[lang].footer.studioAddress = s.footer.studioAddress[lang];
        if (s.footer?.representation?.[lang]) merged.ui[lang].footer.representation = s.footer.representation[lang];
        if (s.footer?.copyright?.[lang]) merged.ui[lang].footer.copyright = s.footer.copyright[lang];
      }

      if (s.about?.portraitImage) merged.artist.portraitImage = s.about.portraitImage;
      if (s.about?.portraitCaption) merged.artist.portraitCaption = s.about.portraitCaption;
      if (s.footer?.email) merged.artist.email = s.footer.email;
      if (s.footer?.instagramUrl) merged.artist.instagramUrl = s.footer.instagramUrl;

      if (s.cv) {
        if (Array.isArray(s.cv.solo)) merged.cvData.solo = s.cv.solo;
        if (Array.isArray(s.cv.group)) merged.cvData.group = s.cv.group;
        if (Array.isArray(s.cv.press)) merged.cvData.press = s.cv.press;
      }
    }

    if (!bannersSnap.empty) {
      merged._source = "firestore";
      const list = sortByOrder(bannersSnap.docs.map((d) => ({ id: d.id, ...d.data() })))
        .filter((b) => b.visible !== false);
      if (list.length) merged.heroSlides = list;
    }

    if (!artworksSnap.empty) {
      merged._source = "firestore";
      merged.artworks = sortByOrder(
        artworksSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ...data,
            collection: data.collectionSlug || data.collection || ""
          };
        })
      );
    }

    if (!collectionsSnap.empty) {
      merged._source = "firestore";
      const cols = sortByOrder(collectionsSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      merged.collections = cols.map((col) => {
        const linkedIds = merged.artworks
          .filter((w) => (w.collectionSlug || w.collection) === col.slug)
          .map((w) => w.id);
        return {
          ...col,
          artworkIds: linkedIds.length ? linkedIds : (col.artworkIds || [])
        };
      });
    }

    if (!articlesSnap.empty) {
      merged._source = "firestore";
      merged.articles = sortByOrder(articlesSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
    }

    if (!exhibitionsSnap.empty) {
      merged._source = "firestore";
      merged.exhibitionsList = sortByOrder(exhibitionsSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
    }

    return merged;
  } catch (err) {
    console.warn("[Firebase] Falling back to bundled static data:", err);
    return baseData;
  }
}

/**
 * Public visitor contact form submission
 */
export async function submitInquiry({ firstName, lastName, email, subject, message }) {
  return addDoc(collection(db, "inquiries"), {
    firstName: String(firstName || "").trim().slice(0, 100),
    lastName: String(lastName || "").trim().slice(0, 100),
    email: String(email || "").trim().slice(0, 200),
    subject: String(subject || "").trim().slice(0, 200),
    message: String(message || "").trim().slice(0, 5000),
    status: "new",
    createdAt: serverTimestamp()
  });
}

// ===========================================================================
// ADMIN AUTH & CRUD OPERATIONS
// ===========================================================================

export function observeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function loginWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function loginWithEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function logoutUser() {
  return signOut(auth);
}

export async function checkIsAdmin(user) {
  if (!user) return false;
  if (ADMIN_UIDS.includes(user.uid)) {
    return true;
  }
  if (user.emailVerified && ADMIN_EMAILS.includes(user.email)) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, "admins", user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function getRawAdminData() {
  const [settingsSnap, bannersSnap, artworksSnap, collectionsSnap, articlesSnap, exhibitionsSnap, inquiriesSnap] =
    await Promise.all([
      getDoc(doc(db, "site_settings", "main")),
      getDocs(collection(db, "banners")),
      getDocs(collection(db, "artworks")),
      getDocs(collection(db, "collections")),
      getDocs(collection(db, "articles")),
      getDocs(collection(db, "exhibitions")),
      getDocs(query(collection(db, "inquiries"), orderBy("createdAt", "desc"))).catch(() =>
        getDocs(collection(db, "inquiries"))
      )
    ]);

  return {
    settings: settingsSnap.exists() ? settingsSnap.data() : null,
    banners: sortByOrder(bannersSnap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    artworks: sortByOrder(artworksSnap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    collections: sortByOrder(collectionsSnap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    articles: sortByOrder(articlesSnap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    exhibitions: sortByOrder(exhibitionsSnap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    inquiries: inquiriesSnap.docs.map((d) => ({ id: d.id, ...d.data() }))
  };
}

export async function saveSettings(settingsData) {
  await setDoc(doc(db, "site_settings", "main"), {
    ...settingsData,
    updatedAt: serverTimestamp()
  });
}

export async function saveCollectionItem(colName, id, payload) {
  const cleanId = id && id.trim() ? id.trim() : null;
  const docData = {
    ...payload,
    updatedAt: serverTimestamp()
  };
  if (cleanId) {
    await setDoc(doc(db, colName, cleanId), docData);
    return cleanId;
  }
  const ref = await addDoc(collection(db, colName), docData);
  return ref.id;
}

export async function deleteCollectionItem(colName, id) {
  await deleteDoc(doc(db, colName, id));
}

export async function updateInquiryStatus(id, status) {
  await updateDoc(doc(db, "inquiries", id), { status });
}

export async function seedInitialPortfolio(baseData) {
  const settings = buildDefaultSettings(baseData);
  await saveSettings(settings);

  // Clean stale docs before re-seeding so old demo placeholder IDs don't linger
  const clearStale = async (colName, keepIds) => {
    const snap = await getDocs(collection(db, colName));
    const keepSet = new Set(keepIds);
    await Promise.all(
      snap.docs.filter((d) => !keepSet.has(d.id)).map((d) => deleteDoc(doc(db, colName, d.id)))
    );
  };

  const bannerIds = baseData.heroSlides.map((_, idx) => `banner-${idx + 1}`);
  const workIds = baseData.artworks.map((w) => w.id);
  const colIds = baseData.collections.map((c) => c.slug);
  const artIds = baseData.articles.map((a) => a.id);
  const exhIds = baseData.exhibitionsList.map((e) => e.id);

  await Promise.all([
    clearStale("banners", bannerIds),
    clearStale("artworks", workIds),
    clearStale("collections", colIds),
    clearStale("articles", artIds),
    clearStale("exhibitions", exhIds)
  ]);

  await Promise.all(
    baseData.heroSlides.map((slide, idx) =>
      setDoc(doc(db, "banners", `banner-${idx + 1}`), {
        order: idx + 1,
        image: slide.image,
        alt: slide.alt,
        quote: slide.quote,
        caption: slide.caption,
        visible: true,
        updatedAt: serverTimestamp()
      })
    )
  );

  await Promise.all(
    baseData.artworks.map((work, idx) =>
      setDoc(doc(db, "artworks", work.id), {
        order: work.order ?? idx + 1,
        image: work.image,
        fullImage: work.fullImage || work.image,
        category: work.category,
        collectionSlug: work.collection || "",
        featuredOnHome: work.featuredOnHome !== false,
        title: work.title,
        medium: work.medium,
        dimensions: work.dimensions,
        year: work.year,
        note: work.note || { vi: "", en: "" },
        updatedAt: serverTimestamp()
      })
    )
  );

  await Promise.all(
    baseData.collections.map((col, idx) =>
      setDoc(doc(db, "collections", col.slug), {
        order: idx + 1,
        slug: col.slug,
        cover: col.cover,
        year: col.year,
        title: col.title,
        subtitle: col.subtitle,
        description: col.description,
        updatedAt: serverTimestamp()
      })
    )
  );

  await Promise.all(
    baseData.articles.map((art, idx) =>
      setDoc(doc(db, "articles", art.id), {
        order: idx + 1,
        date: art.date,
        source: art.source,
        title: art.title,
        excerpt: art.excerpt,
        body: art.body,
        updatedAt: serverTimestamp()
      })
    )
  );

  await Promise.all(
    baseData.exhibitionsList.map((exh, idx) =>
      setDoc(doc(db, "exhibitions", exh.id), {
        order: idx + 1,
        type: exh.type,
        title: exh.title,
        curator: exh.curator,
        venue: exh.venue,
        date: exh.date,
        image: exh.image,
        secondaryImage: exh.secondaryImage || "",
        description: exh.description,
        updatedAt: serverTimestamp()
      })
    )
  );
}

/**
 * Client-side image compression to JPEG Data URL (works on free Spark tier without Cloud Storage billing)
 */
export function compressImageFile(file, maxDimension = 1280, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Không đọc được file ảnh."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Định dạng ảnh không hợp lệ."));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        if (dataUrl.length > 850000) {
          resolve(canvas.toDataURL("image/jpeg", 0.62));
        } else {
          resolve(dataUrl);
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// Expose global bridge for public site app.js
window.FIREBASE_PORTFOLIO = {
  hydrateSiteData,
  submitInquiry
};
