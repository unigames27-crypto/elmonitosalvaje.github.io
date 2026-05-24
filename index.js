// ============ INITIAL DATA ============
let mangas = [
  { id: 1, title: 'Solo Leveling', genre: 'Acción', type: 'MANHWA', badge: 'HOT', status: 'approved', url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=400&q=80' },
  { id: 2, title: 'One Piece', genre: 'Aventura', type: 'MANGA', badge: 'NEW', status: 'approved', url: '' },
  { id: 3, title: 'Demon Slayer', genre: 'Acción', type: 'MANGA', badge: 'PDF', status: 'approved', url: '' },
  { id: 4, title: 'Tower of God', genre: 'Fantasía', type: 'MANHWA', badge: '', status: 'pending', url: '' }
];

let users = [
  { id: 1, username: 'admin', role: 'ADMIN' },
  { id: 2, username: 'otaku99', role: 'USER' }
];

let currentUser = null;

// ============ APPS INIT ============
document.addEventListener('DOMContentLoaded', () => {
  renderMangas();
  updateStats();
  setupUploadZone();
});

// ============ AUTH / MODAL SYSTEM ============
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}
function switchTab(tab) {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const tabs = document.querySelectorAll('.tab-btn');
  
  if(tab === 'login') {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    tabs[0].classList.add('active');
    tabs[1].classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    tabs[0].classList.remove('active');
    tabs[1].classList.add('active');
  }
}

function handleAuth(event, type) {
  event.preventDefault();
  const form = event.target;
  const username = form.querySelectorAll('input')[0].value.trim();
  
  if(!username) return;

  if(type === 'login') {
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if(user) {
      currentUser = user;
      showToast(`¡Bienvenido, ${user.username}!`, 'success');
      closeModal('auth-modal');
      updateAuthUI();
    } else {
      showToast('Usuario no encontrado. Prueba con "admin" o "otaku99".', 'error');
    }
  } else {
    if(users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      showToast('El usuario ya existe.', 'error');
      return;
    }
    const newUser = { id: users.length + 1, username: username, role: 'USER' };
    users.push(newUser);
    currentUser = newUser;
    showToast('Registro completado.', 'success');
    closeModal('auth-modal');
    updateAuthUI();
  }
  form.reset();
}

function updateAuthUI() {
  const authBtn = document.getElementById('auth-btn');
  const adminLink = document.getElementById('admin-link');
  const adminPanel = document.getElementById('admin-panel');

  if(currentUser) {
    authBtn.textContent = `Salir (${currentUser.username})`;
    authBtn.setAttribute('onclick', 'logout()');
    if(currentUser.role === 'ADMIN') {
      adminLink.style.display = 'inline';
    }
  } else {
    authBtn.textContent = 'Iniciar Sesión';
    authBtn.setAttribute('onclick', "openModal('auth-modal')");
    adminLink.style.display = 'none';
    adminPanel.classList.remove('open');
  }
  renderMangas();
  renderAdmin();
}

function logout() {
  currentUser = null;
  showToast('Sesión cerrada.', 'info');
  updateAuthUI();
}

function toggleAdmin() {
  if(!currentUser || currentUser.role !== 'ADMIN') return;
  document.getElementById('admin-panel').classList.toggle('open');
}

// ============ MANGA RENDER & FILTERS ============
function renderMangas(data = null) {
  const grid = document.getElementById('manga-grid');
  grid.innerHTML = '';
  const list = data || mangas.filter(m => m.status === 'approved');

  if(list.length === 0) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:2rem;">No se encontraron títulos disponibles.</p>';
    return;
  }

  list.forEach(m => {
    const card = document.createElement('div');
    card.className = 'manga-card';
    card.setAttribute('onclick', `openReader(${m.id})`);
    
    let badgeHtml = '';
    if(m.badge) {
      const bClass = m.badge.toLowerCase() === 'new' ? 'badge-new' : m.badge.toLowerCase() === 'hot' ? 'badge-hot' : 'badge-pdf';
      badgeHtml = `<span class="manga-badge ${bClass}">${m.badge}</span>`;
    }

    let thumbHtml = m.url ? 
      `<img class="manga-thumb" src="${m.url}" alt="${m.title}" loading="lazy">` :
      `<div class="manga-thumb-placeholder">📖</div>`;

    card.innerHTML = `
      ${thumbHtml}
      <div class="manga-info">
        <div class="manga-title" title="${m.title}">${m.title}</div>
        <span class="manga-type">${m.type}</span>
        <div class="manga-genre">${m.genre}</div>
        ${badgeHtml}
      </div>
    `;
    grid.appendChild(card);
  });
}

function handleSearch() {
  const q = document.getElementById('search-input').value.toLowerCase();
  const g = document.getElementById('genre-filter').value;
  const t = document.getElementById('type-filter').value;

  const filtered = mangas.filter(m => {
    const matchQ = m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q);
    const matchG = !g || m.genre === g;
    const matchT = !t || m.type === t;
    return matchQ && matchG && matchT && m.status === 'approved';
  });
  renderMangas(filtered);
}

