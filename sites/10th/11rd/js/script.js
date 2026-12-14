// 날씨 정보를 화면에 표시할 HTML 요소들을 한곳에서 준비합니다.
const weatherElements = { // 화면 요소의 이름을 역할별로 관리합니다.
  searchForm: document.getElementById("search-form"), // 장소 검색 폼을 가져옵니다.
  searchInput: document.getElementById("place-input"), // 사용자가 장소를 입력하는 칸을 가져옵니다.
  searchButton: document.getElementById("search-button"), // 검색 중 상태를 표시할 버튼을 가져옵니다.
  locationButton: document.getElementById("location-button"), // 현재 위치를 다시 요청할 버튼을 가져옵니다.
  searchResults: document.getElementById("search-results"), // 검색된 장소 후보를 표시할 영역을 가져옵니다.
  statusMessage: document.getElementById("status-message"), // 위치 확인과 오류 안내를 표시할 영역을 가져옵니다.
  currentTitle: document.getElementById("current-title"), // 현재 날씨를 조회한 장소 이름을 표시합니다.
  updatedTime: document.getElementById("updated-time"), // 마지막으로 날씨를 조회한 시각을 표시합니다.
  currentIcon: document.getElementById("current-icon"), // 현재 날씨에 맞는 아이콘을 표시합니다.
  currentTemperature: document.getElementById("current-temperature"), // 현재 기온을 표시합니다.
  currentCondition: document.getElementById("current-condition"), // 현재 날씨를 쉬운 문장으로 표시합니다.
  feelsLike: document.getElementById("feels-like"), // 체감 온도를 표시합니다.
  humidity: document.getElementById("humidity"), // 현재 습도를 표시합니다.
  windSpeed: document.getElementById("wind-speed"), // 현재 바람 속도를 표시합니다.
  forecastList: document.getElementById("forecast-list") // 날짜별 예보 목록을 표시합니다.
}; // 화면 요소 목록을 준비합니다.

// 진행 중인 요청과 새 요청을 구분해 오래된 응답이 화면을 덮어쓰지 않게 합니다.
const weatherAppState = { // 여러 화면 동작에서 함께 사용할 상태를 관리합니다.
  placeSearchController: null, // 이전 장소 검색을 취소할 때 사용할 도구를 저장합니다.
  forecastController: null, // 이전 날씨 조회를 취소할 때 사용할 도구를 저장합니다.
  latestForecastRequest: 0 // 가장 최근 날씨 조회 번호를 저장합니다.
}; // 앱 상태 관리를 시작합니다.

// 날씨 정보를 제공하는 API 주소를 한곳에 모아 필요할 때 쉽게 변경할 수 있게 합니다.
const weatherApiSettings = { // 사용할 외부 서비스 주소를 관리합니다.
  geocodingUrl: "https://geocoding-api.open-meteo.com/v1/search", // 도시 이름을 좌표로 바꾸는 검색 API 주소입니다.
  forecastUrl: "https://api.open-meteo.com/v1/forecast" // 좌표로 날씨 예보를 가져오는 API 주소입니다.
}; // API 주소 설정을 마칩니다.

// 화면이 준비되면 버튼 동작을 연결하고 현재 위치 날씨를 확인합니다.
function initializeWeatherApp() { // 웹 앱을 처음 실행할 때 필요한 일을 모아 둡니다.
  weatherElements.searchForm.addEventListener("submit", searchForPlace); // 검색 폼을 제출하면 장소 검색을 시작합니다.
  weatherElements.locationButton.addEventListener("click", requestWeatherForCurrentLocation); // 현재 위치 버튼을 누르면 위치를 다시 확인합니다.
  requestWeatherForCurrentLocation(); // 페이지를 열자마자 현재 위치를 확인합니다.
} // 초기화 함수를 마칩니다.

