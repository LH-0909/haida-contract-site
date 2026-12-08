const this_HTML = `
  <!-- top start -->
  <div class="top" id="nav_top">
    <a href="https://val.qq.com/main.html" class="logo" alt="海大合同官方网站">
      <img src="https://game.gtimg.cn/images/val/ag_w/vlogo.png" class="vlogo" alt="海大合同官方网站">
    </a>
    <div class="nav-box">
      <div class="nav">
        <a href="https://val.qq.com/main.html" class="nav-a" onclick="LOLSendClickAT('btn','main-link','首页')"><span>首页</span></a>
      </div>
      
      <div class="nav more">
        <a href="javascript:;" class="nav-a" onclick="LOLSendClickAT('btn','game-link','游戏资料')"><span>游戏资料</span></a>
        <div class="child">
          <a class="nav-child-a" href="https://val.qq.com/news.html" onclick="LOLSendClickAT('btn','news-hand-link','新闻资讯')"><span>新闻资讯</span></a>
          <a class="nav-child-a" href="https://val.qq.com/game-data.html?pageType=1" onclick="LOLSendClickAT('btn','hero-link','英雄介绍')"><span>英雄介绍</span></a>
          <a class="nav-child-a" href="https://val.qq.com/game-data.html?pageType=2" onclick="LOLSendClickAT('btn','weapon-link','武器介绍')"><span>武器介绍</span></a>
          <a class="nav-child-a" href="https://val.qq.com/game-data.html?pageType=3" onclick="LOLSendClickAT('btn','map-link','地图介绍')"><span>地图介绍</span></a>
          <a class="nav-child-a" href="https://val.qq.com/act/a20250228timeline/" onclick="LOLSendClickAT('btn','version-hand-link','版本专题')"><span>版本专题</span></a>
          <a class="nav-child-a" href="https://val.qq.com/newsdetails.html?docid=11518297474917093593&goback=main" onclick="LOLSendClickAT('btn','nightmarket-rule','夜市规则')"><span>夜市规则</span></a>
          <a class="nav-child-a" href="https://val.qq.com/act/a20250102NewUserGuide/page3.html" onclick="LOLSendClickAT('btn','FAQ','常见FAQ')"><span>常见FAQ</span></a>
          <a class="nav-child-a" href="https://val.qq.com/wallpaper.html" onclick="LOLSendClickAT('btn','gallery-link','官方画廊')"><span>官方画廊</span></a>
        </div>
      </div>
      <div class="nav">
        <a href="https://val.qq.com/act/a20250102NewUserGuide/" target="_blank" class="nav-a" onclick="LOLSendClickAT('btn','new-user-guide-link','新手站')"><span>新手站</span></a>
      </div>
      <div class="nav more nav-valmall">
        <a href="javascript:;" class="nav-a" onclick="LOLSendClickAT('btn','active-center-link','活动中心')">
          <span>活动中心</span>
        </a>
        <div class="child">
          <a class="nav-child-a" target="_blank" href="https://val.qq.com/activity.html" onclick="LOLSendClickAT('btn','active-prefecture-link','活动专区')"><span>活动专区</span></a>
          <a class="nav-child-a" target="_blank" href="https://val.qq.com/act/a20240506ranking/index.html" onclick="LOLSendClickAT('btn','watan-yingye','瓦探营业')"><span>瓦探营业厅</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/findnetbar/" onclick="LOLSendClickAT('btn','findcafe','找特权网吧')"><span>找特权网吧</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/act/a20231012confirm/index.html" onclick="LOLSendClickAT('btn','colleges','高校特权认证')"><span>高校特权认证</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/netbar/index.html#/?adtag=official" onclick="LOLSendClickAT('btn','joincafe','加盟特权网吧')"><span>加盟特权网吧</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/new/?cdkey=2025DAWA" onclick="LOLSendClickAT('btn','newbiecard','新手卡')"><span>新手卡</span></a>
        </div>
      </div>
      
      <div class="nav more nav-valmall">
        <a href="javascript:;" class="nav-a" onclick="LOLSendClickAT('btn','valmall','商城购买top')">
          <span>商城购买</span>
          <em id="mallSlogan"></em>
        </a>
        <div class="child">
            <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/act/mall/index.html?adtag=1000&e_code=292000002" onclick="LOLSendClickAT('btn','gift-valmall','礼包直购')"><span>礼包直购</span></a>
            <a class="nav-child-a" id="navVctmall" target="_blank" ref="nofollow" href="https://val.qq.com/act/a20250110vctsale/index.html" onclick="LOLSendClickAT('btn','gift-vctmall','2026vct礼包')"><span>2026队伍礼包</span></a>
            <a class="nav-child-a" target="_blank" ref="nofollow" href="${isPC() ? 'https://valmall.qq.com' : 'https://valmall-wx.qq.com'}" onclick="LOLSendClickAT('btn','rim-valmall','周边商城')"><span>周边商城</span></a>
            <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/newplayer" onclick="LOLSendClickAT('btn','gift-newplayer','新瓦礼包')"><span>新瓦礼包</span></a>
        </div>
      </div>
      <div class="nav more">
        <a href="javascript:;" class="nav-a" onclick="LOLSendClickAT('btn','kfzz','安全自助')"><span>安全自助</span></a>
        <div class="child">
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://kf.qq.com/touch/kfgames/A10726/v2/PCweb/conf/index.html?scene_id=CSCE20231214172746GhyqszbJ" onclick="LOLSendClickAT('btn','kfzq','客服专区')"><span>客服专区</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/act/a20230727rename/" onclick="LOLSendClickAT('btn','zzgm','自助改名')"><span>自助改名</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/act/a20230705valsecurity/index.html" onclick="LOLSendClickAT('btn','valsecurity','无畏安全站')"><span>无畏安全站</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/act/a20250106PhoneNumberCollect/index.html" onclick="LOLSendClickAT('btn','bindphonelink','绑定手机领福利')"><span>绑定手机领福利</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/cp/a20251114JusticePatrolTeam/index.html" onclick="LOLSendClickAT('btn','patrol','正义巡查')"><span>正义巡查</span></a>
        </div>
      </div>
      <div class="nav more">
        <a href="javascript:;" class="nav-a" onclick="LOLSendClickAT('btn','competition-link','电竞赛事')"><span>电竞赛事</span></a>
        <div class="child">
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://vct.qq.com/" onclick="LOLSendClickAT('btn','competition-link','赛事主站')"><span>赛事主站</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://val.qq.com/act/a20230829match/index.html" onclick="LOLSendClickAT('btn','national-competition','全国大赛')"><span>全国大赛</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://vct.qq.com/news_details.html?docId=2596971118018918224&gameId=1000045" onclick="LOLSendClickAT('btn','jieshuozhuchi-recruitment','解说主持招募')"><span>解说主持招募</span></a>
          <a class="nav-child-a" target="_blank" ref="nofollow" href="https://vct.qq.com/news_details.html?docId=6791614071217856982&gameId=1000051" onclick="LOLSendClickAT('btn','referee-recruitment','赛事裁判招募')"><span>赛事裁判招募</span></a>
        </div>
      </div>
    </div>
    <div class="login-box" style="display: ${showLoginBox() ? 'block' : 'none'};">
      <!-- 登录状态 -->
      <div class="login">
        <section class="loginContainer">
          <div id="milo-logined" style="display: none;">
            欢迎您，<span id="milo-userUin"></span>
            <div id="milo-binded" style="display: none;">
              <span id="milo-areaName"></span> <span id="milo-roleName"> </span>
              <a id="milo-changeArea" href="javascript:;">【切换大区】</a>
            </div>
            <div id="milo-unbind" style="display: none;">
              <a id="milo-commitArea" href="javascript:;">【绑定大区】</a>
            </div>
            <a id="milo-logout" href="javascript:void(0);">【注销】</a>
          </div>
          <a
            id="milo-unlogin"
            class="login-btn"
            href="javascript:login()"
          >【请登录】</a>
        </section>
      </div>
    </div>
    <!--<a href="https://val.qq.com/act/a20230301act/index.html?adtag=1000" class="btn-booking pc" target="_blank" onclick="LOLSendClickAT('btn','btn-booking','预约')"><span>预约</span></a>-->
    <!--<a href="https://val.qq.com/act/a20230607query/index.html?exchangeType=1" class="btn-comm btn-query pc" target="_blank" onclick="LOLSendClickAT('btn','query','资格查询');">
      <span class="btn-text">资格查询</span><span class="btn-square"><i></i></span>
    </a>-->
    <a href="https://valm.qq.com/" class="btn-gotovlam" target="_blank" onclick="LOLSendClickAT('btn','gotovlam','前往手游')">前往手游</a>
    <a href="https://val.qq.com/download.html" class="download pc" target="_blank" onclick="LOLSendClickAT('btn','download','下载游戏')">下载游戏</a>
    <a href="javascript:;" class="btn-spread h5">
      <span></span>
      <span></span>
      <span></span>
    </a>
  </div>
  <!-- top end -->

  <!-- 选择登录弹窗 -->
  <div class="dialog dialog-login-select" id="selectLogin">
    <a class="dialog-close" href="javascript:closeDialog();" onclick="LOLSendClickAT('btn','btn-close','关闭')"></a>
    <p class="dialog-title">请选择登录账号</p>
    <div class="login-box">
      <a id="btn_wxlogin" href="javascript:void(0);" title="微信登陆" onclick="LOLSendClickAT('btn','btn_wx','微信登录')">
        <div class="img-box"><img alt="微信" src="//game.gtimg.cn/images/val/weixin.png" /></div>
        <span>微信登录</span>
      </a>
      <a id="ptLoginBtn" href="javascript:void(0)" title="QQ登录" onclick="LOLSendClickAT('btn','btn_qq','QQ登录')">
        <div class="img-box"><img alt="QQ" src="//game.gtimg.cn/images/val/qq.png" /></div>
        <span>QQ登录</span>
      </a>
    </div>
  </div>

  <!-- h5浏览器打开显示弹窗 -->
  <div class="dialog dialog-copy" id="diaCopy">
    <a class="dialog-close" href="javascript:closeDialog();" onclick="LOLSendClickAT('btn','btn-close','关闭')"></a>
    <p class="dia-text">请复制本链接至微信打开，<br />并在微信内进行登录~</p>
    <a class="btn btn-copy" href="javascript:;" onclick="LOLSendClickAT('btn','btn-commit','复制链接')">
      <div class="btn-cent">
        <span class="btn-hover"></span>
        <span class="text">复制链接</span>
      </div>
    </a>
  </div>
  <!-- pc 微信登陆提示 -->
  <div class="dialog dialog-code" id="diaWxCode">
    <a class="dialog-close" href="javascript:closeDialog();" onclick="LOLSendClickAT('btn','btn-close','关闭')"></a>
    <img src="//game.gtimg.cn/images/val/wxCode.png" />
    <p class="dia-text">请使用微信扫码进入移动端官网</p>
  </div>
  <!-- 海大合同 -->
  <div class="dialog-attention dialog" id="payAttention">
    <a class="dialog-close" href="javascript:closeDialog();" onclick="LOLSendClickAT('btn','btn-close','关闭')"></a>
    <p class="dialog-title">欢迎加入 海大合同!</p>
    <p class="dia-text">诚邀您留下电话，更快掌握一手信息及福利，<br />还有机会优先获取游戏体验资格哦~</p>
    <div class="tel-box">
      <label for="phoneNum">手机号</label>
      <input id="phoneNum" placeholder="点击填写手机号码" type="text" maxlength="11" />
    </div>
    <div class="tel-box">
      <label for="code">验证码</label>
      <input id="code" placeholder="点击填写验证码" type="text" maxlength="6" />
      <a href="javascript:Act.sendCode();" class="send_code" id="sendCode" onclick="LOLSendClickAT('btn','send-code','发送验证码')">发送验证码</a>
    </div>
    <a class="btn btn-commit" href="javascript:Act.bindPhone();" onclick="LOLSendClickAT('btn','btn-commit','确认提交')">
      <div class="btn-cent">
        <span class="btn-hover"></span>
        <span class="text">确认提交</span>
      </div>
    </a>
  </div>

  <!-- WX登录提示 -->
  <div class="dialog dialog-question" id="diaWxTips">
    <a class="dialog-close" href="javascript:closeDialog();" onclick="LOLSendClickAT('btn','btn-close-wxlogin','关闭')"></a>
    <p class="dialog-title">欢迎加入海大合同！</p>
    <p class="dia-text">请填写您的手机号，我们将在第一时间向您同步《海大合同》国服的一手消息，<br />后续更有机会优先获得测试体验资格哦！</p>
    <a class="btn btn-commit" href="javascript:TGDialogS('payAttention');" onclick="LOLSendClickAT('btn','btn-commit','立即订阅')">
      <div class="btn-cent">
        <span class="btn-hover"></span>
        <span class="text">前往绑定手机号并订阅</span>
      </div>
    </a>
  </div>

  <!-- QQ登录提示 -->
  <div class="dialog dialog-question" id="diaQqTips">
    <a class="dialog-close" href="javascript:closeDialog();" onclick="LOLSendClickAT('btn','btn-close','关闭')"></a>
    <p class="dialog-title">欢迎加入海大合同！</p>
    <p class="dia-text special-mt65">点击订阅后，我们将在第一时间向您同步《海大合同》国服的一手消息。</p>
    <a class="btn btn-commit" href="javascript:Act.subscribe();" onclick="LOLSendClickAT('btn','btn-commit','立即订阅')" data-type="1">
      <div class="btn-cent">
        <span class="btn-hover"></span>
        <span class="text">订阅!</span>
      </div>
    </a>
  </div>

  <!-- QQ订阅后提示 -->
  <div class="dialog dialog-question" id="diaQqSubscription">
    <a class="dialog-close" href="javascript:closeDialog();" onclick="LOLSendClickAT('btn','btn-close','关闭')"></a>
    <p class="dialog-title">欢迎加入海大合同</p>
    <p class="dia-text special-mt65">订阅成功，感谢您对海大合同的支持！<br />诚邀您留下手机号，后续更有机会优先获得测试体验资格哦！</p>
    <a class="btn btn-commit" href="javascript:TGDialogS('payAttention');" onclick="LOLSendClickAT('btn','btn-commit','前往绑定手机号')">
      <div class="btn-cent">
        <span class="btn-hover"></span>
        <span class="text">前往绑定手机号</span>
      </div>
    </a>
  </div>
  <!-- 绑定手机成功提示 -->
  <div class="dialog dialog-question" id="diaBindSuccess">
    <a class="dialog-close" href="javascript:closeDialog();" onclick="LOLSendClickAT('btn','btn-close','关闭')"></a>
    <p class="dialog-title">欢迎加入海大合同！</p>
    <p class="dia-text special-mt92">订阅成功，感谢您对海大合同的支持！</p>
  </div>
  <!-- 已订阅提示弹窗 -->
  <div class="dialog dialog-already-subscription" id="diaAlreadySubscription">
    <div class="dia-con">
      <p class="dialog-title">欢迎加入海大合同！</p>
      <p class="dia-text special-mt65">您已订阅过海大合同， 无需再次订阅</p>
      <p class="dia-text" id="qq_tips">诚邀您留下手机号，后续更有机会优先获得测试体验资格哦！</p>
      <div class="btn_box">
        <a class="btn btn-confirm" href="javascript:closeDialog();">
          <div class="btn-cent">
            <span class="btn-hover"></span>
            <span class="text">好的</span>
          </div>
        </a>
        <a href="javascript:TGDialogS('payAttention');" class="btn btn_bindPhone" onclick="LOLSendClickAT('btn','btn-bindPhone','前往绑定手机号')" id="btnBindPhoneByQQ">
          <div class="btn-cent">
            <span class="btn-hover"></span>
            <span class="text">前往绑定手机号</span>
          </div>
        </a>
      </div>
      <a class="btn-cancle" href="javascript:TGDialogS('diaCancleSubscription');" onclick="LOLSendClickAT('btn','btn-unsubscribe','我要退订')"> 我要退订 </a>
    </div>
    <a class="dialog-close" href="javascript:closeDialog();" onclick="LOLSendClickAT('btn','btn-close','关闭')"></a>
  </div>

  <!-- 退订提示弹窗 -->
  <div class="dialog dialog-cancle-subscription" id="diaCancleSubscription">
    <div class="dia-con">
      <p class="dia-text special-mt92">确定要退订吗</p>
      <div class="btn-box">
        <a class="btn btn-confirm" href="javascript:closeDialog();">
          <div class="btn-cent">
            <span class="btn-hover"></span>
            <span class="text">不要，我再想想</span>
          </div>
        </a>
        <a class="btn btn-cancle" href="javascript:Act.cancelSubscribe();" onclick="LOLSendClickAT('btn','btn_confirm_unsubscribe','确定，我要退订')">
          <div class="btn-cent">
            <span class="btn-hover"></span>
            <span class="text">确定，我要退订</span>
          </div>
        </a>
      </div>
    </div>
    <a class="dialog-close" href="javascript:closeDialog();" onclick="LOLSendClickAT('btn','btn-close','关闭')"></a>
  </div>
`;

