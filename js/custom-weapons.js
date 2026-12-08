// 用户提供的武器素材：按玩法分为近战 / 步枪 / 狙击枪
window.customWeapons=[
  {name:'暗影裁决·断罪之剪',type:'近战',price:'1980',mode:'挥砍',penetration:'无'},
  {name:'苍翠杀机·终结之刃',type:'近战',price:'2175',mode:'挥砍',penetration:'高'},
  {name:'琥珀战意·黄昏颂歌',type:'步枪',price:'2900',mode:'全自动',penetration:'中'},
  {name:'血月狂想曲·绯红之舞',type:'步枪',price:'2675',mode:'全自动',penetration:'中'},
  {name:'水之呼吸·极寒之源',type:'狙击枪',price:'4700',mode:'栓动',penetration:'高'},
  {name:'终焉使者·沉默之枪',type:'狙击枪',price:'3200',mode:'栓动',penetration:'中'}
];
window.renderCustomWeapons=function(){
  const list=window.customWeapons.map(function(w,i){
    return {id:i+1,name:w.name,e_name:'weapon'+(i+1),icon:'/assets/weapons/'+encodeURIComponent(w.name+'.png'),gun:{type_name:w.type,price:w.price,main_firing_mode:w.mode,penetration_name:w.penetration}};
  });
  window.gunsList=list;
  window.gunsTypeList={};
  const seq=[];
  let tabHtml='';
  list.forEach(function(g){
    const t=g.gun.type_name;
    if(seq.indexOf(t)===-1){seq.push(t);tabHtml+='<a data-type="'+t+'" href="javascript:;">'+t+'</a>';}
  });
  $('.weapon-tab-select').html(tabHtml);
  $('.weapon-tab-select a').removeClass('on').eq(0).addClass('on');
  let html='';
  seq.forEach(function(t){
    const group=list.filter(function(g){return g.gun.type_name===t});
    window.gunsTypeList[t]=group;
    html+='<div class="swiper-slide"><div class="weapon-type-name">'+t+'</div><div class="weapon-select">';
    group.forEach(function(ele,ind){
      html+='<div class="weapon-sbox"><a class="btn-select-weapon" data-type="'+t+'" data-num="'+ind+'" data-gunId="'+ele.id+'" data-ename="'+ele.e_name+'" data-name="'+ele.name+'" href="javascript:;"></a><div class="weapon-simg"><img src="'+ele.icon+'" alt="'+ele.name+'"></div><p class="weapon-sname">'+ele.name+'</p></div>';
    });
    html+='</div></div>';
  });
  $('.cont4').addClass('custom-weapons');
  $('.weapon-select-swiper .swiper-wrapper').html(html);
  weaponSelectSwiper.init();
  $('.weapon-select-swiper .swiper-wrapper .swiper-slide').eq(0).find('.weapon-select .weapon-sbox').eq(0).addClass('on');
  getGunMessage(seq[0],0);
};
