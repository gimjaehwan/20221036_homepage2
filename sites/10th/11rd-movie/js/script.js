// 영화 카드와 상영 시간에 사용할 예시 영화 정보를 한곳에서 관리합니다.
const movieCatalog = [ // 영화 데이터를 배열로 관리해 새 영화 추가를 쉽게 합니다.
  { id: "midnight-letter", title: "자정의 편지", genre: "드라마", rating: "9.1", duration: 118, symbol: "✉", poster: "linear-gradient(145deg, #654c59, #282738 57%, #171821)", glow: "#d99b88", description: "오래된 우체국에서 발견한 편지 한 통이 멈춰 있던 두 사람의 시간을 다시 움직이기 시작합니다. 늦은 밤, 서로에게 닿지 못했던 마음을 찾아가는 감성 드라마.", timeSlots: ["10:20", "12:50", "15:30", "18:10", "20:45"] }, // 첫 번째 상영 영화의 상세 정보와 시간 목록입니다.
  { id: "deep-blue", title: "심해의 신호", genre: "SF", rating: "8.8", duration: 132, symbol: "◉", poster: "linear-gradient(145deg, #19566b, #142c48 55%, #101a2b)", glow: "#6bd5e7", description: "심해 탐사선이 정체를 알 수 없는 신호를 포착합니다. 단 한 번의 응답이 인류의 미래를 바꿀지도 모르는 미스터리 SF.", timeSlots: ["09:50", "12:35", "15:20", "18:05", "20:50"] }, // 두 번째 상영 영화의 상세 정보와 시간 목록입니다.
  { id: "last-orbit", title: "마지막 궤도", genre: "액션", rating: "8.6", duration: 124, symbol: "⌁", poster: "linear-gradient(145deg, #754737, #39252a 54%, #1d1b20)", glow: "#f39b5d", description: "도시를 지키기 위한 마지막 작전이 시작됩니다. 제한된 시간 안에 펼쳐지는 추격과 선택을 담은 액션 영화.", timeSlots: ["10:10", "13:00", "15:50", "18:40", "21:20"] }, // 세 번째 상영 영화의 상세 정보와 시간 목록입니다.
  { id: "little-planet", title: "작은 별의 여행", genre: "애니메이션", rating: "9.0", duration: 102, symbol: "✦", poster: "linear-gradient(145deg, #654b82, #352c61 53%, #202038)", glow: "#e5aaee", description: "길을 잃은 작은 별과 호기심 많은 아이가 함께 떠나는 여행. 서로 다른 빛이 친구가 되는 따뜻한 애니메이션.", timeSlots: ["09:30", "11:40", "14:00", "16:20", "18:40"] }, // 네 번째 상영 영화의 상세 정보와 시간 목록입니다.
  { id: "weekend-table", title: "토요일의 식탁", genre: "코미디", rating: "8.2", duration: 110, symbol: "♨", poster: "linear-gradient(145deg, #a45b43, #633b3e 54%, #31232b)", glow: "#f7b76b", description: "오랜만에 한자리에 모인 가족이 서툰 요리와 오래된 추억을 나눕니다. 작고 유쾌한 소동으로 가득한 코미디.", timeSlots: ["10:00", "12:25", "14:50", "17:15", "19:40"] }, // 다섯 번째 상영 영화의 상세 정보와 시간 목록입니다.
  { id: "glass-garden", title: "유리 정원", genre: "스릴러", rating: "8.5", duration: 116, symbol: "◇", poster: "linear-gradient(145deg, #456c63, #2d4344 54%, #1b292e)", glow: "#a5dfb6", description: "비어 있는 줄 알았던 온실에 매일 밤 불이 켜집니다. 감춰진 기록을 따라가는 서늘한 미스터리 스릴러.", timeSlots: ["11:10", "13:45", "16:20", "18:55", "21:30"] }, // 여섯 번째 상영 영화의 상세 정보와 시간 목록입니다.
  { id: "blue-coast", title: "푸른 해안선", genre: "드라마", rating: "8.4", duration: 121, symbol: "≈", poster: "linear-gradient(145deg, #41617b, #334456 53%, #242b35)", glow: "#85c7df", description: "바닷가 작은 역에서 만난 여행자와 역무원이 각자의 다음 계절을 준비합니다. 잔잔한 바다처럼 마음을 두드리는 이야기.", timeSlots: ["09:40", "12:20", "15:00", "17:40", "20:20"] }, // 일곱 번째 상영 영화의 상세 정보와 시간 목록입니다.
  { id: "tomorrow-code", title: "내일의 코드", genre: "SF", rating: "8.7", duration: 127, symbol: "⌘", poster: "linear-gradient(145deg, #46508a, #32395c 55%, #202333)", glow: "#92a7ff", description: "미래를 계산하는 시스템이 예측하지 못한 단 한 사람. 선택과 가능성에 대한 상상력 넘치는 SF.", timeSlots: ["10:30", "13:15", "16:00", "18:45", "21:30"] } // 여덟 번째 상영 영화의 상세 정보와 시간 목록입니다.
]; // 예시 영화 데이터 목록을 마칩니다.

// 화면에 표시할 극장 정보를 관리합니다.
const theaterLocations = [ // 예시 극장 지점을 목록으로 보관합니다.
  { id: "gangnam", name: "무비나우 강남", area: "서울 강남" }, // 서울 강남의 예시 극장입니다.
  { id: "yongsan", name: "무비나우 용산", area: "서울 용산" }, // 서울 용산의 예시 극장입니다.
  { id: "jamsil", name: "무비나우 잠실", area: "서울 송파" }, // 서울 잠실의 예시 극장입니다.
  { id: "hongdae", name: "무비나우 홍대", area: "서울 마포" }, // 서울 홍대의 예시 극장입니다.
  { id: "seomyeon", name: "무비나우 서면", area: "부산 부산진" }, // 부산 서면의 예시 극장입니다.
  { id: "centum", name: "무비나우 센텀시티", area: "부산 해운대" }, // 부산 센텀시티의 예시 극장입니다.
  { id: "suwon", name: "무비나우 수원", area: "경기 수원" }, // 경기 수원의 예시 극장입니다.
  { id: "daejeon", name: "무비나우 대전", area: "대전 서구" } // 대전 서구의 예시 극장입니다.
]; // 예시 극장 목록을 마칩니다.

// 영화진흥위원회가 제공하는 일별 박스오피스 API 주소를 관리합니다.
const kobisApiSettings = { // KOBIS에서 실제 박스오피스와 영화 상세 정보를 가져옵니다.
  dailyBoxOfficeUrl: "https://kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json", // 전일 기준 박스오피스 순위 API 주소입니다.
  movieInfoUrl: "https://kobis.or.kr/kobisopenapi/webservice/rest/movie/searchMovieInfo.json" // 영화별 장르와 감독, 상영 시간 API 주소입니다.
}; // KOBIS API 주소 설정을 마칩니다.

// 키 없이 조회할 공개 영화 데이터 주소를 관리합니다.
const wikidataApiSettings = { // Wikidata 공개 SPARQL과 항목 조회 주소를 보관합니다.
  sparqlUrl: "https://query.wikidata.org/sparql", // 최근 영화 제목과 개봉일을 조회하는 공개 주소입니다.
  entityUrl: "https://www.wikidata.org/w/api.php" // 영화의 장르와 감독 정보를 보완하는 공개 주소입니다.
}; // 공개 데이터 주소 설정을 마칩니다.

// 사용자의 검색과 선택 상태를 모아서 관리합니다.
const movieAppState = { // 화면 전환에 필요한 값을 한 객체에서 관리합니다.
  activeMovies: movieCatalog, // 화면에 사용할 영화 목록을 기본 예시 데이터로 시작합니다.
  dataSource: "example", // 현재 목록의 출처를 예시, 공개 데이터, 실제 박스오피스 중 하나로 관리합니다.
  liveReportDate: "", // 실제 박스오피스 기준 날짜를 저장합니다.
  kobisRequestController: null, // 이전 KOBIS 요청을 취소할 때 사용할 도구입니다.
  publicDataRequestController: null, // 공개 영화 데이터 요청을 취소할 때 사용할 도구입니다.
  selectedGenre: "전체", // 현재 선택한 장르 필터를 저장합니다.
  searchText: "", // 사용자가 입력한 검색어를 저장합니다.
  favoriteTheaterIds: loadSavedTheaterIds(), // 브라우저에 저장된 선호 극장 목록을 불러옵니다.
  selectedScheduleDate: getTodayDateString(), // 메인 시간표에서 선택한 날짜를 저장합니다.
  selectedDialogDate: getTodayDateString(), // 상세 창에서 선택한 날짜를 저장합니다.
  selectedMovieId: null // 상세 창에서 선택한 영화의 ID를 저장합니다.
}; // 서비스 상태 관리를 마칩니다.

// 페이지에서 사용할 HTML 요소를 이름별로 가져옵니다.
const moviePageElements = { // 화면에서 다시 사용할 요소를 한곳에 저장합니다.
  searchForm: document.getElementById("movie-search-form"), // 영화 검색 폼을 가져옵니다.
  searchInput: document.getElementById("movie-search-input"), // 영화 제목 입력창을 가져옵니다.
  loadPublicMoviesButton: document.getElementById("load-public-movies-button"), // 키 없이 영화 정보를 다시 불러오는 버튼을 가져옵니다.
  apiForm: document.getElementById("movie-api-form"), // KOBIS API 키 입력 폼을 가져옵니다.
  apiKeyInput: document.getElementById("kobis-api-key"), // KOBIS API 키 입력창을 가져옵니다.
  loadRealMoviesButton: document.getElementById("load-real-movies-button"), // 실제 박스오피스 요청 버튼을 가져옵니다.
  demoMoviesButton: document.getElementById("demo-movies-button"), // 예시 영화로 되돌리는 버튼을 가져옵니다.
  apiStatus: document.getElementById("api-status"), // 실제 정보 연동 상태를 안내할 영역을 가져옵니다.
  movieCount: document.getElementById("movie-count"), // 현재 표시되는 영화 수 안내를 가져옵니다.
  movieGrid: document.getElementById("movie-grid"), // 영화 카드를 표시할 그리드 영역을 가져옵니다.
  genreFilters: document.getElementById("genre-filters"), // 장르 선택 버튼들이 있는 영역을 가져옵니다.
  scheduleDate: document.getElementById("schedule-date"), // 메인 상영 날짜 선택을 가져옵니다.
  showtimeGrid: document.getElementById("showtime-grid"), // 극장별 시간표를 표시할 영역을 가져옵니다.
  theaterSelect: document.getElementById("theater-select"), // 선호 극장 추가용 선택 목록을 가져옵니다.
  addTheaterButton: document.getElementById("add-theater-button"), // 극장 추가 버튼을 가져옵니다.
  favoriteList: document.getElementById("favorite-list"), // 선호 극장 태그를 표시할 영역을 가져옵니다.
  appMessage: document.getElementById("app-message"), // 작업 결과와 안내를 표시할 영역을 가져옵니다.
  movieDialog: document.getElementById("movie-dialog"), // 영화 상세 정보를 보여줄 대화 상자를 가져옵니다.
  dialogContent: document.getElementById("dialog-content"), // 상세 영화 내용을 표시할 영역을 가져옵니다.
  dialogClose: document.getElementById("dialog-close") // 상세 창을 닫는 버튼을 가져옵니다.
}; // 화면 요소 준비를 마칩니다.

// 앱을 시작할 때 검색과 필터, 극장 관리 기능을 연결합니다.
function initializeMovieApp() { // 페이지 초기화에 필요한 동작을 한곳에서 실행합니다.
  setDatePickerLimits(); // 상영 날짜 선택기에 오늘부터 한 달 뒤까지 범위를 설정합니다.
  populateTheaterOptions(); // 선호 극장 선택 목록을 채웁니다.
  connectMovieSearch(); // 영화 검색 폼 동작을 연결합니다.
  connectKobisApiForm(); // 실제 박스오피스 요청 폼 동작을 연결합니다.
  connectGenreFilters(); // 장르 버튼 동작을 연결합니다.
  connectTheaterPreferences(); // 극장 저장과 삭제 동작을 연결합니다.
  connectScheduleDatePicker(); // 메인 시간표 날짜 변경 동작을 연결합니다.
  connectMovieDialog(); // 영화 상세 창 열기와 닫기 동작을 연결합니다.
  renderMovieCatalog(); // 첫 화면에 영화 목록을 표시합니다.
  renderFavoriteTheaters(); // 저장된 선호 극장을 표시합니다.
  renderMainShowtimes(); // 오늘 또는 선택한 날짜의 극장 시간표를 표시합니다.
  loadPublicMovieRecommendations(); // 키가 필요 없는 영화 정보를 자동으로 불러옵니다.
} // 영화 앱 초기화 함수를 마칩니다.

// 사용자가 입력한 KOBIS API 키로 실제 박스오피스 데이터를 요청합니다.
function connectKobisApiForm() { // KOBIS API 요청과 예시 목록 복귀 동작을 연결합니다.
  moviePageElements.apiForm.addEventListener("submit", loadRealBoxOfficeMovies); // 키 입력 폼 제출 시 실제 순위를 요청합니다.
  moviePageElements.loadPublicMoviesButton.addEventListener("click", loadPublicMovieRecommendations); // 공개 데이터 다시 불러오기 버튼을 연결합니다.
  moviePageElements.demoMoviesButton.addEventListener("click", restoreExampleMovies); // 되돌리기 버튼을 누르면 예시 영화로 복구합니다.
} // KOBIS 폼 연결 함수를 마칩니다.