// 현재 위치 권한을 요청하고 성공하면 해당 좌표의 날씨를 가져옵니다.
function requestWeatherForCurrentLocation() { // 기기의 현재 위치를 이용한 날씨 조회를 처리합니다.
  if (!navigator.geolocation) { // 브라우저가 위치 확인 기능을 지원하는지 확인합니다.
    showStatusMessage("이 브라우저에서는 위치를 확인할 수 없어요. 도시 이름을 검색해 주세요.", true); // 위치를 쓸 수 없으면 검색 방법을 안내합니다.
    return; // 위치 확인을 할 수 없으므로 함수를 마칩니다.
  } // 위치 기능 지원 여부 확인을 마칩니다.

  showStatusMessage("현재 위치를 확인하고 있어요. 권한을 허용하거나 도시 이름을 검색해 주세요."); // 브라우저 위치 권한 요청 전에 사용자가 할 일을 안내합니다.
  navigator.geolocation.getCurrentPosition( // 브라우저에 현재 위치 좌표를 요청합니다.
    function (position) { // 위치 요청이 성공하면 좌표를 전달받습니다.
      const currentCoordinates = position.coords; // 위도와 경도 정보를 간단한 이름으로 가져옵니다.
      loadWeatherForCoordinates(currentCoordinates.latitude, currentCoordinates.longitude, "내 현재 위치"); // 현재 위치의 날씨를 조회합니다.
    }, // 위치 요청 성공 처리를 마칩니다.
    function (error) { // 위치 요청이 거부되거나 실패하면 이유를 전달받습니다.
      showLocationError(error); // 위치 오류를 사용자가 이해하기 쉬운 안내로 표시합니다.
    }, // 위치 요청 오류 처리를 마칩니다.
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 } // 빠르고 효율적인 위치 확인을 위해 옵션을 지정합니다.
  ); // 브라우저 위치 확인 요청을 마칩니다.
} // 현재 위치 날씨 요청 함수를 마칩니다.

// 위치 확인 오류를 설명하고 장소 검색을 계속 사용할 수 있도록 안내합니다.
function showLocationError(error) { // 브라우저의 위치 오류를 한국어 메시지로 바꿉니다.
  if (error.code === error.PERMISSION_DENIED) { // 사용자가 위치 정보 제공을 거부했는지 확인합니다.
    showStatusMessage("위치 권한을 허용하지 않았어요. 검색창에서 도시를 찾아 날씨를 확인할 수 있어요.", true); // 권한 거부 시 검색 대안을 알려줍니다.
    return; // 오류 설명을 표시했으므로 함수를 마칩니다.
  } // 위치 권한 거부 처리를 마칩니다.

  if (error.code === error.POSITION_UNAVAILABLE) { // 기기가 위치를 확인하지 못했는지 확인합니다.
    showStatusMessage("현재 위치를 확인할 수 없어요. 도시 이름을 검색해 주세요.", true); // 위치 확인 실패 시 검색 대안을 알려줍니다.
    return; // 오류 설명을 표시했으므로 함수를 마칩니다.
  } // 위치 확인 불가 처리를 마칩니다.

  if (error.code === error.TIMEOUT) { // 위치 확인이 제한 시간 안에 끝나지 않았는지 확인합니다.
    showStatusMessage("위치 확인 시간이 오래 걸리고 있어요. 도시 이름을 검색하거나 다시 시도해 주세요.", true); // 시간이 오래 걸리면 재시도 방법을 알려줍니다.
    return; // 오류 설명을 표시했으므로 함수를 마칩니다.
  } // 위치 확인 시간 초과 처리를 마칩니다.

  showStatusMessage("위치를 확인하지 못했어요. 도시 이름을 검색해 주세요.", true); // 그 밖의 위치 오류에 대한 검색 대안을 안내합니다.
} // 위치 오류 안내 함수를 마칩니다.

