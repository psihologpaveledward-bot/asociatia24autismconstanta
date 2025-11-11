// script.js - small interactive helpers
document.addEventListener('DOMContentLoaded', function(){
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Simple nav toggle for mobile
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  if(navToggle){
    navToggle.addEventListener('click', function(){
      if(mainNav.style.display === 'flex') mainNav.style.display = '';
      else mainNav.style.display = 'flex';
    });
  }

  // Donation modal
  var donateHero = document.getElementById('donateHero');
  var donateTop = document.getElementById('donateTop');
  var modal = document.getElementById('donationModal');
  var modalClose = document.getElementById('modalClose');
  function openModal(){ modal.setAttribute('aria-hidden','false'); }
  function closeModal(){ modal.setAttribute('aria-hidden','true'); }

  if(donateHero) donateHero.addEventListener('click', openModal);
  if(donateTop) donateTop.addEventListener('click', openModal);
  if(modalClose) modalClose.addEventListener('click', closeModal);
  window.addEventListener('click', function(e){ if(e.target === modal) closeModal(); });

  // Contact form demo: prevent actual submit and show a friendly message
  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name = form.name.value || 'Vizitator';
      alert('Mulțumim, ' + name + '! Mesajul tău a fost înregistrat. Configurează un serviciu de formulare pentru a primi emailuri reale.');
      form.reset();
    });
  }
});
