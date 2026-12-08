let agent = navigator.userAgent.toLowerCase();
let iLastTouchTime = null;
if (agent.indexOf('iphone') >= 0 || agent.indexOf('ipad') >= 0) {
    document.body.addEventListener('touchend', function (event) {
        let iNowTime = new Date().getTime();
        iLastTouchTime = iLastTouchTime || iNowTime + 1;
        let delta = iNowTime - iLastTouchTime;
        if (delta < 500 && delta > 0) {
            event.preventDefault();
            return false;
        }
        iLastTouchTime = iNowTime;
    }, {
        passive: false
    });
};

/**
 * 寻找元素下标
 */
function findIndex(collection, predicate) {
    for (let i = 0; i < collection.length; i++) {
        if (predicate(collection[i])) {
            return i; // 返回找到的元素的索引
        }
    }
    return -1; // 如果没有找到匹配的元素，则返回 -1
}

const isPhone = /(iPhone|iPad|iPod|iOS|Android|Windows Phone|BlackBerry|SymbianOS)/i.test(navigator.userAgent);

/*
 * 视觉差动画
 */
var onFrame = function (el, scrollTop, type = 0) {
    var innerHeight = window.innerHeight,
        innerWidth = window.innerWidth
    var top = scrollTop,
        bottom = scrollTop,
        depth = -3,
        isPC = innerWidth >= 1024,
        minY = -9999,
        maxY = 9999
    var offset = innerWidth > innerHeight ? 1 : (innerWidth / innerHeight) * 0.75
    if (!el) return
    if (!isPC) {
        el.style.transform = 'translateY(0)'
        return
    }
    var center = (top + bottom) * 2
    var value = 2.0 * (center / innerHeight - 0.5)
    value = type === 1 ? -value : value
    var y = Math.min(Math.max(value * depth * offset, minY), maxY)
    var transform = 'translateY(' + y + 'px)'
    top = top - scrollTop + y
    bottom = bottom - scrollTop + y
    el.style.transform = transform
    el.style.transition = 'transform ease-in-out .5s'
}

// 引入md5加密文件
function addScript(url, callback) {
    var script = document.createElement('script');
    script.setAttribute('type', 'text/javascript');
    script.setAttribute('src', url);
    document.getElementsByTagName('head')[0].appendChild(script);
    script.onload = function () {
        if (callback) {
            callback();
        }
    }
}

window.GunsMinMaxData = {
    firing_speed: {
        min: NaN,
        max: 0
    },
    moving_speed: {
        min: NaN,
        max: 0
    },
    equipping_speed: {
        min: NaN,
        max: 0
    },
    trajectory_deflection: {
        min: NaN,
        max: 0
    },
    loading_speed: {
        min: NaN,
        max: 0
    },
    cli_size: {
        min: NaN,
        max: 0
    },
}

window.resetStringMatch = function (ele) {
    if (typeof ele == 'string') {
        if (ele.match(/[\u4e00-\u9fa5]/)) {
            return ele.match(/[\u4e00-\u9fa5]/).index;
        } else {
            return ele.length;
        }
    }
    return false;
}

function videoTime(seconds){
    var minute = 60
    var mStr = dayjs().minute(~~(seconds / minute)).format('mm')
    var secStr = dayjs().second(seconds % 60).format('ss')
    return mStr + ':' + secStr
}

// 数据接口前缀切换
// 正式接口 '//api.val.qq.com/'
// 测试接口 '//test-api.val.qq.com/'
const linkPre = '//api.val.qq.com/'

