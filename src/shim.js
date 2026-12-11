/* Minimal data runtime for the standalone Skills Peaks site. */
(function(){
'use strict';
var RAW='https://raw.githubusercontent.com/LinklyAI/best-skills/main/data/';
var LISTS=['best-100','top-installs','trending-7d','rising-stars','official-100','most-active','social-buzz'];
var DATA={},calcs={},draws={},memo={},state='loading';
var run=function(n){var f=draws[n];if(!f)return;document.querySelectorAll('[data-draw="'+n+'"]').forEach(function(e){try{f(e);}catch(err){console.error(err);}});};
var all=function(){memo={};Object.keys(draws).forEach(run);};
window.dash={
  colors:['var(--c0)','var(--c1)','var(--c2)','var(--c3)'],
  setLink:function(id){try{history.replaceState(null,'','#'+id);}catch(err){return;}},
  data:function(id){
    if(calcs[id]){
      var ins=calcs[id].inputs.map(function(i){return DATA[i];});
      if(ins.some(function(x){return !x;}))return {status:state,data:[]};
      if(!memo[id])memo[id]=calcs[id].fn.apply(null,ins);
      return {status:'ok',data:memo[id]};
    }
    return DATA[id]?{status:'ok',data:DATA[id]}:{status:state,data:[]};
  },
  calc:function(id,o){calcs[id]=o;},
  draw:function(n,fn){if(fn)draws[n]=fn;else run(n);},
  start:function(){all();}
};
var setDay=function(day,live){
  document.querySelectorAll('[data-sp-day]').forEach(function(e){e.textContent=day;});
  document.querySelectorAll('[data-sp-live]').forEach(function(e){e.hidden=!live;});
};
var get=function(url,json){return fetch(url,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(url+' '+r.status);return json?r.json():r.text();});};
/* d3.csvParse builds its row reader with new Function, which the site's CSP forbids; csvParseRows does not. */
var csv=function(text){var rows=d3.csvParseRows(text),head=rows.shift()||[];return rows.map(function(r){var o={};head.forEach(function(h,i){o[h]=r[i]==null?'':r[i];});return o;});};
var num=function(v){if(v==null||v==='')return null;var f=Number(v);return isNaN(f)?null:f;};
var clip=function(s,n){s=String(s||'').split(/\s+/).filter(Boolean).join(' ');return s.length<=n?s:s.slice(0,n-1).replace(/\s+$/,'')+'…';};
/* Same merge as build.py: seven Top 100 lists into one row per skill_key; no number is changed. */
var merge=function(csvs,repos,baked){
  var known={};baked.forEach(function(r){known[r.skill_key]=r;});
  var stars={};repos.forEach(function(r){stars['https://github.com/'+r.repo]=num(r.stars);});
  var skills={},order=[];
  LISTS.forEach(function(name,i){
    csv(csvs[i]).forEach(function(r){
      var s=skills[r.skill_key];
      if(!s){s=skills[r.skill_key]={lists:[],raw:{}};order.push(r.skill_key);}
      s.lists.push(name);
      if(name==='best-100'){s.rank_best=num(r.rank);s.rank_change_7d=r.rank_change_7d||null;}
      Object.keys(r).forEach(function(k){if(r[k]!==''&&k!=='rank'&&k!=='rank_change_7d'&&!(k in s.raw))s.raw[k]=r[k];});
    });
  });
  var rows=order.map(function(key){
    var s=skills[key],r=s.raw,old=known[key];
    var counts={'skills.sh':num(r.installs_skillssh),'clawhub':num(r.downloads_clawhub),'skillhub-cn':num(r.downloads_skillhub_cn)};
    var own=counts[r.platform];
    if(own==null&&r.platform==='clawhub')own=num(r.installs_or_downloads);
    var st=stars[r.repo_url];
    return {skill_key:key,skill:r.skill,vendor:r.vendor||'',platform:r.platform,category:r.category||'uncategorized',
      description:old&&old.description?old.description:clip(r.description||r.description_zh,260),
      url:r.url||'',repo_url:r.repo_url||'',install:r.install||'',wis:num(r.wis),
      rank_best:s.rank_best==null?null:s.rank_best,rank_change_7d:s.rank_change_7d||null,
      installs:own==null?null:own,installs_skillssh:counts['skills.sh'],downloads_clawhub:counts.clawhub,downloads_skillhub_cn:counts['skillhub-cn'],
      growth_pct:num(r.growth_pct),weekly_recent:num(r.weekly_recent),first_seen_days:num(r.first_seen_days),buzz_score:num(r.buzz_score),
      last_update:r.last_update||null,verified_by:r.verified_by||'',repo_stars:st==null?null:st,group_size:num(r.group_size),lists:s.lists.join('|')};
  });
  rows.sort(function(a,b){
    var x=a.rank_best==null,y=b.rank_best==null;
    if(x!==y)return x?1:-1;
    return ((a.rank_best||0)-(b.rank_best||0))||((b.installs||0)-(a.installs||0));
  });
  return rows;
};
var valid=function(cat,repos,vendors){
  var need=['skill_key','skill','platform','category','lists'];
  return cat.length>=200&&cat.length<=2000&&need.every(function(k){return cat[0][k];})&&cat.every(function(r){return r.skill_key&&r.skill&&r.platform;})
    &&repos.length>=20&&'repo' in repos[0]&&'stars' in repos[0]&&vendors.length>=20&&'vendor' in vendors[0];
};
var iso=function(d){return d.toISOString().slice(0,10);};
var probe=function(days,bakedDay){
  if(!days.length)return Promise.reject(new Error('no newer snapshot'));
  var day=days[0];
  if(day<=bakedDay)return Promise.reject(new Error('baked is current'));
  return get(RAW+day+'/rankings/best-100.csv').then(function(text){return {day:day,best:text};},function(){return probe(days.slice(1),bakedDay);});
};
var live=function(bakedDay,baked){
  var now=Date.now();
  var days=[0,1,2].map(function(n){return iso(new Date(now-n*864e5));});
  return probe(days,bakedDay).then(function(p){
    var base=RAW+p.day+'/rankings/';
    return Promise.all(LISTS.slice(1).map(function(n){return get(base+n+'.csv');}).concat([get(base+'top-repos.csv'),get(base+'official-vendors.csv')])).then(function(t){
      var repos=csv(t[6]),vendors=csv(t[7]);
      var cat=merge([p.best].concat(t.slice(0,6)),repos,baked);
      if(!valid(cat,repos,vendors))throw new Error('live data failed checks');
      DATA.catalog=cat;DATA.repos=repos;DATA.vendors=vendors;
      setDay(p.day,true);all();
    });
  });
};
window.addEventListener('DOMContentLoaded',function(){
  Promise.all([get('data/catalog.json',true),get('data/repos.csv'),get('data/vendors.csv')]).then(function(t){
    var day='';(t[0].meta||[]).forEach(function(m){if(m.label==='Snapshot date')day=m.value;});
    DATA.catalog=t[0].rows;DATA.repos=csv(t[1]);DATA.vendors=csv(t[2]);
    state='ok';setDay(day,false);all();
    return live(day,t[0].rows).catch(function(err){console.info('Skills Peaks: using bundled snapshot ('+err.message+')');});
  }).catch(function(err){console.error(err);state='error';all();});
});
})();