// 공개 영화 정보를 불러와 최근 개봉일 순으로 추천 목록을 구성합니다.
async function loadPublicMovieRecommendations() { // API 키 없이 공개된 영화 정보를 가져옵니다.
  if (movieAppState.publicDataRequestController) { // 이전 공개 데이터 요청이 진행 중인지 확인합니다.
    movieAppState.publicDataRequestController.abort(); // 더 오래된 요청을 취소합니다.
  } // 이전 공개 데이터 요청 취소를 마칩니다.
  if (movieAppState.kobisRequestController) { // KOBIS 요청과 공개 요청이 동시에 진행되는지 확인합니다.
    movieAppState.kobisRequestController.abort(); // 최신으로 선택한 공개 데이터 요청만 반영되게 합니다.
  } // 기존 KOBIS 요청 취소를 마칩니다.

  const requestController = new AbortController(); // 이번 공개 요청을 취소할 도구를 만듭니다.
  movieAppState.publicDataRequestController = requestController; // 현재 요청 도구를 앱 상태에 저장합니다.
  moviePageElements.loadPublicMoviesButton.disabled = true; // 중복 공개 요청을 막습니다.
  showApiStatus("Wikidata에서 최근 영화 정보를 불러오고 있어요.", false); // 공개 데이터 요청 중임을 알립니다.

  try { // 공개 데이터 조회와 영화 정보 보완 중 오류를 처리합니다.
    const candidateMovies = await requestRecentWikidataMovies(requestController.signal); // 최근 개봉 영화 제목과 개봉일을 조회합니다.
    const publicMovies = await createWikidataMovieList(candidateMovies, requestController.signal); // 장르와 감독 정보를 더해 화면용 영화 목록을 만듭니다.
    if (movieAppState.publicDataRequestController !== requestController) { // 이후 더 새로운 목록 요청이 시작되었는지 확인합니다.
      return; // 오래된 응답이 최신 영화 목록을 덮어쓰지 않게 합니다.
    } // 최신 공개 요청 확인을 마칩니다.

    movieAppState.activeMovies = publicMovies; // 화면에 표시할 영화 목록을 공개 데이터로 바꿉니다.
    movieAppState.dataSource = "wikidata"; // 공개 데이터 출처를 저장합니다.
    movieAppState.liveReportDate = ""; // 이전 KOBIS 기준일을 비웁니다.
    movieAppState.selectedGenre = "전체"; // 새 목록을 모두 볼 수 있도록 장르 필터를 초기화합니다.
    movieAppState.searchText = ""; // 이전 검색어가 새 목록을 가리지 않도록 초기화합니다.
    moviePageElements.searchInput.value = ""; // 검색 입력창도 비웁니다.
    updateGenreFilterSelection("전체"); // 화면의 장르 버튼 선택을 전체로 되돌립니다.
    if (moviePageElements.movieDialog.open) { // 이전 영화 상세 창이 열려 있는지 확인합니다.
      closeMovieDetails(); // 새 목록을 표시하기 전에 상세 창을 닫습니다.
    } // 이전 영화 상세 창 정리를 마칩니다.
    renderMovieCatalog(); // 공개 영화 정보와 추천 순서로 카드를 다시 만듭니다.
    renderMainShowtimes(); // 공개 영화 제목을 예시 시간표 카드에 반영합니다.
    moviePageElements.demoMoviesButton.hidden = false; // 원래의 예시 영화 목록으로 돌아가는 선택지를 보여줍니다.
    showApiStatus("공개 영화 " + publicMovies.length + "편을 최근 개봉일 순으로 표시합니다. 실제 인기·흥행 순위는 아닙니다.", false); // 공개 데이터 정렬 기준을 정확히 안내합니다.
    showAppMessage("Wikidata 영화 정보로 추천 목록을 만들었어요. 순서는 실제 흥행 순위가 아닙니다."); // 추천 순서가 인기 순위가 아님을 다시 알립니다.
  } catch (error) { // 네트워크나 공개 데이터 응답 오류를 화면에 안내합니다.
    if (error.name === "AbortError") { // 새 요청을 위해 이전 요청을 취소했는지 확인합니다.
      return; // 취소 자체는 오류로 표시하지 않습니다.
    } // 취소 요청 처리를 마칩니다.
    showApiStatus(error.message || "공개 영화 정보를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.", true); // 공개 데이터 실패 이유를 사용자에게 알립니다.
    if (movieAppState.dataSource === "example") { // 아직 공개 영화가 한 번도 표시되지 않았는지 확인합니다.
      showAppMessage("공개 데이터에 연결하지 못해 예시 영화를 표시하고 있어요.", true); // 예시 목록이 실제 정보가 아님을 안내합니다.
    } // 초기 공개 데이터 실패 안내를 마칩니다.
  } finally { // 성공 또는 실패 뒤 공통 정리를 수행합니다.
    if (movieAppState.publicDataRequestController === requestController) { // 현재 요청이 최신 요청인지 확인합니다.
      moviePageElements.loadPublicMoviesButton.disabled = false; // 요청이 끝나면 버튼을 다시 사용할 수 있게 합니다.
    } // 최신 공개 요청 버튼 상태를 마칩니다.
  } // 공개 데이터 요청 마무리를 끝냅니다.
} // 공개 영화 정보 불러오기 함수를 마칩니다.

// Wikidata에서 최근 개봉 영화의 제목과 날짜를 가져옵니다.
async function requestRecentWikidataMovies(requestSignal) { // SPARQL 공개 질의로 영화 제목과 개봉일을 검색합니다.
  const todayDate = getTodayDateString(); // 오늘 이후 개봉 예정작이 결과에 들어오지 않도록 오늘 날짜를 가져옵니다.
  const firstSearchDate = new Date(); // 최근 영화 검색 시작 날짜를 계산할 기준을 만듭니다.
  firstSearchDate.setFullYear(firstSearchDate.getFullYear() - 5); // 검색 범위를 최근 5년으로 제한합니다.
  const firstSearchDateString = firstSearchDate.toISOString().slice(0, 10); // SPARQL에서 사용할 시작 날짜 형식으로 바꿉니다.
  const query = "SELECT ?movie ?movieLabel ?releaseDate WHERE { ?movie wdt:P31 wd:Q11424; wdt:P577 ?releaseDate. " + // 영화 분류와 개봉일이 있는 항목을 검색합니다.
    "FILTER(?releaseDate >= \"" + firstSearchDateString + "T00:00:00Z\"^^xsd:dateTime && ?releaseDate < \"" + getNextDateString(todayDate) + "T00:00:00Z\"^^xsd:dateTime) " + // 최근 5년과 오늘까지의 공개 영화만 선택합니다.
    "SERVICE wikibase:label { bd:serviceParam wikibase:language \"ko,en\". } } " + // 한국어 제목을 우선하고 없으면 영어 제목을 가져옵니다.
    "ORDER BY DESC(?releaseDate) LIMIT 100"; // 최신 개봉일부터 정렬하고 검색량을 제한합니다.
  const requestAddress = new URL(wikidataApiSettings.sparqlUrl); // 공개 SPARQL 요청 주소를 만듭니다.
  requestAddress.searchParams.set("query", query); // 영화 검색 조건을 요청 주소에 넣습니다.
  requestAddress.searchParams.set("format", "json"); // 응답 형식을 JSON으로 요청합니다.
  let response; // SPARQL 응답을 저장할 변수를 준비합니다.
  try { // 브라우저가 Wikidata에 연결하지 못했는지 확인합니다.
    response = await fetch(requestAddress, { signal: requestSignal, headers: { Accept: "application/sparql-results+json" } }); // 키 없이 공개 검색 요청을 보냅니다.
  } catch (error) { // 취소 요청과 연결 오류를 구분합니다.
    if (error.name === "AbortError") { // 다른 목록 요청 때문에 취소되었는지 확인합니다.
      throw error; // 취소 상태를 상위 요청 처리에 전달합니다.
    } // 취소 오류 확인을 마칩니다.
    throw new Error("Wikidata 공개 서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요."); // 연결 문제를 한국어로 안내합니다.
  } // Wikidata 연결 요청 처리를 마칩니다.
  if (!response.ok) { // 공개 서버 응답이 성공 범위인지 확인합니다.
    throw new Error("Wikidata가 영화 정보를 보내지 않았어요. 잠시 후 다시 시도해 주세요."); // 서버 오류를 사용자에게 알립니다.
  } // 공개 서버 응답 상태 확인을 마칩니다.
  const responseData = await response.json(); // 응답 본문을 JSON 데이터로 읽습니다.
  const bindings = responseData.results && responseData.results.bindings; // 검색 결과 목록이 있는지 확인합니다.
  if (!Array.isArray(bindings)) { // 올바른 검색 결과 구조인지 확인합니다.
    throw new Error("Wikidata 영화 응답을 읽을 수 없어요. 잠시 후 다시 시도해 주세요."); // 잘못된 응답 형식을 사용자에게 알립니다.
  } // 검색 결과 형식 확인을 마칩니다.
  const uniqueMovies = new Map(); // 같은 영화가 여러 개봉일로 중복될 때 한 항목만 유지합니다.
  bindings.forEach(function (binding) { // 검색 결과에서 카드에 사용할 영화 후보를 고릅니다.
    const itemAddress = binding.movie && binding.movie.value; // 항목 링크를 가져옵니다.
    const movieTitle = binding.movieLabel && binding.movieLabel.value; // 공개 데이터의 영화 제목을 가져옵니다.
    const releaseDate = binding.releaseDate && binding.releaseDate.value.slice(0, 10); // 공개 개봉일을 YYYY-MM-DD 형식으로 가져옵니다.
    const movieId = itemAddress ? itemAddress.split("/").pop() : ""; // Wikidata 항목 주소에서 ID를 분리합니다.
    if (!/^Q\d+$/.test(movieId) || !movieTitle || /^Q\d+$/.test(movieTitle) || /^untitled\b/i.test(movieTitle) || !releaseDate || releaseDate > todayDate) { // 제목 누락과 미개봉 예정 항목을 제외합니다.
      return; // 표시할 수 없는 항목은 건너뜁니다.
    } // 영화 후보 유효성 확인을 마칩니다.
    if (!uniqueMovies.has(movieId)) { // 같은 Wikidata 영화가 이미 있는지 확인합니다.
      uniqueMovies.set(movieId, { id: movieId, title: movieTitle, releaseDate: releaseDate }); // 첫 개봉일 항목을 영화 후보로 저장합니다.
    } // 중복 영화 확인을 마칩니다.
  }); // 검색 결과에서 영화 후보 선택을 마칩니다.
  const movieCandidates = Array.from(uniqueMovies.values()).sort(function (firstMovie, secondMovie) { return secondMovie.releaseDate.localeCompare(firstMovie.releaseDate); }).slice(0, 10); // 가장 최근 개봉한 영화 열 편을 추천 순서로 선택합니다.
  if (movieCandidates.length === 0) { // 실제 카드에 표시할 영화가 있는지 확인합니다.
    throw new Error("표시할 공개 영화 정보가 없어요. 잠시 후 다시 시도해 주세요."); // 빈 결과를 사용자에게 알립니다.
  } // 공개 영화 후보 확인을 마칩니다.
  return movieCandidates; // 중복을 정리한 공개 영화 후보를 반환합니다.
} // 공개 영화 검색 함수를 마칩니다.

// 공개 영화 후보에 장르, 감독과 설명 정보를 더합니다.
async function createWikidataMovieList(movieCandidates, requestSignal) { // 영화와 연결된 공개 항목 정보를 모아 카드 형식으로 만듭니다.
  const movieEntities = await requestWikidataEntities(movieCandidates.map(function (movie) { return movie.id; }), requestSignal); // 영화 항목의 장르와 감독 정보를 요청합니다.
  const relatedEntityIds = new Set(); // 영화에 연결된 장르와 감독 항목 ID를 모읍니다.
  movieCandidates.forEach(function (movie) { // 영화별 장르와 감독 항목을 확인합니다.
    const movieEntity = movieEntities[movie.id]; // 현재 영화의 상세 공개 정보를 가져옵니다.
    [getWikidataClaimEntityId(movieEntity, "P136"), getWikidataClaimEntityId(movieEntity, "P57")].forEach(function (relatedId) { // 첫 장르와 첫 감독 항목 ID를 확인합니다.
      if (relatedId) { // 해당 정보가 등록되어 있는지 확인합니다.
        relatedEntityIds.add(relatedId); // 표시 이름을 가져오기 위해 ID를 저장합니다.
      } // 연결 항목 확인을 마칩니다.
    }); // 영화의 연결 항목 수집을 마칩니다.
  }); // 모든 영화의 연결 항목 확인을 마칩니다.
  const relatedEntities = await requestWikidataEntities(Array.from(relatedEntityIds), requestSignal); // 장르와 감독의 한국어 또는 영어 표시 이름을 요청합니다.
  return movieCandidates.map(function (movie, index) { // 정렬된 순서대로 화면용 영화 객체를 만듭니다.
    const movieEntity = movieEntities[movie.id] || {}; // 영화 상세 항목을 가져오고 없으면 빈 객체를 사용합니다.
    const artwork = movieCatalog[index % movieCatalog.length]; // 실제 포스터 대신 사용할 기존 장식 색상을 선택합니다.
    const genreId = getWikidataClaimEntityId(movieEntity, "P136"); // 등록된 첫 번째 실제 장르 항목을 가져옵니다.
    const directorId = getWikidataClaimEntityId(movieEntity, "P57"); // 등록된 첫 번째 실제 감독 항목을 가져옵니다.
    const genreEntity = relatedEntities[genreId]; // 공개 장르 항목을 가져옵니다.
    const genreName = getWikidataEntityLabel(genreEntity && genreEntity.labels, "ko"); // 장르 항목의 한국어 또는 영어 이름을 가져옵니다.
    const genre = genreName ? translateWikidataGenre(genreName) : "장르 정보 없음"; // 장르 이름을 기존 화면에서 읽기 쉽게 표시합니다.
    const directorEntity = relatedEntities[directorId]; // 공개 감독 항목을 가져옵니다.
    const directorName = getWikidataEntityLabel(directorEntity && directorEntity.labels, "ko"); // 감독 항목의 실제 이름을 가져옵니다.
    const movieDescription = getWikidataEntityLabel(movieEntity.descriptions, "ko") || getWikidataEntityLabel(movieEntity.descriptions, "en"); // 공개 데이터에 있는 설명만 가져옵니다.
    const detailFacts = ["개봉일 " + movie.releaseDate]; // 확인한 실제 개봉일로 영화 사실 정보를 만듭니다.
    if (genreName) { // 실제 장르 정보가 있는지 확인합니다.
      detailFacts.push("장르 " + genreName); // 공개 장르 이름을 상세 정보에 추가합니다.
    } // 장르 상세 정보 구성을 마칩니다.
    if (directorName) { // 실제 감독 정보가 있는지 확인합니다.
      detailFacts.push("감독 " + directorName); // 공개 감독 이름을 상세 정보에 추가합니다.
    } // 감독 상세 정보 구성을 마칩니다.
    return { // 기존 영화 화면에서 사용하는 공개 영화 데이터를 만듭니다.
      id: movie.id, // Wikidata 항목 ID를 영화 식별자로 사용합니다.
      title: getWikidataEntityLabel(movieEntity.labels, "ko") || getWikidataEntityLabel(movieEntity.labels, "en") || movie.title, // 한국어 제목이 있으면 우선하고 없으면 기존 제목을 사용합니다.
      rank: index + 1, // 실제 인기가 아닌 개봉일 추천 순서를 저장합니다.
      genre: genre, // 확인된 공개 장르를 저장합니다.
      genres: genre === "장르 정보 없음" ? [] : [genre], // 기존 장르 필터와 카드에서 사용할 장르 목록을 만듭니다.
      rating: "", // 공개 데이터에서 확인하지 않은 평점을 만들어 표시하지 않습니다.
      duration: 0, // 확인되지 않은 러닝타임을 임의로 넣지 않습니다.
      symbol: chooseGenreSymbol(genreName ? [genreName] : []), // 실제 장르에 맞는 기존 장식 문자를 선택합니다.
      poster: artwork.poster, // 공개 항목에 포스터가 없을 수 있어 기존 장식 배경을 사용합니다.
      glow: artwork.glow, // 카드 장식 색상을 기존 스타일에서 선택합니다.
      description: movieDescription || detailFacts.join(" · "), // 줄거리 대신 출처에서 확인한 설명이나 사실만 표시합니다.
      timeSlots: artwork.timeSlots, // 극장별 실제 시간표 대신 화면용 예시 시간을 연결합니다.
      isPublicData: true, // Wikidata 공개 정보를 사용한 항목임을 표시합니다.
      releaseDate: movie.releaseDate, // 공개 영화 개봉일을 저장합니다.
      directors: directorName ? [directorName] : [], // 상세 화면에 표시할 실제 감독 이름을 저장합니다.
      sourceUrl: "https://www.wikidata.org/wiki/" + movie.id // 영화의 공개 원본 항목 링크를 저장합니다.
    }; // 영화 카드 데이터 생성을 마칩니다.
  }); // 공개 영화 목록 생성을 마칩니다.
} // Wikidata 영화 목록 변환 함수를 마칩니다.