// 입력한 도시 이름을 장소 검색 API에 보내 후보 목록을 보여줍니다.
async function searchForPlace(event) { // 검색 폼 제출과 장소 후보 조회를 처리합니다.
  event.preventDefault(); // 폼 제출로 페이지가 새로고침되지 않게 합니다.
  const placeName = weatherElements.searchInput.value.trim(); // 입력한 장소 이름의 앞뒤 공백을 제거합니다.

  if (!placeName) { // 검색할 이름이 비어 있는지 확인합니다.
    showStatusMessage("도시나 지역 이름을 먼저 입력해 주세요.", true); // 검색어가 없으면 올바른 사용 방법을 안내합니다.
    weatherElements.searchInput.focus(); // 사용자가 검색어를 바로 입력할 수 있도록 입력창을 선택합니다.
    return; // 검색어가 없으므로 요청을 보내지 않습니다.
  } // 빈 검색어 확인을 마칩니다.

  if (weatherAppState.placeSearchController) { // 이전에 시작한 장소 검색이 있는지 확인합니다.
    weatherAppState.placeSearchController.abort(); // 더 오래된 검색 요청을 취소합니다.
  } // 이전 검색 취소 처리를 마칩니다.

  const searchController = new AbortController(); // 이번 장소 검색을 필요할 때 취소할 도구를 만듭니다.
  weatherAppState.placeSearchController = searchController; // 검색 취소 도구를 앱 상태에 저장합니다.
  weatherElements.searchButton.disabled = true; // 검색 중에는 중복 요청을 막습니다.
  weatherElements.searchResults.replaceChildren(); // 이전 검색 결과를 지웁니다.
  showStatusMessage("장소를 찾고 있어요."); // 검색이 진행 중임을 사용자에게 알립니다.

  try { // 외부 장소 검색 요청에서 발생할 수 있는 오류를 처리합니다.
    const searchAddress = new URL(weatherApiSettings.geocodingUrl); // 장소 검색 API 주소를 안전하게 구성합니다.
    searchAddress.searchParams.set("name", placeName); // 사용자가 입력한 장소 이름을 검색어로 전달합니다.
    searchAddress.searchParams.set("count", "5"); // 선택할 수 있도록 최대 다섯 개의 검색 결과를 요청합니다.
    searchAddress.searchParams.set("language", "ko"); // 장소 이름과 나라 이름을 한국어로 요청합니다.
    searchAddress.searchParams.set("format", "json"); // 응답 형식을 JSON으로 요청합니다.

    const response = await fetch(searchAddress, { signal: searchController.signal }); // 장소 검색 API에 요청을 보내고 응답을 기다립니다.
    if (!response.ok) { // 서버가 정상 응답 코드를 반환했는지 확인합니다.
      throw new Error("장소 검색 서비스에 연결하지 못했어요. 잠시 후 다시 시도해 주세요."); // 정상 응답이 아니면 사용자가 이해할 수 있는 오류를 발생시킵니다.
    } // 장소 검색 응답 확인을 마칩니다.

    const searchData = await response.json(); // 응답 내용을 자바스크립트 객체로 읽습니다.
    if (weatherAppState.placeSearchController !== searchController) { // 더 새로운 검색이 시작되었는지 확인합니다.
      return; // 오래된 검색 결과가 새 결과를 덮어쓰지 않게 합니다.
    } // 오래된 검색 요청 확인을 마칩니다.

    const foundPlaces = Array.isArray(searchData.results) ? searchData.results : []; // 검색 결과가 배열인지 확인하고 올바른 목록을 준비합니다.
    if (foundPlaces.length === 0) { // 검색 결과가 하나도 없는지 확인합니다.
      showStatusMessage("장소를 찾지 못했어요. 다른 도시 이름으로 다시 검색해 주세요.", true); // 결과가 없을 때 다른 검색 방법을 안내합니다.
      return; // 장소 선택 화면을 만들 필요가 없어 함수를 마칩니다.
    } // 검색 결과가 없는 경우의 처리를 마칩니다.

    displayPlaceSearchResults(foundPlaces); // 검색 후보를 사용자가 선택할 수 있도록 표시합니다.
    showStatusMessage("원하는 장소를 선택하면 해당 지역의 날씨를 보여드려요."); // 이름이 같은 장소가 있을 수 있어 선택 방법을 안내합니다.
  } catch (error) { // 네트워크 오류와 검색 서비스 오류를 처리합니다.
    if (error.name === "AbortError") { // 새 검색이 시작되어 이전 검색이 취소되었는지 확인합니다.
      return; // 사용자가 계속 검색 중이므로 취소된 요청은 오류로 알리지 않습니다.
    } // 취소된 요청 처리를 마칩니다.
    showStatusMessage(error.message || "장소를 검색하지 못했어요. 인터넷 연결을 확인해 주세요.", true); // 문제가 생기면 원인을 알 수 있는 메시지를 표시합니다.
  } finally { // 검색이 끝나거나 실패했을 때 공통으로 실행합니다.
    if (weatherAppState.placeSearchController === searchController) { // 현재 검색 요청이 가장 최근 요청인지 확인합니다.
      weatherElements.searchButton.disabled = false; // 최신 검색이 끝나면 검색 버튼을 다시 사용할 수 있게 합니다.
    } // 검색 버튼 활성화 여부 확인을 마칩니다.
  } // 검색 요청 공통 마무리를 끝냅니다.
} // 장소 검색 함수를 마칩니다.