// 引入样式文件
var new_element = document.createElement('link');
new_element.setAttribute('rel', 'stylesheet');
new_element.setAttribute('href', 'https://val.qq.com/css/top.css');
document.body.appendChild(new_element);


// var new_script=document.createElement("script");
// new_script.setAttribute("type","text/javascript");
// new_script.setAttribute("src","./js/eruda.min.js");
// document.body.appendChild(new_script);
// new_script.onload = function() {
//     eruda.init();
// }

var pageFlag = 'main';

function getFileNameBeforeHtml(url) {
  const parts = url.split('/');
  const file = parts[parts.length - 1];
  return file.replace('.html', '');
}
function showLoginBox() {
  curPageFlag = getFileNameBeforeHtml(window.location.href);
  if (curPageFlag == 'download') {
    return true;
  } else {
    return false;
  }
}
/**
 *  动态加载的js
 * @param b
 * @param f
 * @param d
 */
function loadScripts(urlArray, cb) {
  cb = cb || function () {};
  var scriptLoadCount = 0,
    scriptLoadedCount = 0;
  loadScript();

  function loadScript() {
    // var head= document.getElementsByTagName('head')[0];
    var script = document.createElement('script');
    script.type = 'text/javascript';

    var url =
      urlArray[scriptLoadCount].indexOf('?') == -1
        ? urlArray[scriptLoadCount] + '?d=' + Math.random()
        : urlArray[scriptLoadCount] + '&d=' + Math.random();
    script.src = url;
    // console.log(url);
    document.body.appendChild(script);
    scriptLoadCount++;
    // console.log(scriptLoadCount,script.src);
    if (script.readyState) {
      //IE
      script.onreadystatechange = function () {
        if (script.readyState == 'loaded' || script.readyState == 'complete') {
          script.onreadystatechange = null;
          scriptLoadedCount++;
          if (scriptLoadedCount < urlArray.length) {
            loadScript();
          } else if (cb) {
            cb();
          }
        }
      };
    } else {
      //Others
      script.onload = function () {
        scriptLoadedCount++;
        if (scriptLoadedCount < urlArray.length) {
          loadScript();
        } else if (cb) {
          cb();
        }
      };
    }
  }
}

