let account = null;

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("active", screen.id === screenId);
  });
  document.querySelectorAll("nav [data-screen]").forEach((link) => {
    if (link.dataset.screen === screenId) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

document.querySelectorAll("[data-screen]").forEach((link) => {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    showScreen(this.dataset.screen);
  });
});

document.getElementById("login-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const button = this.querySelector("button");
  const message = document.getElementById("login-message");
  message.className = "message";
  message.textContent = "";
  button.textContent = "로그인 중...";

  setTimeout(() => {
    button.textContent = "로그인";
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (account && account.email === email && account.password === password) {
      message.className = "message success";
      message.textContent = "로그인되었습니다.";
    } else {
      message.className = "message error";
      message.textContent = "이메일 또는 비밀번호가 올바르지 않습니다.";
    }
  }, 1200);
});

document.getElementById("signup-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value;
  const passwordConfirm = document.getElementById("signup-password-confirm").value;
  const message = document.getElementById("signup-message");

  if (password !== passwordConfirm) {
    message.className = "message error";
    message.textContent = "비밀번호가 일치하지 않습니다.";
    return;
  }

  account = { name, email, password };
  message.className = "message success";
  message.textContent = "회원가입이 완료되었습니다.";

  const form = this;
  setTimeout(() => {
    showScreen("login-screen");
    document.getElementById("email").value = email;
    message.className = "message";
    message.textContent = "";
    form.reset();
  }, 900);
});

document.getElementById("reset-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("reset-email").value.trim();
  const message = document.getElementById("reset-message");

  if (!account || account.email !== email) {
    message.className = "message error";
    message.textContent = "등록되지 않은 이메일입니다.";
    return;
  }

  message.className = "message success";
  message.textContent = "재설정 안내를 이메일로 보냈습니다.";
  this.reset();
});

const BUS_API_KEY = window.APP_CONFIG?.BUS_API_KEY;
const BUS_STATION_API_URL = window.APP_CONFIG?.BUS_STATION_API_URL;
const BUS_STATUS_API_PATH = window.APP_CONFIG?.BUS_STATUS_API_PATH;

function checkApiResult(code, message) {
  if (code !== undefined && code !== null && code !== "" && !["0", "00"].includes(String(code))) {
    throw new Error(message ? `${message} (코드: ${code})` : `버스 API 오류 (${code})`);
  }
}

function checkJsonApiResult(payload) {
  const header = payload?.response?.msgHeader || payload?.msgHeader;
  checkApiResult(header?.resultCode, header?.resultMessage || header?.resultMsg);
}

function parseApiXml(text) {
  const documentXml = new DOMParser().parseFromString(text, "application/xml");
  if (documentXml.querySelector("parsererror")) {
    throw new Error("버스 API 응답을 해석할 수 없습니다.");
  }
  checkApiResult(
    xmlText(documentXml, ["returnReasonCode", "resultCode"]),
    xmlText(documentXml, ["returnAuthMsg", "resultMessage", "resultMsg", "errMsg"])
  );
  return documentXml;
}

function checkApiResponse(response, text) {
  if (text.includes("NO_OPENAPI_SERVICE_ERROR")) {
    throw new Error("API 서비스를 찾을 수 없습니다. 호출 주소와 해당 서비스의 활용신청·승인 상태를 확인해 주세요.");
  }
  if (!response.ok) {
    throw new Error(`버스 API 요청이 실패했습니다 (HTTP ${response.status}).`);
  }
}

function getStationList(payload) {
  const candidates = [
    payload?.response?.msgBody?.busStationList,
    payload?.busStationList,
  ];

  for (const candidate of candidates) {
    if (candidate) {
      const list = Array.isArray(candidate) ? candidate : [candidate];
      return list.map((station) => ({
        stationName: station.stationName || "",
        stationId: station.stationId || "",
        mobileNo: station.mobileNo || "",
        regionName: station.regionName || "",
        districtCd: station.districtCd || "",
        x: station.x || "",
        y: station.y || "",
      }));
    }
  }
  return [];
}

function getXmlStationList(xmlTextContent) {
  const documentXml = parseApiXml(xmlTextContent);

  return [...documentXml.getElementsByTagName("busStationList")].map((node) => ({
    stationName: xmlText(node, ["stationName"]),
    stationId: xmlText(node, ["stationId"]),
    mobileNo: xmlText(node, ["mobileNo"]),
    regionName: xmlText(node, ["regionName"]),
    districtCd: xmlText(node, ["districtCd"]),
    x: xmlText(node, ["x"]),
    y: xmlText(node, ["y"]),
  }));
}

function parseStationResponse(text, contentType) {
  const body = text.trim();
  if (contentType.includes("xml") || body.startsWith("<")) {
    return getXmlStationList(body);
  }

  const payload = JSON.parse(body);
  checkJsonApiResult(payload);
  return getStationList(payload);
}