// 검색 결과 후보를 키보드와 터치로 선택할 수 있는 버튼으로 만듭니다.
function displayPlaceSearchResults(places) { // 장소 검색 결과를 화면에 표시합니다.
  weatherElements.searchResults.replaceChildren(); // 이전 결과를 제거하고 새 검색 후보를 준비합니다.

  places.forEach(function (place) { // 각 검색 결과를 하나씩 화면 요소로 만듭니다.
    const placeButton = document.createElement("button"); // 접근성이 있는 선택 버튼을 만듭니다.
    placeButton.type = "button"; // 폼 제출 대신 장소 선택에만 사용하는 버튼으로 지정합니다.
    placeButton.className = "place-option"; // 검색 결과 버튼에 스타일을 적용합니다.

    const placeName = document.createElement("span"); // 장소 이름을 안전하게 표시할 요소를 만듭니다.
    placeName.className = "place-name"; // 장소 이름에 강조 스타일을 적용합니다.
    placeName.textContent = place.name; // API의 장소 이름을 텍스트로 넣어 안전하게 표시합니다.

    const placeDetails = document.createElement("span"); // 국가와 지역 이름을 표시할 요소를 만듭니다.
    placeDetails.className = "place-country"; // 국가 및 지역 정보에 보조 스타일을 적용합니다.
    placeDetails.textContent = [place.admin1, place.country].filter(function (detail) { return Boolean(detail) && detail !== place.name; }).join(", "); // 중복된 장소 이름은 빼고 지역과 나라 이름을 표시합니다.

    placeButton.append(placeName, placeDetails); // 장소 이름과 지역 설명을 선택 버튼에 넣습니다.
    placeButton.addEventListener("click", function () { // 사용자가 후보를 선택했을 때 날씨를 불러옵니다.
      const displayName = [place.name, place.country].filter(Boolean).join(", "); // 날씨 카드에 표시할 장소 이름을 만듭니다.
      weatherElements.searchInput.value = displayName; // 선택한 장소를 검색 입력창에도 표시합니다.
      weatherElements.searchResults.replaceChildren(); // 선택을 마치면 장소 후보 목록을 숨깁니다.
      loadWeatherForCoordinates(place.latitude, place.longitude, displayName); // 선택한 장소의 좌표로 날씨를 조회합니다.
    }); // 장소 선택 버튼 동작을 연결합니다.

    weatherElements.searchResults.append(placeButton); // 완성한 장소 버튼을 검색 결과에 추가합니다.
  }); // 모든 장소 후보를 화면에 추가합니다.
} // 장소 검색 결과 표시 함수를 마칩니다.