/**
 * 判断pc还是移动端
 * @returns {boolean}
 */
function isPC() {
  if (/Android|webOS|iPhone|iPod|BlackBerry|iPad/i.test(navigator.userAgent)) {
    return false;
  } else {
    return true;
  }
}

/**
 *  弹窗组件
 * @param e
 * @constructor
 */
function TGDialogS(e) {
  Milo.dialog.show({
      id: e,
      bgcolor: '#000', //背景色
      opacity: 70 // 透明度
  });
  $('body,html').css({
    overflow: 'hidden',
  });
}

/*
 *公共弹窗
 */
function showCommonDia(txt) {
  $('#diaCommon .dia-text').text(txt);
  TGDialogS('diaCommon');
}

function closeDialog(callback) {
  // 利用milo库引入dialog组件
  Milo.dialog.hide();
  $('body,html').css({
    overflow: 'auto',
  });
  if (pageFlag == 'main') {
    $('#phoneNum').val('');
    $('#code').val('');
  }
  callback && callback();
}

/**
 * 判断微信环境
 */
function isWeixin() {
  var ua = window.navigator.userAgent.toLowerCase();
  if (ua.match(/MicroMessenger/i) == 'micromessenger') {
    return true;
  } else {
    return false;
  }
}
/**
 * 配置页面分享 以及pc登录
 */

