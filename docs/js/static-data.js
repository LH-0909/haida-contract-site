// 静态托管数据拦截：把受限跨域接口指向本地快照
(function(){
  var tags={ '125139':'news-125139.json','126981':'news-126981.json','125282':'news-125282.json','127020':'news-127020.json' };
  function local(url){
    url=String(url||'');
    if(url.indexOf('apps.game.qq.com/cmc/cross')>-1){
      var m=url.match(/tagids=(\d+)/), t=m&&m[1];
      if(t==='126766')return 'data/video.json';
      if(tags[t])return 'data/'+tags[t];
      return null;
    }
    if(url.indexOf('VAL_SGameList_display.json')>-1)return 'data/sgamlist.json';
    if(url.indexOf('resource/banner')>-1&&url.indexOf('aclos_website_banner')>-1)return 'data/banner.json';
    var mm=url.match(/VAL_Match_(\d+)\.json/);
    if(mm)return 'data/match-'+mm[1]+'.json';
    return null;
  }
  try{
    var open=XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open=function(method,url){
      var l=location.protocol.indexOf('http')===0?local(url):null;
      if(l){arguments[1]=l;}
      return open.apply(this,arguments);
    };
  }catch(e){}
})();
