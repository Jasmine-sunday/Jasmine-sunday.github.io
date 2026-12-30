(() => {
  const view = document.querySelector('#nh-view');
  const title = document.querySelector('#nh-view-title');
  const today = document.querySelector('#nh-today');
  const tabButtons = [...document.querySelectorAll('.nh-tab')];
  const appointments = [
    { kind: 'Follow-up visit', date: '18 Nov 2026', status: 'Confirmed' },
    { kind: 'General consultation', date: '02 Dec 2026', status: 'Requested' }
  ];
  let showForm = false;
  let message = '';

  today.textContent = new Intl.DateTimeFormat('en-SG', { dateStyle: 'medium' }).format(new Date());

  function appointmentRows() {
    return appointments.map(item => `<tr><td>${item.kind}</td><td>${item.date}</td><td><span class="nh-status">${item.status}</span></td></tr>`).join('');
  }

  function appointmentTable() {
    return `<div class="nh-table-wrap"><table class="nh-table"><thead><tr><th>Visit type</th><th>Date</th><th>Status</th></tr></thead><tbody>${appointmentRows()}</tbody></table></div>`;
  }

  function appointmentForm() {
    if (!showForm) return '';
    return `<form class="nh-form" id="nh-request-form"><label for="nh-visit-type">Visit type<select id="nh-visit-type" name="kind"><option>General consultation</option><option>Follow-up visit</option><option>Vaccination enquiry</option></select></label><label for="nh-visit-date">Preferred date<input id="nh-visit-date" name="date" type="date" required /></label><p class="nh-form-note">This preview only adds a fictional request to the current page. It does not contact a clinic or save information.</p><button class="nh-action" type="submit">Add sample request</button></form>`;
  }

  function renderAppointments() {
    return `<p class="nh-welcome">Review the sample appointment records or add a request to see the demo interaction.</p>${message ? `<p class="nh-confirm" role="status">${message}</p>` : ''}<div class="nh-section-head"><h3>Appointment requests</h3><button class="nh-action" id="nh-toggle-form" type="button">${showForm ? 'Close form' : 'New request'}</button></div>${appointmentForm()}${appointmentTable()}<p class="nh-demo-footer">Dates and visit types above are fictional examples.</p>`;
  }

  function render() {
    const current = tabButtons.find(button => button.classList.contains('is-active'))?.dataset.view || 'overview';
    title.textContent = current === 'overview' ? 'Overview' : current === 'appointments' ? 'Appointments' : 'Vaccination records';

    if (current === 'appointments') {
      view.innerHTML = renderAppointments();
      document.querySelector('#nh-toggle-form')?.addEventListener('click', () => { showForm = !showForm; message = ''; render(); });
      document.querySelector('#nh-request-form')?.addEventListener('submit', event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const dateValue = String(form.get('date'));
        const date = new Date(`${dateValue}T12:00:00`);
        appointments.unshift({ kind: String(form.get('kind')), date: new Intl.DateTimeFormat('en-SG', { dateStyle: 'medium' }).format(date), status: 'Sample' });
        showForm = false;
        message = 'Sample request added for this preview. Nothing was sent or saved.';
        render();
      });
      return;
    }

    if (current === 'vaccinations') {
      view.innerHTML = `<p class="nh-welcome">A read-only view of fictional vaccination records.</p><div class="nh-record-list"><article class="nh-record"><span class="nh-record-mark" aria-hidden="true">✓</span><span><strong>Influenza vaccination</strong><small>Example record · Clinic A</small></span><time datetime="2026-04-12">12 Apr 2026</time></article><article class="nh-record"><span class="nh-record-mark" aria-hidden="true">✓</span><span><strong>COVID-19 vaccination</strong><small>Example record · Clinic B</small></span><time datetime="2025-10-03">03 Oct 2025</time></article></div><p class="nh-demo-footer">These records are fictional and do not represent medical advice or a real patient.</p>`;
      return;
    }

    view.innerHTML = `<p class="nh-welcome">Welcome back, Demo Patient. Here’s a snapshot of the sample portal.</p><div class="nh-metrics"><div class="nh-metric"><span>Upcoming appointments</span><strong>${appointments.length}</strong></div><div class="nh-metric"><span>Vaccination records</span><strong>2</strong></div><div class="nh-metric"><span>Account</span><strong>Demo</strong></div></div><div class="nh-section-head"><h3>Recent appointments</h3><button class="nh-action" type="button" id="nh-see-appointments">View all</button></div>${appointmentTable()}<p class="nh-demo-footer">This interface is a static portfolio demo. It has no account login, database, or connection to a healthcare provider.</p>`;
      document.querySelector('#nh-see-appointments')?.addEventListener('click', () => activate('appointments'));
    }
  }

  function activate(name) {
    tabButtons.forEach(button => {
      const selected = button.dataset.view === name;
      button.classList.toggle('is-active', selected);
      if (selected) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    message = '';
    render();
  }

  tabButtons.forEach(button => button.addEventListener('click', () => activate(button.dataset.view)));
  render();
})();

