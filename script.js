if (!localStorage.getItem('salvaja_users')) {
  localStorage.setItem('salvaja_users', JSON.stringify([
    { nome: 'Prof. Carlos', email: 'carlos@ucsal.br', password: '123', tipo: 'organizador' },
    { nome: 'Bruno Souza', email: 'bruno@ucsal.br', password: '123', tipo: 'participante' }
  ]));
}
if (!localStorage.getItem('salvaja_events')) {
  localStorage.setItem('salvaja_events', JSON.stringify([
    { title: 'Tendências de Tecnologia 2026', date: '2026-05-14', creator: 'carlos@ucsal.br', participants: ['bruno@ucsal.br'], status: 'Finalizado' },
    { title: 'Marketing Digital para iniciantes', date: '2026-05-19', creator: 'paulo@tech.br', participants: [], status: 'Finalizado' },
    { title: 'Liderança e Gestão de Equipes', date: '2026-06-01', creator: 'elton@ucsal.br', participants: [], status: 'Agendado' }
  ]));
}

let sessionUser = JSON.parse(localStorage.getItem('salvaja_logged')) || null;
let selectedEventForQuiz = "";

function switchScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const activeScreen = document.getElementById(screenId);
  if(activeScreen) {
    activeScreen.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  }
}

function acessarRecurso(dashboardId, abaId) {
  if (!sessionUser) {
    alert("Para acessar este recurso na prática, você precisa fazer login ou criar uma conta gratuita!");
    switchScreen('login');
    return;
  }
  switchScreen(dashboardId);
  if (dashboardId === 'dashboard-organizer') {
    switchAbaOrg(abaId);
  } else if (dashboardId === 'dashboard-participant') {
    switchAbaPart(abaId);
  }
}

function uploadCertificateBackground(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const frame = document.getElementById('cert-preview-frame');
      frame.style.backgroundImage = `url('${e.target.result}')`;
      frame.style.backgroundSize = 'cover';
      frame.style.backgroundPosition = 'center';
      frame.style.border = 'none';
    }
    reader.readAsDataURL(file);
  }
}

function checkSession() {
  const navUnlogged = document.getElementById('nav-unlogged');
  const navLogged = document.getElementById('nav-logged');
  const userDisplay = document.getElementById('user-display-name');

  if (sessionUser) {
    navUnlogged.style.display = 'none';
    navLogged.style.display = 'flex';
    userDisplay.innerText = `Olá, ${sessionUser.nome}`;
    
    if (sessionUser.tipo === 'organizador') {
      switchScreen('dashboard-organizer');
      renderOrganizerData();
    } else {
      switchScreen('dashboard-participant');
      renderParticipantData();
    }
  } else {
    navUnlogged.style.display = 'flex';
    navLogged.style.display = 'none';
    switchScreen('landing');
  }
}

function handleRegister(e) {
  e.preventDefault();
  const nome = document.getElementById('reg-nome').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const tipo = document.getElementById('reg-tipo').value;

  let users = JSON.parse(localStorage.getItem('salvaja_users'));
  if (users.find(u => u.email === email)) {
    alert('Este e-mail corporativo já foi registrado!');
    return;
  }

  users.push({ nome, email, password, tipo });
  localStorage.setItem('salvaja_users', JSON.stringify(users));
  alert('Cadastro realizado com sucesso! Efetue login.');
  switchScreen('login');
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  let users = JSON.parse(localStorage.getItem('salvaja_users'));

  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    sessionUser = user;
    localStorage.setItem('salvaja_logged', JSON.stringify(user));
    checkSession();
  } else {
    alert('Credenciais operacionais não encontradas.');
  }
}

function logout() {
  sessionUser = null;
  localStorage.removeItem('salvaja_logged');
  checkSession();
}

function switchAbaOrg(abaId) {
  document.querySelectorAll('.aba-org').forEach(a => a.style.display = 'none');
  document.getElementById(abaId).style.display = 'block';
  
  // CORREÇÃO: Resgate seguro do evento para evitar ReferenceError em navegadores variados
  let e = typeof window.event !== 'undefined' ? window.event : null;
  if(e && e.currentTarget && e.currentTarget.tagName === 'LI') {
    e.currentTarget.parentNode.querySelectorAll('li').forEach(li => li.classList.remove('active'));
    e.currentTarget.classList.add('active');
  }
}

function toggleFormEvento() {
  const box = document.getElementById('box-novo-evento');
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
}

function salvarNovoEvento() {
  const title = document.getElementById('new-ev-title').value;
  const date = document.getElementById('new-ev-date').value;
  const emailsText = document.getElementById('new-ev-list').value;
  const emailsArray = emailsText.split('\n').map(em => em.trim()).filter(em => em.length > 0);

  if(!title || !date) { alert('Preencha os campos obrigatórios!'); return; }

  let events = JSON.parse(localStorage.getItem('salvaja_events'));
  events.push({ title, date, creator: sessionUser.email, participants: emailsArray, status: 'Agendado' });
  localStorage.setItem('salvaja_events', JSON.stringify(events));

  alert('Palestra salva com sucesso no barramento do sistema.');
  document.getElementById('new-ev-title').value = '';
  toggleFormEvento();
  renderOrganizerData();
}

function renderOrganizerData() {
  let events = JSON.parse(localStorage.getItem('salvaja_events'));
  document.getElementById('lbl-total-eventos').innerText = events.length;
  
  const tbody = document.getElementById('tbl-organizer-events');
  tbody.innerHTML = '';

  events.forEach(ev => {
    tbody.innerHTML += `
      <tr>
        <td><strong>${ev.title}</strong></td>
        <td>${ev.date}</td>
        <td>${ev.participants.length} alunos</td>
        <td><span class="status">${ev.status}</span></td>
      </tr>
    `;
  });
}

