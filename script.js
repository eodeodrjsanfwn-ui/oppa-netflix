const API_BASE = 'https://api.themoviedb.org/3';
const API_KEY = '284f3138a2e9dbc504a9716841749b48';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const POSTER_PLACEHOLDER = 'https://via.placeholder.com/500x750/1a1a1a/666?text=No+Poster';

const carouselNow = document.getElementById('carousel-now');
const carouselTop10Row1 = document.getElementById('carousel-top10-row1');
const carouselTop10Row2 = document.getElementById('carousel-top10-row2');
const loadingEl = document.getElementById('loading');

function getPosterUrl(path) {
  if (!path) return POSTER_PLACEHOLDER;
  return `${IMAGE_BASE}${path}`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * @param {Object} movie - TMDB movie object
 * @param {{ showNewBadge?: boolean, showTop10Badge?: boolean, rank?: number }} opts
 */
function createMovieCard(movie, opts = {}) {
  const { showNewBadge = false, showTop10Badge = false, rank = null } = opts;
  const card = document.createElement('article');
  card.className = 'movie-card';
  const badges = [];
  if (showNewBadge) badges.push('<span class="badge badge--new">최신 등록</span>');
  if (showTop10Badge) badges.push('<span class="badge badge--top10">TOP 10</span>');
  const posterBlock = `
    ${badges.join('')}
    <img
      class="movie-poster"
      src="${getPosterUrl(movie.poster_path)}"
      alt="${escapeHtml(movie.title)} 포스터"
      loading="lazy"
    />
  `;
  const titleBlock = `
    <div class="movie-title-wrap">
      <h3 class="movie-title">${escapeHtml(movie.title)}</h3>
    </div>
  `;
  if (rank != null) {
    card.innerHTML = `
      <div class="rank-number-wrap">
        <span class="rank-number" aria-hidden="true">${rank}</span>
      </div>
      <div class="movie-poster-content">
        <div class="movie-poster-wrap">${posterBlock}</div>
        ${titleBlock}
      </div>
    `;
  } else {
    card.innerHTML = `
      <div class="movie-poster-wrap">${posterBlock}</div>
      ${titleBlock}
    `;
  }
  return card;
}

function showError(message) {
  loadingEl.classList.add('hidden');
  const err = document.createElement('p');
  err.className = 'error-message';
  err.textContent = message;
  carouselNow.appendChild(err);
}

async function loadNowPlaying() {
  const url = `${API_BASE}/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1&region=KR`;
  try {
    const res = await fetch(url);
    const data = await res.json();

    // TMDB 에러 응답 처리 (status_code가 있으면 에러)
    if (data.status_code) {
      throw new Error(data.status_message || `API 오류: ${data.status_code}`);
    }
    if (!res.ok) throw new Error(`API 오류: ${res.status}`);

    const movies = data.results || [];
    loadingEl.classList.add('hidden');
    if (movies.length === 0) {
      showError('현재 상영 중인 영화가 없습니다.');
      return;
    }
    // 첫 번째 캐러셀: 전체 목록 (최신 등록 배지 제거)
    movies.forEach((movie, i) => {
      const showTop10 = i % 3 === 0 && i < 9;
      carouselNow.appendChild(
        createMovieCard(movie, { showNewBadge: false, showTop10Badge: showTop10 })
      );
    });
    // TOP 10: 1~5위 한 줄, 6~10위 한 줄 (최신 등록 배지 제거)
    const top10 = movies.slice(0, 10);
    top10.slice(0, 5).forEach((movie, i) => {
      carouselTop10Row1.appendChild(
        createMovieCard(movie, { showNewBadge: false, rank: i + 1 })
      );
    });
    top10.slice(5, 10).forEach((movie, i) => {
      carouselTop10Row2.appendChild(
        createMovieCard(movie, { showNewBadge: false, rank: i + 6 })
      );
    });
  } catch (e) {
    loadingEl.classList.add('hidden');
    const msg = e.message || '';
    const hint = msg.includes('Failed to fetch') || msg.includes('NetworkError')
      ? ' (로컬 서버에서 실행해 보세요: 터미널에서 "npx serve ." 입력 후 http://localhost:3000 접속)'
      : '';
    showError('영화 목록을 불러오지 못했습니다. ' + msg + hint);
  }
}

loadNowPlaying();
