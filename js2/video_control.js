/**
 * Created by 30947 on 2018/7/20.
 */
$(function(){
    getHt();
    initMap();
    
})
//获取div的高度
function getHt(){
   var all_height=$(window).height();
   var div_height=all_height-84;
    $("#video_control").css("height",div_height+"px");


}
window.addEventListener('resize', function() {
    getHt(); // 调用 getHt() 函数
});

// 变量来跟踪是否启用地图点击事件
var ismapClickadd = false;
//加载地图
function initMap(){
    var layui_layer=layui.layer
    var url_map  = "http://localhost:8090/iserver/services/map-CampusWorkspace/rest/maps/CampusMap"
    var jiankong_url  = "http://localhost:8090/iserver/services/map-CampusWorkspace/rest/maps/CampusMap_04"
    var zhuji_url = "http://localhost:8090/iserver/services/map-CampusWorkspace/rest/maps/CampusMap_01"

    var datasetName=["Campus:监控点"]
    var url_data="http://localhost:8090/iserver/services/data-CampusWorkspace/rest/data"
    var popup_layers=L.layerGroup()
    
    var map = L.map('map', {
          crs:L.CRS.EPSG4326,
          center: [23.043224, 113.3673491],
          zoom: 15,
        });
    var k1="3eb230a4c2b04640a5672ddf6e9a23e5"
    var k2="55b4d4eaef95384c946e9bd1b99c5610"
    var vec=L.tileLayer("http://t1.tianditu.com/vec_c/wmts?layer=vec&style=default&tilematrixset=c&Service=WMTS&Request=GetTile&Version=1.0.0&Format=tiles&TileMatrix={z}&TileCol={x}&TileRow={y}&tk="+k1, { noWrap: true , maxZoom: 20, tileSize: 256, zoomOffset: 1,}).addTo(map); // 天地图矢量图层
    
    map.createPane('GZHU');
    map.getPane('GZHU').style.zIndex = 201;
    var GZHU_map=L.supermap.tiledMapLayer(url_map, {
        transparent:true,
        pane:"GZHU",
        zoomControl: false  // 禁用缩放控件
    }).addTo(map);
    var zhuji_map=L.supermap.tiledMapLayer(zhuji_url, {
        transparent:true,
        pane:"GZHU"
    }).addTo(map);
    // 加载控件
    L.control.navbar().addTo(map);
    var jiankong_map=L.supermap.tiledMapLayer(jiankong_url, {
        transparent:true,
        pane:"GZHU"
    }).addTo(map);
    //加载地图
    setTimeout(function () {
        addpop(map,popup_layers)
    }, 500); 
    

     var 增加删除 = `<div id="BJbox" style="width: 120px;height: 135px; padding: 0; z-index: 2000; position: absolute; background-color: rgba(51, 122, 183, 0.5); margin:0px; top: 8%; right: 1%; border: none;">
                        <button id='增加点' type="button" lay-filter="增加点" lay-submit class="layui-btn layui-btn-normal layui-btn-fluid" style="margin-left: 0px;width:120px;margin-top: 5px">点击增加监控点</button> 
                        <button id='删除点' type="button" lay-filter="删除点" lay-submit class="layui-btn layui-btn-normal layui-btn-fluid" style="margin-left: 0px;width:120px;margin-top: 5px">拉框删除监控点</button>
                        <button id='退出' type="button" lay-filter="退出" lay-submit class="layui-btn layui-btn-normal layui-btn-fluid" style="margin-left: 0px;width:120px;margin-top: 5px">退出编辑</button> 
                    </div>  `
    var 确认删除 =  `<button id='确认删除' type="button" lay-filter="确认" lay-submit class="layui-btn layui-btn-normal layui-btn-fluid" style="margin-left: 0px;width:120px;margin-top: 5px">确认删除</button>  `
    $("#map").append(增加删除);
    // 当用户点击地图时显示弹出框，允许输入点名称和URL
    $("#增加点").on("click", function () {
        if (ismapClickadd) return; 
        // 弹出输入框，获取用户输入
        var userInput = prompt("仅管理员可编辑，请输入管理员密码：");

        // 判断用户输入是否为 '1234567'
        if (userInput === '1234567') {
            alert("输入正确！");
            ismapClickadd = true;
            layui_layer.msg("点击地图增加监控点", {
                time: 5000,
                btn: [ '知道了'],
                btnAlign: 'c'
            });
            setTimeout(function () {
                map.on("click", mapClickadd); // 绑定点击事件
            }, 500); 
        } else {
            alert("输入错误");
        }
        
    })

    $("#删除点").on("click", function () {
        ismapClickadd = false;
        map.off("click", mapClickadd); 
        // 弹出输入框，获取用户输入
        var userInput = prompt("仅管理员可编辑，请输入管理员密码：");
        if (userInput === '1234567') {
            $("#确认删除").remove()
            alert("密码正确！");
            layui_layer.msg("拉框选择需要删除的监控点", {
                time: 5000,
                btn: [ '知道了'],
                btnAlign: 'c'
            });
            var draw =new L.Draw.Rectangle(map)
            draw.enable()
            map.once(L.Draw.Event.CREATED, function (e) {
                var layer = e.layer;
                var geometry=layer.toGeoJSON()
                $("#load").show()
                QueryPoint_by_Bound(url_data,datasetName,geometry)
            });
        } else {
            alert("输入错误！");
        }
        
    })

    $("#退出").on("click", function () {
        ismapClickadd = false;
        map.off("click", mapClickadd); 
        query_layers.clearLayers()
        $("#确认删除").remove()
        
    })
    

    var video_urlArr = [
        "video/东1门.mp4","video/东2门.mp4","video/东北门.mp4","video/东门.mp4","video/梅苑餐厅.mp4",
        "video/南门.mp4","video/生活区北门.mp4","video/生活区东门.mp4","video/生活区东南门.mp4","video/生活区西北门.mp4",
        "video/生活区西门.mp4","video/西北门.mp4","video/西门.mp4","video/西区东门.mp4",
    ]

    var query_layers=L.layerGroup()
    function QueryPoint_by_Bound (url,datasetName,geometry) {
        var geometryParam = new SuperMap.GetFeaturesByGeometryParameters({
            datasetNames: datasetName,
            geometry:geometry,
            toIndex:200,//最大数据量
            spatialQueryMode: "INTERSECT"
        });
        L.supermap.featureService(url)
            .getFeaturesByGeometry(geometryParam, function (serviceResult) {
                var IDsarr = []
                var URLarr = []
                var len= serviceResult.result.features.features.length
                if(len==0){
                    layui_layer_road1=layui_layer.msg('该区域没有监控点', {
                        time: 5000,
                        btn: [ '知道了'],
                        btnAlign: 'c'
                    });
                }else{
                    L.geoJSON(serviceResult.result.features,{
                        onEachFeature: function (feature, layer) {
                            // console.log(feature)
                            var id=feature.id
                            IDsarr.push(id)
                            var URL=feature.properties.URL
                            URLarr.push(URL)
                            var 名称=feature.properties.NAME
                            var popupContent="<div style='margin-left: 0'><span style='margin: 0;height: 30px;color:white;font-weight: bold;font-size: 20px;'>名称:</span>"+"<span style='font-size: 20px;color:#508CB5;font-weight: bold;'>"+名称+"</span>"+"</div>" 
                                +"<div style='margin-left: 0'>" +"<img src='img/" + 名称 + ".jpg' alt='图片描述' style='width: 165px; height: 100px; margin-top: 2px;' />" +"</div>";    
                            layer.bindPopup(popupContent).openPopup();
                            layer.on("click",function () {
                                map.setView([feature.geometry.coordinates[1],feature.geometry.coordinates[0]],18)
                            })
                            layer.addTo(query_layers)
                        },
                        pointToLayer:function (geoJsonPoint, latlng) {
                            return L.marker(latlng,{icon:L.icon({
                                    iconUrl: 'img/删除.png',
                                    iconSize:[20,20]
                                })})
                        }
                    })
                    // console.log(IDsarr);
                    query_layers.addTo(map)
                    $("#BJbox").append(确认删除);
                }
                $("#确认删除").on("click", function () {
                    deleteFeatureByID(IDsarr,URLarr)
                })
            })
    }

    // Function to delete features based on some criteria
    function deleteFeatureByID(IDsarr,URLarr) {
        // 设置删除要素的参数
        var deleteFeaturesParams = new SuperMap.EditFeaturesParameters({
            dataSourceName: "Campus",
            dataSetName: '监控点',
            editType: SuperMap.EditType.DELETE,
            IDs:IDsarr
        });

        // 使用 EditFeatures 服务删除要素
        var featureService = new L.supermap.FeatureService(url_data);  // 使用 FeatureService
        featureService.editFeatures(deleteFeaturesParams, function (result) {
            // console.log(result);
            
            if (result.result.succeed) {
                
                map.removeLayer(jiankong_map);
                // 重新创建和添加图层
                jiankong_map = L.supermap.tiledMapLayer(jiankong_url, {
                    transparent: true,
                    pane: "GZHU"
                }).addTo(map);
                query_layers.clearLayers()
                addpop(map,popup_layers)
                // 获取现在的video全部url
                var now_urls = getVideoSrcs()
                // 如果删除的元素url包含在now_urls，就设为空
                clearVideoSrcsIfInURLarr(URLarr,now_urls)

                $('.left.video_center video').on('contextmenu', function(e) {  
                    // 阻止默认的右击菜单  
                    e.preventDefault();  
                    // 获取当前video元素的src属性  
                    const currentSrc = $(this).attr('src');  
                    // 如果src为空，则进行处理  
                    if (!currentSrc) {  
                        // 从video_urlArr中筛选出URLarr和now_urls以外的元素  
                        const newUrl = getRandomVideoUrl(URLarr, now_urls);  
            
                        // 如果找到了新的URL，则更新video的src属性  
                        if (newUrl) {  
                            $(this).attr('src', newUrl);  
                            // $(this)[0].play();  
                        }  
                    }  
                });  

                layui_layer_road1=layui_layer.msg('监控点已成功删除！', {
                    time: 5000,
                    btn: [ '知道了'],
                    btnAlign: 'c'
                });
                $("#确认删除").remove()
            } else {
                layui_layer_road1=layui_layer.msg('删除监控点失败！', {
                    time: 5000,
                    btn: [ '知道了'],
                    btnAlign: 'c'
                });
            }
        });
    }


    // 处理地图点击事件的回调函数
    function mapClickadd(e) {
        
        var latlng = e.latlng;

        var popupContent = `
            <b style="color:white;font-size: large;">添加新监控点</b><br>
            <b style="color:white;font-size: large;">名称:</b> <input type="text" id="pointName" placeholder="名称" style="width: 140px;font-size: 16px;background-color: unset;color: green;"><br>
            <b style="color:white;font-size: large;">URL:</b> <input type="text" id="pointURL" placeholder="URL" style="width: 140px;font-size: 16px;background-color: unset;color: green;"><br>
            <button id="submitPoint" type="button" style="    margin-left: 150px;margin-top: 5px;background-color: unset;width: 41px;color: white;font-size: 13px;">提交</button>
        `;
        var popup = L.popup()
            .setLatLng(latlng)
            .setContent(popupContent)
            .openOn(map);

        // 使用事件代理来处理动态创建的元素
        $(document).off("click", "#submitPoint").on("click", "#submitPoint", function () {
            var pointName = $("#pointName").val();
            var pointURL = $("#pointURL").val();
            if (pointName && pointURL) {
                var pointFeature = {
                    type: "Feature",
                    geometry: {
                        type: "Point",
                        coordinates: [latlng.lng, latlng.lat]
                    },
                    properties: {
                        NAME: pointName,
                        URL: pointURL
                    }
                };
                var addFeaturesParams = new SuperMap.EditFeaturesParameters({
                    dataSourceName: "Campus",
                    dataSetName: '监控点',
                    features: [pointFeature],
                    editType: SuperMap.EditType.ADD
                }); 
                var featureService = new L.supermap.FeatureService(url_data);
                console.log(featureService);
                featureService.editFeatures(addFeaturesParams, function (result) {
                    if (result.result.succeed) {
                         // 移除现有图层
                         map.removeLayer(jiankong_map);

                         // 重新创建和添加图层
                         newjiankong_map = L.supermap.tiledMapLayer(jiankong_url, {
                             transparent: true,
                             pane: "GZHU"
                         }).addTo(map);
                        alert("监控点已成功添加！");
                        map.closePopup();
                        addpop(map,popup_layers)
                    } else {
                        alert("添加监控点失败！");
                    }
                });
            } else {
                alert("请输入名称和URL");
            }
            // map.off("click", mapClickadd); // 移除点击事件
            // ismapClickadd = false;
        });
    }



    function getVideoSrcs() {  
        var $videoContainer = $('.left.video_center'); 
        if ($videoContainer.length === 0) {  
            console.error('没有找到指定的div元素');  
            return [];  
        }  
      
        // 使用jQuery的.map()方法来遍历所有的video元素，并收集它们的src属性  
        var srcs = $videoContainer.find('video').map(function() {  
            return $(this).attr('src');  
        }).get(); // .get()将jQuery对象转换为普通数组  
      
        // 返回包含所有src的数组  
        return srcs;  
    }  

    function clearVideoSrcsIfInURLarr(URLarr, now_urls) {  
        // 遍历URLarr中的每个URL  
        URLarr.forEach(function(url) {  
            // 检查这个URL是否存在于now_urls中  
            if (now_urls.includes(url)) {  
                // 使用jQuery选择器找到所有src属性等于该URL的<video>元素  
                $('.left.video_center video[src="' + url + '"]').attr('src', '');  
            }  
        });  
    }


  

    // 筛选并随机选择一个URL的函数  
    function getRandomVideoUrl(URLarr , now_urls ) {  
        // 筛选出既不在excludeArr也不在now_urls中的元素  
        const availableUrls = video_urlArr.filter(url => !URLarr.includes(url) && !now_urls.includes(url));  
        
        // 如果没有可用的URL，则返回null或进行其他处理  
        if (availableUrls.length === 0) {  
            console.log('没有可用的视频URL');  
            return null;  
        }  
        
        // 随机选择一个URL  
        const randomIndex = Math.floor(Math.random() * availableUrls.length);  
        return availableUrls[randomIndex];  
    }  
   

}