function updateCertPreview() {
  const txt = document.getElementById('cert-text-input').value;
  document.getElementById('cert-preview-text').innerText = txt
    .replace('{NOME}', '[Nome do Aluno Ouvinte]')
    .replace('{PALESTRA}', '[Título Automatizado]');
}

function openPaymentMock() { document.getElementById('payment-mock').style.display = 'block'; }
function confirmPaymentMock() {
  const m = document.getElementById('pay-method').value;
  alert(`Assinatura processada via ${m}. Módulo Premium Ativado!`);
  document.getElementById('payment-mock').style.display = 'none';
}

function switchAbaPart(abaId) {
  document.querySelectorAll('.aba-part').forEach(a => a.style.display = 'none');
  document.getElementById(abaId).style.display = 'block';

  // CORREÇÃO: Resgate seguro do evento
  let e = typeof window.event !== 'undefined' ? window.event : null;
  if(e && e.currentTarget && e.currentTarget.tagName === 'LI') {
    e.currentTarget.parentNode.querySelectorAll('li').forEach(li => li.classList.remove('active'));
    e.currentTarget.classList.add('active');
  }
}

function renderParticipantData() {
  let events = JSON.parse(localStorage.getItem('salvaja_events'));
  
  const tblAvail = document.getElementById('tbl-available-events');
  const tblAttended = document.getElementById('tbl-attended-events');
  
  tblAvail.innerHTML = '';
  tblAttended.innerHTML = '';

  events.forEach(ev => {
    if (ev.participants.includes(sessionUser.email)) {
      const storageKey = `quiz_done_${sessionUser.email}_${ev.title}`;
      const isDone = localStorage.getItem(storageKey);

      tblAttended.innerHTML += `
        <tr>
          <td>${ev.title}</td>
          <td><span class="status" style="background:rgba(34,197,94,0.1); color:#4ade80;">Presença Confirmada</span></td>
          <td>
            ${isDone 
              ? `<button class="btn btn-primary" style="padding:6px 12px; font-size:0.8rem;" onclick="alert('Baixando PDF Autenticado da Palestra: ${ev.title}')">⬇ Download PDF</button>` 
              : `<button class="btn btn-outline" style="padding:6px 12px; font-size:0.8rem; color:#60a5fa; border-color:#60a5fa;" onclick="abrirQuiz('${ev.title}')">Responder Questionário</button>`
            }
          </td>
        </tr>
      `;
    } else {
      tblAvail.innerHTML += `
        <tr>
          <td><strong>${ev.title}</strong></td>
          <td>${ev.creator}</td>
          <td>3 horas</td>
          <td><button class="btn btn-outline" style="padding:6px 12px; font-size:0.8rem;" onclick="inscreverEstudante('${ev.title}')">Inscrever-se</button></td>
        </tr>
      `;
    }
  });
}

function inscreverEstudante(title) {
  let events = JSON.parse(localStorage.getItem('salvaja_events'));
  let ev = events.find(e => e.title === title);
  if (ev) {
    ev.participants.push(sessionUser.email);
    localStorage.setItem('salvaja_events', JSON.stringify(events));
    alert('Inscrição confirmada na base de dados!');
    renderParticipantData();
  }
}

function abrirQuiz(title) {
  selectedEventForQuiz = title;
  const quizBox = document.getElementById('box-questionario-original');
  if(quizBox) {
    quizBox.style.display = 'block';
    quizBox.scrollIntoView({ behavior: 'smooth' });
  }
}

function submitQuestionnaire() {
  const q1 = document.getElementById('q1').value.trim();
  const q2 = document.getElementById('q2').value.trim();
  const q3 = document.getElementById('q3').value.trim();
  const q4 = document.getElementById('q4').value;

  if(!q1 || !q2 || !q3 || !q4) {
    alert('Responda todas as perguntas para liberar o certificado.');
    return;
  }

  if(q3.length < 20) {
    alert('Explique melhor o conteúdo da palestra para validar sua presença.');
    return;
  }

  alert('Presença validada com sucesso! Certificado liberado automaticamente.');
  
  localStorage.setItem(`quiz_done_${sessionUser.email}_${selectedEventForQuiz}`, 'true');
  document.getElementById('quizForm').reset();
  document.getElementById('box-questionario-original').style.display = 'none';
  renderParticipantData();
}

window.onload = () => {
  checkSession();

  const ctx = document.getElementById('eventChart');
  if(ctx && typeof Chart !== 'undefined') {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        datasets: [{
          label: 'Certificados Emitidos',
          data: [120, 350, 540, 760, 980, 1400],
          borderColor: '#60a5fa',
          backgroundColor: 'rgba(96,165,250,0.2)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        plugins: { legend: { labels: { color: '#fff' } } },
        scales: {
          y: { ticks: { color: '#8fa6c6' }, grid: { color: 'rgba(255,255,255,0.05)' } },
          x: { ticks: { color: '#8fa6c6' }, grid: { color: 'rgba(255,255,255,0.05)' } }
        }
      }
    });
  }

  const analytics = document.getElementById('analyticsChart');
  if(analytics && typeof Chart !== 'undefined') {
    new Chart(analytics, {
      type: 'bar',
      data: {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
        datasets: [{
          label: 'Participações',
          data: [120, 240, 390, 300, 450, 500],
          backgroundColor: '#2563eb',
          borderRadius: 12
        }]
      },
      options: {
        plugins: { legend: { labels: { color: '#fff' } } },
        scales: {
          y: { ticks: { color: '#8fa6c6' }, grid: { color: 'rgba(255,255,255,0.05)' } },
          x: { ticks: { color: '#8fa6c6' }, grid: { color: 'rgba(255,255,255,0.05)' } }
        }
      }
    });
  }
};