// ============ READER ============
function openReader(id){
  const m=mangas.find(x=>x.id===id);if(!m)return;
  document.getElementById('reader-title').textContent=m.title;
  const c=document.getElementById('reader-content');
  if(m.type==='PDF'&&m.url){
    c.innerHTML=`<iframe class="reader-pdf" src="${m.url}" title="${m.title}"></iframe>`;
  } else if(m.type==='PDF'&&!m.url){
    c.innerHTML=`<div style="text-align:center;padding:4rem;color:var(--muted)"><div style="font-size:5rem;margin-bottom:1rem">📄</div><p>Este es un manga de demo.<br>Sube el PDF real para leerlo aquí.</p></div>`;
  } else if(m.url){
    c.innerHTML=`<img class="reader-page" src="${m.url}" alt="${m.title}">`;
  } else {
    c.innerHTML=`<div style="text-align:center;padding:4rem;color:var(--muted)"><div style="font-size:5rem">🖼️</div><p>Imagen no disponible en demo</p></div>`;
  }
  document.getElementById('reader-modal').classList.add('open');
}
function closeReader(){document.getElementById('reader-modal').classList.remove('open')}

// ============ ADMIN MANAGEMENT ============
function renderAdmin() {
  updateStats();
  
  // Pending list
  const pList = document.getElementById('pending-list');
  pList.innerHTML = '';
  const pending = mangas.filter(m => m.status === 'pending');
  
  if(pending.length === 0) {
    pList.innerHTML = '<p style="color:var(--muted);font-size:0.9rem;">No hay publicaciones pendientes.</p>';
  } else {
    pending.forEach(m => {
      const div = document.createElement('div');
      div.className = 'pending-item';
      div.innerHTML = `
        <div class="pending-info">
          <div class="pending-name">${m.title}</div>
          <div class="pending-meta">${m.type} • ${m.genre}</div>
        </div>
        <div class="pending-actions">
          <button class="btn btn-gold btn-sm" onclick="approveManga(${m.id})">✓</button>
          <button class="btn btn-danger btn-sm" onclick="deleteManga(${m.id})">✕</button>
        </div>
      `;
      pList.appendChild(div);
    });
  }

  // Users list
  const uList = document.getElementById('users-list');
  uList.innerHTML = '';
  users.forEach(u => {
    const div = document.createElement('div');
    div.className = 'user-item';
    div.innerHTML = `
      <span style="font-weight:600;font-size:0.9rem">${u.username}</span>
      <span class="user-role role-${u.role.toLowerCase()}">${u.role}</span>
    `;
    uList.appendChild(div);
  });
}

function updateStats() {
  document.getElementById('stat-total').textContent = mangas.filter(m => m.status === 'approved').length;
  document.getElementById('stat-pending').textContent = mangas.filter(m => m.status === 'pending').length;
}

function approveManga(id) {
  const m = mangas.find(x => x.id === id);
  if(m) {
    m.status = 'approved';
    showToast(`"${m.title}" aprobado con éxito.`, 'success');
    renderMangas();
    renderAdmin();
  }
}

function deleteManga(id) {
  const idx = mangas.findIndex(x => x.id === id);
  if(idx !== -1) {
    const name = mangas[idx].title;
    mangas.splice(idx, 1);
    showToast(`"${name}" eliminado.`, 'info');
    renderMangas();
    renderAdmin();
  }
}

// ============ UPLOAD SYSTEM ============
function setupUploadZone() {
  const zone = document.getElementById('upload-zone');
  const input = document.getElementById('file-input');
  if(!zone || !input) return;

  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
    zone.style.borderColor = 'var(--accent)';
  });

  zone.addEventListener('dragleave', () => {
    zone.style.borderColor = 'var(--border)';
  });

  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.style.borderColor = 'var(--border)';
    if(e.dataTransfer.files.length) {
      input.files = e.dataTransfer.files;
      handleFileSelect();
    }
  });

  input.addEventListener('change', handleFileSelect);
}

function handleFileSelect() {
  const input = document.getElementById('file-input');
  if(!input.files.length) return;
  const file = input.files[0];
  
  document.getElementById('upload-filename').innerHTML = `Archivo seleccionado: <strong>${file.name}</strong>`;
  openModal('upload-modal');
}

function handleMangaSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const title = document.getElementById('manga-title-input').value.trim();
  const genre = document.getElementById('manga-genre-input').value;
  const type = document.getElementById('manga-type-input').value;

  if(!title) return;

  const fileInput = document.getElementById('file-input');
  let fileUrl = '';
  
  if(fileInput.files.length && fileInput.files[0].type === 'application/pdf') {
    fileUrl = URL.createObjectURL(fileInput.files[0]);
  }

  const newManga = {
    id: mangas.length + 1,
    title: title,
    genre: genre,
    type: type,
    badge: type === 'PDF' ? 'PDF' : 'NEW',
    status: currentUser && currentUser.role === 'ADMIN' ? 'approved' : 'pending',
    url: fileUrl
  };

  mangas.push(newManga);
  
  if(newManga.status === 'approved') {
    showToast('Publicación agregada directamente.', 'success');
  } else {
    showToast('Gracias. Tu publicación está en revisión por un administrador.', 'success');
  }

  closeModal('upload-modal');
  form.reset();
  document.getElementById('upload-filename').innerHTML = 'Drag & drop tu archivo (PDF/Manga) o <strong>Navega</strong>';
  fileInput.value = '';

  renderMangas();
  renderAdmin();
}

// ============ UTILS ============
function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `notification ${type} show`;
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}