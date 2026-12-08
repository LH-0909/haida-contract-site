/**
 *  弹窗组件
 * @param e
 * @constructor
 */
function TGDialogS(e) {
  // 利用milo库引入dialog组件
  need('biz.dialog', function (Dialog) {
    Dialog.show({
      id: e,
      bgcolor: '#000', //弹出“遮罩”的颜色，格式为"#FF6600"，可修改，默认为"#fff"
      opacity: 70 //弹出“遮罩”的透明度，格式为｛10-100｝，可选
    })
  })
}

function closeDialog() {
  // 利用milo库引入dialog组件
  need('biz.dialog', function (Dialog) {
    Dialog.hide()
  })
}

/**
 *  视频弹窗
 * @param vid
 * @constructor
 */
var player;

function showVideoDia(vid) {
  player = new SuperPlayer({
    container: '#video-container',
  });
  player.play({
    vid: vid,
  });
  TGDialogS('diaVideo');
}
$(".dialog-video .dialog-close").click(function () {
  $("#video-container").html('');
  player.destroy();
  closeDialog();
})


/**
 * 判断pc还是移动端
 * @returns {boolean}
 */
function isPC() {
  if (/Android|webOS|iPhone|iPod|BlackBerry|iPad/i.test(navigator.userAgent)) {
    return false
  } else {
    return true
  }
}

// 广告滑动
var promoHoverLock = true;
var promoSwiper = new Swiper('.promo-swiper', {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  init: false,
  autoplay: {
    disableOnInteraction: false,
  },
  on: {
    slideChange: function () {
      $('.promo-pagination span').removeClass('on').eq(this.realIndex).addClass('on')
    },
  },
})

// 无畏契约大师赛滑动
var competitionSwiper = new Swiper('.competition-swiper', {
  slidesPerView: 'auto',
  freeMode: true,
  init: false,
})

// 职业名
const occupation = {
  "哨卫": 1,
  "先锋": 2,
  "决斗": 3,
  "控场": 4
}
// 修改英雄资料
window.getHeroData = function (id) {
  // 通过接口获取到处理过的定义在window下 所有英雄数据
  if (window.allHeroDataObj) {
    $('.hero-message .hero-name').text(window.allHeroDataObj[id].name);
    if (window.allHeroDataObj[id].agent) {
      $('.hero-message .message-position .icon-position').removeClass().addClass('icon-position').addClass('icon-position' + occupation[window.allHeroDataObj[id].agent.position_name])
      $('.hero-message .message-position span').text(window.allHeroDataObj[id].agent.position_name);
      $('.hero-message .message-introduction').text(window.allHeroDataObj[id].agent.desc);
    }
  }
}


// 英雄选择滑动
var heroActiveTimeOut = ''
var isNoFirstIn = false;
var heroSelectNum = 0;
var heroSelectSwiper = new Swiper('.hero-select-swiper', {
  slidesPerView: 'auto',
  direction: 'vertical',
  loop: true,
  centeredSlides: true,
  slideToClickedSlide: true,
  grabCursor: true,
  init: false,
  on: {
    slideChangeTransitionStart: function () {
      clearTimeout(heroActiveTimeOut)
      $('.hero-message').removeClass('active');
      $('.hero-bg-main .hero-bg').removeClass('active').eq(heroSelectNum).addClass('show');
    },
    slideChangeTransitionEnd: function () {
      if (isNoFirstIn) {
        heroActiveTimeOut = setTimeout(() => {
          $('.hero-message').addClass('active');
          $('.hero-bg-main .hero-bg').removeClass('show').eq(this.realIndex).addClass('active');
          heroSelectNum = this.realIndex
          // $('.hero-message .btn-details').attr('href','./game-data.html?pageType=1&&heroId='+$(this.slides[this.activeIndex]).attr('data-id'));
          $('.hero-message .btn-details').attr('href', '//val.qq.com/game-data.html?pageType=1&&heroId=' + $(this.slides[this.activeIndex]).attr('data-id'));
          $('.hero-message .btn-details').attr('data-hid', $(this.slides[this.activeIndex]).attr('data-id'));
          $('.hero-message .btn-details').attr('data-name', $(this.slides[this.activeIndex]).find('b').text());
          getHeroData($(this.slides[this.activeIndex]).attr('data-id'));
        }, 650);
      } else {
        // $('.hero-message .btn-details').attr('href','./game-data.html?pageType=1&&heroId='+$(this.slides[this.activeIndex]).attr('data-id'));
        $('.hero-message .btn-details').attr('href', '//val.qq.com/game-data.html?pageType=1&&heroId=' + $(this.slides[this.activeIndex]).attr('data-id'));
        $('.hero-message .btn-details').attr('data-hid', $(this.slides[this.activeIndex]).attr('data-id'));
        $('.hero-message .btn-details').attr('data-name', $(this.slides[this.activeIndex]).find('b').text());
      }
      isNoFirstIn = true;
    },
  },
})

