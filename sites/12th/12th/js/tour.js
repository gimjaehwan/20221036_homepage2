(() => {
  "use strict";

  const config = window.APP_CONFIG || {};
  const byId = (id) => document.getElementById(id);
  const form = byId("tour-form");
  const region = byId("tour-region");
  const results = byId("tour-results");
  const more = byId("tour-more");
  const dialog = byId("tour-detail");
  const pageSize = 9;
  const types = { 12: "관광지", 14: "문화시설", 15: "축제·행사", 25: "여행코스", 28: "레포츠", 32: "숙박", 38: "쇼핑", 39: "음식점" };
  let regionsLoaded = false;
  let regionsLoading = false;
  let searchController;
  let searchVersion = 0;
  let detailController;
  let detailVersion = 0;
  let selectedPlace;
  let query;
  let page = 0;
  let total = 0;
  const places = new Map();

  function message(id, text = "", error = false) {
    const element = byId(id);
    element.textContent = text;
    element.className = error ? "message error" : "message";
  }

  function plainText(value) {
    const doc = new DOMParser().parseFromString(String(value || "").replace(/<br\s*\/?\s*>/gi, "\n"), "text/html");
    doc.querySelectorAll("script, style, iframe, object").forEach((node) => node.remove());
    return (doc.body.textContent || "").trim();
  }

  function safeUrl(value, image = false) {
    try {
      const url = new URL(value);
      if (!["https:", "http:"].includes(url.protocol)) return "";
      if (image && url.protocol === "http:") url.protocol = "https:";
      return url.href;
    } catch {
      return "";
    }
  }

  function apiError(code) {
    const value = String(code || "");
    if (["30", "31", "32", "SERVICE_KEY_IS_NOT_REGISTERED_ERROR", "SERVICE_ACCESS_DENIED_ERROR"].includes(value)) {
      return "관광정보 인증키 또는 서비스 이용 권한을 확인해 주세요.";
    }
    if (["22", "LIMITED_NUMBER_OF_SERVICE_REQUESTS_EXCEEDS_ERROR"].includes(value)) {
      return "관광정보 조회 한도를 초과했습니다. 잠시 후 다시 이용해 주세요.";
    }
    if (["12", "NO_OPENAPI_SERVICE_ERROR"].includes(value)) {
      return "관광정보 서비스에 연결할 수 없습니다. API 주소와 활용신청 상태를 확인해 주세요.";
    }
    return `관광정보를 불러오지 못했습니다${/^[\w-]{1,60}$/.test(value) ? ` (오류 코드: ${value})` : ""}. 잠시 후 다시 시도해 주세요.`;
  }

  function parseResponse(text) {
    if (text.trim().startsWith("<")) {
      const xml = new DOMParser().parseFromString(text, "application/xml");
      if (xml.querySelector("parsererror")) throw new Error("관광정보 응답을 해석할 수 없습니다.");
      const code = xml.querySelector("returnReasonCode, resultCode")?.textContent?.trim();
      if (!code || !/^0+$/.test(code)) throw new Error(apiError(code));
      const body = xml.querySelector("body");
      if (!body) throw new Error("관광정보 응답 형식이 올바르지 않습니다.");
      return {
        items: [...body.querySelectorAll("items > item")].map((item) => Object.fromEntries([...item.children].map((field) => [field.tagName, field.textContent]))),
        totalCount: Number(body.querySelector("totalCount")?.textContent || 0),
      };
    }
    let payload;
    try { payload = JSON.parse(text); } catch { throw new Error("관광정보 응답을 해석할 수 없습니다."); }
    const response = payload?.response;
    const code = String(response?.header?.resultCode ?? "");
    if (!/^0+$/.test(code)) throw new Error(apiError(code));
    if (!response.body) throw new Error("관광정보 응답 형식이 올바르지 않습니다.");
    const item = response.body.items?.item;
    const items = item ? (Array.isArray(item) ? item : [item]) : [];
    return { items, totalCount: Number(response.body.totalCount ?? items.length) };
  }

  async function request(operation, parameters, signal) {
    if (!config.TOUR_API_URL || !config.TOUR_API_KEY) throw new Error("관광정보 API 설정을 확인해 주세요.");
    const params = new URLSearchParams({
      serviceKey: config.TOUR_API_KEY,
      MobileOS: "WEB",
      MobileApp: "NOON",
      _type: "json",
      ...parameters,
    });
    const controller = new AbortController();
    const abort = () => controller.abort();
    let timedOut = false;
    if (signal?.aborted) controller.abort();
    signal?.addEventListener("abort", abort, { once: true });
    const timer = setTimeout(() => { timedOut = true; controller.abort(); }, 15000);
    try {
      const response = await fetch(`${config.TOUR_API_URL.replace(/\/$/, "")}/${operation}?${params}`, { signal: controller.signal });
      const text = await response.text();
      if (!response.ok) {
        if (text.includes("NO_OPENAPI_SERVICE_ERROR")) throw new Error(apiError("12"));
        if (response.status === 401 || response.status === 403) throw new Error(apiError("30"));
        if (response.status === 429) throw new Error(apiError("22"));
        throw new Error(`관광정보 서버에 연결하지 못했습니다 (HTTP ${response.status}). 다시 시도해 주세요.`);
      }
      return parseResponse(text);
    } catch (error) {
      if (timedOut) throw new Error("관광정보 응답이 지연되고 있습니다. 잠시 후 다시 검색해 주세요.");
      if (error.name === "TypeError") throw new Error("관광정보에 연결하지 못했습니다. 네트워크 연결을 확인하고 다시 시도해 주세요.");
      throw error;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
    }
  }

  async function loadRegions() {
    if (regionsLoaded || regionsLoading) return;
    regionsLoading = true;
    region.disabled = true;
    byId("tour-region-retry").hidden = true;
    message("tour-region-message", "지역 목록을 불러오는 중...");
    try {
      const data = await request("ldongCode2", { numOfRows: "100", pageNo: "1" });
      if (!data.items.length) throw new Error("지역 목록이 없습니다. 다시 불러오거나 전국으로 검색해 주세요.");
      for (const item of data.items) {
        if (item.code && item.name) region.add(new Option(plainText(item.name), String(item.code)));
      }
      regionsLoaded = true;
      message("tour-region-message");
    } catch (error) {
      message("tour-region-message", `${error.message} 전국·키워드 검색은 계속 이용할 수 있어요.`, true);
      byId("tour-region-retry").hidden = false;
    } finally {
      regionsLoading = false;
      region.disabled = false;
    }
  }

  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function photo(place) {
    const figure = make("figure", "tour-photo");
    const frame = make("div", "tour-photo-frame");
    const placeholder = make("span", "tour-photo-placeholder", "등록된 사진이 없어요");
    frame.append(placeholder);
    const url = safeUrl(place.firstimage || place.firstimage2, true);
    if (url) {
      const img = make("img");
      img.alt = `${plainText(place.title)} 사진`;
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("load", () => { placeholder.hidden = true; });
      img.addEventListener("error", () => { img.remove(); placeholder.hidden = false; placeholder.textContent = "사진을 불러올 수 없어요"; });
      img.src = url;
      frame.append(img);
    }
    figure.append(frame);
    if (url) {
      const license = place.cpyrhtDivCd === "Type3" ? " · 공공누리 제3유형" : place.cpyrhtDivCd === "Type1" ? " · 공공누리 제1유형" : "";
      figure.append(make("figcaption", "tour-photo-credit", `사진: 한국관광공사${license}`));
    }
    return figure;
  }

  function card(place) {
    const article = make("article", "tour-card panel");
    article.append(photo(place));
    const content = make("div", "tour-card-content");
    content.append(make("span", "tour-type", types[place.contenttypeid] || "여행정보"));
    content.append(make("h3", "", plainText(place.title) || "이름 없는 장소"));
    content.append(make("p", "tour-address", plainText([place.addr1, place.addr2].filter(Boolean).join(" ")) || "등록된 주소가 없습니다."));
    const button = make("button", "tour-detail-button", "자세히 보기 →");
    button.type = "button";
    button.setAttribute("aria-label", `${plainText(place.title)} 상세정보`);
    button.addEventListener("click", () => openDetail(place));
    content.append(button);
    article.append(content);
    return article;
  }

  async function search(append = false) {
    if (append && (byId("tour-search-button").disabled || !query)) return;
    searchController?.abort();
    searchController = new AbortController();
    const version = ++searchVersion;
    if (!append) {
      query = { keyword: byId("tour-keyword").value.trim(), region: region.value, sort: byId("tour-sort").value };
      page = 0;
      total = 0;
      places.clear();
      results.replaceChildren();
      byId("tour-result-count").textContent = "검색 중";
    }
    const nextPage = page + 1;
    const params = { numOfRows: String(pageSize), pageNo: String(nextPage), arrange: query.sort };
    if (query.keyword) params.keyword = query.keyword;
    if (query.region) params.lDongRegnCd = query.region;
    byId("tour-search-button").disabled = true;
    more.disabled = true;
    more.hidden = !append;
    byId("tour-empty").hidden = true;
    results.setAttribute("aria-busy", "true");
    message("tour-message", append ? "다음 여행지를 불러오는 중..." : "여행지를 찾는 중...");
    try {
      const data = await request(query.keyword ? "searchKeyword2" : "areaBasedList2", params, searchController.signal);
      if (version !== searchVersion) return;
      page = nextPage;
      total = Number.isFinite(data.totalCount) ? data.totalCount : 0;
      for (const item of data.items) {
        if (!item.contentid || places.has(String(item.contentid))) continue;
        places.set(String(item.contentid), item);
        results.append(card(item));
      }
      byId("tour-result-count").textContent = `전체 ${total.toLocaleString("ko-KR")}곳 · ${places.size.toLocaleString("ko-KR")}곳 표시`;
      message("tour-message", places.size ? "" : "검색 결과가 없어요. 다른 키워드나 지역으로 다시 찾아보세요.");
      more.hidden = !data.items.length || page * pageSize >= total;
    } catch (error) {
      if (version !== searchVersion || error.name === "AbortError") return;
      message("tour-message", error.message, true);
      if (!append) byId("tour-result-count").textContent = "검색을 다시 시도해 주세요";
      more.hidden = !append;
    } finally {
      if (version === searchVersion) {
        byId("tour-search-button").disabled = false;
        more.disabled = false;
        results.setAttribute("aria-busy", "false");
      }
    }
  }

  async function openDetail(place) {
    selectedPlace = place;
    detailController?.abort();
    detailController = new AbortController();
    const version = ++detailVersion;
    const body = byId("tour-detail-body");
    byId("tour-detail-title").textContent = plainText(place.title) || "여행지 상세정보";
    body.replaceChildren();
    byId("tour-detail-retry").hidden = true;
    message("tour-detail-message", "상세정보를 불러오는 중...");
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    try {
      const data = await request("detailCommon2", { contentId: String(place.contentid) }, detailController.signal);
      if (version !== detailVersion || !dialog.open) return;
      if (!data.items.length) throw new Error("이 장소의 상세정보가 없습니다.");
      const detail = { ...place, ...data.items[0] };
      message("tour-detail-message");
      body.append(photo(detail));
      const address = plainText([detail.addr1, detail.addr2].filter(Boolean).join(" "));
      body.append(make("p", "tour-detail-address", address || "등록된 주소가 없습니다."));
      if (detail.tel) body.append(make("p", "tour-detail-phone", `문의 · ${plainText(detail.tel)}`));
      body.append(make("h3", "", "이곳을 소개해요"));
      body.append(make("p", "tour-overview", plainText(detail.overview) || "등록된 소개가 없습니다."));
      const homepageDoc = new DOMParser().parseFromString(String(detail.homepage || ""), "text/html");
      const homepage = safeUrl(homepageDoc.querySelector("a")?.getAttribute("href") || plainText(detail.homepage));
      if (homepage) {
        const link = make("a", "tour-homepage", "공식 홈페이지 방문 ↗");
        link.href = homepage;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        body.append(link);
      }
      body.append(make("p", "tour-credit", "정보 제공: 한국관광공사 TourAPI"));
    } catch (error) {
      if (version !== detailVersion || error.name === "AbortError" || !dialog.open) return;
      message("tour-detail-message", error.message, true);
      byId("tour-detail-retry").hidden = false;
    }
  }

  form.addEventListener("submit", (event) => { event.preventDefault(); search(); });
  more.addEventListener("click", () => search(true));
  document.querySelectorAll('[data-screen="tour-screen"]').forEach((link) => link.addEventListener("click", loadRegions));
  document.querySelectorAll("[data-tour-keyword]").forEach((button) => button.addEventListener("click", () => {
    byId("tour-keyword").value = button.dataset.tourKeyword;
    search();
  }));
  byId("tour-region-retry").addEventListener("click", loadRegions);
  byId("tour-detail-close").addEventListener("click", () => dialog.close());
  byId("tour-detail-retry").addEventListener("click", () => openDetail(selectedPlace));
  dialog.addEventListener("close", () => { detailVersion++; detailController?.abort(); });
})();