// 新闻拉取
const dataList = {
    start: 0,
    maxLength: 50,
    tabsId: ['126981', '125282', '127020', '126982'],
    '126981': [],
    '125282': [],
    '127020': [],
    '126982': [],
    itemCountOfTab: 7,
    page: 0,
    pageSize: 50,
    // 获取新闻列表
    /**
     *
     * @param {*} data.start 从第几条开始
     * @param {*} data.maxLength 最大长度
     * @param {*} data.callback 回调方法,需传入items新闻详情对象
     * @param {*} data.docid 传入当前新闻详情id进行过滤
     */
    getNewsPage: function(page, pageSize){
        return new Promise((resolve, reject) => {
            $.ajax({
                url: `//apps.game.qq.com/cmc/cross?serviceId=329&source=val_gw&tagids=125139&typeids=1&chanid=6700&start=${page ? page : this.start }&limit=${pageSize ? pageSize : this.maxLength}&withtop=yes`,
                success: function (res) {
                    if (!res.data.items) {
                        return;
                    }
                    resolve(res.data.items)
                },
                error: function (msg) {
                    console.log("错误内容" + msg);
                }
            });
        })
    },
    getTabIdsOfItem: function(data){
        var tabIds = data.sTagIds.split(',')
        var tabIdsFilter = []
        for(var j = 0; j < tabIds.length; j++){
            for(var i = 0; i < dataList.tabsId.length; i++){
                if(tabIds[j]== dataList.tabsId[i]){
                    tabIdsFilter.push(tabIds[j])
                }
            }
        }
        return tabIdsFilter
    },
    loadTabNewList: async function(){
        for (let i = 0; i < 5; i++) {
            const newsArr = await dataList.getNewsPage(dataList.page, dataList.pageSize);
            let needLoadMore = false;
            for(let j = 0; j < newsArr.length; j++){
                const tabIds = dataList.getTabIdsOfItem(newsArr[j]);
                if (tabIds.length) {
                    tabIds.forEach((id) => {
                        // 保存数据到指定tab
                        if(dataList[id].length < 50){
                            dataList[id].push(newsArr[j]);
                        }
                    });
                }
            }
            // 检查是否还有tab不够数据
            for (let j = 0; j < dataList.tabsId.length; j++) {
                const tabId = dataList.tabsId[j];
                if (dataList[tabId].length < dataList.itemCountOfTab) {
                    needLoadMore = true;
                    break;
                }
            }
            if (needLoadMore) {
                dataList.page += dataList.pageSize;
            } else {
                break;
            }
        }
    },
    getNewsList: function (data) {
        $.ajax({
            url: `//apps.game.qq.com/cmc/cross?serviceId=329&source=val_gw&tagids=125139&typeids=1&chanid=6700&start=${data.start ? data.start : this.start }&limit=${data.maxLength ? data.maxLength : this.maxLength}&withtop=yes`,
            success: function (res) {
                console.log('getNewsList:', res)
                if (!res.data.items) {
                    return;
                }
                if (data.docid) {
                    res.data.items = res.data.items.filter(function (ele) {
                        return data.docid.indexOf(ele.iDocID) === -1;
                    })
                }
                var topNews = {}
                var topNewsNum = -1
                for(var i = 0; i < res.data.items.length; i++){
                    if(res.data.items[i].sTagInfo.split(',')[0].split('|')[1].slice(0, 4) == '官方公告'){
                        res.data.items[i].sTagInfoTag = '新闻'
                    }else if(res.data.items[i].sTagInfo.split(',')[0].split('|')[1].slice(0, 4) == '官方'){
                        res.data.items[i].sTagInfoTag = '公告'
                    }else{
                        res.data.items[i].sTagInfoTag = res.data.items[i].sTagInfo.split(',')[0].split('|')[1].slice(0, 2)
                    }
                    if(res.data.items[i].sChannel && topNewsNum == -1){
                        for(var j = 0; j < res.data.items[i].sChannel.length; j++){
                            if(res.data.items[i].sChannel[j] == 6700){
                                topNews = res.data.items[i]
                                topNewsNum = i
                            }
                        }
                    }
                }
                
                res.data.items = res.data.items.filter(function (ele) {
                    return ele.sTagIds.indexOf('125139') != -1;
                })
                if(topNewsNum != -1){
                    res.data.items.splice(topNewsNum,1)
                    res.data.items.unshift(topNews)
                }
                if(res.data.items.length > 7){
                    var newChangeItems =  res.data.items.slice(0,7)
                }else{
                    var newChangeItems =  res.data.items
                }
                if (data.callback) {
                    data.callback(newChangeItems);
                }
                // return res.data.items;
            },
            error: function (msg) {
                console.log("错误内容" + msg);
            }
        });
    },
    // 获取新闻详情
    /**
     *
     * @param {*} data.iDocID 当前查询新闻id
     * @param {*} data.callback 传入的回调方法
     */
    readerNews: function (data) {
        const docid = data.iDocID || window.location.href.split("docid=")[1].split("&")[0];
        const ibiz = 329;
        const source = "val_gw";
        const t = parseInt(new Date().getTime() / 1000);
        // const t = parseInt(milo.getSeverDateTime().getTime() / 1000);
        const sign = hex_md5(source + source + ibiz + t).toLowerCase();
        $.ajax({
            url: `//apps.game.qq.com/cmc/complexDetail?sign=${sign}&source=${source}&ibiz=${ibiz}&subBiz=0&t=${t}&id=${docid}&detailFlag=1&status=1`,
            success: (res) => {
                const v = res.data[0];
                // console.log(v);
                if (!v) {
                    return;
                }
                // console.log(v);
                if (data.callback) {
                    data.callback(v);
                }
                // document.querySelector('.wrapper').style.height = document.getElementsByClassName('wrap')[0].offsetHeight * window.innerWidth / 1920 + 'px';
            },
            error: (err) => console.log(err),
        });
    },
    getCarousel: function(data){
        $.ajax({
            url: `//api.val.qq.com/go/agame/resource/banner?bannerid=aclos_website_banner`,
            success: function (res) {
                // console.log('getCarousel:', res)
                if (!res.data) {
                    return;
                }
                var items = res.data
                if (data.callback) {
                    data.callback(items);
                }
                // return res.data.items;
            },
            error: function (msg) {
                console.log("错误内容" + msg);
            }
        });
    },
    // 内容中心
    getContentCenter: function(data){
        $.ajax({
            url: `//apps.game.qq.com/cmc/cross?serviceId=329&source=val_gw&tagids=126766&typeids=2&start=0&limit=4&withtop=yes`,
            success: function (res) {
                if (!res.data.items) {
                    return;
                }
                for(let i = 0; i < res.data.items.length; i++){
                    res.data.items[i].iTimeMinute = videoTime(res.data.items[i].iTime)
                    if(res.data.items[i].iTotalPlay > 9999){
                        res.data.items[i].iTotalLook = (res.data.items[i].iTotalPlay/10000).toFixed(1) + '万'
                    }else{
                        res.data.items[i].iTotalLook = res.data.items[i].iTotalPlay
                    }
                    res.data.items[i].sIdxTimeDate = res.data.items[i].sIdxTime.slice(0, 10)
                }
                if (data.callback) {
                    data.callback(res.data.items);
                }
            },
            error: function (msg) {
                console.log("错误内容" + msg);
            }
        });
    },
    // 获取所有英雄列表
    /**
     *
     * @param {*} data.callback 回调函数
     */
    getAllHeroList: function (data) {
        $.ajax({
            url: `${linkPre}go/agame/graphql/graphiQL?query=%7B%0A%20%20agents%20%7B%0A%20%20%20%20id%0A%20%20%20%20name%0A%20%20%20%20e_name%0A%20%20%20%20icon%0A%20%20%7D%0A%7D%0A`,
            success: (res) => {
                // console.log('获取所有英雄列表', res)
                if (!res.data.agents) {
                    return;
                }
                if (data.callback) {
                    data.callback(res.data.agents);
                }
            },
            error: (err) => console.log(err),
        });
    },
    // 获取单个英雄信息
    /**
     *
     * @param {*} data.callback 回调函数
     * @param {*} data.id 英雄id
     */
    getHeroMessage: function (data) {
        $.ajax({
            url: `${linkPre}go/agame/graphql/graphiQL?query=%7B%0A%20%20agent(id%3A${data.id ? data.id : 1})%7B%0A%20%20%20%20name%20%0A%20%20%20%20e_name%0A%20%20%20%20desc%0A%20%20%20%20position_name%0A%20%20%20%20skill%20%7B%0A%20%20%20%20%20%20cost%0A%20%20%20%20%20%20desc%0A%20%20%20%20%20%20e_name%0A%20%20%20%20%20%20icon%0A%20%20%20%20%20%20keypad%0A%20%20%20%20%20%20name%0A%20%20%20%20%20%20type%0A%20%20%20%20%20%20type_name%0A%20%20%20%20%20%20video%7B%0A%20%20%20%20%20%20%20%20vid%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%20%20%20%20contract%20%7B%0A%20%20%20%20%20%20award%0A%20%20%20%20%20%20experience%0A%20%20%20%20%20%20icon%0A%20%20%20%20%20%20level%0A%20%20%20%20%7D%0A%20%20%7D%0A%7D`,
            success: (res) => {
                // console.log('获取单个英雄信息',res)
                if (!res.data.agent) {
                    return;
                }
                if (data.callback) {
                    data.callback(res.data.agent);
                }
            },
            error: (err) => console.log(err),
        });
    },
    // 获取所有枪械数据
    /**
     *
     * @param {*} data.callback 回调函数
     */
    getAllGunList: function(data) {
        $.ajax({
            url: `${linkPre}go/agame/graphql/graphiQL?query={
                guns {
                    name
                    id
                    e_name
                    icon
                }
            }`,
            success: (res) => {
                if(!res.data.guns) {
                    return;
                }
                window.gunsList = res.data.guns;
                window.gunsTypeList = {};
                let this_getLength = res.data.guns.length;
                let estimateLength = 0;
                let estimateData = function(id,this_gun) {
                    var index = findIndex(gunsList, (item) => item.id === id);
                    gunsList[index].gun = this_gun;
                    estimateLength++;

                    if(gunsTypeList[gunsList[index].gun.type_name]) {
                        gunsTypeList[gunsList[index].gun.type_name].push(gunsList[index]);
                    }else {
                        gunsTypeList[gunsList[index].gun.type_name] = [gunsList[index]];
                    }
                    function resetMinMaxData() {
                        let this_firing_speed = this_gun.firing_speed.slice(0, resetStringMatch(this_gun.firing_speed));
                        if(!GunsMinMaxData.firing_speed.min || GunsMinMaxData.firing_speed.min-0 > this_firing_speed-0) {
                            GunsMinMaxData.firing_speed.min = this_firing_speed;
                        }
                        if(GunsMinMaxData.firing_speed.max-0 < this_firing_speed-0) {
                            GunsMinMaxData.firing_speed.max = this_firing_speed;
                        }
                        let this_moving_speed = this_gun.moving_speed.slice(0, resetStringMatch(this_gun.moving_speed));
                        if(!GunsMinMaxData.moving_speed.min || GunsMinMaxData.moving_speed.min-0 > this_moving_speed-0) {
                            GunsMinMaxData.moving_speed.min = this_moving_speed;
                        }
                        if(GunsMinMaxData.moving_speed.max-0 < this_moving_speed-0) {
                            GunsMinMaxData.moving_speed.max = this_moving_speed;
                        }
                        let this_equipping_speed = this_gun.equipping_speed.slice(0, resetStringMatch(this_gun.equipping_speed));
                        if(!GunsMinMaxData.equipping_speed.min || GunsMinMaxData.equipping_speed.min-0 > this_equipping_speed-0) {
                            GunsMinMaxData.equipping_speed.min = this_equipping_speed;
                        }
                        if(GunsMinMaxData.equipping_speed.max-0 < this_equipping_speed-0) {
                            GunsMinMaxData.equipping_speed.max = this_equipping_speed;
                        }
                        let this_trajectory_deflection = this_gun.trajectory_deflection.slice(0, resetStringMatch(this_gun.trajectory_deflection));
                        if(!GunsMinMaxData.trajectory_deflection.min || GunsMinMaxData.trajectory_deflection.min-0 > this_trajectory_deflection-0) {
                            GunsMinMaxData.trajectory_deflection.min = this_trajectory_deflection;
                        }
                        if(GunsMinMaxData.trajectory_deflection.max-0 < this_trajectory_deflection-0) {
                            GunsMinMaxData.trajectory_deflection.max = this_trajectory_deflection;
                        }
                        let this_loading_speed = this_gun.loading_speed.slice(0, resetStringMatch(this_gun.loading_speed));
                        if(!GunsMinMaxData.loading_speed.min || GunsMinMaxData.loading_speed.min-0 > this_loading_speed-0) {
                            GunsMinMaxData.loading_speed.min = this_loading_speed;
                        }
                        if(GunsMinMaxData.loading_speed.max-0 < this_loading_speed-0) {
                            GunsMinMaxData.loading_speed.max = this_loading_speed;
                        }
                        let this_cli_size = this_gun.cli_size;
                        if(!GunsMinMaxData.cli_size.min || GunsMinMaxData.cli_size.min-0 > this_cli_size-0) {
                            GunsMinMaxData.cli_size.min = this_cli_size;
                        }
                        if(GunsMinMaxData.cli_size.max-0 < this_cli_size-0) {
                            GunsMinMaxData.cli_size.max = this_cli_size;
                        }
                    }
                    resetMinMaxData();
                    if(estimateLength >= this_getLength) {
                        // 数据加载完毕，调用回调方法渲染
                        console.log('ok');
                        for(let key in gunsTypeList) {
                            gunsTypeList[key].sort((a,b) => {
                                return (Number(a.gun.price) ? Number(a.gun.price) : 0) - (Number(b.gun.price) ? Number(b.gun.price) : 0);
                            })
                        }
                        if(data&&data.callback) {
                            data.callback(gunsTypeList);
                        }
                    }
                }
                $.map(res.data.guns, (ele,ind) => {
                    this.getGunData({id: ele.id, callback: estimateData});
                })
            },
            error: (err) => console.log(err),
        });
    },
    // 获取单个枪械详情数据
    /**
     *
     * @param {*} data.id 枪械id
     */
    getGunData: function(data) {
        $.ajax({
            url: `${linkPre}go/agame/graphql/graphiQL?query=%7B%0A%20%20gun(id%3A${data.id})%7B%0A%20%20%20%20name%20%0A%20%20%20%20e_name%0A%20%20%20%20icon%0A%20%20%20%20desc%0A%20%20%20%20cli_size%0A%20%20%20%20type_name%0A%20%20%20%20price%0A%20%20%20%20firing_speed%0A%20%20%20%20equipping_speed%0A%20%20%20%20loading_speed%0A%20%20%20%20moving_speed%0A%20%20%20%20trajectory_deflection%0A%20%20%20%20main_firing_mode%0A%20%20%20%20penetration_name%0A%20%20%20%20sup_trajectory_deflection%0A%20%20%20%20damage%20%7B%0A%20%20%20%20%20%20body%0A%20%20%20%20%20%20distance%0A%20%20%20%20%20%20head%0A%20%20%20%20%20%20leg%0A%20%20%20%20%7D%0A%20%20%20%20skin%20%7B%0A%20%20%20%20%20%20e_name%0A%20%20%20%20%20%20icon%0A%20%20%20%20%20%20level%0A%20%20%20%20%20%20name%0A%20%20%20%20%7D%0A%20%20%7D%0A%7D`,
            success: (res) => {
                if(!res.data.gun) {
                    return;
                }
                if(data&&data.callback) {
                    data.callback(data.id,res.data.gun);
                }
            },
            error: (err) => console.log(err),
        });
    },
    // 获取全部地图
    /**
     *
     * @param {*} data.callback 回调
     */
    getAllMap(data) {
        $.ajax({
            url: `${linkPre}go/agame/graphql/graphiQL?query=%7B%0A%20%20maps%7B%0A%20%20%20%20name%20%0A%20%20%20%20e_name%0A%20%20%20%20icon%0A%20%20%7D%0A%7D`,
            success: (res) => {
                if (!res.data.maps) {
                    return;
                }
                if (data && data.callback) {
                    data.callback(res.data.maps);
                }
            },
            error: (err) => console.log(err),
        });
    },
    // 获取单个地图信息
    /**
     *
     * @param {*} data.callback 回调
     * @param {*} data.id 地图id
     */
    getMapData(data) {
        $.ajax({
            url: `${linkPre}go/agame/graphql/graphiQL?query=%7B%0A%20%20map(id%3A${data.id})%7B%0A%20%20%20%20name%20%0A%20%20%20%20e_name%0A%20%20%20%20icon%0A%20%20%20%20feature%0A%20%20%20%20location%20%7B%0A%20%20%20%20%20%20icon%0A%20%20%20%20%20%20name%0A%20%20%20%20%7D%0A%20%20%20%20plane_img%20%7B%0A%20%20%20%20%20%20img_url%0A%20%20%20%20%20%20title%0A%20%20%20%20%7D%0A%20%20%20%20plant_num%0A%20%20%20%20preview%0A%20%20%7D%0A%7D`,
            success: (res) => {
                if (!res.data.map) {
                    return;
                }
                if (data && data.callback) {
                    data.callback(res.data.map);
                }
            },
            error: (err) => console.log(err),
        });
    },
    // 获取赛事数据
    getSGameList(){
        $.ajax({
            url: `//val.native.game.qq.com/esports/v1/data/VAL_SGameList_display.json`,
            success: (res) => {
                if(typeof res == 'string'){
                    var thisData = JSON.parse(res)
                }else{
                    var thisData = res
                }
                if (!thisData.msg) {
                    return;
                }
                console.log(thisData.msg);
                
                $.map(thisData.msg, (ele, ind) => {
                    if(ele.display.default && ele.display.officialSite){
                        $('.competition-title .title').html(ele.secondLevelGameName+'<i class="icon-spr"></i>')
                        window.secondLevelGameId = ele.secondLevelGameId
                    }
                })
                mainCompetition();
            },
            error: (err) => console.log(err),
        });
    },
    getCompetition(data){
        $.ajax({
            url: `//val.native.game.qq.com/esports/v1/data/VAL_Match_${window.secondLevelGameId}.json`,
            success: (res) => {
                if(typeof res == 'string'){
                    var thisData = JSON.parse(res)
                }else{
                    var thisData = res
                }
                if (!thisData.msg) {
                    return;
                }
                thisData.msg.sort((a,b) => {
                   return Date.parse(a.matchDate) - Date.parse(b.matchDate);
                })
                if (data && data.callback) {
                    data.callback(thisData.msg);
                }
            },
            error: (err) => console.log(err),
        });
    }
};