$('.hero-message .btn-details').on('click', function () {
  var hid = $(this).attr('data-hid')
  var heroName = $(this).attr('data-name').replace('/','-')
  LOLSendClickAT('btn', 'hero-details' + hid, '了解详情-' + heroName)
})

// 武器皮肤滑动
// var weaponSwiper = new Swiper('.weapon-swiper', {
//   slidesPerView: 'auto',
//   loop: true,
//   centeredSlides: true,
//   slideToClickedSlide: true,
//   navigation: {
//     nextEl: '.weapon-button-next',
//     prevEl: '.weapon-button-prev',
//   },
// })

// 地图滑动
var mapBgSwiper = new Swiper('.map-bg-swiper', {
  slidesPerView: 1,
  speed: 600,
  loop: true,
  init: false,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  lazy: {
    loadPrevNext: true,
  },
  on: {
    transitionStart: function () {
      if (window.customMaps) {
        var currentMap = window.customMaps[this.realIndex];
        $('.btn-map-link span').text(currentMap.name);
        $('.btn-map-link').attr({href:currentMap.src, 'data-map-name':currentMap.name});
        return;
      }
      var linkText = $(this.slides[this.activeIndex]).attr('data-ename') + ':' + $(this.slides[this.activeIndex]).attr('data-name')
      $('.btn-map-link span').text(linkText)
      $('.btn-map-link').attr('href', '//val.qq.com/game-data.html?pageType=3&mapId=' + (Number(this.realIndex) + 1));
      $('.btn-map-link').attr('data-map-name', $(this.slides[this.activeIndex]).attr('data-ename'));
    }
  },
})
// 地图下一页
$('.btn-map-next').click(function () {
  mapBgSwiper.slideNext();
})
$('.btn-map-link').click(function () {
  var mapName = $(this).attr('data-map-name')
  LOLSendClickAT('btn', 'map-link' + mapName, '地图-' + mapName)
})


// 新闻tab切换、视频tab切换
$('.news-tab, .v-tab-list').on('click', 'a', function () {
  $(this).addClass('on').siblings().removeClass('on')
  var num = $(this).attr('data-num')
  if(num == '125139'){
    mainNews();
  }else{
    changeMainNews(num)
  }
})

window.getGunMessage = function (typeId, NumId) {
  if (window.gunsTypeList) {
    if (window.gunsTypeList[typeId][NumId].gun) {
      $('.weapon-bg .weapon-bimg').html('<img src="' + window.gunsTypeList[typeId][NumId].icon + '" alt="">')
      $('.weapon-message .weapon-bname').text(window.gunsTypeList[typeId][NumId].name);
      $('.weapon-message .weapon-price span').text(window.gunsTypeList[typeId][NumId].gun.price);
      $('.weapon-feature-type').text(window.gunsTypeList[typeId][NumId].gun.type_name);
      $('.weapon-feature-mode').text(window.gunsTypeList[typeId][NumId].gun.main_firing_mode);
      $('.weapon-feature-penetration').text(window.gunsTypeList[typeId][NumId].gun.penetration_name);
    }
  }
}

