// 用户提供的地图鉴赏照片
window.customMaps=[
 {e_name:'海边大学',name:'海边大学',src:'assets/maps/'+encodeURIComponent('10所颜值最高的海边大学！.webp')},
 {e_name:'图书馆',name:'大连海洋大学图书馆',src:'assets/maps/'+encodeURIComponent('大连海洋大学图书馆-图书馆简介.webp')},
 {e_name:'校园风景',name:'大连海洋大学校园风景',src:'assets/maps/'+encodeURIComponent('大连海洋大学校园风景-中国高校库-中国高校之窗.webp')}
];
window.renderCustomMaps=function(){
 const maps=window.customMaps;
 $('.cont5').addClass('custom-maps');
 $('.map-bg-swiper .swiper-wrapper').html(maps.map(m=>'<div class="swiper-slide" data-ename="'+m.e_name+'" data-name="'+m.name+'"><div class="map-bg"><img src="'+m.src+'" alt="'+m.name+'"></div></div>').join(''));
 mapBgSwiper.init();
 mapBgSwiper.slideToLoop(0,0,false);
 $('.map-title span').text('地图鉴赏');
};