const isFirstEnter = () => {
  const firstEnter = localStorage.getItem('firstEnter');
  if (firstEnter === '' || firstEnter === null) {
    return true;
  } else {
    return false;
  }
};

const getQueryStr = (name) => {
  var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)');
  var r = window.location.search.substr(1).match(reg);
  if (r != null) {
    return unescape(r[2]);
  }
  return null;
};

const url = pageFlag === 'writerPage' ? 'https://val.qq.com/writer.html' : 'https://val.qq.com/index.html';
if (isPC()) {
  loadScripts(['//ossweb-img.qq.com/images/js/milo_bundle/milo.js'], function () {
    // milo.ready(function () {
    //   need('biz.login', function (LoginManager) {
    //     // qq登录
    //     milo.addEvent(g('ptLoginBtn'), 'click', function () {
    //       LoginManager.login();
    //     });
    //     // 微信登录
    //     milo.addEvent(g('btn_wxlogin'), 'click', function () {
    //       //   if (pageFlag === 'main') {
    //       //     TGDialogS('diaWxCode')
    //       //   } else {
    //       // }
    //       LoginManager.loginByWx({
    //         appId: 'wx527960167fe1c1b3', //必须，如果走托管，建议直接用腾讯游戏服务号的appid
    //         gameDomain: 'val.qq.com', //非必须，跨域调用时必须，腾讯游戏服务号对应的域名是iu.qq.com
    //       });
    //     });
    //     // 注销
    //     milo.addEvent(g('ptLogoutBtn'), 'click', function () {
    //       LoginManager.logout();
    //       $('#receives').text('立即领取');
    //       $('#receive').attr("class","btn-get-dlaward");
    //       if (pageFlag == 'main') {
    //         $('#btnSubsc').attr('href', 'javascript:Act.init();');
    //         $('#btnSubsc .text').text('立即订阅国服消息');
    //       }
    //       localStorage.setItem('firstEnter', '');
    //       console.log('已注销!!!');
    //     });
    //     LoginManager.checkLogin(
    //       function (userinfo) {
    //         //此处返回用户的基本信息
    //         console.log('已登录：\n', userinfo);
    //         if (pageFlag == 'main') {
    //           //   Act.init(userinfo.loginType)
    //           //   Act.pageInit()
    //         }
    //       },
    //       function () {
    //         console.log('未登录');
    //         localStorage.setItem('firstEnter', '');
    //         // Act.pageInit()
    //       }
    //     );
    //   });
    // });
  });
} else {
  // document.getElementById('login_qq_span').setAttribute('id','userinfo')

  // 配置页面移动端登录
  loadScripts(
    [
      '//ossweb-img.qq.com/images/js/mobile_bundle/milo.js',
      '//ossweb-img.qq.com/images/js/TGMobileShare/TGMobileShare.min.js',
      '//val.qq.com/js/clipboard.min.js',
    ],
    function () {
      window.ams_login_avoid_conflict = true;
      // milo.ready(function () {
      //   need('biz.login', function (LoginManager) {
      //     // qq登录
      //     milo.addEvent(g('ptLoginBtn'), 'click', function () {
      //       LoginManager.login();
      //     });
      //     //微信登录
      //     const wxConfig = {
      //       redirect_wx_url: '',
      //       appConfig: {
      //         gameDomain: 'val.qq.com', //用于微信登录redirect_uri后端配置与当前页面domain不一致的情况下自动中转兼容，格式：xx.qq.com,默认为空，表示当前页域名和appid具有绑定关系
      //         avoidConflict: true, //默认值为空，判断是否需要校验微信登录态串号，设为true，为必须校验，设为false，为不校验，默认值""表示在微信环境下校验，其它app环境下不校验【注：设置此值，需要同时设置：】
      //         WxAppId: 'wx7968e3c56f642150', //要授权的appid
      //         scope: 'snsapi_userinfo', //默认是 snsapi_base 静默授权，建议写成snsapi_userinfo,否则没办法获取昵称、头像等
      //       },
      //     };
      //     if (LoginManager.init) {
      //       LoginManager.init(wxConfig);
      //     } else {
      //       location.reload();
      //     }
      //     //微信登录
      //     milo.addEvent(g('btn_wxlogin'), 'click', function () {
      //       if (isWeixin()) {
      //         LoginManager.loginByWX();
      //       } else {
      //         TGDialogS('diaCopy');
      //       }
      //     });
      //     LoginManager.checkLogin(
      //       function (userInfo) {
      //         console.log('已登录');
      //         if (pageFlag == 'main') {
      //           //   Act.init(userInfo.loginType)
      //           //   Act.pageInit()
      //         }
      //         console.log('登录信息：', userInfo);
      //       },
      //       function () {
      //         console.log('未登录');

      //         if (pageFlag == 'main' && getQueryStr('checkLogin') == 1) {
      //           login();
      //         }
      //         localStorage.setItem('firstEnter', '');
      //         // Act.pageInit()
      //       }
      //     );
      //     // 注销
      //     milo.addEvent(g('ptLogoutBtn'), 'click', function () {
      //       LoginManager.logout();
      //       $('#receives').text('立即领取');
      //       $('#receive').attr("class","btn-get-dlaward");
      //       if (pageFlag == 'main') {
      //         $('#btnSubsc').attr('href', 'javascript:Act.init();');
      //         $('#btnSubsc .text').text('立即订阅国服消息');
      //       }
      //       localStorage.setItem('firstEnter', '');
      //       console.log('已注销!!!');
      //     });
      //   });
      // });

      TGMobileShare({
        shareTitle: '海大合同官方网站',
        shareDesc:
          pageFlag === 'writerPage'
            ? '我成为了海大合同创作团的创始成员，一起加入吧！'
            : '英雄集结 纯粹枪战，潮爆全球的战术射击大作',
        shareImgUrl: 'https://game.gtimg.cn/images/val/share.jpg',
        shareLink: url,
        actName: 'val',
      });

      var url = window.location.href;
      // 点击复制当前链接
      var clipboard = new ClipboardJS('.btn-copy', {
        text: function () {
          return url;
        },
      });
      clipboard.on('success', function (e) {
        // console.log(e);
        closeDialog();
      });
      clipboard.on('error', function (e) {
        console.log(e);
      });
    }
  );
}