async function searchStations() {
  const keyword = document.getElementById("station-name").value.trim();
  const message = document.getElementById("station-message");
  const results = document.getElementById("station-results");
  const button = document.getElementById("station-search-button");
  if (button.disabled) return;

  if (!keyword) {
    message.className = "message error";
    message.textContent = "정류소 이름을 입력해 주세요.";
    return;
  }

  if (!BUS_API_KEY || !BUS_STATION_API_URL) {
    message.className = "message error";
    message.textContent = "정류소 API 설정을 확인해 주세요.";
    return;
  }

  message.className = "message";
  message.textContent = "정류소를 검색 중...";
  results.textContent = "";
  button.disabled = true;

  const params = new URLSearchParams({
    serviceKey: BUS_API_KEY,
    keyword,
    format: "json",
  });
  let stations = [];
  let lastError = null;

  try {
    const response = await fetch(`${BUS_STATION_API_URL}?${params.toString()}`, {
      headers: { Accept: "application/json, application/xml" },
    });
    const contentType = response.headers.get("content-type") || "";
    const text = await response.text();

    checkApiResponse(response, text);
    stations = parseStationResponse(text, contentType);
  } catch (error) {
    lastError = error;
  }

  button.disabled = false;

  if (stations.length === 0) {
    message.className = "message error";
    message.textContent = lastError?.message || "검색 결과가 없거나 정류소 이름을 확인해 주세요.";
    return;
  }

  message.className = "message";
  message.textContent = `${stations.length}개의 정류소를 찾았습니다.`;
  results.innerHTML = stations.map((station) => `
    <button type="button" class="station-card" data-station-id="${escapeHtml(station.stationId)}">
      ${escapeHtml(station.stationName)}
      <small>정류소 ID: ${escapeHtml(station.stationId)}${station.mobileNo ? ` · 정류소 번호: ${escapeHtml(station.mobileNo)}` : ""}${station.regionName ? ` · 지역: ${escapeHtml(station.regionName)}` : ""}</small>
      ${station.x && station.y ? `<small>좌표: ${escapeHtml(station.x)}, ${escapeHtml(station.y)}</small>` : ""}
    </button>
  `).join("");

  results.querySelectorAll(".station-card").forEach((card) => {
    card.addEventListener("click", function () {
      document.getElementById("station-id").value = this.dataset.stationId;
      document.getElementById("bus-results").textContent = "";
      document.getElementById("bus-message").textContent = "";
      document.getElementById("bus-form").requestSubmit();
    });
  });
}

document.getElementById("station-search-button").addEventListener("click", searchStations);

document.querySelectorAll("[data-station-keyword]").forEach((button) => {
  button.addEventListener("click", function () {
    if (document.getElementById("station-search-button").disabled) return;
    document.getElementById("station-name").value = this.dataset.stationKeyword;
    searchStations();
  });
});

document.getElementById("station-name").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    searchStations();
  }
});

function getBusList(payload) {
  checkJsonApiResult(payload);
  if (payload?.response?.msgBody?.busArrivalList) {
    const list = payload.response.msgBody.busArrivalList;
    return Array.isArray(list) ? list : [list];
  }
  if (payload?.busArrivalList) {
    const list = payload.busArrivalList;
    return Array.isArray(list) ? list : [list];
  }
  return [];
}

function xmlText(node, names) {
  for (const name of names) {
    const value = node.getElementsByTagName(name)[0]?.textContent?.trim();
    if (value) return value;
  }
  return "";
}

function getXmlBusList(xmlTextContent) {
  const documentXml = parseApiXml(xmlTextContent);
  return [...documentXml.getElementsByTagName("busArrivalList")].map((node) => ({
    routeId: xmlText(node, ["routeId"]),
    routeName: xmlText(node, ["routeName", "routeId"]),
    predictTime1: xmlText(node, ["predictTime1"]),
    locationNo1: xmlText(node, ["locationNo1"]),
    plateNo1: xmlText(node, ["plateNo1"]),
    predictTime2: xmlText(node, ["predictTime2"]),
    locationNo2: xmlText(node, ["locationNo2"]),
  }));
}

