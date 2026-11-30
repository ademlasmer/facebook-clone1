// ===========================
//  Facebook Clone — app.js
// ===========================

// --- Modal ---
const overlay   = document.getElementById('modalOverlay');
const openBtn   = document.getElementById('openModal');
const closeBtn  = document.getElementById('closeModal');
const textarea  = document.querySelector('.modal-textarea');

openBtn.addEventListener('click', () => {
  overlay.classList.add('open');
  setTimeout(() => textarea.focus(), 50);
});
closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
overlay.addEventListener('click', e => {
  if (e.target === overlay) overlay.classList.remove('open');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') overlay.classList.remove('open');
});

// --- Like buttons ---
document.querySelectorAll('[id^="likeBtn"]').forEach(btn => {
  btn.addEventListener('click', () => {
    const icon = btn.querySelector('i');
    const isLiked = btn.classList.toggle('liked');
    icon.classList.toggle('fa-regular', !isLiked);
    icon.classList.toggle('fa-solid',   isLiked);
    btn.style.color = isLiked ? '#1877f2' : '';

    // Update count in stats row
    const post  = btn.closest('.post');
    const stats = post.querySelector('.post-stats');
    const countSpan = stats.querySelectorAll('span')[1];
    let count = parseInt(countSpan.textContent.replace(/[^0-9]/g, ''), 10) || 0;
    countSpan.textContent = isLiked ? count + 1 : Math.max(0, count - 1);
  });
});

// --- Audio play toggle ---
const audioBtn = document.querySelector('.audio-play');
if (audioBtn) {
  let playing = false;
  audioBtn.addEventListener('click', () => {
    playing = !playing;
    audioBtn.innerHTML = playing
      ? '<i class="fa-solid fa-pause"></i>'
      : '<i class="fa-solid fa-play"></i>';
    document.querySelectorAll('.wave-bars span').forEach(s => {
      s.style.animationPlayState = playing ? 'running' : 'paused';
    });
  });
  // Start paused
  document.querySelectorAll('.wave-bars span').forEach(s => {
    s.style.animationPlayState = 'paused';
  });
}

// --- Show more sidebar ---
const showMoreBtn = document.getElementById('showMoreBtn');
if (showMoreBtn) {
  showMoreBtn.addEventListener('click', () => {
    const icon = showMoreBtn.querySelector('i');
    icon.classList.toggle('fa-chevron-down');
    icon.classList.toggle('fa-chevron-up');
    showMoreBtn.querySelector('span:last-child').textContent =
      icon.classList.contains('fa-chevron-up') ? 'Afficher moins' : 'Afficher plus';
  });
}

// --- Publish modal post ---
const publishBtn = document.querySelector('.modal-publish');
if (publishBtn) {
  publishBtn.addEventListener('click', () => {
    const text = textarea.value.trim();
    if (!text) return;
    addPost(text);
    overlay.classList.remove('open');
    textarea.value = '';
  });
}

function addPost(text) {
  const feed = document.querySelector('.feed');
  const createPost = feed.querySelector('.create-post');
  const article = document.createElement('article');
  article.className = 'post card';

  const now = new Date();
  const timeStr = `${now.getHours()}h${String(now.getMinutes()).padStart(2,'0')}`;

  article.innerHTML = `
    <div class="post-header">
      <img src="https://i.pravatar.cc/150?img=12" alt="Avatar" class="post-avatar" />
      <div class="post-meta">
        <span class="post-author">Scolaire</span>
        <span class="post-sub">Maintenant · <i class="fa-solid fa-earth-europe"></i></span>
      </div>
      <button class="post-menu"><i class="fa-solid fa-ellipsis"></i></button>
    </div>
    <p class="post-text">${escapeHtml(text)}</p>
    <div class="post-stats">
      <span class="reaction-icons"></span>
      <span>0</span>
      <span class="ml-auto">0 commentaires</span>
    </div>
    <hr />
    <div class="post-actions">
      <button class="post-action new-like-btn"><i class="fa-regular fa-thumbs-up"></i> J'aime</button>
      <button class="post-action"><i class="fa-regular fa-comment"></i> Commenter</button>
      <button class="post-action"><i class="fa-solid fa-share"></i> Partager</button>
    </div>
  `;

  // Insert after create-post
  createPost.after(article);
  attachLike(article.querySelector('.new-like-btn'));
  article.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function attachLike(btn) {
  btn.addEventListener('click', () => {
    const isLiked = btn.classList.toggle('liked');
    const icon = btn.querySelector('i');
    icon.classList.toggle('fa-regular', !isLiked);
    icon.classList.toggle('fa-solid', isLiked);
    btn.style.color = isLiked ? '#1877f2' : '';
    const stats = btn.closest('.post').querySelector('.post-stats');
    const countSpan = stats.querySelectorAll('span')[1];
    let count = parseInt(countSpan.textContent, 10) || 0;
    countSpan.textContent = isLiked ? count + 1 : Math.max(0, count - 1);
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '<br>');
}