loadScripts(['//game.gtimg.cn/images/js/milo-next/latest/milo.gbk.min.js'], function () {
  if (window.location.href.indexOf('download.html')) {
    window.Milo.checkLogin({
      iUseQQConnect: true, // 如果当前活动使用的互联登录,请将改参数设置true
      success: function (response) {
        const userInfo = response.userInfo;
        $('#milo-userUin').text(userInfo.userUin || userInfo.nickName && userInfo.nickName.replace(/<[^>]+>/g, ''));
        $('#milo-unlogin').hide();
        $('#milo-logined').show();
      },
      fail: function (error) {
        console.error('ERROR! checkLogin(): 检测登录态 => 加载失败', error);
      }
    });
  }

  $('#milo-logout').on('click', function () {
    Milo.logout({
      callback: () => {
        window.location.reload();
      },
    });
  });
});

function login() {
  return new Promise(resolve => {
      if (Milo.isMobile()) {
        console.log("mobile login");
        if (Milo.isWxApp()) {
          Milo.mobileLoginByWX({
            appId: "wx7968e3c56f642150",
            gameDomain: "val.qq.com",
            scope: "snsapi_userinfo",
            lang: "zh_CN",
            callback: null,
          });
        } else if (Milo.isQQApp()) {
          Milo.mobileLoginByQQConnect({
            appId: "102059301",
            scope: "get_user_info",
            state: "STATE",
            redirectUri: "https://val.qq.com/comm-htdocs/login/qc_redirect.html",
            callback: null,
          });
        } else {
          Milo.mobileLoginByQQConnectAndWX({
            oWXParams: {
              appId: "wx7968e3c56f642150",
              gameDomain: "val.qq.com",
              scope: "snsapi_userinfo",
              lang: "zh_CN",
              callback: null,
            },
            oQQConnectParams: {
              appId: "102059301",
              scope: "get_user_info",
              state: "STATE",
              redirectUri:
                "https://val.qq.com/comm-htdocs/login/qc_redirect.html",
              callback: null,
            },
            // autoCheckPlat: true
          });
        }
      } else {
        console.log("pc login");
        Milo.loginByQQConnectAndWX({
          oWXParams: {
            appId: "wx527960167fe1c1b3",
            gameDomain: "val.qq.com",
            lang: "zh_CN",
            callback: null,
          },
          oQQConnectParams: {
            appId: "102059301",
            scope: "get_user_info",
            state: "STATE",
            redirectUri: "https://val.qq.com/comm-htdocs/login/qc_redirect.html",
            callback: null,
            showParams: {}, //会覆盖公共的showParams
          },
        });
      }
    }).then(() => {
      actObj.init(true)
    })
  }
  /**
   *  移动端公共js
   */
  var mobile = {
    isShow: true,
    showNav() {
      var self = this;
      $('.show-nav').on('click', function () {
        if (self.isShow) {
          $(this).children('.show-nav-item').addClass('active');
          $('.nav-item').addClass('active');
          self.isShow = false;
        } else {
          $(this).children('.show-nav-item').removeClass('active');
          $('.nav-item').removeClass('active');
          self.isShow = true;
        }
      });
    },
    showFloatBox() {
      const offsetTop = $('.module-1').offset().top;
      $(document).on('scroll', function () {
        var scrollTop = $(document).scrollTop();
        if (scrollTop >= offsetTop + 200) {
          $('.m_float_box').css({
            display: 'block',
          });
        } else {
          $('.m_float_box').css({
            display: 'none',
          });
        }
      });
      $('.m_float_box .back-top').on(function () {
        $('html,body').animate(
          {
            scrollTop: 0,
          },
          500
        );
        return false;
      });
    },
  };

  function initMasonry(width, gutter) {
    var $grid = $('.grid').masonry({
      // options
      itemSelector: '.grid-item',
      columnWidth: width,
      gutter: gutter,
      isAnimated: true,
    });
    $('.grid')
      .imagesLoaded()
      .progress(function () {
        $grid.masonry('layout');
      });
    $('.grid').imagesLoaded(function () {
      $('.grid p').addClass('item');
    });
}