// Wikidata 항목의 공개 이름과 설명을 지정 언어 순서로 가져옵니다.
function getWikidataEntityLabel(languageEntries, preferredLanguage) { // 공개 항목에서 한국어 또는 영어 이름을 찾습니다.
  if (!languageEntries) { // 이름이나 설명 정보가 없는지 확인합니다.
    return ""; // 표시할 값이 없음을 돌려줍니다.
  } // 공개 이름 확인을 마칩니다.
  if (typeof languageEntries === "string") { // Wikidata API의 언어별 값 객체인지 확인합니다.
    return languageEntries; // SPARQL 결과에서 받은 문자열을 그대로 돌려줍니다.
  } // 이미 문자열인 공개 정보 처리를 마칩니다.
  const preferredValue = languageEntries[preferredLanguage] && languageEntries[preferredLanguage].value; // 먼저 지정한 언어의 이름을 가져옵니다.
  const fallbackValue = languageEntries.ko && languageEntries.ko.value || languageEntries.en && languageEntries.en.value; // 한국어가 없으면 영어 이름을 가져옵니다.
  return preferredValue || fallbackValue || ""; // 찾은 공개 이름이나 빈 문자열을 반환합니다.
} // Wikidata 공개 이름 조회 함수를 마칩니다.

// Wikidata 속성에서 연결된 항목 ID를 읽어옵니다.
function getWikidataClaimEntityId(entity, propertyId) { // 장르나 감독 속성의 실제 항목 ID를 찾습니다.
  const claims = entity && entity.claims && entity.claims[propertyId]; // 해당 속성의 공개 값 목록을 가져옵니다.
  const claim = Array.isArray(claims) ? claims.find(function (item) { return item.mainsnak && item.mainsnak.datavalue; }) : null; // 표시할 수 있는 첫 번째 속성 값을 선택합니다.
  const value = claim && claim.mainsnak.datavalue.value; // 연결된 Wikidata 항목 값을 읽습니다.
  return value && typeof value.id === "string" ? value.id : ""; // 유효한 항목 ID만 반환합니다.
} // Wikidata 연결 ID 조회 함수를 마칩니다.

// 지정한 Wikidata ID의 설명과 속성을 한 번에 조회합니다.
async function requestWikidataEntities(entityIds, requestSignal) { // Wikidata 공개 API에서 여러 항목을 함께 가져옵니다.
  if (entityIds.length === 0) { // 요청할 항목이 없는지 확인합니다.
    return {}; // 추가 요청 없이 빈 항목을 반환합니다.
  } // 공개 항목 요청 여부 확인을 마칩니다.
  const requestAddress = new URL(wikidataApiSettings.entityUrl); // 공개 항목 조회 주소를 만듭니다.
  requestAddress.searchParams.set("action", "wbgetentities"); // Wikidata 항목 조회 동작을 선택합니다.
  requestAddress.searchParams.set("ids", entityIds.join("|")); // 필요한 공개 항목 ID를 한 요청에 전달합니다.
  requestAddress.searchParams.set("props", "labels|descriptions|claims"); // 이름, 설명, 영화 속성을 요청합니다.
  requestAddress.searchParams.set("languages", "ko|en"); // 한국어와 영어 정보를 요청합니다.
  requestAddress.searchParams.set("format", "json"); // 응답을 JSON 형식으로 요청합니다.
  requestAddress.searchParams.set("origin", "*"); // 브라우저에서 키 없이 공개 API를 읽도록 요청 출처를 지정합니다.
  let response; // 공개 항목 응답을 저장할 변수를 준비합니다.
  try { // 브라우저가 공개 항목 API에 연결하지 못했는지 확인합니다.
    response = await fetch(requestAddress, { signal: requestSignal }); // 취소 가능한 항목 조회 요청을 보냅니다.
  } catch (error) { // 취소 요청과 연결 오류를 구분합니다.
    if (error.name === "AbortError") { // 다른 목록 요청 때문에 취소되었는지 확인합니다.
      throw error; // 취소 상태를 상위 요청 처리에 전달합니다.
    } // 취소 오류 확인을 마칩니다.
    throw new Error("Wikidata 영화 상세 정보에 연결하지 못했어요. 잠시 후 다시 시도해 주세요."); // 상세 연결 문제를 사용자에게 알립니다.
  } // 공개 항목 연결 요청을 마칩니다.
  if (!response.ok) { // 공개 항목 응답이 성공 범위인지 확인합니다.
    throw new Error("Wikidata 영화 상세 정보를 가져오지 못했어요. 잠시 후 다시 시도해 주세요."); // 상세 서버 오류를 안내합니다.
  } // 공개 항목 응답 상태 확인을 마칩니다.
  const responseData = await response.json(); // 공개 항목 응답을 JSON으로 읽습니다.
  if (responseData.error) { // API가 오류 정보를 반환했는지 확인합니다.
    throw new Error("Wikidata가 영화 상세 정보를 반환하지 않았어요. 잠시 후 다시 시도해 주세요."); // API 오류를 사용자에게 안내합니다.
  } // 공개 항목 오류 확인을 마칩니다.
  return responseData.entities || {}; // 조회한 항목 목록을 호출한 기능에 전달합니다.
} // Wikidata 공개 항목 조회 함수를 마칩니다.

// Wikidata 장르 이름을 화면에서 사용하는 익숙한 한글 이름으로 바꿉니다.
function translateWikidataGenre(genreName) { // 자주 쓰는 영화 장르의 공개 이름을 한글로 정리합니다.
  const normalizedGenre = genreName.toLocaleLowerCase("ko-KR"); // 한국어와 영어 장르 이름을 모두 비교할 수 있게 정리합니다.
  if (normalizedGenre.includes("science fiction") || normalizedGenre.includes("공상과학") || normalizedGenre === "sf") { // SF 장르인지 확인합니다.
    return "SF"; // 기존 SF 필터와 같은 이름을 돌려줍니다.
  } // SF 장르 변환을 마칩니다.
  if (normalizedGenre.includes("drama") || normalizedGenre.includes("드라마")) { // 드라마 장르인지 확인합니다.
    return "드라마"; // 기존 드라마 필터와 같은 이름을 돌려줍니다.
  } // 드라마 장르 변환을 마칩니다.
  if (normalizedGenre.includes("action") || normalizedGenre.includes("액션")) { // 액션 장르인지 확인합니다.
    return "액션"; // 기존 액션 필터와 같은 이름을 돌려줍니다.
  } // 액션 장르 변환을 마칩니다.
  if (normalizedGenre.includes("comedy") || normalizedGenre.includes("코미디")) { // 코미디 장르인지 확인합니다.
    return "코미디"; // 기존 코미디 필터와 같은 이름을 돌려줍니다.
  } // 코미디 장르 변환을 마칩니다.
  if (normalizedGenre.includes("animation") || normalizedGenre.includes("애니메이션")) { // 애니메이션 장르인지 확인합니다.
    return "애니메이션"; // 기존 애니메이션 필터와 같은 이름을 돌려줍니다.
  } // 애니메이션 장르 변환을 마칩니다.
  if (normalizedGenre.includes("thriller") || normalizedGenre.includes("스릴러")) { // 스릴러 장르인지 확인합니다.
    return "스릴러"; // 기존 스릴러 필터와 같은 이름을 돌려줍니다.
  } // 스릴러 장르 변환을 마칩니다.
  return genreName; // 그 밖의 장르는 공개된 원래 이름을 표시합니다.
} // 공개 장르 번역 함수를 마칩니다.

// 선택한 날짜의 다음 날을 YYYY-MM-DD 형식으로 반환합니다.
function getNextDateString(dateString) { // SPARQL에서 오늘까지의 개봉작을 포함할 종료 날짜를 만듭니다.
  const nextDate = new Date(dateString + "T00:00:00"); // 기준 날짜의 시작 시각을 날짜 객체로 만듭니다.
  nextDate.setDate(nextDate.getDate() + 1); // 다음 날로 이동합니다.
  return nextDate.getFullYear() + "-" + String(nextDate.getMonth() + 1).padStart(2, "0") + "-" + String(nextDate.getDate()).padStart(2, "0"); // SPARQL에서 비교할 날짜 문자열을 반환합니다.
} // 다음 날짜 계산 함수를 마칩니다.

// 선택된 장르 필터를 버튼과 화면 상태에 함께 반영합니다.
function updateGenreFilterSelection(genreName) { // 실제 또는 예시 목록에 맞춰 장르 버튼을 초기화합니다.
  moviePageElements.genreFilters.querySelectorAll("[data-genre]").forEach(function (filterButton) { // 모든 장르 버튼의 선택 상태를 확인합니다.
    const isSelected = filterButton.dataset.genre === genreName; // 현재 버튼이 선택할 장르인지 비교합니다.
    filterButton.classList.toggle("is-selected", isSelected); // 선택된 버튼만 강조 표시합니다.
    filterButton.setAttribute("aria-pressed", String(isSelected)); // 보조 기술에 현재 선택 상태를 전달합니다.
  }); // 모든 장르 버튼 선택 상태 갱신을 마칩니다.
} // 장르 선택 초기화 함수를 마칩니다.

// KOBIS에서 최신 일별 박스오피스와 영화별 기본 정보를 가져옵니다.
async function loadRealBoxOfficeMovies(event) { // API 키로 실제 영화 순위와 상세 정보를 불러옵니다.
  event.preventDefault(); // 폼 제출로 페이지가 새로고침되지 않게 합니다.
  const apiKey = moviePageElements.apiKeyInput.value.trim(); // 입력한 API 키의 앞뒤 공백을 제거합니다.
  if (!apiKey) { // API 키가 입력되었는지 확인합니다.
    showApiStatus("KOBIS API 키를 입력해 주세요.", true); // 키 입력이 필요하다고 안내합니다.
    moviePageElements.apiKeyInput.focus(); // 사용자가 키를 바로 입력할 수 있도록 입력창을 선택합니다.
    return; // 키가 없으므로 API 요청을 보내지 않습니다.
  } // API 키 확인을 마칩니다.

  if (movieAppState.publicDataRequestController) { // 공개 데이터 요청이 아직 진행 중인지 확인합니다.
    movieAppState.publicDataRequestController.abort(); // 사용자가 선택한 KOBIS 요청만 반영되게 합니다.
  } // 공개 데이터 요청 취소를 마칩니다.
  if (movieAppState.kobisRequestController) { // 이전 요청이 아직 진행 중인지 확인합니다.
    movieAppState.kobisRequestController.abort(); // 더 오래된 요청을 취소합니다.
  } // 이전 KOBIS 요청 취소를 마칩니다.

  const requestController = new AbortController(); // 이번 요청을 필요할 때 취소할 도구를 만듭니다.
  movieAppState.kobisRequestController = requestController; // 취소 도구를 앱 상태에 저장합니다.
  moviePageElements.loadRealMoviesButton.disabled = true; // 중복 요청을 막기 위해 버튼을 잠시 비활성화합니다.
  showApiStatus("KOBIS에서 실제 박스오피스를 불러오고 있어요.", false); // 요청이 진행 중임을 알려줍니다.

  try { // 박스오피스와 상세 정보 요청 중 발생할 수 있는 오류를 처리합니다.
    const reportDate = getPreviousDateString(); // 최신 공개가 완료된 전날의 박스오피스를 조회합니다.
    const boxOfficeAddress = new URL(kobisApiSettings.dailyBoxOfficeUrl); // 박스오피스 API 요청 주소를 만듭니다.
    boxOfficeAddress.searchParams.set("key", apiKey); // 사용자가 입력한 키를 API 요청에 전달합니다.
    boxOfficeAddress.searchParams.set("targetDt", reportDate.replace(/-/g, "")); // 조회 기준일을 KOBIS 날짜 형식으로 전달합니다.
    boxOfficeAddress.searchParams.set("itemPerPage", "10"); // 박스오피스 상위 열 편을 요청합니다.
    const boxOfficeResponse = await requestKobisJson(boxOfficeAddress, requestController.signal); // KOBIS에서 실제 순위 응답을 가져옵니다.
    const boxOfficeMovies = boxOfficeResponse.boxOfficeResult && boxOfficeResponse.boxOfficeResult.dailyBoxOfficeList; // 일별 영화 목록이 있는지 확인합니다.
    if (!Array.isArray(boxOfficeMovies) || boxOfficeMovies.length === 0) { // 표시할 순위가 있는지 확인합니다.
      throw new Error("해당 날짜의 박스오피스 자료가 없어요. 잠시 후 다시 시도해 주세요."); // 빈 결과를 오류 안내로 바꿉니다.
    } // 박스오피스 목록 확인을 마칩니다.

    let detailFailureCount = 0; // 상세 정보를 가져오지 못한 영화 수를 기록합니다.
    const actualMovies = await Promise.all(boxOfficeMovies.map(async function (boxOfficeMovie, index) { // 순위별 상세 정보를 병렬로 요청합니다.
      try { // 영화별 상세 요청 실패가 전체 순위 표시를 막지 않도록 처리합니다.
        return await loadKobisMovieDetails(apiKey, boxOfficeMovie, index, requestController.signal); // 장르와 감독, 상영 시간 등을 가져옵니다.
      } catch (error) { // 한 영화의 상세 정보를 가져오지 못한 경우입니다.
        if (error.name === "AbortError") { // 새 요청을 위해 이전 요청을 취소했는지 확인합니다.
          throw error; // 취소된 전체 요청을 정상적인 취소 흐름으로 전달합니다.
        } // 취소 오류 확인을 마칩니다.
        detailFailureCount += 1; // 상세 정보가 없는 영화 수를 기록합니다.
        return createKobisMovie(boxOfficeMovie, index, null); // 순위와 제목은 실제 데이터로 표시하고 상세 정보는 비워 둡니다.
      } // 개별 영화 상세 요청 처리를 마칩니다.
    })); // 모든 실제 영화 데이터 요청을 마칩니다.

    if (movieAppState.kobisRequestController !== requestController) { // 이후 더 새로운 요청이 시작되었는지 확인합니다.
      return; // 오래된 응답이 최신 영화 목록을 덮어쓰지 않게 합니다.
    } // 최신 요청 여부 확인을 마칩니다.

    movieAppState.activeMovies = actualMovies; // 화면에 표시할 영화 목록을 실제 KOBIS 데이터로 바꿉니다.
    movieAppState.dataSource = "kobis"; // 실제 박스오피스 데이터 출처를 저장합니다.
    movieAppState.liveReportDate = reportDate; // 박스오피스 기준 날짜를 저장합니다.
    movieAppState.selectedGenre = "전체"; // 실제 영화 목록을 모두 볼 수 있도록 장르 필터를 초기화합니다.
    movieAppState.searchText = ""; // 이전 검색어가 새 목록을 가리지 않도록 초기화합니다.
    moviePageElements.searchInput.value = ""; // 검색 입력창도 비웁니다.
    updateGenreFilterSelection("전체"); // 화면의 장르 버튼 선택을 전체로 되돌립니다.
    if (moviePageElements.movieDialog.open) { // 예전 영화 상세 창이 열려 있는지 확인합니다.
      closeMovieDetails(); // 다른 영화 목록을 표시하기 전에 상세 창을 닫습니다.
    } // 기존 상세 창 정리를 마칩니다.
    renderMovieCatalog(); // 실제 박스오피스 순위로 영화 카드를 다시 만듭니다.
    renderMainShowtimes(); // 실제 영화 제목을 예시 시간표 카드에 반영합니다.
    moviePageElements.demoMoviesButton.hidden = false; // 원래의 예시 영화 목록으로 돌아가는 선택지를 보여줍니다.
    const detailMessage = detailFailureCount ? " 상세 정보를 가져오지 못해 순위와 제목만 표시한 영화가 " + detailFailureCount + "편 있습니다." : " 영화별 기본 정보도 함께 불러왔어요."; // 상세 정보 요청 결과를 정확히 안내합니다.
    showApiStatus("KOBIS " + reportDate + " 기준 박스오피스 " + actualMovies.length + "편을 표시합니다." + detailMessage + " 포스터와 극장별 시간표는 예시입니다.", detailFailureCount > 0); // 실제 정보와 예시 정보를 구분해 알립니다.
    showAppMessage("KOBIS 박스오피스를 불러왔어요. 극장별 실제 시간표는 제공되지 않습니다."); // API 제공 범위를 다시 안내합니다.
  } catch (error) { // API 키 오류와 네트워크 오류를 화면에 안내합니다.
    if (error.name === "AbortError") { // 이전 요청이 취소된 경우인지 확인합니다.
      return; // 최신 요청이 진행 중이므로 취소 자체는 오류로 표시하지 않습니다.
    } // 취소 요청 처리를 마칩니다.
    showApiStatus(error.message || "KOBIS 정보를 불러오지 못했어요. 키와 인터넷 연결을 확인해 주세요.", true); // 실패 원인을 사용자에게 알립니다.
  } finally { // 성공 또는 실패 뒤 공통 정리를 수행합니다.
    if (movieAppState.kobisRequestController === requestController) { // 현재 요청이 최신 요청인지 확인합니다.
      moviePageElements.loadRealMoviesButton.disabled = false; // 최신 요청이 끝나면 버튼을 다시 사용할 수 있게 합니다.
      moviePageElements.apiKeyInput.value = ""; // 사용이 끝난 키를 입력창에 남기지 않습니다.
    } // 최신 요청 버튼 상태를 마칩니다.
  } // KOBIS 요청 마무리를 끝냅니다.
} // 실제 박스오피스 요청 함수를 마칩니다.

