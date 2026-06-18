(function () {
  var year = document.getElementById('current-year');
  if (year) year.textContent = new Date().getFullYear();

  var dateBox = document.getElementById('today-date');
  if (dateBox) {
    dateBox.textContent = new Date().toLocaleDateString(undefined, {
      weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
    });
  }

  var counter = document.getElementById('visitor-counter');
  if (counter) {
    var base = 193008;
    var visits = Number(localStorage.getItem('rhc-local-visits') || '0') + 1;
    localStorage.setItem('rhc-local-visits', String(visits));
    counter.textContent = String(base + visits).padStart(8, '0');
  }

  var guestForm = document.getElementById('guestbook-form');
  var guestList = document.getElementById('guestbook-list');
  if (guestForm && guestList) {
    var saved = JSON.parse(localStorage.getItem('rhc-guestbook') || '[]');
    function renderEntries() {
      guestList.innerHTML = '';
      if (saved.length === 0) {
        guestList.innerHTML = '<p class="small-print">No public guest messages yet on this machine.</p>';
        return;
      }
      saved.slice().reverse().forEach(function (entry) {
        var box = document.createElement('div');
        box.className = 'guestbook-entry';
        box.innerHTML = '<strong>' + escapeHtml(entry.name) + '</strong> wrote:<br>' + escapeHtml(entry.message) + '<br><span class="small-print">Saved locally in this browser.</span>';
        guestList.appendChild(box);
      });
    }
    guestForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = document.getElementById('guest-name').value.trim() || 'Anonymous Guest';
      var message = document.getElementById('guest-message').value.trim();
      if (!message) return;
      saved.push({ name: name, message: message });
      localStorage.setItem('rhc-guestbook', JSON.stringify(saved.slice(-20)));
      guestForm.reset();
      renderEntries();
    });
    renderEntries();
  }

  function escapeHtml(text) {
    return text.replace(/[&<>'"]/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char];
    });
  }
})();
