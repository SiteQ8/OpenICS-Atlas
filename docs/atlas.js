// Draws the atlas from the lists in data.js.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SVG = 'http://www.w3.org/2000/svg';
  var SHOWN = 8;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function fill(box, nodes) {
    box.textContent = '';
    nodes.forEach(function (n) { box.appendChild(n); });
  }
  function cell(text, head, cls) {
    var td = el('td', cls, text);
    if (head) td.dataset.h = head;
    return td;
  }
  function row() {
    var tr = el('tr');
    Array.prototype.forEach.call(arguments, function (td) { tr.appendChild(td); });
    return tr;
  }

  /* ---------- the parts of the atlas ---------- */
  var views = ['atlas', 'levels', 'checklists', 'practice'];
  function turn() {
    var want = location.hash.slice(1);
    var view = views.indexOf(want) > -1 ? want : (views.filter(function (v) { return want && $(want) && $(v).contains($(want)); })[0] || 'atlas');
    views.forEach(function (v) { $(v).hidden = v !== view; });
    Array.prototype.forEach.call($('views').children, function (a) {
      if (a.getAttribute('href') === '#' + view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', function () { turn(); window.scrollTo(0, 0); });

  /* ---------- a plate ---------- */
  // the land in world.svg is drawn with these two scales
  function x(lon) { return (lon + 180) * 5.5556; }
  function y(lat) { return (78 - lat) * 7.0501; }

  // one circle for each country, kept from plate to plate so that it grows and shrinks; its area follows the count
  var dots = {};
  function map(plate) {
    Object.keys(COUNTRIES).forEach(function (c) {
      if (!dots[c]) {
        var g = document.createElementNS(SVG, 'g');
        g.appendChild(document.createElementNS(SVG, 'title'));
        g.appendChild(document.createElementNS(SVG, 'circle'));
        g.appendChild(document.createElementNS(SVG, 'text'));
        g.setAttribute('transform', 'translate(' + x(COUNTRIES[c][2]).toFixed(0) + ' ' + y(COUNTRIES[c][1]).toFixed(0) + ')');
        dots[c] = g;
        $('dots').appendChild(g);
      }
      var n = plate.counts[c] || 0, r = 4.4 * Math.sqrt(n);
      dots[c].children[0].textContent = COUNTRIES[c][0] + ': ' + n;
      dots[c].children[1].setAttribute('r', r.toFixed(1));
      dots[c].children[2].textContent = r > 34 ? n : '';
      dots[c].children[2].setAttribute('dy', '.35em');
      dots[c].style.display = n ? '' : 'none';
    });
  }

  function show(id) {
    var plate = PLATES.filter(function (p) { return p.id === id; })[0];
    Array.prototype.forEach.call(document.querySelectorAll('#plates button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.id === id)); });
    map(plate);
    $('map-words').textContent = 'Devices that answer on ' + plate.port + ', by country. The counts are made up, and only show how such a map is read.';

    $('p-name').textContent = plate.name;
    $('p-about').textContent = plate.about;
    fill($('p-facts'), [['Port', plate.port], ['Used in', plate.used], ['Sign-in', plate.signin], ['Encryption', plate.crypto], ['Safer form', plate.safer]].map(function (f) {
      var d = el('div');
      d.appendChild(el('dt', '', f[0]));
      d.appendChild(el('dd', '', f[1]));
      return d;
    }));
    fill($('p-todo'), plate.todo.map(function (t) { return el('li', '', t); }));
    $('p-attacks').textContent = '';
    if (plate.attacks.length) {
      var list = el('ul', 'ruled');
      fill(list, plate.attacks.map(function (t) { return el('li', '', t); }));
      $('p-attacks').appendChild(el('h3', '', 'Attacks that used it'));
      $('p-attacks').appendChild(list);
    }
    fill($('p-flaws'), plate.flaws.map(function (f) {
      var li = el('li');
      li.appendChild(el('b', '', f[0]));
      li.appendChild(document.createTextNode(f[1]));
      return li;
    }));

    var order = Object.keys(plate.counts).sort(function (a, b) { return plate.counts[b] - plate.counts[a]; });
    var total = order.reduce(function (sum, c) { return sum + plate.counts[c]; }, 0);
    fill($('p-rank'), order.slice(0, SHOWN).map(function (c) {
      var tr = row(cell(COUNTRIES[c][0]), cell(String(plate.counts[c])));
      tr.addEventListener('mouseenter', function () { dots[c].classList.add('on'); });
      tr.addEventListener('mouseleave', function () { dots[c].classList.remove('on'); });
      return tr;
    }));
    $('p-rest').textContent = (order.length > SHOWN ? 'And ' + (order.length - SHOWN) + ' more countries, ' : '') + total.toLocaleString('en') + ' devices in all. Sample counts.';
  }

  function atlas() {
    fill($('plates'), PLATES.map(function (p) {
      var li = el('li'), b = el('button');
      b.type = 'button';
      b.dataset.id = p.id;
      b.appendChild(el('b', '', p.name));
      b.appendChild(el('span', '', p.port));
      li.appendChild(b);
      return li;
    }));
    $('plates').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) show(b.dataset.id);
    });
    fill($('c-rows'), PLATES.map(function (p) {
      var weak = function (t) { return /^None/.test(t) ? 'gap' : ''; };
      return row(cell(p.name), cell(p.port, 'Port'), cell(p.signin, 'Sign-in', weak(p.signin)), cell(p.crypto, 'Encryption', weak(p.crypto)), cell(p.safer, 'Safer form'));
    }));
    show(PLATES[0].id);
  }

  /* ---------- the checklists ---------- */
  var KEY = 'openics-atlas-checks';
  var ticks = {};
  var at = 0;
  try { ticks = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { ticks = {}; }
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(ticks)); } catch (e) { /* storage is off, so the ticks last as long as the page */ } }
  function done(i) { return CHECKLISTS[i].items.filter(function (t, j) { return ticks[i + '.' + j]; }).length; }

  function books() {
    fill($('books'), CHECKLISTS.map(function (c, i) {
      var li = el('li'), b = el('button'), bar = el('i');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(i === at));
      b.appendChild(el('b', '', c.title));
      b.appendChild(el('span', '', done(i) + ' of ' + c.items.length));
      bar.style.setProperty('--done', done(i) / c.items.length);
      b.appendChild(bar);
      b.addEventListener('click', function () { at = i; books(); sheet(); });
      li.appendChild(b);
      return li;
    }));
  }
  function sheet() {
    var c = CHECKLISTS[at];
    $('s-title').textContent = c.title;
    $('s-standard').textContent = 'Starts from ' + c.standard;
    fill($('s-items'), c.items.map(function (t, j) {
      var li = el('li'), label = el('label'), box = el('input');
      box.type = 'checkbox';
      box.checked = Boolean(ticks[at + '.' + j]);
      box.addEventListener('change', function () {
        if (box.checked) ticks[at + '.' + j] = 1; else delete ticks[at + '.' + j];
        keep();
        books();
      });
      label.appendChild(box);
      label.appendChild(el('span', '', t));
      li.appendChild(label);
      return li;
    }));
  }

  /* ---------- the practice plant ---------- */
  function practice() {
    var likely = ['Rare', 'Unlikely', 'Possible', 'Likely', 'Almost sure'];
    var body = document.querySelector('#grid tbody');
    for (var l = 5; l > 0; l--) {
      var tr = el('tr'), th = el('th', '', likely[l - 1]);
      th.scope = 'row';
      tr.appendChild(th);
      for (var i = 1; i < 6; i++) {
        var score = l * i, here = RISKS.filter(function (r) { return r.likely === l && r.impact === i; }).map(function (r) { return r.id; });
        tr.appendChild(el('td', score > 15 ? 'b4' : score > 9 ? 'b3' : score > 4 ? 'b2' : 'b1', here.join(' ')));
      }
      body.appendChild(tr);
    }
    fill($('r-rows'), RISKS.map(function (r) { return row(cell(r.id + '. ' + r.what), cell(r.close), cell(String(r.likely * r.impact), 'Score', 'num')); }));
    fill($('d-rows'), DEVICES.map(function (d) {
      return row(cell(d.name), cell(d.maker, 'Maker'), cell(d.speaks || 'None of the eight', 'Speaks'), cell(d.level, 'Level'),
        cell(d.updated ? 'Up to date' : 'Behind', 'Firmware', d.updated ? '' : 'gap'), cell(d.flaw ? 'Yes' : d.silent ? 'Unknown, it does not answer' : 'No', 'Known flaw', d.flaw || d.silent ? 'gap' : ''));
    }));
  }

  atlas();
  books();
  sheet();
  practice();
  $('s-print').addEventListener('click', function () { window.print(); });
  $('s-clear').addEventListener('click', function () {
    CHECKLISTS[at].items.forEach(function (t, j) { delete ticks[at + '.' + j]; });
    keep();
    books();
    sheet();
  });
  turn();
})();