// 순위 영화 하나의 장르, 감독, 상영 시간 등 기본 정보를 가져옵니다.
async function loadKobisMovieDetails(apiKey, boxOfficeMovie, index, requestSignal) { // KOBIS 영화 상세 API를 조회합니다.
  const movieInfoAddress = new URL(kobisApiSettings.movieInfoUrl); // 영화 상세 API 요청 주소를 만듭니다.
  movieInfoAddress.searchParams.set("key", apiKey); // 사용자가 입력한 API 키를 전달합니다.
  movieInfoAddress.searchParams.set("movieCd", boxOfficeMovie.movieCd); // 순위 응답에 포함된 영화 코드를 전달합니다.
  const movieInfoResponse = await requestKobisJson(movieInfoAddress, requestSignal); // 영화 상세 API의 JSON 응답을 가져옵니다.
  const movieInfo = movieInfoResponse.movieInfoResult && movieInfoResponse.movieInfoResult.movieInfo; // 영화 상세 데이터가 있는지 확인합니다.
  if (!movieInfo) { // API가 상세 정보를 반환하지 않았는지 확인합니다.
    throw new Error("영화 상세 정보가 없어요."); // 상세 정보가 없으면 호출한 곳에서 부분 결과로 처리하게 합니다.
  } // 상세 데이터 확인을 마칩니다.
  return createKobisMovie(boxOfficeMovie, index, movieInfo); // 순위와 상세 정보를 한 영화 객체로 합칩니다.
} // 영화 상세 API 조회 함수를 마칩니다.

// KOBIS의 순위 응답과 상세 응답을 화면용 영화 데이터로 바꿉니다.
function createKobisMovie(boxOfficeMovie, index, movieInfo) { // 실제 영화 정보를 기존 카드 형식에 맞춥니다.
  const artwork = movieCatalog[index % movieCatalog.length]; // 영화 포스터 대신 사용할 장식 색상을 선택합니다.
  const genreNames = movieInfo && Array.isArray(movieInfo.genres) ? movieInfo.genres.map(function (genre) { return genre.genreNm; }).filter(Boolean) : []; // 상세 API에서 제공된 장르 이름을 준비합니다.
  const directorNames = movieInfo && Array.isArray(movieInfo.directors) ? movieInfo.directors.map(function (director) { return director.peopleNm; }).filter(Boolean) : []; // 실제 감독 이름을 준비합니다.
  const actorNames = movieInfo && Array.isArray(movieInfo.actors) ? movieInfo.actors.slice(0, 3).map(function (actor) { return actor.peopleNm; }).filter(Boolean) : []; // 실제 주요 출연자 이름을 최대 세 명까지 준비합니다.
  const rawReleaseDate = boxOfficeMovie.openDt || (movieInfo && movieInfo.openDt) || ""; // 순위 자료나 상세 자료에서 개봉일을 가져옵니다.
  const releaseDate = rawReleaseDate.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3"); // 연속된 숫자 날짜를 읽기 쉬운 형식으로 바꿉니다.
  const details = []; // 상세 정보에서 제공하는 사실만 문장으로 모읍니다.
  if (releaseDate) { // 개봉일 데이터가 있는지 확인합니다.
    details.push("개봉일 " + releaseDate); // 개봉일을 상세 설명에 추가합니다.
  } // 개봉일 표시 준비를 마칩니다.
  if (directorNames.length > 0) { // 감독 정보가 있는지 확인합니다.
    details.push("감독 " + directorNames.join(", ")); // 실제 감독 이름을 설명에 추가합니다.
  } // 감독 정보 준비를 마칩니다.
  if (actorNames.length > 0) { // 출연자 정보가 있는지 확인합니다.
    details.push("출연 " + actorNames.join(", ")); // 실제 주요 출연자를 설명에 추가합니다.
  } // 출연자 정보 준비를 마칩니다.
  const audienceToday = boxOfficeMovie.audiCnt ? Number(boxOfficeMovie.audiCnt) : NaN; // 해당 일의 실제 관객 수를 숫자로 변환합니다.
  const audienceTotal = boxOfficeMovie.audiAcc ? Number(boxOfficeMovie.audiAcc) : NaN; // 누적 관객 수를 숫자로 변환합니다.
  const movie = { // 카드와 상세 화면에서 사용하는 실제 영화 객체를 만듭니다.
    id: boxOfficeMovie.movieCd, // 실제 영화 코드로 영화 ID를 지정합니다.
    title: boxOfficeMovie.movieNm, // 실제 박스오피스 영화 제목을 표시합니다.
    rank: Number(boxOfficeMovie.rank) || index + 1, // 실제 박스오피스 순위를 저장합니다.
    genre: genreNames[0] || "장르 정보 없음", // 첫 번째 실제 장르를 카드 필터 기준으로 사용합니다.
    genres: genreNames, // API에서 받은 전체 장르를 저장합니다.
    rating: "", // KOBIS 박스오피스는 평점을 제공하지 않으므로 임의 값을 넣지 않습니다.
    duration: movieInfo ? Number(movieInfo.showTm) || 0 : 0, // 상세 정보에 상영 시간이 있으면 분 단위로 저장합니다.
    symbol: chooseGenreSymbol(genreNames), // 장르에 맞는 장식 문자를 선택합니다.
    poster: artwork.poster, // KOBIS가 포스터를 제공하지 않아 카드 배경 디자인을 사용합니다.
    glow: artwork.glow, // 데모 데이터의 포스터 장식 색상을 재사용합니다.
    description: details.join(" · ") || "영화 줄거리 정보는 KOBIS API 응답에 포함되어 있지 않습니다.", // 확인 가능한 사실만 설명하고 줄거리는 지어내지 않습니다.
    timeSlots: artwork.timeSlots, // 극장별 실제 상영 시간 API가 없어 시연 시간만 연결합니다.
    isLive: true, // 실제 KOBIS에서 가져온 영화임을 표시합니다.
    releaseDate: releaseDate, // 실제 개봉일을 저장합니다.
    directors: directorNames, // 상세 화면에서 사용할 실제 감독 목록을 저장합니다.
    actors: actorNames, // 상세 화면에서 사용할 실제 출연자 목록을 저장합니다.
    watchGrade: movieInfo && Array.isArray(movieInfo.audits) && movieInfo.audits[0] ? movieInfo.audits[0].watchGradeNm : "", // 제공된 경우 실제 관람 등급을 저장합니다.
    audienceToday: Number.isFinite(audienceToday) ? audienceToday : null, // 제공된 경우 실제 일일 관객 수를 저장합니다.
    audienceTotal: Number.isFinite(audienceTotal) ? audienceTotal : null // 제공된 경우 실제 누적 관객 수를 저장합니다.
  }; // 실제 영화 객체 생성을 마칩니다.
  return movie; // 카드 화면에서 사용할 실제 영화 정보를 반환합니다.
} // KOBIS 영화 데이터 변환 함수를 마칩니다.

// KOBIS 주소에서 JSON을 가져오고 서버에서 반환한 오류를 읽기 쉬운 문장으로 바꿉니다.
async function requestKobisJson(requestAddress, requestSignal) { // JSON 요청의 상태와 API 오류를 확인합니다.
  let response; // API 응답을 저장할 변수를 준비합니다.
  try { // 브라우저가 KOBIS에 연결하지 못했는지 확인합니다.
    response = await fetch(requestAddress, { signal: requestSignal }); // 취소 가능한 브라우저 요청을 보냅니다.
  } catch (error) { // 연결 오류와 사용자가 취소한 요청을 구분합니다.
    if (error.name === "AbortError") { // 최신 요청으로 바꾸기 위해 취소한 경우인지 확인합니다.
      throw error; // 취소 상태를 상위 요청 처리에 전달합니다.
    } // 취소 요청 확인을 마칩니다.
    throw new Error("KOBIS에 연결하지 못했어요. 인터넷 연결을 확인한 뒤 다시 시도해 주세요."); // 네트워크 연결 문제를 한국어로 안내합니다.
  } // KOBIS 연결 요청 처리를 마칩니다.
  let responseData; // 응답 JSON 데이터를 저장할 변수를 준비합니다.
  try { // 서버 응답이 JSON 형식인지 확인합니다.
    responseData = await response.json(); // 응답 본문을 JSON 객체로 읽습니다.
  } catch (error) { // JSON이 아닌 응답을 받은 경우를 처리합니다.
    throw new Error("KOBIS 응답을 읽을 수 없어요. 잠시 후 다시 시도해 주세요."); // 응답 형식 오류를 사용자에게 알립니다.
  } // JSON 본문 읽기 처리를 마칩니다.

  if (!response.ok) { // HTTP 응답이 성공 범위인지 확인합니다.
    throw new Error("KOBIS 서버가 요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요."); // 서버 오류를 사용자가 이해할 수 있는 문장으로 전달합니다.
  } // HTTP 응답 상태 확인을 마칩니다.

  if (responseData.faultInfo) { // KOBIS가 API 오류 내용을 반환했는지 확인합니다.
    throw new Error(getKobisErrorMessage(responseData.faultInfo)); // 오류 코드를 구체적인 사용자 안내로 바꿉니다.
  } // KOBIS 오류 응답 확인을 마칩니다.

  return responseData; // 오류가 없으면 사용할 응답 데이터를 돌려줍니다.
} // KOBIS JSON 요청 함수를 마칩니다.

// KOBIS 오류 코드를 실제 해결 방법이 포함된 안내로 바꿉니다.
function getKobisErrorMessage(faultInfo) { // API 오류의 종류를 사용자에게 설명합니다.
  if (String(faultInfo.errorCode) === "320010") { // 등록되지 않은 키 또는 잘못된 키인지 확인합니다.
    return "KOBIS API 키가 올바르지 않아요. 발급받은 키를 다시 확인해 주세요."; // API 키 오류 해결 방법을 표시합니다.
  } // API 키 오류 확인을 마칩니다.
  if (String(faultInfo.errorCode) === "320020") { // API 요청 한도를 초과했는지 확인합니다.
    return "KOBIS API 요청 한도를 초과했어요. 잠시 기다린 뒤 다시 시도해 주세요."; // 요청 제한 오류 해결 방법을 표시합니다.
  } // 요청 한도 오류 확인을 마칩니다.
  return faultInfo.message || "KOBIS에서 오류를 반환했어요. API 키와 요청 정보를 확인해 주세요."; // 그 밖의 API 오류 내용을 안내합니다.
} // KOBIS 오류 안내 함수를 마칩니다.