// 위도와 경도로 현재 날씨와 오늘부터 5일간의 예보를 요청합니다.
async function loadWeatherForCoordinates(latitude, longitude, placeName) { // 좌표를 기준으로 날씨 API를 조회합니다.
  if (weatherAppState.forecastController) { // 이전에 시작한 날씨 조회가 있는지 확인합니다.
    weatherAppState.forecastController.abort(); // 이전 날씨 요청을 취소해 최신 장소를 우선합니다.
  } // 이전 날씨 요청 취소를 마칩니다.

  const forecastController = new AbortController(); // 이번 날씨 요청을 취소할 도구를 만듭니다.
  const requestNumber = weatherAppState.latestForecastRequest + 1; // 이번 날씨 조회의 순서를 고유하게 지정합니다.
  weatherAppState.forecastController = forecastController; // 요청 취소 도구를 앱 상태에 저장합니다.
  weatherAppState.latestForecastRequest = requestNumber; // 이 요청이 가장 최근 요청임을 기록합니다.
  weatherElements.currentTitle.textContent = placeName; // 조회 중에도 선택한 장소 이름을 먼저 보여줍니다.
  showStatusMessage(placeName + "의 날씨를 불러오고 있어요."); // 날씨 조회 진행 상태를 알려줍니다.

  try { // 날씨 서비스 연결과 응답 처리 중 발생하는 오류를 다룹니다.
    const forecastAddress = new URL(weatherApiSettings.forecastUrl); // 날씨 API 주소를 안전하게 구성합니다.
    forecastAddress.searchParams.set("latitude", String(latitude)); // 선택한 장소의 위도를 API에 전달합니다.
    forecastAddress.searchParams.set("longitude", String(longitude)); // 선택한 장소의 경도를 API에 전달합니다.
    forecastAddress.searchParams.set("current", "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m"); // 현재 기온과 습도, 체감 온도, 날씨 코드, 바람을 요청합니다.
    forecastAddress.searchParams.set("daily", "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max"); // 날짜별 날씨와 최고·최저 기온, 강수 확률을 요청합니다.
    forecastAddress.searchParams.set("forecast_days", "5"); // 오늘부터 5일간의 예보를 요청합니다.
    forecastAddress.searchParams.set("timezone", "auto"); // 선택한 장소의 시간대를 자동으로 사용합니다.
    forecastAddress.searchParams.set("temperature_unit", "celsius"); // 기온을 섭씨 단위로 요청합니다.
    forecastAddress.searchParams.set("wind_speed_unit", "kmh"); // 풍속을 시간당 킬로미터 단위로 요청합니다.

    const response = await fetch(forecastAddress, { signal: forecastController.signal }); // 날씨 API에 요청을 보내고 응답을 기다립니다.
    if (!response.ok) { // 날씨 서비스가 정상 응답을 반환했는지 확인합니다.
      throw new Error("날씨 정보를 가져오지 못했어요. 잠시 후 다시 시도해 주세요."); // 정상 응답이 아니면 알기 쉬운 오류를 발생시킵니다.
    } // 날씨 응답 확인을 마칩니다.

    const weatherData = await response.json(); // 응답 내용을 자바스크립트 객체로 읽습니다.
    if (weatherAppState.latestForecastRequest !== requestNumber) { // 더 최신 장소 조회가 시작되었는지 확인합니다.
      return; // 오래된 날씨 결과가 최신 날씨 화면을 덮어쓰지 않게 합니다.
    } // 최신 날씨 요청 확인을 마칩니다.

    if (!weatherData.current || !weatherData.daily) { // 현재 날씨와 일별 예보 데이터가 모두 있는지 확인합니다.
      throw new Error("날씨 정보가 아직 준비되지 않았어요. 다른 장소를 검색해 주세요."); // 필요한 데이터가 없을 때 이유를 알려줍니다.
    } // 날씨 데이터 모양 확인을 마칩니다.

    displayCurrentWeather(weatherData.current, placeName); // 현재 기온과 날씨 세부 정보를 화면에 표시합니다.
    displayFiveDayForecast(weatherData.daily); // 날짜별 예보 목록을 화면에 표시합니다.
    showStatusMessage(placeName + "의 최신 날씨 정보를 확인했어요."); // 날씨 조회가 성공했음을 알려줍니다.
  } catch (error) { // 네트워크 문제와 날씨 API 오류를 처리합니다.
    if (error.name === "AbortError") { // 다른 장소 조회를 위해 요청이 취소되었는지 확인합니다.
      return; // 취소된 요청은 오류로 알리지 않습니다.
    } // 취소된 날씨 요청 처리를 마칩니다.
    showStatusMessage(error.message || "날씨 정보를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.", true); // 날씨 정보를 가져오지 못하면 원인을 알려줍니다.
  } // 날씨 조회 오류 처리를 마칩니다.
} // 좌표별 날씨 조회 함수를 마칩니다.

