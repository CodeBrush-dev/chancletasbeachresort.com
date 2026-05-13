// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.chancletasbeachresort.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.chancletasbeachresort.com/","title_tag":"Surf vacation Nicaragua | Chancletas Beach Resort","meta_description":"Family-owned surf resort on Aserradores Beach offering epic Northern Nicaragua surfing, surf packages, yoga retreats and more at Boom Beach."},{"page_url":"https://www.chancletasbeachresort.com/the-waves","title_tag":"Surf breaks Nicaragua & The Boom | Chancletas Beach Resort","meta_description":"Discover Northern Nicaragua surfing at The Boom and nearby surf breaks. Waves for every skill level just steps from your room at Chancletas Beach Resort."},{"page_url":"https://www.chancletasbeachresort.com/rates-accommodations","title_tag":"Surf packages Nicaragua & stays | Chancletas Beach Resort","meta_description":"Choose surf packages in Nicaragua, yoga and surf retreats, house rentals and family surf getaways at Chancletas Beach Resort on Aserradores Beach."},{"page_url":"https://www.chancletasbeachresort.com/reservations","title_tag":"Book your surf vacation Nicaragua | Chancletas Resort","meta_description":"Reserve your surf vacation in Northern Nicaragua at Chancletas Beach Resort. Secure surf accommodations in Chinandega steps from world-class waves."},{"page_url":"https://www.chancletasbeachresort.com/about-us","title_tag":"Surf resort Aserradores Beach | Chancletas Beach Resort","meta_description":"Learn about Chancletas Beach Resort, a family-run surf resort on Aserradores Beach offering access to The Boom and top surf breaks in Northern Nicaragua."},{"page_url":"https://www.chancletasbeachresort.com/north-nica-pacakge","title_tag":"Northern Nicaragua surfing tour | Chancletas Resort","meta_description":"All-inclusive North Nica surf package with guided surf excursions to the best surf breaks in Northern Nicaragua plus oceanview accommodations and meals."},{"page_url":"https://www.chancletasbeachresort.com/chancletas-cares","title_tag":"Community surf in Northern Nicaragua | ChancletasCares","meta_description":"Discover how Chancletas Beach Resort supports the local Aserradores Beach community and surf culture in Northern Nicaragua through #ChancletasCares."},{"page_url":"https://www.chancletasbeachresort.com/faqs","title_tag":"Surf accommodations FAQ Chinandega | Chancletas Resort","meta_description":"Get answers about surf accommodations in Chinandega, travel to Aserradores Beach, surf trips, yoga and surf retreats and family surf getaways at Chancletas."}],"keywords":["Chancletas Beach Resort","surf vacation Nicaragua","Northern Nicaragua surfing","Aserradores Beach","surf packages Nicaragua","family surf getaway","yoga and surf retreat","learn to surf Nicaragua","surf breaks Nicaragua","surf accommodations Chinandega"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Resort",
  "@id": "https://www.chancletasbeachresort.com/#resort",
  "name": "Chancletas Beach Resort",
  "url": "https://www.chancletasbeachresort.com/",
  "description": "Family-owned surf resort founded in 2003, located on Boom Beach in Aserradores, Chinandega, Nicaragua, offering surf-focused stays, all-inclusive packages, and access to Northern Nicaragua\u2019s best waves.",
  "image": [
    "https://static.wixstatic.com/media/500f09_616222bb08a94b8faa9cdd79212c311d~mv2_d_3000_1200_s_2.png/v1/fill/w_278,h_110,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Chancletas%20Logo%20-%20Rectangle%20BLK.png",
    "https://static.wixstatic.com/media/500f09_34346d1bac6b4035898f0783ac9ef3bf~mv2_d_5472_3648_s_4_2.jpg/v1/fill/w_82,h_54,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/500f09_34346d1bac6b4035898f0783ac9ef3bf~mv2_d_5472_3648_s_4_2.jpg",
    "https://static.wixstatic.com/media/500f09_6e6bbeed11fc4926a98e85013c9b5806~mv2_d_4667_3111_s_4_2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/500f09_6e6bbeed11fc4926a98e85013c9b5806~mv2_d_4667_3111_s_4_2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/500f09_616222bb08a94b8faa9cdd79212c311d~mv2_d_3000_1200_s_2.png/v1/fill/w_278,h_110,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Chancletas%20Logo%20-%20Rectangle%20BLK.png",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Aserradores Beach",
    "addressLocality": "Chinandega",
    "addressRegion": "Chinandega",
    "postalCode": "26200",
    "addressCountry": "NI"
  },
  "telephone": "+50588685036",
  "email": "stay@chancletasbeachresort.com",
  "founder": [
    {
      "@type": "Person",
      "name": "Shay O\u2019Brien"
    },
    {
      "@type": "Person",
      "name": "Loretta O'Brien"
    }
  ],
  "foundingDate": "2003",
  "sameAs": [],
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 12.653,
    "longitude": -87.3404
  },
  "amenityFeature": [
    {
      "@type": "LocationFeatureSpecification",
      "name": "Beachfront access to The Boom surf break",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Resort pool",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Restaurant and bar",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "High-speed WiFi",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Gated resort security",
      "value": true
    }
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "North Nica Surf / Adventure Tour Package",
      "description": "Surf package for surfers who want to surf all of the best waves in Northern Nicaragua, including daily surf excursions, guided boat tours, and all-inclusive resort stay with exclusive Boom Beach access.",
      "url": "https://www.chancletasbeachresort.com/north-nica-pacakge",
      "priceSpecification": [
        {
          "@type": "UnitPriceSpecification",
          "name": "7 Night, 8 Day Stay (2-6 guests)",
          "price": "1600",
          "priceCurrency": "USD"
        },
        {
          "@type": "UnitPriceSpecification",
          "name": "Additional night (2-6 guests)",
          "price": "230",
          "priceCurrency": "USD"
        },
        {
          "@type": "UnitPriceSpecification",
          "name": "7 Night, 8 Day Stay (solo guest)",
          "price": "1900",
          "priceCurrency": "USD"
        },
        {
          "@type": "UnitPriceSpecification",
          "name": "Additional night (solo guest)",
          "price": "270",
          "priceCurrency": "USD"
        }
      ]
    }
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "reservations",
    "telephone": "+50588685036",
    "email": "stay@chancletasbeachresort.com",
    "availableLanguage": [
      "en",
      "es"
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