// 武器选择切换
$('.weapon-select-box').on('click', '.btn-select-weapon', function (e) {
  var weaponType = $(this).attr('data-type')
  var weaponNum = $(this).attr('data-num')
  var ename = $(this).attr('data-ename');
  var name = $(this).attr('data-name');

  $('.weapon-sbox').removeClass('on')
  $(this).parent().addClass('on')
  $('.weapon-tab a').removeClass('on')
  $('.weapon-tab a[data-type=' + weaponType + ']').addClass('on')
  getGunMessage(weaponType, weaponNum)

  // 核心逻辑：如果是页面加载调用的 trigger('click')，e.isTrigger 为 true，跳过上报；
  // 只有用户真实点击时才执行上报。
  if (!e.isTrigger && ename && name) {
    LOLSendClickAT('btn', 'weapon-select-' + ename, name);
  }
})


function gsapInit() {
  gsap.set('.promo-swiper', {
    y: 50,
    opacity: 0
  })
  gsap.set('.news-part', {
    y: 50,
    opacity: 0
  })
  gsap.set('.v-title-tab', {
    y: 50,
    opacity: 0
  })
  gsap.set('.video-item-list', {
    y: 30,
    opacity: 0
  })

  gsap.set('.competition-title', {
    y: 50,
    opacity: 0
  })
  gsap.set('.competition-swiper', {
    x: 30,
    opacity: 0
  })

  gsap.set('.hero-select-swiper', {
    x: 50,
    opacity: 0
  })
  gsap.set('.hero-title', {
    y: 50,
    opacity: 0
  })
  gsap.set('.h-icon-map', {
    y: 50,
    opacity: 0
  })

  gsap.set('.weapon-title', {
    y: 50,
    opacity: 0
  })
  gsap.set('.weapon-tab', {
    y: 50,
    opacity: 0
  })
  gsap.set('.weapon-select-box', {
    y: 50,
    opacity: 0
  })
  gsap.set('.weapon-show', {
    y: 50,
    opacity: 0
  })
  gsap.set('.weapon-bimg', {
    x: 50,
    opacity: 0
  })
  gsap.set('.weapon-bname', {
    x: 50,
    opacity: 0
  })
  gsap.set('.weapon-price', {
    x: 50,
    opacity: 0
  })
  gsap.set('.weapon-feature', {
    x: 50,
    opacity: 0
  })
  gsap.set('.btn-know-more', {
    x: 50,
    opacity: 0
  })

  // gsap.set('.weapon-swiper-page', {
  //   y: 50,
  //   opacity: 0
  // })
  // gsap.set('.weapon-swiper', {
  //   y: 50,
  //   opacity: 0
  // })

  gsap.set('.map-title', {
    y: 50,
    opacity: 0
  })
  gsap.set('.btn-map-next', {
    x: -50,
    opacity: 0
  })
}

var promoNewsOnce = true;
var videoPartOnce = true;
var videoItemListOnce = true;
var heroBgMainOnce = true;
var weaponCenterOnce = true;
var weaponMessageOnce = true;
var competitionOnce = true;
var weaponSwiperOnce = true;
var mapMaskOnce = true;