// 현재 관측값과 간단한 날씨 설명을 카드에 표시합니다.
function displayCurrentWeather(currentWeather, placeName) { // 현재 날씨 화면의 값들을 갱신합니다.
  const currentCondition = describeWeather(currentWeather.weather_code, currentWeather.is_day); // 날씨 코드에 해당하는 쉬운 설명과 아이콘을 가져옵니다.
  const updateTime = currentWeather.time ? new Date(currentWeather.time) : new Date(); // API가 제공한 확인 시각을 사용하고 없으면 현재 시각을 사용합니다.

  weatherElements.currentTitle.textContent = placeName; // 날씨 카드에 장소 이름을 표시합니다.
  weatherElements.updatedTime.textContent = updateTime.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }) + " 기준"; // 현지 시간 기준으로 확인 시각을 표시합니다.
  weatherElements.currentIcon.textContent = currentCondition.icon; // 날씨 상태에 맞는 그림을 표시합니다.
  weatherElements.currentTemperature.textContent = formatTemperature(currentWeather.temperature_2m); // 현재 기온을 소수점 없이 표시합니다.
  weatherElements.currentCondition.textContent = currentCondition.description; // 현재 날씨를 한국어로 표시합니다.
  weatherElements.feelsLike.textContent = formatTemperature(currentWeather.apparent_temperature); // 체감 온도를 표시합니다.
  weatherElements.humidity.textContent = formatNumber(currentWeather.relative_humidity_2m); // 습도를 숫자로 표시합니다.
  weatherElements.windSpeed.textContent = formatNumber(currentWeather.wind_speed_10m); // 풍속을 숫자로 표시합니다.
} // 현재 날씨 표시 함수를 마칩니다.

