(() => {
  const auth = document.querySelector('#auth-screen');
  const portal = document.querySelector('#portal');
  const content = document.querySelector('#portal-content');
  const title = document.querySelector('#portal-title');
  const crumb = document.querySelector('#crumb');
  const nav = [...document.querySelectorAll('.nav-item')];
  const appointments = [
    { day: '18', month: 'NOV', kind: 'Follow-up visit', clinic: 'Nanyang Medical Centre', status: 'Confirmed' },
    { day: '02', month: 'DEC', kind: 'General consultation', clinic: 'Nanyang Medical Centre', status: 'Requested' }
  ];
  let activeView = 'home';
  let confirmation = '';

  document.querySelector('#today-label').textContent = new Intl.DateTimeFormat('en-SG', { dateStyle: 'medium' }).format(new Date());

  function enterPortal() {
    auth.hidden = true;
    portal.hidden = false;
    render();
    document.querySelector('#portal').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function appointmentRow(item) {
    return `<article class="appointment-row"><span class="date-block"><b>${item.day}</b><small>${item.month}</small></span><span class="visit-info"><b>${item.kind}</b><small>${item.clinic}</small></span><span class="status ${item.status === 'Requested' ? 'requested' : ''}">${item.status}</span></article>`;
  }

  function appointmentList(limit = Infinity) {
    const rows = appointments.slice(0, limit).map(appointmentRow).join('');
    return rows || '<div class="empty-state">No sample appointments yet. Choose “Request appointment” to add one.</div>';
  }

  function homeView() {
    return `<div class="welcome-line"><div><h3>Your care at a glance</h3><p>Here is the latest activity in your sample portal.</p></div><button class="text-action" data-go="appointments">+ Request appointment</button></div><div class="content-grid"><section class="portal-card"><div class="card-top"><h3>Upcoming appointments</h3><button class="text-action" data-go="appointments">View all →</button></div><div class="appointments-list">${appointmentList(2)}</div></section><section class="portal-card soft stat-card"><span class="stat-icon" aria-hidden="true">▦</span><small>Appointments</small><strong>${appointments.length}</strong></section><section class="portal-card"><div class="card-top"><h3>Vaccination records</h3><button class="text-action" data-go="records">View records →</button></div><div class="records-mini"><div class="record-line"><span class="record-check">✓</span><span><b>Influenza vaccination</b><small>12 Apr 2026 · Example record</small></span></div><div class="record-line"><span class="record-check">✓</span><span><b>COVID-19 vaccination</b><small>03 Oct 2025 · Example record</small></span></div></div></section><section class="portal-card soft"><div class="card-top"><h3>Demo account</h3></div><p class="small-muted">You are exploring the patient view with fictional records. Use the menu to try each screen.</p></section></div>`;
  }

  function appointmentView() {
    return `${confirmation ? `<p class="success-box" role="status">${confirmation}</p>` : ''}<div class="welcome-line"><div><h3>Appointment requests</h3><p>Review upcoming visits or make a sample request.</p></div></div><div class="content-grid"><section class="portal-card"><div class="card-top"><h3>Upcoming</h3><span class="small-muted">${appointments.length} sample ${appointments.length === 1 ? 'visit' : 'visits'}</span></div><div class="appointments-list">${appointmentList()}</div></section><form class="form-panel" id="appointment-form"><h3>Request an appointment</h3><p>Choose a visit type and preferred date to try the booking flow.</p><div class="form-grid"><div class="form-field"><label for="visit-kind">Visit type</label><select id="visit-kind" name="kind"><option>General consultation</option><option>Follow-up visit</option><option>Vaccination enquiry</option></select></div><div class="form-field"><label for="visit-date">Preferred date</label><input id="visit-date" type="date" name="date" required /></div><div class="form-field full"><label for="clinic">Clinic</label><select id="clinic" name="clinic"><option>Nanyang Medical Centre</option><option>North Campus Clinic</option></select></div></div><button class="form-submit" type="submit">Add sample request <span aria-hidden="true">→</span></button><p class="form-hint">The request only appears in this browser session. It is not sent to a clinic.</p></form></div>`;
  }

  function recordsView() {
    return `<div class="welcome-line"><div><h3>Vaccination records</h3><p>A read-only view of the sample health records.</p></div></div><div class="records-grid"><article class="record-card"><span class="record-check">✓</span><span><b>Influenza vaccination</b><small>12 Apr 2026 · Clinic A · Example</small></span></article><article class="record-card"><span class="record-check">✓</span><span><b>COVID-19 vaccination</b><small>03 Oct 2025 · Clinic B · Example</small></span></article></div><p class="small-muted">These are fictional sample entries and do not represent a real patient or medical advice.</p>`;
  }

  function render() {
    nav.forEach(button => button.classList.toggle('selected', button.dataset.view === activeView));
    crumb.textContent = activeView.toUpperCase();
    title.textContent = activeView === 'home' ? 'Good morning, Demo Patient' : activeView === 'appointments' ? 'Appointments' : 'Vaccination records';
    content.innerHTML = activeView === 'home' ? homeView() : activeView === 'appointments' ? appointmentView() : recordsView();
    content.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => activate(button.dataset.go)));
    content.querySelector('#appointment-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const date = new Date(`${String(data.get('date'))}T12:00:00`);
      appointments.unshift({ day: new Intl.DateTimeFormat('en-SG', { day: '2-digit' }).format(date), month: new Intl.DateTimeFormat('en-SG', { month: 'short' }).format(date).toUpperCase(), kind: String(data.get('kind')), clinic: String(data.get('clinic')), status: 'Requested' });
      confirmation = 'Sample appointment request added. Nothing was sent or saved.';
      render();
    });
  }

  function activate(view) {
    activeView = view;
    confirmation = '';
    render();
  }

  document.querySelector('#login-form').addEventListener('submit', event => {
    event.preventDefault();
    const email = document.querySelector('#demo-email').value.trim();
    const password = document.querySelector('#demo-password').value;
    if (!email || !password) {
      document.querySelector('#auth-error').textContent = 'Enter the sample email and password to continue.';
      return;
    }
    document.querySelector('#auth-error').textContent = '';
    enterPortal();
  });
  document.querySelector('#enter-demo').addEventListener('click', enterPortal);
  document.querySelector('#toggle-password').addEventListener('click', event => {
    const input = document.querySelector('#demo-password');
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    event.currentTarget.textContent = visible ? 'Hide' : 'Show';
    event.currentTarget.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
  });
  nav.forEach(button => button.addEventListener('click', () => activate(button.dataset.view)));
  document.querySelector('#sign-out').addEventListener('click', () => {
    portal.hidden = true;
    auth.hidden = false;
    activeView = 'home';
    confirmation = '';
  });
})();

