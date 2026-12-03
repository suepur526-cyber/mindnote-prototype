
(function(){
  // 导航高亮
  var page = document.body.getAttribute('data-page');
  document.querySelectorAll('[data-nav]').forEach(function(a){
    if(a.getAttribute('data-nav') === page) a.classList.add('on');
  });

  // toash
  window.toast = function(msg){
    var t = document.querySelector('.toast');
    if(!t){ t = document.createElement('div'); t.className='toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._tm); t._tm = setTimeout(function(){ t.classList.remove('on'); }, 2200);
  };

  // 弹窗
  window.openModal = function(id){ var m=document.getElementById(id); if(m) m.classList.add('on'); };
  window.closeModal = function(id){ var m=document.getElementById(id); if(m) m.classList.remove('on'); };
  document.querySelectorAll('.mask').forEach(function(m){
    m.addEventListener('click', function(e){ if(e.target === m) m.classList.remove('on'); });
  });
})();
