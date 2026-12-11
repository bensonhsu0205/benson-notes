/* 點擊人數：用 GoatCounter（免費）。CODE 填你註冊的站名，例如 "benson"；留空就完全不動作。 */
(function(){
var CODE='bensonhsu';
if(!CODE)return;
var base='https://'+CODE+'.goatcounter.com';
function num(t){return parseInt(String(t).replace(/[^\d]/g,''),10)||0}
function get(path,cb){
  fetch(base+'/counter/'+encodeURIComponent(path)+'.json').then(function(r){return r.json()}).then(function(j){cb(num(j.count))}).catch(function(){cb(null)});
}
// 1. 記錄這一頁被看過
var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';
s.setAttribute('data-goatcounter',base+'/count');document.head.appendChild(s);
// 2. 顯示人數
function ready(f){document.readyState!=='loading'?f():document.addEventListener('DOMContentLoaded',f)}
ready(function(){
  var root=location.pathname.replace(/index\.html$/,'');
  var cards=document.querySelectorAll('.vw[data-p]');
  if(cards.length){ // 首頁：每篇人數＋總人數
    var total=0,left=cards.length,tile=document.getElementById('n-total');
    [].forEach.call(cards,function(el){
      get(root+el.getAttribute('data-p'),function(n){
        if(n!==null){el.textContent=n+' 人看過';total+=n}
        if(--left===0&&tile)tile.textContent=total;
      });
    });
  }else{ // 單篇：顯示在簡介那行
    var m=document.querySelector('.meta');
    if(m)get(root,function(n){if(n!==null)m.insertAdjacentHTML('beforeend','｜'+(n+1)+' 人看過')});
  }
});
})();