window.screenHeight = window.innerHeight || document.documentElementElement || document.body.clientHeight; //屏幕可视高度
$(window).on('scroll', function () {
  // 掌盟二维码判断显示
  var cont2Top = $('.cont2')[0].getBoundingClientRect().top
  if (cont2Top < window.screenHeight * 0.5) {
    $('.float-right-pd').addClass('showTop');
    $('.float-right-zm').addClass('showTop');
    $('.float-nightmarket').addClass('showTop');
    $('.float-left-community').removeClass('showTop').addClass('hide');
  } else {
    $('.float-right-pd').removeClass('showTop');
    $('.float-right-zm').removeClass('showTop');
    $('.float-nightmarket').removeClass('showTop');
    $('.float-left-community').removeClass('hide').addClass('showTop');
  }

  if (promoNewsOnce) {
    var promoNewsTop = $('.promo-news')[0].getBoundingClientRect().top
    if (isPC()) {
      if (promoNewsTop < window.screenHeight * 0.8) {
        gsap.to('.promo-swiper', {
          y: 0,
          opacity: 1,
          duration: 0.8
        })
        gsap.to('.news-part', {
          y: 0,
          opacity: 1,
          duration: 0.8
        })
        promoNewsOnce = false;
      }
    } else {
      if (promoNewsTop < window.screenHeight * 0.8) {
        gsap.to('.promo-swiper', {
          y: 0,
          opacity: 1,
          duration: 0.8
        })
      }
      if (promoNewsTop < window.screenHeight * 0.5) {
        gsap.to('.news-part', {
          y: 0,
          opacity: 1,
          duration: 0.8
        })
        promoNewsOnce = false;
      }
    }
  }

  if (videoPartOnce) {
    var videoPartTop = $('.video-part')[0].getBoundingClientRect().top
    if (videoPartTop < window.screenHeight * 0.84) {
      gsap.to('.v-title-tab', {
        y: 0,
        opacity: 1,
        duration: 0.8
      })
    }
    if (videoPartTop < window.screenHeight * 0.80) {
      gsap.to('.video-item-list', {
        y: 0,
        opacity: 1,
        duration: 0.8
      })
      videoPartOnce = false;
    }
  }

  if (heroBgMainOnce) {
    var heroBgMainTop = $('.hero-bg-main')[0].getBoundingClientRect().top
    var heroMessageTop = $('.hero-message')[0].getBoundingClientRect().top
    if (isPC()) {
      if (heroBgMainTop < window.screenHeight * 0.6) {
        gsap.to('.hero-title', {
          y: 0,
          opacity: 1,
          duration: 0.8
        })
        gsap.to('.hero-select-swiper', {
          x: 0,
          opacity: 1,
          duration: 0.8
        })
        gsap.to('.h-icon-map', {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2
        })
        // $('.hero-bg-main .hero-bg').removeClass('active').eq(window.newHeroIndex).addClass('active');
        $('.hero-message').addClass('active');
        heroBgMainOnce = false;
      }
    } else {
      if (heroBgMainTop < window.screenHeight * 0.6) {
        gsap.to('.hero-title', {
          y: 0,
          opacity: 1,
          duration: 0.8
        })
        gsap.to('.hero-select-swiper', {
          x: 0,
          opacity: 1,
          duration: 0.8
        })
        gsap.to('.h-icon-map', {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2
        })
        // $('.hero-bg-main .hero-bg').removeClass('active').eq(window.newHeroIndex).addClass('active');
      }
      if (heroMessageTop < window.screenHeight * 0.82) {
        $('.hero-message').addClass('active');
        heroBgMainOnce = false;
      }
    }
  }

  if (weaponCenterOnce) {
    var weaponCenterTop = $('.weapon-center')[0].getBoundingClientRect().top
    if (weaponCenterTop < window.screenHeight * 0.8) {
      gsap.to('.weapon-title', {
        y: 0,
        opacity: 1,
        duration: 0.8
      })
      gsap.to('.weapon-tab', {
        y: 0,
        opacity: 1,
        duration: 0.8
      })
    }
    if (weaponCenterTop < window.screenHeight * 0.6) {
      gsap.to('.weapon-select-box', {
        y: 0,
        opacity: 1,
        duration: 0.8
      })
      gsap.to('.weapon-show', {
        y: 0,
        opacity: 1,
        duration: 0.8
      })
    }
    if (isPC()) {
      if (weaponCenterTop < window.screenHeight * 0.3) {
        gsap.to('.weapon-bimg', {
          x: 0,
          opacity: 1,
          duration: 0.8
        })
        weaponCenterOnce = false;
      }
    } else {
      if (weaponCenterTop < window.screenHeight * 0.5) {
        gsap.to('.weapon-bimg', {
          x: 0,
          opacity: 1,
          duration: 0.8
        })
        weaponCenterOnce = false;
      }
    }
  }

  if (weaponMessageOnce) {
    var weaponMessageTop = $('.weapon-message')[0].getBoundingClientRect().top
    if (weaponMessageTop < window.screenHeight * 0.8) {
      gsap.to('.weapon-bname', {
        x: 0,
        opacity: 1,
        duration: 0.8
      })
      gsap.to('.weapon-price', {
        x: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.1
      })
      gsap.to('.weapon-feature', {
        x: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.2
      })
      gsap.to('.btn-know-more', {
        x: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.2
      })
      weaponMessageOnce = false;
    }
  }

  if (competitionOnce) {
    var competitionTop = $('.competition-part')[0].getBoundingClientRect().top
    if (competitionTop < window.screenHeight * 0.85) {
      gsap.to('.competition-title', {
        y: 0,
        opacity: 1,
        duration: 0.8
      })
    }
    if (competitionTop < window.screenHeight * 0.8) {
      gsap.to('.competition-swiper', {
        x: 0,
        opacity: 1,
        duration: 0.8
      })
      competitionOnce = false;
    }
  }

  // if (weaponSwiperOnce) {
  //   var weaponSwiperTop = $('.weapon-swiper-content')[0].getBoundingClientRect().top
  //   if (weaponSwiperTop < window.screenHeight * 0.8) {
  //     gsap.to('.weapon-swiper-page', {
  //       y: 0,
  //       opacity: 1,
  //       duration: 0.8
  //     })
  //     gsap.to('.weapon-swiper', {
  //       y: 0,
  //       opacity: 1,
  //       duration: 0.8
  //     })
  //     weaponSwiperOnce = false;
  //   }
  // }

  if (mapMaskOnce) {
    var mapMaskTop = $('.map-mask')[0].getBoundingClientRect().top
    if (mapMaskTop < window.screenHeight * 0.8) {
      gsap.to('.map-title', {
        y: 0,
        opacity: 1,
        duration: 0.8
      })
      gsap.to('.btn-map-next', {
        x: 0,
        opacity: 1,
        duration: 0.8
      })
      mapMaskOnce = false;
    }
  }

});