// 실제 영화 정보를 불러온 뒤 예시 데이터로 다시 돌아갈 수 있도록 합니다.
function restoreExampleMovies() { // 사용자가 원하면 원래 시연용 영화 목록을 되돌립니다.
  if (movieAppState.publicDataRequestController) { // 공개 영화 정보 요청이 진행 중인지 확인합니다.
    movieAppState.publicDataRequestController.abort(); // 요청을 취소해 예시 목록이 덮어써지지 않게 합니다.
  } // 공개 데이터 요청 취소를 마칩니다.
  if (movieAppState.kobisRequestController) { // KOBIS 요청이 진행 중인지 확인합니다.
    movieAppState.kobisRequestController.abort(); // 진행 중인 요청을 취소합니다.
  } // 진행 중 요청 취소를 마칩니다.
  movieAppState.activeMovies = movieCatalog; // 예시 영화 목록을 현재 데이터로 되돌립니다.
  movieAppState.dataSource = "example"; // 현재 목록의 출처를 예시 데이터로 표시합니다.
  movieAppState.liveReportDate = ""; // 실제 데이터 기준일을 초기화합니다.
  movieAppState.selectedGenre = "전체"; // 장르 필터를 전체로 되돌립니다.
  movieAppState.searchText = ""; // 검색어를 초기화합니다.
  moviePageElements.searchInput.value = ""; // 검색창을 비웁니다.
  moviePageElements.apiKeyInput.value = ""; // 사용한 API 키를 입력창에서 지웁니다.
  moviePageElements.demoMoviesButton.hidden = true; // 예시 목록으로 돌아가기 버튼을 숨깁니다.
  updateGenreFilterSelection("전체"); // 장르 버튼의 선택 상태를 초기화합니다.
  renderMovieCatalog(); // 예시 영화 목록을 화면에 표시합니다.
  renderMainShowtimes(); // 예시 영화 기준 시간표를 다시 표시합니다.
  showApiStatus("예시 영화가 표시 중입니다. 실제 순위를 보려면 KOBIS API 키를 입력하세요.", false); // 현재 데이터 모드를 사용자에게 알립니다.
  showAppMessage("예시 영화 목록으로 돌아왔어요."); // 예시 데이터 복귀 완료를 알립니다.
} // 예시 영화 복귀 함수를 마칩니다.

// 영화 검색창에 입력한 제목을 목록 필터에 반영합니다.
function connectMovieSearch() { // 영화 제목을 입력하고 검색하는 동작을 연결합니다.
  moviePageElements.searchForm.addEventListener("submit", function (event) { // 검색 폼을 제출하면 검색어를 저장합니다.
    event.preventDefault(); // 검색 폼 제출로 페이지가 새로고침되지 않게 합니다.
    movieAppState.searchText = moviePageElements.searchInput.value.trim(); // 앞뒤 공백을 제거한 검색어를 상태에 저장합니다.
    renderMovieCatalog(); // 검색어에 맞게 영화 목록을 다시 표시합니다.
    const resultCount = getVisibleMovies().length; // 검색 결과 수를 계산합니다.
    showAppMessage(resultCount ? resultCount + "편의 영화를 찾았어요." : "검색 결과가 없어요. 다른 영화 제목으로 찾아보세요.", resultCount === 0); // 검색 결과 수나 검색 안내를 표시합니다.
  }); // 영화 검색 제출 동작을 마칩니다.

  moviePageElements.searchInput.addEventListener("input", function () { // 검색어를 지우면 전체 목록을 다시 보여줍니다.
    if (moviePageElements.searchInput.value.trim() === "") { // 입력창이 비었는지 확인합니다.
      movieAppState.searchText = ""; // 저장된 검색어를 초기화합니다.
      renderMovieCatalog(); // 검색어 없는 영화 목록을 다시 표시합니다.
    } // 검색창 초기화 처리를 마칩니다.
  }); // 검색창 비우기 동작을 마칩니다.
} // 영화 검색 기능 연결을 마칩니다.

// 장르 필터 버튼을 눌렀을 때 해당 장르만 보이도록 바꿉니다.
function connectGenreFilters() { // 장르 버튼 선택 동작을 연결합니다.
  moviePageElements.genreFilters.addEventListener("click", function (event) { // 장르 버튼을 누르면 선택된 장르를 바꿉니다.
    const selectedButton = event.target.closest("[data-genre]"); // 누른 요소에서 가장 가까운 장르 버튼을 찾습니다.
    if (!selectedButton) { // 장르 버튼이 아닌 곳을 눌렀는지 확인합니다.
      return; // 다른 곳을 눌렀다면 아무 동작도 하지 않습니다.
    } // 장르 버튼 확인을 마칩니다.

    movieAppState.selectedGenre = selectedButton.dataset.genre; // 선택한 장르 이름을 상태에 저장합니다.
    updateGenreFilterSelection(movieAppState.selectedGenre); // 버튼의 선택 모양과 접근성 상태를 갱신합니다.
    renderMovieCatalog(); // 선택한 장르에 맞는 영화를 표시합니다.
  }); // 장르 필터 버튼 연결을 마칩니다.
} // 장르 필터 연결 함수를 마칩니다.

// 극장 추가와 저장된 극장 삭제 기능을 연결합니다.
function connectTheaterPreferences() { // 선호 극장 관리 버튼의 동작을 연결합니다.
  moviePageElements.addTheaterButton.addEventListener("click", addSelectedFavoriteTheater); // 극장 추가 버튼을 누르면 선택한 지점을 저장합니다.
  moviePageElements.favoriteList.addEventListener("click", function (event) { // 선호 극장 태그의 삭제 버튼을 처리합니다.
    const removeButton = event.target.closest("[data-remove-theater]"); // 누른 요소가 극장 삭제 버튼인지 찾습니다.
    if (removeButton) { // 극장 삭제 버튼을 눌렀는지 확인합니다.
      removeFavoriteTheater(removeButton.dataset.removeTheater); // 선택한 극장을 선호 목록에서 제거합니다.
    } // 극장 삭제 요청 처리를 마칩니다.
  }); // 선호 극장 삭제 동작 연결을 마칩니다.
} // 선호 극장 관리 연결을 마칩니다.

// 관람 날짜 선택이 바뀌면 시간표를 갱신합니다.
function connectScheduleDatePicker() { // 날짜 입력에 변경 이벤트를 연결합니다.
  moviePageElements.scheduleDate.addEventListener("change", function () { // 날짜를 고르면 선택 날짜를 저장합니다.
    movieAppState.selectedScheduleDate = moviePageElements.scheduleDate.value; // 새 날짜를 상태에 저장합니다.
    renderMainShowtimes(); // 선택한 날짜의 극장별 시간표를 다시 표시합니다.
  }); // 날짜 변경 이벤트 연결을 마칩니다.
} // 메인 날짜 선택 연결을 마칩니다.

// 영화 상세 대화 상자의 닫기와 바깥 클릭을 처리합니다.
function connectMovieDialog() { // 상세 정보 대화 상자의 열기와 닫기를 준비합니다.
  moviePageElements.dialogClose.addEventListener("click", closeMovieDetails); // 닫기 버튼을 누르면 상세 정보를 닫습니다.
  moviePageElements.movieDialog.addEventListener("click", function (event) { // 모달 바깥을 눌렀을 때 창을 닫습니다.
    if (event.target === moviePageElements.movieDialog) { // 클릭한 곳이 대화 상자 바깥 배경인지 확인합니다.
      closeMovieDetails(); // 배경을 눌렀으므로 상세 창을 닫습니다.
    } // 바깥 배경 클릭 처리를 마칩니다.
  }); // 대화 상자 바깥 클릭 연결을 마칩니다.
  moviePageElements.movieGrid.addEventListener("click", function (event) { // 영화 포스터를 눌렀을 때 상세 창을 엽니다.
    const movieCard = event.target.closest("[data-movie-id]"); // 누른 카드에서 영화 ID를 확인합니다.
    if (movieCard) { // 영화 카드 안을 눌렀는지 확인합니다.
      openMovieDetails(movieCard.dataset.movieId); // 선택한 영화의 정보를 대화 상자에 표시합니다.
    } // 영화 카드 클릭 처리를 마칩니다.
  }); // 영화 카드 상세 정보 연결을 마칩니다.
  moviePageElements.dialogContent.addEventListener("change", function (event) { // 상세 창의 관람 날짜가 바뀌었는지 확인합니다.
    if (event.target.id === "dialog-date") { // 상세 날짜 선택 입력을 변경했는지 확인합니다.
      movieAppState.selectedDialogDate = event.target.value; // 새 상세 날짜를 상태에 저장합니다.
      renderMovieDetails(); // 선택한 날짜에 맞춰 상세 시간표를 다시 표시합니다.
    } // 상세 날짜 변경 처리를 마칩니다.
  }); // 상세 날짜 선택 연결을 마칩니다.
  moviePageElements.dialogContent.addEventListener("click", function (event) { // 상세 창의 상영 시간 선택을 처리합니다.
    const timeButton = event.target.closest("[data-showtime]"); // 누른 요소가 상영 시간 버튼인지 확인합니다.
    if (timeButton) { // 상영 시간 버튼을 눌렀는지 확인합니다.
      selectShowtime(timeButton); // 선택한 상영 시간을 강조하고 관람 정보를 안내합니다.
    } // 상세 상영 시간 선택 처리를 마칩니다.
  }); // 상세 시간 버튼 연결을 마칩니다.
} // 상세 창 이벤트 연결을 마칩니다.

// 장르와 검색어에 맞는 영화 목록을 가져옵니다.
function getVisibleMovies() { // 현재 화면 필터에 해당하는 영화 데이터를 반환합니다.
  return movieAppState.activeMovies.filter(function (movie) { // 현재 선택된 실제 또는 예시 영화 중 조건에 맞는 항목을 찾습니다.
    const movieGenres = Array.isArray(movie.genres) && movie.genres.length > 0 ? movie.genres : [movie.genre]; // 상세 장르 목록이 없으면 대표 장르를 사용합니다.
    const matchesGenre = movieAppState.selectedGenre === "전체" || movieGenres.includes(movieAppState.selectedGenre); // 영화가 선택한 장르와 일치하는지 확인합니다.
    const normalizedSearch = movieAppState.searchText.toLocaleLowerCase("ko-KR"); // 비교를 위해 검색어를 소문자로 바꿉니다.
    const matchesSearch = movie.title.toLocaleLowerCase("ko-KR").includes(normalizedSearch); // 영화 제목에 검색어가 있는지 확인합니다.
    return matchesGenre && matchesSearch; // 장르와 검색어가 모두 맞는 영화만 돌려줍니다.
  }); // 영화 필터링을 마칩니다.
} // 화면에 보일 영화 목록 계산을 마칩니다.

// 현재 필터와 검색어에 맞는 영화 카드를 화면에 표시합니다.
function renderMovieCatalog() { // 영화 목록과 전체 영화 개수 안내를 갱신합니다.
  const visibleMovies = getVisibleMovies(); // 현재 필터에 맞는 영화 목록을 가져옵니다.
  moviePageElements.movieGrid.replaceChildren(); // 이전 영화 카드를 목록에서 제거합니다.
  moviePageElements.movieCount.textContent = movieAppState.dataSource === "kobis" ? visibleMovies.length + "편의 실제 박스오피스 영화 · " + movieAppState.liveReportDate + " 기준" : movieAppState.dataSource === "wikidata" ? visibleMovies.length + "편 · 공개 영화 정보 중 최근 개봉일 순 추천" : visibleMovies.length + "편의 예시 영화를 보여드려요."; // 실제 흥행 순위와 공개 데이터 추천, 예시 목록을 구분합니다.

  if (visibleMovies.length === 0) { // 검색 또는 장르 결과가 비었는지 확인합니다.
    const emptyMessage = createTextElement("p", "empty-state", "조건에 맞는 영화가 없어요. 검색어나 장르를 바꿔보세요."); // 결과가 없을 때 안내 요소를 만듭니다.
    moviePageElements.movieGrid.append(emptyMessage); // 영화 카드 대신 빈 목록 안내를 표시합니다.
    return; // 표시할 영화가 없으므로 카드 생성을 마칩니다.
  } // 결과가 없는 경우 처리를 마칩니다.

  visibleMovies.forEach(function (movie) { // 화면에 표시할 영화를 하나씩 카드로 만듭니다.
    moviePageElements.movieGrid.append(createMovieCard(movie)); // 새 영화 카드를 목록에 추가합니다.
  }); // 영화 카드 목록 생성을 마칩니다.
} // 영화 목록 표시 함수를 마칩니다.

// 영화 정보를 포스터와 평점이 포함된 선택 카드로 만듭니다.
function createMovieCard(movie) { // 영화 데이터 하나를 클릭할 수 있는 카드로 바꿉니다.
  const movieCard = document.createElement("article"); // 영화 카드를 담을 영역을 만듭니다.
  movieCard.className = "movie-card"; // 영화 카드 스타일을 적용합니다.
  movieCard.dataset.movieId = movie.id; // 카드를 눌렀을 때 영화 ID를 찾을 수 있게 합니다.
  movieCard.tabIndex = 0; // 키보드로 영화 카드를 선택할 수 있게 합니다.
  movieCard.setAttribute("role", "button"); // 보조 기술에 영화 카드를 선택할 수 있다고 알립니다.
  movieCard.setAttribute("aria-label", movie.title + " 상세 정보 보기"); // 스크린 리더에 카드의 동작을 설명합니다.

  const poster = document.createElement("div"); // 포스터 그림을 담을 요소를 만듭니다.
  poster.className = "poster-art"; // 포스터 스타일을 적용합니다.
  poster.style.setProperty("--poster-background", movie.poster); // 영화 고유의 포스터 배경을 설정합니다.
  poster.style.setProperty("--poster-glow", movie.glow); // 영화 고유의 빛 색상을 설정합니다.
  const rank = createTextElement("span", "poster-rank", String(getMovieRank(movie))); // 영화 목록 순위를 포스터 위에 표시합니다.
  const symbol = createTextElement("span", "poster-symbol", movie.symbol); // 영화 장르를 상징하는 장식 문자를 표시합니다.
  symbol.setAttribute("aria-hidden", "true"); // 장식용 문자를 보조 기술이 반복해서 읽지 않게 합니다.
  const genreTag = createTextElement("span", "poster-tag", getMovieGenreLabel(movie)); // 영화의 장르를 포스터 아래쪽에 표시합니다.
  const posterTitle = createTextElement("p", "poster-title", movie.title); // 영화 포스터에 제목을 표시합니다.
  poster.append(rank, symbol, genreTag, posterTitle); // 포스터 요소들을 포스터 영역에 추가합니다.

  const movieInfo = document.createElement("div"); // 영화 제목과 별점을 담을 영역을 만듭니다.
  movieInfo.className = "movie-info"; // 영화 정보 스타일을 적용합니다.
  const movieInfoTop = document.createElement("div"); // 제목과 평점을 한 줄에 담습니다.
  movieInfoTop.className = "movie-info-top"; // 제목과 평점을 양쪽에 배치합니다.
  movieInfoTop.append(createTextElement("h3", "movie-title", movie.title)); // 영화 제목을 카드 아래에 표시합니다.
  const movieHighlight = movie.isLive ? "누적 " + formatAudienceCount(movie.audienceTotal) : movie.isPublicData ? "개봉 " + movie.releaseDate.slice(0, 4) : "★ " + movie.rating; // 실제 관객 수나 개봉 연도만 표시하고 공개 영화에 임의 평점을 붙이지 않습니다.
  movieInfoTop.append(createTextElement("span", "movie-rating", movieHighlight)); // 실제 관객 수 또는 예시 평점을 카드에 표시합니다.
  movieInfo.append(movieInfoTop); // 영화 제목과 평점을 정보 영역에 추가합니다.
  const movieRuntime = movie.duration ? movie.duration + "분" : "상영 시간 정보 없음"; // 실제 상영 시간이 없으면 임의의 시간을 표시하지 않습니다.
  const movieMetadata = movie.isPublicData ? getMovieGenreLabel(movie) + " · " + movie.releaseDate : getMovieGenreLabel(movie) + " · " + movieRuntime; // 공개 정보에는 개봉일을, 그 밖에는 알려진 상영 시간을 표시합니다.
  movieInfo.append(createTextElement("p", "movie-meta", movieMetadata)); // 장르와 개봉일 또는 상영 시간을 보조 정보로 표시합니다.
  movieCard.append(poster, movieInfo); // 포스터와 영화 정보를 카드에 추가합니다.

  movieCard.addEventListener("keydown", function (event) { // 키보드로 영화 카드를 선택할 수 있게 합니다.
    if (event.key === "Enter" || event.key === " ") { // Enter 또는 스페이스바를 눌렀는지 확인합니다.
      event.preventDefault(); // 스페이스바가 페이지를 아래로 스크롤하지 않게 합니다.
      openMovieDetails(movie.id); // 선택한 영화의 상세 정보를 엽니다.
    } // 키보드 선택 처리를 마칩니다.
  }); // 영화 카드 키보드 동작 연결을 마칩니다.

  return movieCard; // 완성한 영화 카드를 돌려줍니다.
} // 영화 카드 생성 함수를 마칩니다.

