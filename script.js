(function(){
  function get(k){ try{ return parseInt(localStorage.getItem(k)) || 0; }catch(e){ return 0; } }
  function set(k,n){ try{ localStorage.setItem(k,n); }catch(e){} }

  document.querySelectorAll('.card').forEach(function(c){
    if(get(c.dataset.key) === 3){
      c.classList.add('done');
      c.querySelector('small').textContent = '✓ Пройдено';
    }
  });

  var KEY = document.body.dataset.key;
  if(!KEY) return;

  var names = {};
  for(var i=1;i<=3;i++){ names[i] = document.getElementById('b'+i).textContent; }

  function refresh(){
    var done = get(KEY);
    for(var i=1;i<=3;i++){
      var b = document.getElementById('b'+i);
      b.classList.remove('locked','done');
      b.textContent = names[i];
      if(i <= done){ b.classList.add('done'); b.textContent = '✓ ' + names[i]; }
      else if(i > done+1){ b.classList.add('locked'); b.textContent = '🔒 ' + names[i]; }
    }
    var m = document.getElementById('msg');
    if(done === 3 && m){ m.textContent = '🎉 Тему пройдено!'; }
  }

  window.openStep = function(i){
    if(i > get(KEY)+1) return;
    for(var k=1;k<=3;k++){
      document.getElementById('s'+k).classList.toggle('show', k===i);
      document.getElementById('b'+k).classList.toggle('open', k===i);
    }
    if(window.MathJax && MathJax.typesetPromise){ MathJax.typesetPromise(); }
  };

  window.finish = function(i){
    if(i > get(KEY)){ set(KEY,i); }
    refresh();
    if(i < 3){ window.openStep(i+1); window.scrollTo(0,0); }
  };

  refresh();
  window.openStep(Math.min(get(KEY)+1, 3));
})();