var weaponSelectSwiper = '';

function init() {
  if (isPC()) {
    // 武器选择滑动
    weaponSelectSwiper = new Swiper('.weapon-select-swiper', {
      slidesPerView: 'auto',
      direction: 'vertical',
      resistanceRatio: 0,
      freeMode: true,
      mousewheel: true,
      init: false,
    })

    $('.promo-pagination').on('mouseenter', 'span', function () {
      var idx = $(this).index() + 1;
      promoSwiper.slideTo(idx, 600, false)
    })

  } else {
    weaponSelectSwiper = new Swiper('.weapon-select-swiper', {
      slidesPerView: 'auto',
      resistanceRatio: 0,
      freeMode: true,
      init: false,
    })

    $('.promo-pagination').on('click', 'span', function () {
      var idx = $(this).index() + 1;
      promoSwiper.slideTo(idx, 600, false)
    })

  }
}
init()
// 武器tab切换
$('.weapon-tab').on('click', 'a', function () {
  $(this).addClass('on').siblings().removeClass('on')
  var idx = $(this).index()
  weaponSelectSwiper.slideTo(idx, 600, false);
})

// 0710iu 登录 2026.8.13 先注释 号码包下载数据收集功能，因怕污染download数据上报
// 获取url参数
// window.onload = function(){
//   // 进入页面数据上报
//   let adtag   = getQueryString('adtag')
//   let lkey = getQueryString('lkey')
//   const appid = 'wx527960167fe1c1b3'
//   if(isPC()){
//       if(lkey){
//         milo.ready(function () {
//             need('biz.login', function (LoginManager) {
//                 window.LoginManager = LoginManager
//                 LoginManager.checkLogin(
//                     function (userInfo) {
//                         console.log(userInfo)
//                         var isdown = localStorage.getItem('download')
//                         window.userInfo = userInfo;
//                         if(isdown === 'true'){
//                             localStorage.setItem('download', false)
//                             window.location.href = 'https://down.val.qq.com/aclos/installation/1.0.4/VALORANT_CN_installer_v1.0.4.0_qdpc.exe'
//                             LOLSendClickAT('btn','download'+adtag,'下载游戏已登录');
//                             if(userInfo.loginType === 'wx'){
//                                 EAS.SendClick({ e_c: 'val.os.logined'+adtag, c_t: 4,openid: userInfo.openid,ext1:appid});
//                             }
//                             if(userInfo.loginType === 'qq'){
//                                 EAS.SendClick({ e_c: 'val.os.logined'+adtag, c_t: 4,uin: userInfo.uin,ext1:appid});
//                             }
//                         }
//                     },
//                     function () {}
//                 );
//             });
//         });
//         $('.cont1 .kv-btn-act1').click(function(){
//             LoginManager.checkLogin(function(userInfo){
//                 // 如果点击时已有登录态
//                 window.location.href = 'https://down.val.qq.com/aclos/installation/1.0.4/VALORANT_CN_installer_v1.0.4.0_qdpc.exe'
//                 // $('.cont1 .kv-btn-act1').attr('href', window.location.href);
//                 LOLSendClickAT('btn','download'+adtag,'下载游戏已登录');
//                 if(userInfo.loginType === 'wx'){
//                     EAS.SendClick({ e_c: 'val.os.download'+adtag, c_t: 4,openid: userInfo.openid,ext1:appid})
//                 }
//                 if(userInfo.loginType === 'qq'){
//                     EAS.SendClick({ e_c: 'val.os.download'+adtag, c_t: 4,uin: userInfo.uin,ext1:appid})
//                 }
//             },function(){
//                 // 如果点击时没有登录态
//                 $('.cont1 .kv-btn-act1').attr('href','javascript:;')
//                 LOLSendClickAT('btn','download'+adtag,'下载游戏未登录')
//                 TGDialogS('selectLogin')
//                 localStorage.setItem('download', true)
//             })
//         })
//       }
//   }else{
//       if(lkey){
//           alert('请用电脑搜索无畏契约下载')
//           $('.cont1 .kv-btn-act1').attr('href',"javascript:alert('请用电脑搜索无畏契约下载');")
//           LOLSendClickAT('btn','download'+adtag,'移动端下载游戏')
//       }
//   }
// }