// 극장 선택 목록에 등록 가능한 모든 지점을 표시합니다.
function populateTheaterOptions() { // 극장 선택 목록을 영화관 데이터로 채웁니다.
  moviePageElements.theaterSelect.replaceChildren(); // 기존 선택 항목을 비웁니다.
  theaterLocations.forEach(function (theater) { // 각 극장 정보를 선택 항목으로 만듭니다.
    const theaterOption = document.createElement("option"); // 하나의 극장 선택 항목을 만듭니다.
    theaterOption.value = theater.id; // 선택 값으로 극장 ID를 지정합니다.
    theaterOption.textContent = theater.name + " · " + theater.area; // 지점과 지역을 읽기 쉽게 표시합니다.
    moviePageElements.theaterSelect.append(theaterOption); // 선택 목록에 새 극장을 추가합니다.
  }); // 극장 선택 목록 생성을 마칩니다.
} // 극장 선택 목록 채우기를 마칩니다.

// 저장된 극장 중 하나를 선호 목록에 추가합니다.
function addSelectedFavoriteTheater() { // 선택한 극장을 선호 극장으로 등록합니다.
  const theaterId = moviePageElements.theaterSelect.value; // 선택 목록에서 극장 ID를 가져옵니다.
  const theater = getTheaterById(theaterId); // 선택한 ID에 해당하는 극장 정보를 찾습니다.

  if (!theater) { // 선택한 극장이 목록에 있는지 확인합니다.
    showAppMessage("극장을 찾을 수 없어요. 목록을 새로고침한 뒤 다시 선택해 주세요.", true); // 잘못된 선택이면 사용자에게 안내합니다.
    return; // 유효한 극장이 없으므로 추가를 중단합니다.
  } // 극장 선택 확인을 마칩니다.

  if (movieAppState.favoriteTheaterIds.includes(theaterId)) { // 이미 선호 목록에 추가된 극장인지 확인합니다.
    showAppMessage("이미 내 극장에 저장되어 있어요."); // 중복 추가를 막고 현재 상태를 안내합니다.
    return; // 중복 극장을 추가하지 않습니다.
  } // 중복 극장 확인을 마칩니다.

  if (movieAppState.favoriteTheaterIds.length >= 5) { // 선호 극장 최대 개수에 도달했는지 확인합니다.
    showAppMessage("선호 극장은 최대 5곳까지 저장할 수 있어요. 먼저 한 곳을 삭제해 주세요.", true); // 최대 개수를 넘기지 않도록 방법을 안내합니다.
    return; // 다섯 곳을 넘겨 저장하지 않습니다.
  } // 선호 극장 개수 제한 확인을 마칩니다.

  movieAppState.favoriteTheaterIds.push(theaterId); // 선택한 극장을 선호 목록에 추가합니다.
  if (!saveFavoriteTheaterIds()) { // 브라우저에 변경 내용을 저장할 수 있는지 확인합니다.
    movieAppState.favoriteTheaterIds.pop(); // 저장에 실패하면 화면 상태도 이전 값으로 되돌립니다.
    return; // 저장 오류 메시지는 저장 함수가 표시했으므로 추가를 마칩니다.
  } // 선호 극장 저장 결과 확인을 마칩니다.

  renderFavoriteTheaters(); // 변경된 선호 극장을 화면에 표시합니다.
  renderMainShowtimes(); // 새로 추가한 극장의 상영 시간을 시간표에 반영합니다.
  showAppMessage(theater.name + "을(를) 내 극장에 추가했어요."); // 저장이 완료되었음을 알려줍니다.
} // 선호 극장 추가 함수를 마칩니다.

// 저장된 선호 극장을 목록에서 제거하고 브라우저 저장 내용도 갱신합니다.
function removeFavoriteTheater(theaterId) { // 선택한 극장을 선호 목록에서 삭제합니다.
  const originalTheaterIds = movieAppState.favoriteTheaterIds.slice(); // 저장 오류가 날 때 복원할 목록을 복사합니다.
  movieAppState.favoriteTheaterIds = movieAppState.favoriteTheaterIds.filter(function (savedId) { return savedId !== theaterId; }); // 선택한 극장만 제외한 새 목록을 만듭니다.
  if (!saveFavoriteTheaterIds()) { // 변경한 목록을 브라우저에 저장할 수 있는지 확인합니다.
    movieAppState.favoriteTheaterIds = originalTheaterIds; // 저장에 실패하면 화면 데이터도 이전 값으로 되돌립니다.
    return; // 오류 안내가 표시되었으므로 삭제 작업을 종료합니다.
  } // 극장 목록 저장 결과 확인을 마칩니다.

  renderFavoriteTheaters(); // 변경된 선호 극장 태그를 다시 표시합니다.
  renderMainShowtimes(); // 변경된 극장에 맞춰 시간표를 갱신합니다.
  showAppMessage("선호 극장에서 극장을 삭제했어요."); // 삭제 결과를 사용자에게 알려줍니다.
} // 선호 극장 삭제 함수를 마칩니다.

// 선호 극장 태그와 삭제 버튼을 화면에 표시합니다.
function renderFavoriteTheaters() { // 저장된 극장 목록을 화면에 표시합니다.
  moviePageElements.favoriteList.replaceChildren(); // 이전 선호 극장 태그를 지웁니다.

  if (movieAppState.favoriteTheaterIds.length === 0) { // 아직 선호 극장을 등록하지 않았는지 확인합니다.
    moviePageElements.favoriteList.append(createTextElement("p", "section-description", "아직 저장한 극장이 없어요. 위에서 자주 가는 극장을 추가해 보세요.")); // 선호 극장을 추가하도록 안내합니다.
    return; // 표시할 극장 태그가 없으므로 함수를 마칩니다.
  } // 저장된 극장이 없는 경우 처리를 마칩니다.

  movieAppState.favoriteTheaterIds.forEach(function (theaterId) { // 저장한 극장을 하나씩 태그로 만듭니다.
    const theater = getTheaterById(theaterId); // 저장된 ID에 해당하는 극장 정보를 찾습니다.
    if (!theater) { // 데이터에서 지점이 사라졌는지 확인합니다.
      return; // 유효하지 않은 지점은 화면에 표시하지 않습니다.
    } // 극장 정보 확인을 마칩니다.

    const theaterTag = document.createElement("span"); // 극장 이름과 삭제 버튼을 담을 태그를 만듭니다.
    theaterTag.className = "favorite-chip"; // 선호 극장 태그 스타일을 적용합니다.
    theaterTag.append(createTextElement("span", "", theater.name)); // 극장 이름을 텍스트로 안전하게 표시합니다.
    const removeButton = createTextElement("button", "", "×"); // 극장 제거 버튼을 만듭니다.
    removeButton.type = "button"; // 폼 제출 대신 삭제에만 사용하는 버튼으로 지정합니다.
    removeButton.dataset.removeTheater = theater.id; // 어떤 지점을 제거할지 버튼에 저장합니다.
    removeButton.setAttribute("aria-label", theater.name + " 삭제"); // 보조 기술에 삭제 대상 이름을 알려줍니다.
    theaterTag.append(removeButton); // 삭제 버튼을 극장 태그에 추가합니다.
    moviePageElements.favoriteList.append(theaterTag); // 완성한 극장 태그를 화면에 추가합니다.
  }); // 선호 극장 태그 생성을 마칩니다.
} // 선호 극장 표시 함수를 마칩니다.

// 선택 날짜와 선호 극장을 기준으로 메인 시간표를 표시합니다.
function renderMainShowtimes() { // 홈페이지의 선호 극장 시간표를 갱신합니다.
  const selectedTheaters = getScheduleTheaters(); // 선호 지점 또는 기본 추천 지점을 가져옵니다.
  const selectedDate = movieAppState.selectedScheduleDate; // 메인 시간표에서 선택한 날짜를 가져옵니다.
  const highlightedMovies = movieAppState.activeMovies.slice(0, 4); // 현재 데이터 목록의 상위 네 편을 시간표에 표시합니다.
  moviePageElements.scheduleDate.value = selectedDate; // 날짜 입력창에 현재 선택한 날짜를 표시합니다.
  moviePageElements.showtimeGrid.replaceChildren(); // 이전 시간표를 초기화합니다.

  highlightedMovies.forEach(function (movie) { // 표시할 영화를 하나씩 시간표 카드로 만듭니다.
    moviePageElements.showtimeGrid.append(createMovieScheduleCard(movie, selectedTheaters, selectedDate)); // 영화와 극장별 상영 시간을 카드로 추가합니다.
  }); // 메인 시간표 영화 목록 생성을 마칩니다.
} // 메인 상영 시간 표시 함수를 마칩니다.

// 선호 극장이 있으면 해당 목록을 사용하고 없으면 기본 지점을 추천합니다.
function getScheduleTheaters() { // 시간표에 표시할 극장 목록을 돌려줍니다.
  const favoriteTheaters = movieAppState.favoriteTheaterIds.map(getTheaterById).filter(Boolean); // 저장한 선호 지점 ID를 극장 데이터로 바꿉니다.
  if (favoriteTheaters.length > 0) { // 사용자가 저장한 극장이 있는지 확인합니다.
    return favoriteTheaters; // 사용자의 선호 극장을 시간표 우선순위로 사용합니다.
  } // 기본 극장 선택 처리를 마칩니다.
  return theaterLocations.slice(0, 2); // 선호 극장이 없으면 둘러볼 수 있도록 두 지점을 보여줍니다.
} // 시간표 극장 선택 함수를 마칩니다.

// 영화 하나와 여러 극장의 상영 시간 정보를 카드로 만듭니다.
function createMovieScheduleCard(movie, theaters, dateString) { // 영화와 극장 정보를 시간표 카드로 구성합니다.
  const scheduleCard = document.createElement("article"); // 시간표 카드 컨테이너를 만듭니다.
  scheduleCard.className = "schedule-card"; // 시간표 카드 디자인을 적용합니다.
  const cardHeader = document.createElement("div"); // 영화 제목과 극장 수를 담을 영역을 만듭니다.
  cardHeader.className = "schedule-card-header"; // 카드 머리글 스타일을 적용합니다.
  cardHeader.append(createTextElement("h3", "schedule-movie-title", movie.title)); // 시간표 카드에 영화 제목을 표시합니다.
  cardHeader.append(createTextElement("span", "schedule-count", theaters.length + "개 극장")); // 시간표에 표시되는 극장 수를 안내합니다.
  scheduleCard.append(cardHeader); // 머리글을 시간표 카드에 추가합니다.

  theaters.forEach(function (theater) { // 각 극장에 대한 상영 시간을 표시합니다.
    const theaterRow = document.createElement("div"); // 극장 이름과 시간 버튼을 담을 행을 만듭니다.
    theaterRow.className = "schedule-theater"; // 극장 행 디자인을 적용합니다.
    theaterRow.append(createTextElement("span", "schedule-theater-name", theater.name)); // 극장 지점 이름을 표시합니다.
    const timeList = document.createElement("div"); // 상영 시간 버튼 목록을 만듭니다.
    timeList.className = "time-list"; // 시간 버튼 목록 스타일을 적용합니다.
    const showtimes = getMovieShowtimes(movie, theater, dateString); // 해당 날짜와 극장의 상영 시간을 가져옵니다.
    if (showtimes.length === 0) { // 해당 극장에 일정이 없는지 확인합니다.
      timeList.append(createTextElement("span", "no-showtimes", "상영 일정 없음")); // 일정이 없을 때 사용자에게 안내합니다.
    } else { // 표시할 시간이 있는 경우입니다.
      showtimes.slice(0, 3).forEach(function (time) { // 세 개까지의 상영 시간을 표시합니다.
        timeList.append(createShowtimeButton(time, movie.title, theater.name)); // 상영 시간 버튼을 목록에 추가합니다.
      }); // 영화별 시간 버튼 표시를 마칩니다.
    } // 상영 시간 유무에 따른 표시를 마칩니다.
    theaterRow.append(timeList); // 시간 버튼들을 극장 행에 넣습니다.
    scheduleCard.append(theaterRow); // 완성한 극장 행을 카드에 넣습니다.
  }); // 모든 극장의 시간표 생성을 마칩니다.

  return scheduleCard; // 완성한 영화 시간표 카드를 돌려줍니다.
} // 영화 시간표 카드 생성 함수를 마칩니다.

// 영화와 극장, 날짜에 따라 예시 상영 시간을 계산합니다.
function getMovieShowtimes(movie, theater, dateString) { // 데모 화면에 보여줄 극장별 상영 시간 목록을 만듭니다.
  const dayDifference = getDaysFromToday(dateString); // 오늘부터 선택 날짜까지 며칠인지 계산합니다.
  const theaterIndex = theaterLocations.findIndex(function (location) { return location.id === theater.id; }); // 극장마다 시간표를 다르게 만들기 위해 목록 순서를 확인합니다.
  const movieIndex = movieAppState.activeMovies.findIndex(function (catalogMovie) { return catalogMovie.id === movie.id; }); // 영화마다 상영 시간을 다르게 만들기 위해 순서를 확인합니다.
  const schedulePattern = (dayDifference + theaterIndex + movieIndex) % 7; // 영화와 극장, 날짜를 섞어 예시 시간표를 만듭니다.
  if (schedulePattern === 6) { // 일부 날짜와 극장 조합에 상영 일정이 없는지 확인합니다.
    return []; // 해당 지점에는 그날 일정이 없는 것으로 표시합니다.
  } // 상영 일정 없음 처리를 마칩니다.

  const minuteShift = ((dayDifference + theaterIndex) % 3) * 10; // 극장과 날짜에 따라 상영 시간을 조금씩 다르게 만듭니다.
  return movie.timeSlots.slice(0, schedulePattern % 2 === 0 ? 4 : 3).map(function (time) { // 영화별 예시 시간 중 세 개 또는 네 개를 선택합니다.
    return shiftTime(time, minuteShift); // 선택한 분만큼 시간을 이동해 상영 시간으로 표시합니다.
  }); // 예시 상영 시간 생성을 마칩니다.
} // 예시 상영 시간 계산을 마칩니다.