// 5일간의 날짜별 날씨와 최고·최저 기온을 카드로 표시합니다.
function displayFiveDayForecast(dailyWeather) { // 일별 날씨 자료를 읽기 쉬운 카드로 바꿉니다.
  const dates = dailyWeather.time || []; // 예보 날짜 목록을 준비합니다.
  const weatherCodes = dailyWeather.weather_code || []; // 날씨 상태 코드 목록을 준비합니다.
  const maximumTemperatures = dailyWeather.temperature_2m_max || []; // 최고 기온 목록을 준비합니다.
  const minimumTemperatures = dailyWeather.temperature_2m_min || []; // 최저 기온 목록을 준비합니다.
  const precipitationChances = dailyWeather.precipitation_probability_max || []; // 하루 중 가장 높은 강수 확률 목록을 준비합니다.
  const forecastCards = dates.map(function (date, index) { // 예보 날짜마다 하나의 카드 요소를 만듭니다.
    const forecastDate = new Date(date + "T12:00:00"); // 날짜가 시간대에 따라 전날로 바뀌지 않도록 정오 기준으로 만듭니다.
    const forecastCondition = describeWeather(weatherCodes[index], true); // 각 날짜의 날씨 코드로 설명과 아이콘을 가져옵니다.
    const weekday = index === 0 ? "오늘" : forecastDate.toLocaleDateString("ko-KR", { weekday: "short" }); // 첫 날짜는 오늘로 표시하고 나머지는 요일로 표시합니다.
    const monthAndDay = forecastDate.toLocaleDateString("ko-KR", { month: "numeric", day: "numeric" }); // 날짜를 월과 일로 표시합니다.
    const rainText = Number.isFinite(precipitationChances[index]) ? "강수 " + precipitationChances[index] + "%" : "예보"; // 강수 확률이 있으면 숫자로 표시합니다.
    const forecastCard = document.createElement("article"); // 날짜별 예보를 담을 카드를 만듭니다.
    forecastCard.className = "forecast-day"; // 날짜별 카드에 디자인을 적용합니다.
    forecastCard.setAttribute("aria-label", weekday + " " + monthAndDay + " 날씨"); // 보조 기술에서 날짜별 카드 목적을 알 수 있게 합니다.
    forecastCard.append(createTextElement("span", "forecast-weekday", weekday)); // 카드에 요일 이름을 표시합니다.
    forecastCard.append(createTextElement("span", "forecast-date", monthAndDay)); // 카드에 날짜를 표시합니다.
    const forecastIcon = createTextElement("span", "weather-icon forecast-icon", forecastCondition.icon); // 날씨 아이콘 요소를 만듭니다.
    forecastIcon.setAttribute("aria-hidden", "true"); // 장식용 날씨 아이콘은 스크린 리더가 반복해서 읽지 않게 합니다.
    forecastCard.append(forecastIcon); // 카드에 날씨 아이콘을 추가합니다.
    forecastCard.append(createTextElement("span", "forecast-condition", forecastCondition.description)); // 날씨 상태를 짧은 문장으로 표시합니다.
    const temperatureRow = document.createElement("span"); // 최고 기온과 최저 기온을 담을 행을 만듭니다.
    temperatureRow.className = "forecast-temperatures"; // 기온 행의 배치 스타일을 적용합니다.
    temperatureRow.append(createTextElement("strong", "forecast-high", formatTemperature(maximumTemperatures[index]) + "°")); // 그날의 최고 기온을 표시합니다.
    temperatureRow.append(createTextElement("span", "forecast-low", formatTemperature(minimumTemperatures[index]) + "°")); // 그날의 최저 기온을 표시합니다.
    forecastCard.append(temperatureRow); // 최고 기온과 최저 기온 행을 카드에 추가합니다.
    forecastCard.append(createTextElement("span", "forecast-rain", rainText)); // 그날의 강수 확률을 표시합니다.
    return forecastCard; // 완성한 날짜별 예보 카드를 반환합니다.
  }); // 모든 날짜의 예보 카드를 준비합니다.

  if (forecastCards.length === 0) { // API가 날짜별 예보를 반환했는지 확인합니다.
    weatherElements.forecastList.textContent = "표시할 예보가 없어요. 잠시 후 다시 시도해 주세요."; // 예보가 비어 있으면 화면에 직접 안내합니다.
    return; // 예보 목록을 만들 필요가 없어 함수를 마칩니다.
  } // 예보 목록 확인을 마칩니다.

  weatherElements.forecastList.replaceChildren.apply(weatherElements.forecastList, forecastCards); // 날짜별 예보 카드를 안전하게 한 번에 화면에 표시합니다.
} // 5일 예보 표시 함수를 마칩니다.

// 글자 내용을 안전하게 넣을 수 있는 HTML 요소를 만듭니다.
function createTextElement(elementType, className, text) { // 요소 종류와 글자, 디자인 이름을 받아 화면 요소를 만듭니다.
  const element = document.createElement(elementType); // 지정한 종류의 HTML 요소를 만듭니다.
  element.className = className; // 요소에 화면 디자인 이름을 설정합니다.
  element.textContent = text; // 외부에서 받은 값이 HTML로 실행되지 않도록 글자만 넣습니다.
  return element; // 다른 화면 요소 안에 넣을 수 있도록 완성한 요소를 돌려줍니다.
} // 안전한 글자 요소 생성 함수를 마칩니다.