// 检查登录状态
function checkLogin(callback) {
  need('biz.login', function (LoginManager) {
    LoginManager.checkLogin(
      function (userinfo) {
        callback(userinfo.loginType);
        return;
      },
      function () {
        login();
        return;
      }
    );
  });
}

// 上传手机相关逻辑
const Act = {
  uploadObj: {},
  player: null,
  initData: {},
  loginType: '',
  // 初始化
  init(loginType) {
    var self = this;
    checkLogin((logType) => {
      milo.loadScript('//lol.sw.game.qq.com/lol/lwdcommact/a20221227agame/a20221227agame/checkStatus', function () {
        const res = LWDFramework_Swoole;
        if (res.iRet === 0) {
          self.initData.subscribed = res.subscribed;
          self.initData.phoneSaved === res.phoneSaved;
          self.loginType = loginType ? loginType : logType;
          if (res.subscribed > 0) {
            // 已订阅
            $('#btnSubsc .text').text('已订阅');
            console.log(res.phoneSaved);
            if (self.loginType === 'qq' && res.phoneSaved === 0) {
              $('#diaAlreadySubscription').css('height', isPC() ? '380px' : '440px');
              $('#diaAlreadySubscription .btn_bindPhone').css('display', 'block');
              $('#diaAlreadySubscription #qq_tips').css('display', 'block');
            } else {
              $('#diaAlreadySubscription').css('height', '346px');
              $('#diaAlreadySubscription .btn_bindPhone').css('display', 'none');
              $('#diaAlreadySubscription #qq_tips').css('display', 'none');
            }
            $('#btnSubsc').attr('href', 'javascript:TGDialogS("diaAlreadySubscription");');
            return false;
          } else {
            // 未订阅
            const showDia = loginType === 'qq' ? 'diaQqTips' : 'diaWxTips';
            if (isFirstEnter()) {
              TGDialogS(showDia);
              localStorage.setItem('firstEnter', true);
            }
            $('#btnSubsc').attr('href', `javascript:TGDialogS(${showDia});`);
          }
        } else {
          login();
        }
      });
    });
  },
  getInit() {
    localStorage.setItem('firstEnter', '');
    this.init();
  },
  // 订阅
  subscribe() {
    const url = `//lol.sw.game.qq.com/lol/lwdcommact/a20221227agame/a20221227agame/subscribe`;
    milo.loadScript(url, () => {
      const res = LWDFramework_Swoole;
      this.subscribeTips(res);
    });
  },
  // 绑定手机
  bindPhone() {
    const phoneNum = $('#phoneNum').val();
    const code = $('#code').val();
    const url =
      this.loginType === 'qq'
        ? ` //lol.sw.game.qq.com/lol/lwdcommact/a20221227agame/a20221227agame/updatePhone?phoneNum=${phoneNum}&code=${code}`
        : `//lol.sw.game.qq.com/lol/lwdcommact/a20221227agame/a20221227agame/subscribe?phoneNum=${phoneNum}&code=${code}`;
    milo.loadScript(url, () => {
      const res = LWDFramework_Swoole;
      this.subscribeTips(res, 'bindPhone');
    });
  },
  subscribeTips(res, type) {
    switch (res.iRet) {
      case 0:
        // 订阅成功,判断是微信还是qq
        Act.init(this.loginType);
        const call = [
          // 绑定成功提示
          () => {
            const text =
              this.loginType === 'qq' ? '绑定手机号成功，感谢您对海大合同的支持！' : '订阅成功，感谢您对海大合同的支持！';
            $('#diaBindSuccess .dia-text').text(text);
            TGDialogS('diaBindSuccess');
          },
          // qq订阅成功
          () => {
            TGDialogS('diaQqSubscription');
          },
        ];
        call[type === 'bindPhone' ? 0 : this.loginType === 'qq' ? 1 : -1]();
        $('#phoneNum').val('');
        $('#code').val('');
        break;
      case -1:
        // 未登录
        login();
        $('#phoneNum').val('');
        $('#code').val('');
        break;
      default:
        // 其他错误
        alert(res.sMsg);
        $('#code').val('');
    }
  },
  // 发送验证码
  sendCode() {
    // 进行校验
    var phoneNum = $('#phoneNum').val();
    if (!/^1(3|4|5|6|7|8|9)\d{9}/.test(phoneNum)) {
      alert('请输入正确的手机号');
      return false;
    }

    // 没问题
    const self = this;
    const url = ` //lol.sw.game.qq.com/lol/lwdcommact/a20221227agame/a20221227agame/sendCode?phoneNum=${phoneNum}`;
    milo.loadScript(url, () => {
      const res = LWDFramework_Swoole;
      switch (res.iRet) {
        case 0:
          // 发送成功
          alert('验证码发送成功!');
          // 倒计时
          this.countDown();
          break;
        case -1:
          // 未登录
          login();
          break;
        default:
          // 其他错误
          alert(res.sMsg);
      }
    });
  },
  // 倒计时
  countDown() {
    var self = this;
    var time = 60;
    var timer = setInterval(function () {
      time--;
      if (time <= 0) {
        clearInterval(timer);
        $('#sendCode').text('获取验证码');
        $('#sendCode').attr('href', 'javascript:Act.sendCode();');
      } else {
        $('#sendCode').text(time + 's 重新获取');
        $('#sendCode').attr('href', 'javascript:void(0);');
      }
    }, 1000);
  },
  // 取消订阅
  cancelSubscribe() {
    const self = this;
    const url = '//lol.sw.game.qq.com/lol/lwdcommact/a20221227agame/a20221227agame/unsubscribe';
    milo.loadScript(url, () => {
      const res = LWDFramework_Swoole;
      closeDialog();
      switch (res.iRet) {
        case 0:
          // 取消成功
          $('#btnSubsc .text').text('立即订阅国服消息');
          $('#btnSubsc').attr('href', `javascript:TGDialogS(${this.loginType === 'qq' ? 'diaQqTips' : 'diaWxTips'});`);
          setTimeout(() => {
            alert('取消订阅成功');
          }, 10);
          break;
        case -1:
          // 未登录
          login();
          break;
        default:
          // 其他错误
          alert(res.sMsg);
      }
    });
  },
  // 视频
  playVideo(vid) {
    this.player = null;
    if (isPC()) {
      this.player = new Txplayer({
        containerId: 'videoContainer',
        vid: vid,
        width: '1280',
        height: '720',
        autoplay: true,
      });
      $('#diaVideo .dialog-close').css({
        display: 'none',
      });
      document.querySelector('#diaVideo').addEventListener('mouseover', function () {
        $('#diaVideo .dialog-close').css({
          display: 'block',
        });
      });
      document.querySelector('#diaVideo').addEventListener('mouseout', function () {
        $('#diaVideo .dialog-close').css({
          display: 'none',
        });
      });
    } else {
      this.player = new Txplayer({
        containerId: 'videoContainer',
        vid: vid,
        width: '680',
        height: '360',
        autoplay: true,
      });
    }
    TGDialogS('diaVideo');
    var self = this;
    $('#diaVideo .dialog-close').on('click', function () {
      self.player.pause();
    });
  },
  pageInit() {},
};