// 시간 버튼을 만들고 눌렀을 때 예매가 아닌 일정 확인임을 안내합니다.
function createShowtimeButton(time, movieTitle, theaterName) { // 영화와 극장 이름을 가진 시간 버튼을 만듭니다.
  const timeButton = createTextElement("button", "time-button", time); // 시간 글자가 표시된 버튼 요소를 만듭니다.
  timeButton.type = "button"; // 버튼이 폼 제출을 하지 않게 설정합니다.
  timeButton.dataset.showtime = time; // 클릭 이벤트에서 선택한 시간을 확인할 수 있게 합니다.
  timeButton.dataset.movieTitle = movieTitle; // 클릭 이벤트에서 영화 제목을 확인할 수 있게 합니다.
  timeButton.dataset.theaterName = theaterName; // 클릭 이벤트에서 극장 지점을 확인할 수 있게 합니다.
  timeButton.addEventListener("click", function () { // 시간표 버튼을 누르면 선택 상태를 표시합니다.
    selectShowtime(timeButton); // 시간 버튼을 선택 상태로 만들고 정보를 안내합니다.
  }); // 시간 버튼 클릭 동작을 마칩니다.
  return timeButton; // 완성한 상영 시간 버튼을 돌려줍니다.
} // 상영 시간 버튼 생성 함수를 마칩니다.

// 영화 포스터를 누르면 설명과 해당 영화의 극장별 시간표를 엽니다.
function openMovieDetails(movieId) { // 선택한 영화의 상세 정보를 보여줍니다.
  const movie = getMovieById(movieId); // 영화 ID로 상세 정보를 찾습니다.
  if (!movie) { // 요청한 영화가 카탈로그에 있는지 확인합니다.
    showAppMessage("영화 정보를 찾을 수 없어요. 영화 목록을 다시 확인해 주세요.", true); // 잘못된 영화 ID에 대해 안내합니다.
    return; // 상세 정보를 표시할 수 없으므로 함수를 마칩니다.
  } // 영화 정보 확인을 마칩니다.

  movieAppState.selectedMovieId = movie.id; // 상세 창에서 현재 선택한 영화 ID를 저장합니다.
  movieAppState.selectedDialogDate = getTodayDateString(); // 영화 상세를 열 때 날짜를 오늘로 초기화합니다.
  renderMovieDetails(); // 선택한 영화 상세 정보와 시간표를 구성합니다.
  if (!moviePageElements.movieDialog.open) { // 상세 창이 이미 열려 있는지 확인합니다.
    moviePageElements.movieDialog.showModal(); // 대화 상자를 화면 위에 표시합니다.
  } // 대화 상자 열기 처리를 마칩니다.
} // 영화 상세 정보 열기 함수를 마칩니다.

// 선택한 영화의 기본 정보와 상영 시간 목록을 모달에 표시합니다.
function renderMovieDetails() { // 선택한 영화 상세 창의 내용을 갱신합니다.
  const movie = getMovieById(movieAppState.selectedMovieId); // 저장한 영화 ID에 해당하는 정보를 가져옵니다.
  if (!movie) { // 선택 영화가 아직 없는지 확인합니다.
    return; // 상세 정보를 만들 수 없으면 함수를 마칩니다.
  } // 상세 영화 확인을 마칩니다.

  const detailContent = document.createElement("div"); // 상세 창 내용을 새로 구성할 컨테이너를 만듭니다.
  detailContent.className = "dialog-body"; // 상세 내용의 구조를 표시합니다.
  const detailHeader = document.createElement("div"); // 포스터와 영화 설명을 담는 머리글을 만듭니다.
  detailHeader.className = "dialog-movie-header"; // 상세 머리글 디자인을 적용합니다.
  const poster = createTextElement("div", "dialog-poster", movie.symbol); // 영화 상징이 포함된 포스터 그림을 만듭니다.
  poster.style.setProperty("--poster-background", movie.poster); // 상세 포스터에 해당 영화의 배경색을 적용합니다.
  poster.style.setProperty("--poster-glow", movie.glow); // 상세 포스터에 해당 영화의 빛 색을 적용합니다.
  poster.setAttribute("aria-hidden", "true"); // 장식용 포스터 기호가 제목과 중복되지 않게 합니다.
  const detailText = document.createElement("div"); // 영화 설명과 메타 정보를 담을 영역을 만듭니다.
  const movieDetailsMeta = movie.isLive ? getMovieGenreLabel(movie) + " · " + (movie.watchGrade || "관람 등급 정보 없음") : movie.isPublicData ? getMovieGenreLabel(movie) + " · 개봉일 " + movie.releaseDate : movie.genre + " · 전체관람가 · ★ " + movie.rating; // 공개 데이터와 실제 순위, 예시 정보의 차이를 상세 화면에서도 구분합니다.
  detailText.append(createTextElement("p", "dialog-movie-meta", movieDetailsMeta)); // 장르와 실제 등급, 개봉일 또는 예시 평점을 표시합니다.
  detailText.append(createTextElement("h2", "", movie.title)); // 상세 창 제목에 영화 이름을 표시합니다.
  detailText.lastElementChild.id = "dialog-movie-title"; // 대화 상자의 접근성 이름과 영화 제목을 연결합니다.
  detailText.append(createTextElement("p", "dialog-overview", movie.description)); // 영화 줄거리를 표시합니다.
  if (movie.sourceUrl) { // 공개 원본 항목 링크가 있는지 확인합니다.
    const sourceLink = createTextElement("a", "dialog-source-link", "Wikidata 원문 보기"); // 출처를 확인할 수 있는 링크를 만듭니다.
    sourceLink.href = movie.sourceUrl; // 선택한 영화의 공개 항목 주소를 연결합니다.
    sourceLink.target = "_blank"; // 원본 항목을 새 탭에서 엽니다.
    sourceLink.rel = "noreferrer"; // 새 탭에 현재 페이지 정보를 전달하지 않습니다.
    detailText.append(sourceLink); // 공개 데이터 출처를 상세 화면에 표시합니다.
  } // 공개 원본 링크 표시를 마칩니다.
  const movieFacts = document.createElement("div"); // 상영 시간과 관객 수 정보를 담을 영역을 만듭니다.
  movieFacts.className = "dialog-facts"; // 영화 정보의 배치 스타일을 적용합니다.
  if (movie.duration) { // 실제 또는 예시 러닝타임 정보가 있는지 확인합니다.
    movieFacts.append(createTextElement("span", "", "러닝타임 " + movie.duration + "분")); // 영화 재생 시간을 표시합니다.
  } // 러닝타임 표시를 마칩니다.
  const rankDescription = movie.isLive ? "박스오피스 " : movie.isPublicData ? "개봉일 추천 순서 " : "예시 순서 "; // 순위 숫자가 나타내는 기준을 구분합니다.
  movieFacts.append(createTextElement("span", "", rankDescription + getMovieRank(movie) + "위")); // 실제 순위와 추천 순서, 예시 번호를 정확히 표시합니다.
  if (movie.isLive) { // 실제 KOBIS 영화 정보인지 확인합니다.
    movieFacts.append(createTextElement("span", "", "일일 관객 " + formatAudienceCount(movie.audienceToday))); // KOBIS가 제공한 해당 일 관객 수를 표시합니다.
    movieFacts.append(createTextElement("span", "", "누적 관객 " + formatAudienceCount(movie.audienceTotal))); // KOBIS가 제공한 누적 관객 수를 표시합니다.
  } // 실제 관객 수 정보 표시를 마칩니다.
  detailText.append(movieFacts); // 평점과 상영 시간을 설명 영역에 추가합니다.
  detailHeader.append(poster, detailText); // 포스터와 영화 설명을 머리글에 배치합니다.
  detailContent.append(detailHeader); // 영화 머리글을 상세 내용에 추가합니다.
  detailContent.append(createMovieDetailSchedule(movie)); // 해당 영화의 날짜 선택과 극장별 시간표를 추가합니다.
  moviePageElements.dialogContent.replaceChildren(detailContent); // 이전 상세 내용 대신 새 영화 정보를 표시합니다.
} // 영화 상세 화면 표시 함수를 마칩니다.

// 영화 상세 창에서 선택한 날짜와 선호 극장의 시간표를 구성합니다.
function createMovieDetailSchedule(movie) { // 영화 하나의 상세 시간표 영역을 만듭니다.
  const scheduleSection = document.createElement("section"); // 상영 시간 정보의 영역을 만듭니다.
  scheduleSection.className = "dialog-schedule"; // 상세 시간표 스타일을 적용합니다.
  scheduleSection.setAttribute("aria-label", "극장별 상영 시간"); // 스크린 리더에 상영 시간 영역을 알립니다.
  const scheduleHeading = document.createElement("div"); // 상영 시간 제목과 날짜 선택을 담습니다.
  scheduleHeading.className = "dialog-schedule-heading"; // 제목과 날짜 입력을 양쪽에 배치합니다.
  scheduleHeading.append(createTextElement("h3", "", "극장별 상영 시간 예시")); // 데모 데이터인 시간표임을 제목에서 구분합니다.
  const dateInput = document.createElement("input"); // 상세 창의 날짜 입력을 만듭니다.
  dateInput.className = "dialog-date"; // 날짜 입력 스타일을 적용합니다.
  dateInput.id = "dialog-date"; // 날짜 변경 이벤트에서 입력 요소를 구별합니다.
  dateInput.type = "date"; // 달력 형식의 날짜 입력을 사용합니다.
  dateInput.min = getTodayDateString(); // 오늘 이전 날짜를 선택하지 못하게 합니다.
  dateInput.max = getMaximumDateString(); // 한 달 이후 날짜를 선택하지 못하게 합니다.
  dateInput.value = movieAppState.selectedDialogDate; // 현재 선택된 상세 날짜를 표시합니다.
  dateInput.setAttribute("aria-label", "상영 시간 확인 날짜"); // 날짜 입력 목적을 보조 기술에 알려줍니다.
  scheduleHeading.append(dateInput); // 날짜 입력을 상영 시간 제목 줄에 추가합니다.
  scheduleSection.append(scheduleHeading); // 제목과 날짜 입력 줄을 시간표 영역에 추가합니다.
  const theaterList = document.createElement("div"); // 극장별 상영 시간 행을 담을 목록을 만듭니다.
  theaterList.className = "dialog-theater-list"; // 극장 목록의 배치 스타일을 적용합니다.
  const theaters = getScheduleTheaters(); // 선호 극장 또는 추천 극장 목록을 가져옵니다.

  theaters.forEach(function (theater) { // 각 극장별로 해당 영화의 시간을 표시합니다.
    const theaterRow = document.createElement("div"); // 극장 이름과 시간을 담을 행을 만듭니다.
    theaterRow.className = "dialog-theater-row"; // 상세 극장 행 디자인을 적용합니다.
    theaterRow.append(createTextElement("span", "dialog-theater-name", theater.name + " · " + theater.area)); // 극장과 지역 이름을 표시합니다.
    const timeList = document.createElement("div"); // 극장 시간 버튼들을 담을 영역을 만듭니다.
    timeList.className = "time-list"; // 시간 버튼 목록 스타일을 적용합니다.
    const showtimes = getMovieShowtimes(movie, theater, movieAppState.selectedDialogDate); // 선택 날짜와 극장에 맞는 시간을 가져옵니다.
    if (showtimes.length === 0) { // 해당 날짜에 상영하는 시간이 없는지 확인합니다.
      timeList.append(createTextElement("span", "no-showtimes", "선택한 날짜에는 상영 일정이 없어요.")); // 일정이 없음을 사용자에게 안내합니다.
    } else { // 표시할 시간 목록이 있는 경우입니다.
      showtimes.forEach(function (time) { // 각 상영 시간을 버튼으로 만듭니다.
        timeList.append(createShowtimeButton(time, movie.title, theater.name)); // 시간 선택 버튼을 상영 시간 목록에 추가합니다.
      }); // 상세 시간 버튼 생성을 마칩니다.
    } // 상영 시간 유무 확인을 마칩니다.
    theaterRow.append(timeList); // 극장별 시간 목록을 극장 행에 추가합니다.
    theaterList.append(theaterRow); // 완성한 극장 행을 상세 목록에 추가합니다.
  }); // 모든 극장 시간표 표시를 마칩니다.

  scheduleSection.append(theaterList); // 극장별 행을 상영 시간 영역에 넣습니다.
  scheduleSection.append(createTextElement("p", "dialog-note", "KOBIS는 영화관 지점별 시간표를 제공하지 않아 아래 시간은 화면 시연용 예시입니다. 좌석 선택·예매·결제는 제공하지 않습니다.")); // 실제 영화 정보와 예시 시간표를 구분하고 예매 기능이 없음을 알립니다.
  return scheduleSection; // 완성한 상세 시간표 영역을 돌려줍니다.
} // 상세 상영 시간 구성 함수를 마칩니다.

// 사용자가 선택한 상영 시간을 다른 시간과 구분하고 안내합니다.
function selectShowtime(selectedButton) { // 시간 버튼 선택 상태를 바꾸고 내용을 알려줍니다.
  const siblingButtons = selectedButton.parentElement.querySelectorAll(".time-button"); // 같은 영화와 극장의 시간 버튼을 모두 찾습니다.
  siblingButtons.forEach(function (timeButton) { // 같은 목록의 버튼 선택 상태를 갱신합니다.
    const isSelected = timeButton === selectedButton; // 현재 버튼이 선택된 버튼인지 확인합니다.
    timeButton.classList.toggle("is-selected", isSelected); // 선택한 시간에 강조 스타일을 적용합니다.
    timeButton.setAttribute("aria-pressed", String(isSelected)); // 보조 기술에 시간 선택 상태를 알립니다.
  }); // 시간 버튼 상태 갱신을 마칩니다.

  const movieTitle = selectedButton.dataset.movieTitle; // 버튼에 저장한 영화 제목을 가져옵니다.
  const theaterName = selectedButton.dataset.theaterName; // 버튼에 저장한 극장 이름을 가져옵니다.
  const selectedTime = selectedButton.dataset.showtime; // 버튼에 저장한 상영 시간을 가져옵니다.
  showAppMessage(movieTitle + " · " + theaterName + " · " + selectedTime + "을 선택했어요. 예매는 극장 서비스에서 진행해 주세요."); // 선택 결과와 예매 방법을 안내합니다.
} // 상영 시간 선택 함수를 마칩니다.