if (isPC()) {
  var adaptViewport = (function () {
    function detectIE() {
      var ua = window.navigator.userAgent;
      var msie = ua.match(/MSIE (\d+)/g);
      if (msie != null) {
        return parseInt(msie[0].match(/\d+/g)[0]);
      }
      // IE 11
      var trident = ua.indexOf('Trident/');
      if (trident > 0) {
        var rv = ua.indexOf('rv:');
        return parseInt(ua.substring(rv + 3, ua.indexOf('.', rv)), 10);
      }
      return false;
    }
    var minWidth = 150; // 最小宽度
    var maxWidth = 3840; // 最大宽度
    var designWidth = 1920; // 设计稿宽度
    var isFirefox = navigator.userAgent.indexOf("Firefox") != -1
    var ieVersion = detectIE();
    var zoom = 1;

    function resize() {
      // doc.clientWidth不包含滚动栏宽度
      var ww = document.documentElement.clientWidth || window.innerWidth;
      var realWid = Math.min(Math.max(ww, minWidth), maxWidth);
      zoom = realWid / designWidth;
      if (ieVersion && ieVersion < 9) {
        return;
      }
      // firefox不支持zoom. ie9,10,11 zoom表现奇怪
      if (isFirefox || ieVersion >= 9) {
        if (zoom !== 1) {
          if (!$('.wrapper').parent().hasClass('wrapper-scale')) {
            $('.wrapper').wrap('<div class="wrapper-scale"></div>')
            $('.wrapper').attr('data-originHeight', $('.wrapper').outerHeight())
          }
          if(zoom < 1){
            var wrapHeight = $('.wrapper').outerHeight() * zoom
          }
          var transformOrigin = '0% 0%';
          // 页面最外层容器缩放
          $('.wrapper').css({
            'width': designWidth,
            'transform': 'scale(' + zoom + ')',
            'transform-origin': transformOrigin,
            'margin-left': 0
          });
          $('.wrapper-scale').css({
            'width': designWidth,
            'height':wrapHeight,
            'overflow': 'hidden'
          })
        }
      } else {
        // 页面最外层容器缩放
        $('.wrapper').css({
          'width': designWidth,
          'zoom': zoom
        });
      }
    }
    resize();
    window.onresize = resize;

    return {
      zoom: zoom
    }
  })();
}

var serverTime;
var countdown = null;
var activityData = null; // 存储活动数据
var dataRefreshInterval = 300000; // 每5分钟刷新数据（单位：毫秒）
var isCriticalTime = false;
let isFetching = false;

window.addEventListener("load", function() {
  Milo.loadScript('//apps.game.qq.com/CommArticle/app/reg/gdate.php', function () {
    serverTime = new Date(json_curdate.replace(/-/g, '/')).getTime();

    // 初始加载时获取活动数据
    fetchActivityData();
    // 启动定时器更新时间和倒计时
    countdown = setInterval(function() {
      serverTime += 1000;
      updateCountdown();
    }, 1000);
    // 定期刷新活动数据
    setInterval(fetchActivityData, dataRefreshInterval);
  });
});

