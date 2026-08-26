/* Hartman & Sons — small progressive enhancements. No dependencies. */
(function () {
  'use strict';

  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Current year in footers
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Estimate form — demo only, nothing is sent anywhere.
  var form = document.getElementById('estimate-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var status = document.getElementById('form-status');
      var name = (form.elements.name.value || '').trim().split(' ')[0] || 'there';
      status.textContent =
        'Thanks, ' + name + ' — this is a demo form, so nothing was actually sent. ' +
        'On a live site this request would reach the Hartman & Sons scheduling desk, ' +
        'and a coordinator would call you back within one business day.';
      status.classList.add('is-visible');
      status.focus();
      form.reset();
    });
  }
})();