// 영화 상세 창을 닫고 열려 있는 영화 선택 상태를 초기화합니다.
function closeMovieDetails() { // 상세 대화 상자를 닫습니다.
  if (moviePageElements.movieDialog.open) { // 대화 상자가 열려 있는지 확인합니다.
    moviePageElements.movieDialog.close(); // 브라우저 기본 대화 상자 기능으로 창을 닫습니다.
  } // 대화 상자 닫기 처리를 마칩니다.
  movieAppState.selectedMovieId = null; // 상세 창에서 선택한 영화 ID를 초기화합니다.
} // 영화 상세 창 닫기 함수를 마칩니다.

// 선택한 날짜를 기준으로 표시할 상영 시간 범위를 지정합니다.
function setDatePickerLimits() { // 메인 날짜 입력에 오늘과 한 달 뒤 범위를 설정합니다.
  moviePageElements.scheduleDate.min = getTodayDateString(); // 오늘 이전 날짜를 선택하지 못하게 합니다.
  moviePageElements.scheduleDate.max = getMaximumDateString(); // 너무 먼 날짜를 선택하지 못하게 합니다.
  moviePageElements.scheduleDate.value = movieAppState.selectedScheduleDate; // 기본 날짜로 오늘을 표시합니다.
} // 날짜 선택 범위 설정을 마칩니다.

// 현재 날짜를 YYYY-MM-DD 형식으로 반환합니다.
function getTodayDateString() { // 컴퓨터의 현지 날짜를 날짜 입력 형식으로 만듭니다.
  return formatDateForInput(new Date()); // 오늘 날짜를 입력창에 사용할 형식으로 바꿉니다.
} // 오늘 날짜 반환 함수를 마칩니다.

// 최신 공개가 완료된 전날의 박스오피스 날짜를 계산합니다.
function getPreviousDateString() { // 오늘보다 하루 앞선 날짜를 KOBIS 조회 기준으로 만듭니다.
  const previousDate = new Date(getTodayDateString() + "T12:00:00"); // 현지 정오 기준으로 오늘 날짜를 만듭니다.
  previousDate.setDate(previousDate.getDate() - 1); // 조회 날짜를 하루 전으로 이동합니다.
  return formatDateForInput(previousDate); // KOBIS API에 보낼 날짜 문자열을 반환합니다.
} // 전일 날짜 계산 함수를 마칩니다.

// 현재 날짜로부터 한 달 뒤의 날짜를 반환합니다.
function getMaximumDateString() { // 영화 시간표를 확인할 수 있는 마지막 날짜를 계산합니다.
  const maximumDate = new Date(); // 오늘 날짜를 기준으로 날짜 객체를 만듭니다.
  maximumDate.setDate(maximumDate.getDate() + 30); // 오늘부터 30일 뒤로 날짜를 이동합니다.
  return formatDateForInput(maximumDate); // 날짜 선택 입력에 사용할 형식으로 돌려줍니다.
} // 날짜 선택 최대 범위 계산을 마칩니다.

// 날짜 객체를 HTML 날짜 입력에 맞는 문자열로 바꿉니다.
function formatDateForInput(date) { // 날짜 입력에서 사용하는 YYYY-MM-DD 문자열을 만듭니다.
  const localYear = date.getFullYear(); // 사용자의 현지 연도를 가져옵니다.
  const localMonth = String(date.getMonth() + 1).padStart(2, "0"); // 월을 두 자리 문자열로 만듭니다.
  const localDay = String(date.getDate()).padStart(2, "0"); // 일을 두 자리 문자열로 만듭니다.
  return localYear + "-" + localMonth + "-" + localDay; // 날짜 입력 형식의 문자열을 돌려줍니다.
} // 날짜 문자열 변환 함수를 마칩니다.

// 선택 날짜가 오늘로부터 며칠 뒤인지 계산합니다.
function getDaysFromToday(dateString) { // 두 날짜의 차이를 일 단위로 계산합니다.
  const today = new Date(getTodayDateString() + "T12:00:00"); // 시간대 변경으로 날짜가 달라지지 않도록 오늘 정오를 사용합니다.
  const selectedDate = new Date(dateString + "T12:00:00"); // 선택한 날도 정오로 맞춰 날짜 객체를 만듭니다.
  return Math.max(0, Math.round((selectedDate - today) / 86400000)); // 날짜 차이를 계산하고 음수는 0으로 제한합니다.
} // 날짜 차이 계산 함수를 마칩니다.

// 상영 시간 문자열에서 분을 더해 새로운 시간으로 표시합니다.
function shiftTime(timeString, minutesToAdd) { // 시간표 변화를 보여주기 위해 입력한 시간에 분을 더합니다.
  const parts = timeString.split(":").map(Number); // 시와 분을 숫자로 나눕니다.
  const totalMinutes = (parts[0] * 60) + parts[1] + minutesToAdd; // 하루 기준 총 분을 계산합니다.
  const adjustedHour = Math.floor(totalMinutes / 60) % 24; // 24시간 표시법으로 시간을 계산합니다.
  const adjustedMinute = totalMinutes % 60; // 시간에 맞는 분을 계산합니다.
  return String(adjustedHour).padStart(2, "0") + ":" + String(adjustedMinute).padStart(2, "0"); // 두 자리 시각으로 돌려줍니다.
} // 상영 시간 계산 함수를 마칩니다.

// 극장 ID를 사용해 극장 정보를 가져옵니다.
function getTheaterById(theaterId) { // 극장 목록에서 해당 지점의 정보를 찾습니다.
  return theaterLocations.find(function (theater) { return theater.id === theaterId; }) || null; // 찾은 극장을 돌려주고 없으면 null을 반환합니다.
} // 극장 조회 함수를 마칩니다.

// 영화 ID를 사용해 영화 상세 정보를 가져옵니다.
function getMovieById(movieId) { // 영화 카탈로그에서 선택한 영화를 찾습니다.
  return movieAppState.activeMovies.find(function (movie) { return movie.id === movieId; }) || null; // 현재 표시 중인 목록에서 찾고 없으면 null을 반환합니다.
} // 영화 조회 함수를 마칩니다.

// 현재 영화의 순위와 장르 정보를 일관된 형식으로 반환합니다.
function getMovieRank(movie) { // 실제 순위가 있으면 사용하고 없으면 목록 순서를 사용합니다.
  return movie.rank || movieAppState.activeMovies.indexOf(movie) + 1; // KOBIS 순위 또는 예시 카탈로그 순위를 반환합니다.
} // 영화 순위 계산을 마칩니다.

// 영화의 장르를 카드에 표시할 수 있는 문자열로 만듭니다.
function getMovieGenreLabel(movie) { // 실제 장르 배열이나 예시 장르 하나를 읽기 쉽게 표시합니다.
  if (Array.isArray(movie.genres) && movie.genres.length > 0) { // 실제 상세 장르 목록이 있는지 확인합니다.
    return movie.genres.slice(0, 2).join(" · "); // 카드가 길어지지 않도록 최대 두 장르를 표시합니다.
  } // 장르 배열 표시를 마칩니다.
  return movie.genre || "장르 정보 없음"; // 장르 배열이 없으면 대표 장르를 표시합니다.
} // 영화 장르 표시 함수를 마칩니다.

// KOBIS에서 받은 장르를 포스터에 사용할 장식 문자로 바꿉니다.
function chooseGenreSymbol(genreNames) { // 실제 장르에 어울리는 기존 포스터 문자를 선택합니다.
  const genreText = genreNames.join(" "); // 여러 장르를 한 문자열로 묶습니다.
  if (genreText.includes("애니메이션")) { // 애니메이션 장르인지 확인합니다.
    return "✦"; // 애니메이션 영화에 별 장식을 사용합니다.
  } // 애니메이션 장르 처리를 마칩니다.
  if (genreText.includes("액션")) { // 액션 장르인지 확인합니다.
    return "⌁"; // 액션 영화에 움직임을 나타내는 문자를 사용합니다.
  } // 액션 장르 처리를 마칩니다.
  if (genreText.includes("SF")) { // SF 장르인지 확인합니다.
    return "◉"; // SF 영화에 우주를 연상시키는 문자를 사용합니다.
  } // SF 장르 처리를 마칩니다.
  if (genreText.includes("스릴러") || genreText.includes("범죄") || genreText.includes("미스터리")) { // 긴장감 있는 장르인지 확인합니다.
    return "◇"; // 미스터리 영화에 마름모 장식을 사용합니다.
  } // 긴장감 있는 장르 처리를 마칩니다.
  if (genreText.includes("코미디")) { // 코미디 장르인지 확인합니다.
    return "♨"; // 코미디 영화에 기존 장식 문자를 사용합니다.
  } // 코미디 장르 처리를 마칩니다.
  if (genreText.includes("드라마")) { // 드라마 장르인지 확인합니다.
    return "✉"; // 드라마 영화에 편지 문자를 사용합니다.
  } // 드라마 장르 처리를 마칩니다.
  return "✦"; // 장르를 찾지 못하면 기본 장식을 사용합니다.
} // 장르별 포스터 문자 선택을 마칩니다.

// KOBIS 관객 수 숫자를 쉼표가 있는 한국어 형식으로 바꿉니다.
function formatAudienceCount(audienceCount) { // 관객 수를 카드와 상세 화면용 문자열로 만듭니다.
  if (!Number.isFinite(audienceCount)) { // 관객 수가 없거나 숫자가 아닌지 확인합니다.
    return "정보 없음"; // 확인할 수 없는 관객 수를 명확히 표시합니다.
  } // 관객 수 유효성 확인을 마칩니다.
  return new Intl.NumberFormat("ko-KR").format(audienceCount) + "명"; // 천 단위 구분 기호를 넣어 돌려줍니다.
} // 관객 수 표시 형식 함수를 마칩니다.

// 브라우저에 저장해 둔 선호 극장 목록을 불러옵니다.
function loadSavedTheaterIds() { // localStorage에서 이전에 저장한 극장 ID를 읽습니다.
  try { // 브라우저 저장소 접근 오류와 잘못된 저장 내용을 처리합니다.
    const savedValue = localStorage.getItem("movieNowFavoriteTheaters"); // 앱 전용 저장 키로 극장 목록을 불러옵니다.
    if (!savedValue) { // 저장된 내용이 없는지 확인합니다.
      return []; // 처음 사용하는 경우 빈 목록으로 시작합니다.
    } // 저장된 목록 유무 확인을 마칩니다.

    const parsedTheaterIds = JSON.parse(savedValue); // 저장한 JSON 문자열을 자바스크립트 배열로 바꿉니다.
    if (!Array.isArray(parsedTheaterIds)) { // 저장 내용이 극장 ID 배열인지 확인합니다.
      throw new Error("저장된 극장 목록의 형식이 올바르지 않습니다."); // 잘못된 데이터는 오류로 처리합니다.
    } // 저장 데이터 형식 확인을 마칩니다.

    const existingIds = parsedTheaterIds.filter(function (theaterId) { // 현재도 존재하는 극장만 남깁니다.
      return typeof theaterId === "string" && theaterLocations.some(function (theater) { return theater.id === theaterId; }); // 유효한 문자열 ID만 선택합니다.
    }); // 선호 극장 ID 검증을 마칩니다.
    return Array.from(new Set(existingIds)).slice(0, 5); // 중복을 제거하고 다섯 곳까지만 반환합니다.
  } catch (error) { // 저장소에 접근할 수 없거나 데이터가 잘못된 경우를 처리합니다.
    window.setTimeout(function () { showAppMessage("저장된 극장을 불러오지 못했어요. 브라우저 저장 공간을 확인해 주세요.", true); }, 0); // 저장 오류를 앱 화면에 안내합니다.
    return []; // 사용할 수 없는 저장 목록 대신 빈 목록으로 시작합니다.
  } // 저장 목록 읽기 처리를 마칩니다.
} // 선호 극장 불러오기 함수를 마칩니다.

// 선호 극장 목록을 브라우저에 저장하고 실패하면 이유를 표시합니다.
function saveFavoriteTheaterIds() { // 현재 극장 목록을 다음 방문에도 유지합니다.
  try { // 브라우저 저장소에 쓸 수 없는 경우를 처리합니다.
    localStorage.setItem("movieNowFavoriteTheaters", JSON.stringify(movieAppState.favoriteTheaterIds)); // 극장 ID 목록을 JSON 문자열로 저장합니다.
    return true; // 저장 성공 여부를 호출한 기능에 알려줍니다.
  } catch (error) { // 저장 공간이 없거나 브라우저가 저장을 막는 경우를 처리합니다.
    showAppMessage("극장 정보를 저장하지 못했어요. 브라우저 저장 공간 설정을 확인해 주세요.", true); // 저장 실패 이유와 해결 방법을 표시합니다.
    return false; // 저장 실패를 호출한 기능에 돌려줍니다.
  } // 선호 극장 저장 처리를 마칩니다.
} // 선호 극장 저장 함수를 마칩니다.

// 사용자에게 작업 결과와 안내 문장을 표시합니다.
function showAppMessage(message, isError) { // 앱 상태 문구와 오류 스타일을 함께 갱신합니다.
  moviePageElements.appMessage.textContent = message; // 사용자에게 보여줄 문장을 지정합니다.
  moviePageElements.appMessage.classList.toggle("is-error", Boolean(isError)); // 오류인 경우에만 오류 강조 스타일을 적용합니다.
} // 상태 문구 표시 함수를 마칩니다.

// 실제 영화 정보 API의 진행 상태와 오류를 화면 상단에 표시합니다.
function showApiStatus(message, isError) { // API 상태 문구와 오류 스타일을 갱신합니다.
  moviePageElements.apiStatus.textContent = message; // API 상태 안내 문장을 화면에 표시합니다.
  moviePageElements.apiStatus.classList.toggle("is-error", Boolean(isError)); // 오류인 경우에만 API 오류 색상을 적용합니다.
} // API 상태 안내 함수를 마칩니다.

// 요소에 글자를 안전하게 넣어 화면용 HTML 요소를 만듭니다.
function createTextElement(tagName, className, text) { // 태그 종류와 스타일 이름, 글자를 사용해 요소를 만듭니다.
  const element = document.createElement(tagName); // 원하는 종류의 HTML 요소를 생성합니다.
  if (className) { // 스타일 이름이 전달되었는지 확인합니다.
    element.className = className; // 전달된 디자인 클래스를 요소에 적용합니다.
  } // 선택적 스타일 설정을 마칩니다.
  element.textContent = text; // 외부에서 받은 값이 HTML로 실행되지 않게 텍스트로 넣습니다.
  return element; // 다른 화면에 추가할 수 있도록 완성한 요소를 반환합니다.
} // 안전한 요소 생성 함수를 마칩니다.

// 화면에 영화와 극장 정보를 준비합니다.
initializeMovieApp(); // 페이지가 열리면 영화 목록과 시간표를 바로 표시합니다.