// 渲染首页新闻资讯
function mainNews() {
    // $('.newsinfo-list').html('');
    let resetNews = function (this_news) {
        // var importantNews = this_news.slice(0, 4)
        // $('.promo-swiper .swiper-wrapper').html(template("promo-tem", {
        //     item: importantNews
        // }));
        // $('.promo-pagination').html(template("promo-pagination-tem", {
        //     item: importantNews
        // }));
        // var spanWidth = $('.promo-pagination').innerWidth() / importantNews.length
        // $('.promo-pagination span').width(spanWidth)
        $('.news-list').html(template("news-list-tem", {
            item: this_news
        }));
    }
    dataList.getNewsList({
        start: 0,
        maxLength: 50,
        callback: resetNews
    });
}

function changeMainNews(sTagIds){
    var newsItem = dataList[sTagIds]
    var topNews = {}
    var topNewsNum = -1
    for(var i=0; i<newsItem.length; i++){
        if(sTagIds == '126981'){
            newsItem[i].sTagInfoTag = '公告'
        }else if(sTagIds == '125282'){
            newsItem[i].sTagInfoTag = '活动'
        }else if(sTagIds == '127020'){
            newsItem[i].sTagInfoTag = '安全'
        }else if(sTagIds == '126982'){
            newsItem[i].sTagInfoTag = '新闻'
        }
        if(newsItem[i].sTagInfoList[0].id == sTagIds){
            newsItem[i].sortShowNum = 1
        }else{
            newsItem[i].sortShowNum = 2
        }
        if(newsItem[i].sChannel && topNewsNum == -1){
            for(var j = 0; j < newsItem[i].sChannel.length; j++){
                if(newsItem[i].sChannel[j] == 6700){
                    topNews = newsItem[i]
                    topNewsNum = i
                }
            }
        }
    }
    if(topNewsNum != -1){
        newsItem.splice(topNewsNum,1)
        newsItem.unshift(topNews)
    }
    newsItem.sort(function(a,b){
        return a.sortShowNum - b.sortShowNum
    })
    if(newsItem.length > 7){
       newsItem =  newsItem.slice(0,7)
    }else{
       newsItem =  newsItem
    }
    $('.news-list').html(template("news-list-tem", {
        item: newsItem
    }));
}