// 插入头部导航栏
const out_nav_top = document.createElement('div');
out_nav_top.style.width = '0px';
out_nav_top.style.height = '0px';
out_nav_top.innerHTML = this_HTML;
document.body.appendChild(out_nav_top);
if (!/(iPhone|iPad|iPod|iOS|Android|Windows Phone|BlackBerry|SymbianOS)/i.test(navigator.userAgent)) {
  out_nav_top.style.setProperty('--scale', window.innerWidth / 1920);
  document.body.style.paddingTop = (window.innerWidth / 1920) * 100 + 'px';
  window.addEventListener('resize', function () {
    out_nav_top.style.setProperty('--scale', window.innerWidth / 1920);
    document.body.style.paddingTop = (window.innerWidth / 1920) * 100 + 'px';
  });
  setTimeout(function () {
    document.querySelector('.nav-box').classList.add('loadover');
  }, 600);
} else {
  window.btn_spread = function () {
    if (document.querySelector('#nav_top').classList.contains('active')) {
      document.querySelector('#nav_top').classList.remove('active');
    } else {
      document.querySelector('#nav_top').classList.add('active');
    }
  };

  function getfatherElement(sonelement, fathertagName) {
    var fathertag = sonelement;
    for (var i = 0; i < 100; i++) {
      fathertag = fathertag.parentNode;
      if (fathertag.classList.contains(fathertagName)) {
        return fathertag;
      }
    }
    return null;
  }
  window.more_show = function (event) {
    let this_parentNode = getfatherElement(event.target, 'nav') || getfatherElement(event.srcElement, 'nav');
    // console.log(event.target || event.srcElement);
    if (this_parentNode.classList.contains('active')) {
      this_parentNode.classList.remove('active');
    } else {
      this_parentNode.classList.add('active');
    }
  };
  document.body.style.paddingTop = '124px';
  document.querySelector('#nav_top .btn-spread').setAttribute('onclick', 'btn_spread()');
  var allEle = document.querySelectorAll('#nav_top .more > .nav-a');
  for (let i = 0; i < allEle.length; i++) {
    allEle[i].setAttribute('onclick', 'more_show(event)');
  }
}