function addpop(map,popup_layers) {
    popup_layers.clearLayers()
    var url_data="http://localhost:8090/iserver/services/data-CampusWorkspace/rest/data"
    L.supermap.featureService(url_data).
            getFeaturesBySQL(new  SuperMap.GetFeaturesBySQLParameters({
                datasetNames:["Campus:监控点"],
                queryParameter:new SuperMap.FilterParameter({attributeFilter:""}),
                toIndex:1000//最大数据量
            }),function (serviceResult) {
                // console.log(serviceResult);
                L.geoJSON(serviceResult.result.features,{
                    onEachFeature: function (feature, layer) {
                        // console.log(feature)
                        var 名称=feature.properties.NAME
                        // 获取点击事件的 src
                        var newSrc = feature.properties.URL;
                        var videos = $(".video_center video");
                        var popupContent="<div style='margin-left: 0'><span style='margin: 0;height: 30px;color:white;font-weight: bold;font-size: 20px;'>监控位置:</span>"+"<span style='font-size: 20px;color:#508CB5;font-weight: bold;'>"+名称+"</span>"+"</div>" 
                            +"<div style='margin-left: 0'>" +"<img src='img/" + 名称 + ".jpg' alt='图片描述' style='width: 165px; height: 100px; margin-top: 2px;' />" +"</div>";    
                        layer.bindPopup(popupContent).openPopup();
                        
                        layer.on("click", function () {
                            map.setView([feature.geometry.coordinates[1],feature.geometry.coordinates[0]],18)
                            // 检查第一个视频的 src
                            var firstVideoSrc = $(videos[0]).attr("src");
                        
                            if (newSrc !== firstVideoSrc) {
                                // 临时变量存储第一个视频的 src
                                var tempSrc = firstVideoSrc;
                        
                                // 将 newSrc 赋值给第一个视频
                                $(videos[0]).attr("src", newSrc);
                        
                                // 逐步替换视频 src
                                for (var i = 1; i < videos.length; i++) {
                                    var currentSrc = $(videos[i]).attr("src");
                                    $(videos[i]).attr("src", tempSrc);  // 将上一个视频的 src 赋值给当前视频
                                    tempSrc = currentSrc;  // 更新 tempSrc 为当前视频的 src
                                }
                            }
                        });
                        layer.addTo(popup_layers)
                    },pointToLayer:function (geoJsonPoint, latlng) {
                        return L.marker(latlng,{icon:L.icon({
                                iconUrl: 'img/实时监控.png',
                                iconSize:[20,20]
                            })})
                    }
                })
                popup_layers.addTo(map)
            })
}