// 渲染轮播位
function mainCarousel(){
    let resetCarousel = function (this_carousel) {
        $('.promo-swiper .swiper-wrapper').html(template("promo-tem", {
            item: this_carousel
        }));
        $('.promo-pagination').html(template("promo-pagination-tem", {
            item: this_carousel
        }));
        promoSwiper.init()
        var promoWidth = $('.promo-swiper').innerWidth()
        var spanWidth = promoWidth / this_carousel.length
        $('.promo-pagination span').css('width', spanWidth)
    }
    dataList.getCarousel({
        callback: resetCarousel
    });
}

// 渲染首页英雄
var newHeroIndex = 0;
function mainHeros() {
    if (window.renderCustomHeroes) { window.renderCustomHeroes(); return; }
    let resetHeros = function (this_heros) {
        $('.hero-bg-main').html('')
        // console.log('this_heros', this_heros)
        newHeroIndex = this_heros.length - 1;
        window.allHeroData = this_heros;
        window.allHeroDataObj = {};
        $('.hero-select-swiper .swiper-wrapper').html(template("hero-select-tem", {
            item: this_heros
        }));
        heroSelectSwiper.init();
        heroSelectSwiper.slideTo(newHeroIndex, 0, false);
        $.map(this_heros, function (ele, ind) {
            var heroId = ele.id;
            $('.hero-bg-main').append(`
                <div class="hero-bg" data-id="${heroId}">
                <img class="hero-textbg" src="//game.gtimg.cn/images/val/ob/hero-textbg/hero-textbg${heroId}.png" this.onerror=null onerror="this.style.display='none'" alt="">
                <img class="hero-img" src="//game.gtimg.cn/images/val/agamezlk/bigpic/${heroId > 9 ? heroId : '0'+(heroId)}.png" alt="">
                </div>
            `);
            dataList.getHeroMessage({
                id: heroId,
                callback: function (this_hero) {
                    allHeroData[ind].agent = this_hero;
                    window.allHeroDataObj[heroId] = allHeroData[ind]
                    if ((heroId) === this_heros.length) {
                        $('.hero-message .btn-details').attr('href', '//val.qq.com/game-data.html?pageType=1&&heroId=' + heroId);
                        $('.hero-message .btn-details').attr('data-hid', heroId);
                        $('.hero-message .btn-details').attr('data-name', this_heros[newHeroIndex].e_name);
                        getHeroData(this_heros.length);
                        $('.hero-bg-main .hero-bg').removeClass('show').eq(newHeroIndex).addClass('active');
                    }
                }
            });
        })
    }
    dataList.getAllHeroList({
        callback: resetHeros
    });
}

