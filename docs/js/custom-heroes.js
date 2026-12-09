// 素材来自用户提供的 D:\图片，文件名用于展示名称。
window.customHeroes = ['奥特悦', '奶悦', '学吧悦', '学末悦', '蜘蛛悦', '光头桐', '海王桐', '牛仔桐', '重装桐', '钢铁桐', '四级终结者'].map(function(name,index){return {id:index+1,name:name,e_name:name,icon:'assets/heroes/'+encodeURIComponent(name)+'.webp',agent:{position_name:'先锋',desc:''}}});
window.renderCustomHeroes = function(){
  const heroes=window.customHeroes;
  newHeroIndex=0;
  window.allHeroData=heroes;
  window.allHeroDataObj=Object.fromEntries(heroes.map(function(hero){return [hero.id,hero]}));
  $('.cont3').addClass('custom-heroes');
  $('.hero-select-swiper .swiper-wrapper').html(template('hero-select-tem',{item:heroes}));
  $('.hero-bg-main').html(heroes.map(function(hero){return '<div class="hero-bg" data-id="'+hero.id+'"><div class="custom-hero-word">'+hero.name+'</div><img class="hero-img" src="'+hero.icon+'" alt="'+hero.name+'"></div>'}).join(''));
  heroSelectSwiper.init();
  heroSelectSwiper.slideToLoop(0,0,false);
  $('.hero-bg-main .hero-bg').first().addClass('active');
  getHeroData(1);
  $('.message-text, .message-position, .message-introduction').hide();
  $('.hero-message .btn-details').hide();
};
