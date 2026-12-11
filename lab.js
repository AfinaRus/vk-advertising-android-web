'use strict';
const $=id=>document.getElementById(id);
const frame=$('mail-preview');
const allowed=new Set(['all','mascot','infeed','overlay','unstick']);
const params=new URLSearchParams(location.search);
let scenario=allowed.has(params.get('scenario'))?params.get('scenario'):'all';
let variant=params.get('variant')==='before'?'before':'after';
let ready=false;
function command(action,value){if(ready)frame.contentWindow.postMessage({type:'mail-command',action,value},location.origin);}
function syncURL(){const url=new URL(location.href);url.searchParams.set('scenario',scenario);url.searchParams.set('variant',variant);history.replaceState(null,'',url);}
function update(){
 $('scenario').value=scenario;
 for(const name of ['before','after'])$(name).setAttribute('aria-pressed',String(name===variant));
 $('entry').disabled=!(variant==='before'&&['all','overlay'].includes(scenario));
 $('entry').textContent=$('entry').disabled?'Оверлей не предусмотрен':'Повторить вход';syncURL();
}
function closeSettings(){$('settings-toggle').setAttribute('aria-expanded','false');document.querySelector('.lab').classList.remove('settings-open');}
window.addEventListener('message',event=>{
 if(event.source!==frame.contentWindow||event.origin!==location.origin||event.data?.type!=='mail-state')return;
 if(!ready){ready=true;command('segment',$('segment').value);}
 $('scenario-description').textContent=event.data.description;
});
$('scenario').addEventListener('change',()=>{scenario=$('scenario').value;command('scenario',scenario);update();$('scenario-status').textContent='Выбран отдельный сценарий. Нажмите «Показать изменение».';});
for(const name of ['before','after'])$(name).addEventListener('click',()=>{variant=name;command('variant',variant);update();closeSettings();});
$('segment').addEventListener('change',()=>{command('segment',$('segment').value);$('scenario-status').textContent=$('segment').value==='none'?'Нет подходящей кампании — котик не показывается.':'Выбран демонстрационный сегмент интереса к питомцам.';});
$('demonstrate').addEventListener('click',()=>{command('replay');closeSettings();$('scenario-status').textContent=$('segment').value==='none'&&scenario==='mascot'?'Для выбранного сегмента нет подходящего объявления.':'Изменение показано в макете.';});
$('entry').addEventListener('click',()=>{command('entry');closeSettings();});
$('reset').addEventListener('click',()=>{$('segment').value='pets';command('reset');$('scenario-status').textContent='Начата новая демонстрационная сессия.';closeSettings();});
$('settings-toggle').addEventListener('click',()=>{const open=!document.querySelector('.lab').classList.contains('settings-open');document.querySelector('.lab').classList.toggle('settings-open',open);$('settings-toggle').setAttribute('aria-expanded',String(open));});
frame.src=`mail.html?scenario=${encodeURIComponent(scenario)}&variant=${encodeURIComponent(variant)}`;
update();