// footer
let footDom = `
  <div dark="1" hide-copyright="0" id="gfooter" ieg-logo="1">
    <div class="logo-area foot_left">
      <a class="logo logo-ieg" href="//ieg.tencent.com/" onclick="LOLSendClickAT('btn', 'btn-ieg', '腾讯互动娱乐');" target="_blank" title="腾讯互动娱乐">腾讯互动娱乐</a>
      <a class="logo logo-riot" href="javascript:;" onclick="LOLSendClickAT('btn', 'btn-riot', 'riot');" title="RIOT">RIOT</a>
    </div>
    <div class="plate-cont foot_left">
      <p>网络游戏行业防沉迷自律公约：本公司积极履行<a target="_blank" rel="noopener" href="https://game.qq.com/self-discipline_pact.shtml">《网络游戏行业防沉迷自律公约》</a></p>
      <p>审批文号：国新出审[2022]1665号</p>
      <p>出版物号：ISBN 978-7-498-09857-3</p>
    </div>
    <div class="right_top age-box">
      <div class="age-icon">
        <div class="age-text">
          <p>1）本游戏是一款多人在线射击类游戏，适用于年满16周岁及以上的用户，建议未成年人在家长监护下使用游戏产品。</p>
          <p>2）本游戏基于架空背景和幻想世界观，角色设计丰富多彩且富有个性。游戏以对抗为主要玩法，鼓励玩家提升和挑战自 我。游戏中有基于文字和语音的陌生人社交系统。</p>
          <p>
            3）根据国家相关要求，游戏中有用户实名认证系统，未通过实名认证的用户不可进入游戏；认证为未成年人的用户除周五、周六、周日及法定节假日每日20时至21时外其他时间均不可进入游戏。 游戏中部分玩法和道具需要付费。根据腾讯健康系统管理规定，认证为未成年人的用户将接受以下管理：
            未满12周岁的用户不能付费；12周岁以上未满16周岁的未成年人用户，单次充值金额不得超过50元人民币，每月充值金额累计不得超过200元人民币；16周岁以上的未成年人用户，单次充值金额不得超过100元人民币，每月充值金额累计不得超过400元人民币。
          </p>
          <p>4）在游戏中，玩家操控人物进行射击，可提高玩家专注力，躲避敌方子弹，并对游戏事件做出快速反应，有助于锻炼玩家的大脑反应速度。游戏提供了丰富的社交系统，包括好友、战队等，玩家之间可以互相交流，互相配合，共同完成游戏任务，有助于促进玩家的社会交流，维持良好的社群关系。</p>
        </div>
      </div>
      <p>防沉迷提醒：根据国家新闻出版署《关于防止未成年人沉迷网络游戏的通知》、《关于进一步严格管理切实防止未成年人沉迷网络游戏的通知》， 所有网络游戏用户均需使用有效身份信息完成账号实名注册后方可进入游戏，认证为未成年的玩家将受到防沉迷功能限制。</p>
      <p>健康游戏忠告：抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。</p>
    </div>
    <p class="copyright_txt">COPYRIGHT &copy; 1998 - 2026 TENCENT.ALL RIGHTS RESERVED.</p>
    <p class="copyright_txt">腾讯公司 版权所有</p>
  </div>
`;

// document.getElementById('common-footer').innerHTML = footDom;
var footerEl = document.getElementById('common-footer');
if (footerEl) {
  footerEl.innerHTML = footDom;
}
loadScripts(['//game.gtimg.cn/images/js/2018foot/foot.js'], function () {
  // 添加网站地图
  $('#gfooter .link_map').append(
    '<a target="_blank" rel="noopener" href="https://val.qq.com/sitemap.xml">网站地图</a><span class="f_line">|</span>'
  );
});

// 礼包直购文案
$.ajax({
  url: 'https://api.val.qq.com/go/agame/resource/banner?bannerid=tag',
  method: 'GET',
  dataType: 'json',
  success: function (res) {
    var mallSlogan = res.data[0].title;
    // console.log(mallSlogan);
    $('#mallSlogan').text(mallSlogan);
    if (mallSlogan.length > 9) {
      $('#mallSlogan').addClass('fontsmall')
    }
  },
  error: function (error) {
    console.log(error);
  },
});


loadScripts(['//apps.game.qq.com/CommArticle/app/reg/gdate.php'], function () {
  const curTime = new Date(json_curdate.replace(/-/g, '/')).getTime();
  const endTime = new Date(('2026-11-11 02:00:00').replace(/-/g, '/')).getTime();
  if (curTime > endTime) {
    $('#navVctmall').hide();
  } else {
    $('#navVctmall').show();
  }
});