// 渲染首页地图
function mainMaps() {
    if (window.renderCustomMaps) { window.renderCustomMaps(); return; }
    let resetMaps = function (this_maps) {
        $('.map-bg-swiper .swiper-wrapper').html(template("map-bg-tem", {
            item: this_maps
        }));
        mapBgSwiper.init();
    }
    dataList.getAllMap({
        callback: resetMaps
    });
}

// 渲染赛事大场列表
function mainCompetition() {
    let resetCompetition = function (this_competition) {
        $('.competition-swiper .swiper-wrapper').html(template("competition-tem", {
            item: this_competition
        }));
        competitionSwiper.init();
        var idx = $('.swiper-slide.ing').index()
        if(idx < 0){
            idx = $('.swiper-slide.end').length
        }
        competitionSwiper.slideTo(idx, 500, false)
    }
    dataList.getCompetition({
        callback: resetCompetition
    });
}

// 渲染首页枪械列表
function mainGuns() {
    if (window.renderCustomWeapons) { window.renderCustomWeapons(); return; }
    let resetGameGuns = function (this_data) {
        $('.weapon-select-swiper .swiper-wrapper').html('');
        $('.weapon-tab-select').html('')
        // 根据枪械列表收集类型
        let thisSequence = [];
        var gunSelectHtml = '';
        for( let j = 0; j < window.gunsList.length; j++){
            var gunTypeName = window.gunsList[j].gun && window.gunsList[j].gun.type_name;
            if (gunTypeName && thisSequence.indexOf(gunTypeName) === -1) {
                thisSequence.push(gunTypeName);
                gunSelectHtml += `<a data-type="${gunTypeName}" href="javascript:;" onclick="LOLSendClickAT('btn','weapon-tab${j}','${gunTypeName}')">${gunTypeName}</a>`;
            }
        }
        $('.weapon-tab-select').html(gunSelectHtml)
        $('.weapon-tab-select a').removeClass('on').eq(0).addClass('on')
        // 分组展示枪械
        for (let i = 0; i < thisSequence.length; i++) {
            let this_gun = `<div class="swiper-slide"><div class="weapon-type-name">${thisSequence[i]}</div><div class="weapon-select">`;
            $.map(this_data[thisSequence[i]], function (ele, ind) {
                this_gun += `<div class="weapon-sbox">
                    <a class="btn-select-weapon" data-type="${thisSequence[i]}" data-num="${ind}" data-gunId="${ele.id}" data-ename="${ele.e_name}" data-name="${ele.name}" href="javascript:;"></a>
                    <div class="weapon-simg">
                        <img src="${ele.icon}" alt="">
                    </div>
                    <p class="weapon-sname">${ele.name}</p>
                </div>`;
            })
            this_gun += `</div></div>`;
            $('.weapon-select-swiper .swiper-wrapper').append(this_gun);
        }
        weaponSelectSwiper.init();
        $('.weapon-select-swiper .swiper-wrapper .swiper-slide').eq(0).find('.weapon-select .weapon-sbox').eq(0).addClass('on');
        getGunMessage(thisSequence[0], 0)
    }
    dataList.getAllGunList({
        callback: resetGameGuns
    });
}

function mainContentCenter(){
    let resetContentCenter = function (this_contentCenter) {
        $('.video-item-list').html(template("contentCenter-tem", {
            item: this_contentCenter
        }));
    }
    dataList.getContentCenter({
        callback: resetContentCenter
    });
}

// 数据
mainNews();
mainCarousel()
mainContentCenter()
dataList.getSGameList()
dataList.loadTabNewList()
mainHeros();
mainGuns();
mainMaps();
gsapInit()