document.getElementById("bus-form").addEventListener("submit", async function (event) {
  event.preventDefault();

  const stationId = document.getElementById("station-id").value.trim();
  const routeId = document.getElementById("route-id").value.trim();
  const message = document.getElementById("bus-message");
  const results = document.getElementById("bus-results");
  const button = this.querySelector('button[type="submit"]');
  if (button.disabled) return;

  message.className = "message";
  message.textContent = "조회 중...";
  results.textContent = "";
  button.disabled = true;

  if (!BUS_API_KEY) {
    message.className = "message error";
    message.textContent = "API 키가 설정되지 않았습니다. js/config.js를 확인해 주세요.";
    button.disabled = false;
    return;
  }

  const params = new URLSearchParams({
    serviceKey: BUS_API_KEY,
    stationId,
    format: "json",
  });

  try {
    const response = await fetch(
      `https://apis.data.go.kr/6410000/busarrivalservice/v2/getBusArrivalListv2?${params.toString()}`,
      { headers: { Accept: "application/json, application/xml" } }
    );
    const contentType = response.headers.get("content-type") || "";
    const responseText = await response.text();
    let busList = [];

    checkApiResponse(response, responseText);

    if (contentType.includes("xml") || responseText.trim().startsWith("<")) {
      busList = getXmlBusList(responseText);
    } else {
      busList = getBusList(JSON.parse(responseText));
    }

    if (routeId) busList = busList.filter((bus) => String(bus.routeId) === routeId);

    if (busList.length === 0) {
      message.className = "message error";
      message.textContent = "도착 예정 버스가 없거나 정류소 ID를 확인해 주세요.";
      return;
    }

    message.className = "message";
    message.textContent = `${busList.length}개 노선의 도착정보를 찾았습니다.`;

    results.innerHTML = busList.map((bus) => {
      const routeName = bus.routeName || bus.routeId || "-";
      const predictTime = bus.predictTime1 ?? "";
      const location = bus.locationNo1 ?? "";
      const plate = bus.plateNo1 || "";
      const detailParts = [
        location !== "" ? `${location} 정류소 전` : "",
        plate ? `차량 ${plate}` : "",
      ].filter(Boolean);

      return `
        <article class="bus-card">
          <div class="bus-route">${escapeHtml(routeName)}번</div>
          <div class="bus-time">${predictTime !== "" ? `${escapeHtml(predictTime)}분` : "정보 없음"}</div>
          <div class="bus-detail">${escapeHtml(detailParts.join(" · ") || "도착정보")}</div>
        </article>
      `;
    }).join("");
  } catch (error) {
    message.className = "message error";
    message.textContent = error.message || "버스 도착정보를 불러오지 못했습니다.";
  } finally {
    button.disabled = false;
  }
});

document.getElementById("route-status-form").addEventListener("submit", async function (event) {
  event.preventDefault();

  const searchTerm = document.getElementById("route-search").value.trim().toLocaleLowerCase();
  const message = document.getElementById("route-status-message");
  const results = document.getElementById("route-status-results");
  const button = this.querySelector("button");

  if (!BUS_API_KEY || !BUS_STATUS_API_PATH) {
    message.className = "message error";
    message.textContent = "버스 현황 API 설정을 확인해 주세요.";
    return;
  }

  message.className = "message";
  message.textContent = "노선 현황을 불러오는 중...";
  results.textContent = "";
  button.disabled = true;

  try {
    const params = new URLSearchParams({
      page: "1",
      perPage: "200",
      returnType: "JSON",
      serviceKey: BUS_API_KEY,
    });
    const response = await fetch(
      `https://api.odcloud.kr/api${BUS_STATUS_API_PATH}?${params.toString()}`
    );
    const responseText = await response.text();

    if (!response.ok) {
      throw new Error(`버스 노선 현황 요청이 실패했습니다 (${response.status}): ${responseText.slice(0, 180)}`);
    }

    const payload = JSON.parse(responseText);
    if (!Array.isArray(payload.data)) {
      throw new Error("버스 노선 현황 응답 형식이 올바르지 않습니다.");
    }

    const routes = payload.data.filter((route) => {
      if (!searchTerm) return true;
      const routeNumber = String(route["노선번호"] || "")
        .toLocaleLowerCase()
        .replace(/\s*번$/, "");
      const routeQuery = searchTerm.replace(/\s*번$/, "");
      const routeMatches = searchTerm.endsWith("번")
        ? routeNumber === routeQuery
        : routeNumber === routeQuery || routeNumber.startsWith(`${routeQuery}-`);
      if (searchTerm.endsWith("번")) return routeMatches;

      return routeMatches || [
        route["기점"],
        route["종점"],
        route["운행업체"],
      ].some((value) => String(value || "").toLocaleLowerCase().includes(searchTerm));
    });

    if (routes.length === 0) {
      message.className = "message";
      message.textContent = "일치하는 노선이 없습니다.";
      return;
    }

    message.className = "message";
    message.textContent = `${routes.length}개 노선을 찾았습니다.`;
    results.innerHTML = routes.map((route) => `
      <article class="route-status-card">
        <h3>${escapeHtml(route["노선번호"] || "노선번호 없음")}</h3>
        <p>${escapeHtml(route["기점"] || "-")} → ${escapeHtml(route["종점"] || "-")}</p>
        <p>운행업체 ${escapeHtml(route["운행업체"] || "-")} · 인가대수 ${escapeHtml(route["인가대수"] ?? "-")}대 · 인가거리 ${escapeHtml(route["인가거리"] || "-")}km</p>
        <p>평일 첫차 ${escapeHtml(route["평일상행첫차"] || "-")} · 막차 ${escapeHtml(route["평일상행막차"] || "-")} · 일반 배차 ${escapeHtml(route["평일배차"] ?? "-")}분</p>
      </article>
    `).join("");
  } catch (error) {
    message.className = "message error";
    message.textContent = error.message || "버스 노선 현황을 불러오지 못했습니다.";
  } finally {
    button.disabled = false;
  }
});

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
