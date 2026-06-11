/* ===========================================================
   Visit Taniti — shared site script
   Injects header + footer, handles booking modal & filters.
   =========================================================== */
(function () {
  // ---- which page am I? (for active nav state) ----
  var page = (document.body.getAttribute('data-page') || 'home');

  var NAV = [
    { id: 'stay',    href: 'stay.html',           label: 'Stay' },
    { id: 'eat',     href: 'eat.html',            label: 'Eat' },
    { id: 'do',      href: 'do.html',             label: 'Things to Do' },
    { id: 'getting', href: 'getting-around.html', label: 'Getting Around' },
    { id: 'know',    href: 'good-to-know.html',   label: 'Good to Know' }
  ];

  // ---------- HEADER ----------
  function header() {
    var links = NAV.map(function (n) {
      return '<li><a href="' + n.href + '" class="' + (page === n.id ? 'active' : '') + '">' + n.label + '</a></li>';
    }).join('');
    return '' +
      '<header class="site-header"><div class="wrap"><nav class="nav">' +
        '<a class="brand" href="index.html"><span class="mark"></span><span>Visit Taniti' +
          '<span class="mark-sub">Pacific Island Escape</span></span></a>' +
        '<ul class="nav-links">' + links +
          '<li class="nav-cta"><a href="stay.html" class="btn btn-primary">Plan your trip</a></li>' +
        '</ul>' +
      '</nav></div></header>';
  }

  // ---------- FOOTER ----------
  function footer() {
    return '' +
    '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-top">' +
        '<div class="footer-brand">' +
          '<a class="brand" href="index.html"><span class="mark"></span><span>Visit Taniti</span></a>' +
          '<p>The official tourism guide to the island of Taniti — beaches, rainforest, a living volcano, and a warm Pacific welcome.</p>' +
        '</div>' +
        '<div><h4>Explore</h4><ul>' +
          '<li><a href="stay.html">Where to Stay</a></li>' +
          '<li><a href="eat.html">Where to Eat</a></li>' +
          '<li><a href="do.html">Things to Do</a></li>' +
        '</ul></div>' +
        '<div><h4>Plan</h4><ul>' +
          '<li><a href="getting-around.html">Getting Around</a></li>' +
          '<li><a href="good-to-know.html">Good to Know</a></li>' +
          '<li><a href="good-to-know.html#safety">Safety &amp; Health</a></li>' +
        '</ul></div>' +
        '<div><h4>Visitor Center</h4><ul>' +
          '<li><a href="tel:+10005550100">+1 (000) 555-0100</a></li>' +
          '<li><a href="mailto:hello@visittaniti.example">hello@visittaniti.example</a></li>' +
          '<li>Taniti City, Yellow Leaf Bay</li>' +
        '</ul></div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<span>© 2026 Taniti Tourism Board. Prototype for WGU D479.</span>' +
        '<span class="footer-credit">Photography: royalty-free images under Creative Commons / public-domain licenses, ' +
        'sourced via Openverse from Flickr and Wikimedia Commons and credited individually in the project documentation. ' +
        'Representative placeholders for a prototype — final launch imagery would be licensed photography of Taniti.</span>' +
      '</div>' +
    '</div></footer>';
  }

  // ---------- BOOKING MODAL ----------
  function modal() {
    return '' +
    '<div class="modal-scrim" id="bookScrim" role="dialog" aria-modal="true" aria-labelledby="bookTitle">' +
      '<div class="modal">' +
        '<div class="modal-head">' +
          '<div><h3 id="bookTitle">Reserve your stay</h3>' +
            '<div class="sub" id="bookSub">Taniti lodging</div></div>' +
          '<button class="modal-x" id="bookClose" aria-label="Close">&times;</button>' +
        '</div>' +
        '<div class="modal-body">' +
          '<form id="bookForm" novalidate>' +
            '<div class="form-reassure"><span class="lock">●</span>' +
              '<span>You won’t be charged now. Sending a request just holds your dates with the ' +
              'property, which confirms by email within 24 hours — no payment is taken on this site.</span></div>' +
            '<div class="field"><label for="bk-name">Full name</label>' +
              '<input id="bk-name" name="name" type="text" autocomplete="name">' +
              '<div class="err">Please enter your name.</div></div>' +
            '<div class="field"><label for="bk-email">Email</label>' +
              '<input id="bk-email" name="email" type="email" autocomplete="email">' +
              '<div class="err">Please enter a valid email address.</div></div>' +
            '<div class="field-row">' +
              '<div class="field"><label for="bk-in">Check-in</label>' +
                '<input id="bk-in" name="checkin" type="date">' +
                '<div class="err">Choose a date.</div></div>' +
              '<div class="field"><label for="bk-out">Check-out</label>' +
                '<input id="bk-out" name="checkout" type="date">' +
                '<div class="err">Choose a date.</div></div>' +
            '</div>' +
            '<div class="field-row">' +
              '<div class="field"><label for="bk-guests">Guests</label>' +
                '<select id="bk-guests" name="guests">' +
                  '<option value="">Select…</option>' +
                  '<option>1 guest</option><option>2 guests</option><option>3 guests</option>' +
                  '<option selected>4 guests</option><option>5 guests</option><option>6+ guests</option>' +
                '</select><div class="err">Select party size.</div></div>' +
              '<div class="field"><label for="bk-room">Room type</label>' +
                '<select id="bk-room" name="room">' +
                  '<option value="">Select…</option>' +
                  '<option>Standard room</option><option>Family room</option>' +
                  '<option>Ocean-view suite</option>' +
                '</select><div class="err">Select a room.</div></div>' +
            '</div>' +
            '<button type="submit" class="btn btn-primary btn-lg" style="width:100%;justify-content:center;margin-top:6px;">Request reservation — no payment</button>' +
            '<p class="muted" style="font-size:.82rem;margin:14px 0 0;text-align:center;">Free to request. The property confirms your dates by email within 24 hours.</p>' +
          '</form>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ---------- inject ----------
  var h = document.querySelector('[data-slot="header"]');
  if (h) h.outerHTML = header();
  var f = document.querySelector('[data-slot="footer"]');
  if (f) f.outerHTML = footer();
  document.body.insertAdjacentHTML('beforeend', modal());

  // ---------- modal behaviour ----------
  var scrim = document.getElementById('bookScrim');
  var sub = document.getElementById('bookSub');
  var currentProp = '';
  function openBooking(name) {
    currentProp = name || '';
    if (sub) sub.textContent = name ? ('Reserving · ' + name) : 'Taniti lodging';
    scrim.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { var n = document.getElementById('bk-name'); if (n) n.focus(); }, 50);
  }
  function closeBooking() {
    scrim.classList.remove('open');
    document.body.style.overflow = '';
    // reset to form view for next open
    var body = scrim.querySelector('.modal-body');
    var form = document.getElementById('bookForm');
    if (form && form.classList.contains('hidden')) {
      var c = body.querySelector('.confirm'); if (c) c.remove();
      form.classList.remove('hidden');
      form.reset();
      [].forEach.call(form.querySelectorAll('.field'), function (fl) { fl.classList.remove('invalid'); });
    }
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-book]');
    if (t) { e.preventDefault(); openBooking(t.getAttribute('data-book')); }
    if (e.target === scrim) closeBooking();
  });
  document.getElementById('bookClose').addEventListener('click', closeBooking);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeBooking(); });

  // ---------- form validation ----------
  var form = document.getElementById('bookForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    function check(id, valid) {
      var field = document.getElementById(id).closest('.field');
      if (valid) field.classList.remove('invalid');
      else { field.classList.add('invalid'); ok = false; }
    }
    var email = document.getElementById('bk-email').value;
    check('bk-name', document.getElementById('bk-name').value.trim().length > 1);
    check('bk-email', /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email));
    check('bk-in', !!document.getElementById('bk-in').value);
    check('bk-out', !!document.getElementById('bk-out').value);
    check('bk-guests', !!document.getElementById('bk-guests').value);
    check('bk-room', !!document.getElementById('bk-room').value);
    if (!ok) return;
    var fullName = document.getElementById('bk-name').value.trim();
    var name = fullName.split(' ')[0];
    var email = document.getElementById('bk-email').value.trim();
    var checkin = document.getElementById('bk-in').value;
    var checkout = document.getElementById('bk-out').value;
    var guests = document.getElementById('bk-guests').value;
    var room = document.getElementById('bk-room').value;
    function prettyDate(d) {
      if (!d) return '—';
      var parts = d.split('-');
      var dt = new Date(parts[0], parts[1] - 1, parts[2]);
      return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
    var ref = 'TAN-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    var dates = prettyDate(checkin) + ' → ' + prettyDate(checkout);
    form.classList.add('hidden');
    form.insertAdjacentHTML('afterend',
      '<div class="confirm">' +
        '<div class="check">✓</div>' +
        '<h3 style="margin-bottom:8px;">Reservation requested</h3>' +
        '<p class="muted" style="margin-bottom:4px;">Thank you, ' + (name || 'traveler') + '. Your request has been sent ' +
        'to ' + (currentProp || 'the property') + '.</p>' +
        '<div class="confirm-summary">' +
          '<div class="sum-row"><span class="k">Property</span><span class="v">' + (currentProp || 'Taniti lodging') + '</span></div>' +
          '<div class="sum-row"><span class="k">Dates</span><span class="v">' + dates + '</span></div>' +
          '<div class="sum-row"><span class="k">Guests &amp; room</span><span class="v">' + (guests || '—') + ' · ' + (room || '—') + '</span></div>' +
          '<div class="sum-row"><span class="k">Confirmation no.</span><span class="v">' + ref + '</span></div>' +
        '</div>' +
        '<p class="nocharge"><strong>No charge was made.</strong> Nothing has been billed to you. ' +
        'The property will email a confirmation to ' + email + ' within 24 hours; payment, if any, is arranged ' +
        'directly with them at check-in.</p>' +
        '<button class="btn btn-ghost" id="confDone" style="margin-top:10px;">Done</button>' +
      '</div>');
    document.getElementById('confDone').addEventListener('click', closeBooking);
  });

  // ---------- filters (eat / do pages) ----------
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.filter');
    if (!btn) return;
    var group = btn.closest('.filters');
    var target = group.getAttribute('data-filter-target');
    var cat = btn.getAttribute('data-cat');
    [].forEach.call(group.querySelectorAll('.filter'), function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    var items = document.querySelectorAll('[data-filterable="' + target + '"] [data-cats]');
    [].forEach.call(items, function (it) {
      var cats = it.getAttribute('data-cats').split(' ');
      it.style.display = (cat === 'all' || cats.indexOf(cat) !== -1) ? '' : 'none';
    });
  });
})();