// 날씨 API의 표준 코드(WMO)를 초보자도 이해할 수 있는 아이콘과 설명으로 바꿉니다.
function describeWeather(weatherCode, isDaytime) { // 날씨 코드와 낮·밤 여부를 설명으로 변환합니다.
  if (weatherCode === 0) { // 하늘이 맑은 코드인지 확인합니다.
    return { icon: isDaytime ? "☀️" : "🌙", description: "맑음" }; // 낮과 밤에 맞는 맑은 날씨를 반환합니다.
  } // 맑은 날씨 코드 처리를 마칩니다.
  if (weatherCode === 1 || weatherCode === 2) { // 구름이 조금 있거나 부분적으로 흐린 코드인지 확인합니다.
    return { icon: isDaytime ? "🌤️" : "☁️", description: "구름 조금" }; // 구름이 조금 있는 날씨를 반환합니다.
  } // 구름이 조금 있는 날씨 코드 처리를 마칩니다.
  if (weatherCode === 3) { // 하늘이 흐린 코드인지 확인합니다.
    return { icon: "☁️", description: "흐림" }; // 흐린 날씨를 반환합니다.
  } // 흐린 날씨 코드 처리를 마칩니다.
  if (weatherCode === 45 || weatherCode === 48) { // 안개 코드인지 확인합니다.
    return { icon: "🌫️", description: "안개" }; // 안개 날씨를 반환합니다.
  } // 안개 코드 처리를 마칩니다.
  if ([51, 53, 55, 56, 57].includes(weatherCode)) { // 약한 이슬비 코드인지 확인합니다.
    return { icon: "🌦️", description: "이슬비" }; // 이슬비 날씨를 반환합니다.
  } // 이슬비 코드 처리를 마칩니다.
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)) { // 비 또는 소나기 코드인지 확인합니다.
    return { icon: "🌧️", description: "비" }; // 비 오는 날씨를 반환합니다.
  } // 비 코드 처리를 마칩니다.
  if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) { // 눈 또는 눈보라 코드인지 확인합니다.
    return { icon: "❄️", description: "눈" }; // 눈 오는 날씨를 반환합니다.
  } // 눈 코드 처리를 마칩니다.
  if ([95, 96, 99].includes(weatherCode)) { // 천둥번개 코드인지 확인합니다.
    return { icon: "⛈️", description: "천둥번개" }; // 천둥번개 날씨를 반환합니다.
  } // 천둥번개 코드 처리를 마칩니다.
  return { icon: "🌡️", description: "날씨 정보" }; // 새로 추가된 코드에도 화면이 멈추지 않도록 기본 설명을 반환합니다.
} // 날씨 코드 설명 함수를 마칩니다.

// 날씨 숫자를 소수점 없이 보여주고 데이터가 없으면 안전한 대체 문자를 돌려줍니다.
function formatTemperature(temperature) { // 온도 값을 화면에 표시할 문자열로 바꿉니다.
  return Number.isFinite(temperature) ? String(Math.round(temperature)) : "--"; // 유효한 온도는 반올림하고 없으면 대시로 표시합니다.
} // 기온 표시 형식 함수를 마칩니다.

// 습도와 바람 같은 숫자 값을 읽기 쉬운 정수로 표시합니다.
function formatNumber(value) { // 일반적인 숫자 값을 화면에 표시할 문자열로 바꿉니다.
  return Number.isFinite(value) ? String(Math.round(value)) : "--"; // 유효한 숫자는 반올림하고 없으면 대시로 표시합니다.
} // 숫자 표시 형식 함수를 마칩니다.

// 안내 문구를 표시하고 오류 상태일 때 색상도 함께 바꿉니다.
function showStatusMessage(message, isError) { // 상태 메시지의 내용과 종류를 화면에 반영합니다.
  weatherElements.statusMessage.textContent = message; // 사용자에게 전달할 안내 문장을 설정합니다.
  weatherElements.statusMessage.classList.toggle("is-error", Boolean(isError)); // 오류인 경우에만 오류 강조 스타일을 적용합니다.
} // 안내 문구 표시 함수를 마칩니다.

// 화면 문서가 읽힌 뒤 날씨 앱을 실행합니다.
initializeWeatherApp(); // 사용자에게 현재 위치 날씨 또는 검색창을 바로 제공합니다.