// 获取活动数据
function fetchActivityData() {
  $.ajax({
    url: 'https://api.val.qq.com/go/agame/resource/banner?bannerid=night_market_activities',
    method: 'GET',
    dataType: 'json',
    success: function (res) {
      activityData = res.data[0];
      console.log(activityData);
      if (!activityData) return;
      $('.btn-nightmarket-img').attr('href', activityData.intent);
      $('.btn-nightmarket-img img').attr('src', activityData.imgUrl);
      $('.btn-nightmarket').attr('href', activityData.intent);
      // 重置标记
      isFetching = false; // 请求完成
      const newTimeDiff = new Date(activityData.activityCountDownEndTime).getTime() - serverTime;
      isCriticalTime = newTimeDiff < 60000;
    },
    error: function (error) {
      console.log('数据获取失败:', error);
      isFetching = false;
    },
  });
}

// 更新倒计时显示
function updateCountdown() {
  if (!activityData) return; // 无数据时不处理

  $('.float-nightmarket').removeClass('hide');

  const startTime = new Date(activityData.activityStartTime).getTime();
  const countDownEndTime = new Date(activityData.activityCountDownEndTime).getTime();
  const endTime = new Date(activityData.activityEndTime).getTime();

  const timeStart = startTime - serverTime;
  const timeDiff = countDownEndTime - serverTime;
  const timeOver = endTime - serverTime;
  // console.log('timeStart',timeStart,'timeDiff',timeDiff,'timeOver',timeOver);

  // 当剩余时间首次进入1分钟范围且未在请求中时触发请求
  if (timeDiff < 60000 && !isCriticalTime && !isFetching) {
    isCriticalTime = true;
    isFetching = true; // 标记为请求中
    fetchActivityData();
  }

  // 如果时间被重置（如活动延长），恢复标记
  if (timeDiff >= 60000) {
    isCriticalTime = false;
  }

  if (timeStart > 0 || timeOver <= 0) {
    $('.float-nightmarket').addClass('hide');
    clearInterval(countdown);
    return;
  }

  if (timeDiff <= 0) {
    $('.float-nightmarket .nightmarket-text').html('现已开启，<br>登录游戏立刻翻牌！').addClass('active');
    clearInterval(countdown);
    return;
  }

  // 计算并显示剩余时间
  const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  $('.float-nightmarket .nightmarket-text').html(`开启倒计时:<br><em>${days}</em>天<em>${hours}</em>小时`);
}

function getGunType(id) {
  for (const type in window.gunsTypeList) {
    const found = window.gunsTypeList[type].find(item => item.id === id);
    if (found) return type; // 找到就返回类型名称
  }
  return null; // 未找到
}
// 指定默认展示枪械
function defaultShowGun(id) {
  var gunType = getGunType(id);
  var slideIdx = null;
  switch (gunType) {
    case '佩枪':
      slideIdx = 0;
      break;
    case '冲锋枪':
      slideIdx = 1;
      break;
    case '霰弹枪':
      slideIdx = 2;
      break;
    case '步枪':
      slideIdx = 3;
      break;
    case '狙击枪':
      slideIdx = 4;
      break;
    case '机枪':
      slideIdx = 5;
      break;
    default:
      slideIdx = null;
  }
  // console.log(gunType,slideIdx);
  // weaponSelectSwiper.slideTo(slideIdx);
  $('.btn-select-weapon[data-gunId="' + id + '"]').trigger('click');
  var curSlideIdx = $('.btn-select-weapon[data-gunId="' + id + '"]').closest('.weapon-sbox').index();
  var setTranslate = 0;
  setTranslate += curSlideIdx * 162 + 69;
  for (let i = 0; i < slideIdx; i++) {
    setTranslate += $(weaponSelectSwiper.slides[i]).height();
  }
  // console.log(setTranslate);
  weaponSelectSwiper.translateTo(-setTranslate, 300, true, false); 
}

$(window).on('load', function () {
  defaultShowGun(20);
});
