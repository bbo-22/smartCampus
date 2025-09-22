
$(function(){
    getHt();
    // $('li.one').removeClass("active")
    打印()
    mapActive();
    char1();
    page();
    mapRestList();
    rightChange();
})

// 监听窗口大小变化事件
window.addEventListener('resize', function() {
    getHt(); // 调用 getHt() 函数
});

//获取div的高度
function getHt(){
   var all_height=$(window).height();
   var div_height=all_height-84;
    $("#main_control").css("height",div_height+"px");


}
layui.use(['carousel',"table","jquery","form","slider","layer",'colorpicker'], function() {
    var layui_layer=layui.layer
    var form=layui.form
    var table=layui.table
    var carousel = layui.carousel;
    var slider = layui.slider;
    var colorpicker = layui.colorpicker;
  
  

    var datasetName=["Campus:学校出入口"]
    var url_data="http://localhost:8090/iserver/services/data-CampusWorkspace/rest/data"
    var url_map  = "http://localhost:8090/iserver/services/map-CampusWorkspace/rest/maps/CampusMap"
    var zhuji_url = "http://localhost:8090/iserver/services/map-CampusWorkspace/rest/maps/CampusMap_01"
    var 就餐地点_url = "http://localhost:8090/iserver/services/map-CampusWorkspace/rest/maps/CampusMap_02"
    var map = L.map('map', {
            crs:L.CRS.EPSG4326,
            center: [23.04382465, 113.365062],
            zoom: 15,
            zoomControl: false  // 禁用缩放控件
        });
    map.off('dblclick');
    var k1="3eb230a4c2b04640a5672ddf6e9a23e5"
    var k2="55b4d4eaef95384c946e9bd1b99c5610"
    var vec=L.tileLayer("http://t1.tianditu.com/vec_c/wmts?layer=vec&style=default&tilematrixset=c&Service=WMTS&Request=GetTile&Version=1.0.0&Format=tiles&TileMatrix={z}&TileCol={x}&TileRow={y}&tk="+k1, { noWrap: true , maxZoom: 20, tileSize: 256, zoomOffset: 1,}).addTo(map); // 天地图矢量图层
    
    var img=L.tileLayer("http://t1.tianditu.com/img_c/wmts?layer=img&style=default&tilematrixset=c&Service=WMTS&Request=GetTile&Version=1.0.0&Format=tiles&TileMatrix={z}&TileCol={x}&TileRow={y}&tk="+k1, { noWrap: true , maxZoom: 20, tileSize: 256, zoomOffset: 1,}) // 天地图影像图层
    var cva=L.tileLayer("http://t1.tianditu.com/cva_c/wmts?layer=cva&style=default&tilematrixset=c&Service=WMTS&Request=GetTile&Version=1.0.0&Format=tiles&TileMatrix={z}&TileCol={x}&TileRow={y}&tk="+k1, { noWrap: true , maxZoom: 20, tileSize: 256, zoomOffset: 1,}).addTo(map); // 天地图注记图层

      //加载天地图图层

    map.createPane('GZHU');
    map.getPane('GZHU').style.zIndex = 201;
    var GZHU_map=L.supermap.tiledMapLayer(url_map, {
        transparent:true,
        pane:"GZHU"
    }).addTo(map);
    var zhuji_map=L.supermap.tiledMapLayer(zhuji_url, {
        transparent:true,
        pane:"GZHU"
    }).addTo(map);
    //加载地图

    // 加载控件
    L.control.navbar().addTo(map);
    L.control.scale().addTo(map);
    // 删除第二个比例尺（索引从0开始，索引1表示第二个元素）
    var scaleLines = $('.leaflet-control-scale-line');
    scaleLines.eq(1).remove();

   
     

      // var GZHU = new L.supermap.TiledMapLayer(url).addTo(map);


      // 获取当前缩放级别
    //   var currentZoom = map.getZoom();
    //   console.log("当前缩放级别:", currentZoom);

      // 可以在缩放事件中实时获取
    //   map.on('zoomend', function() {
    //       var newZoom = map.getZoom();
    //       // console.log("缩放后的级别:", newZoom);
    //  });

    //鼠标进入地图获取鼠标位置
     map.on('mousemove', function (e) {
        var str=e.latlng.lat.toFixed(7)+"°"+"&nbsp&nbsp&nbsp"+e.latlng.lng.toFixed(7)+"°"
        // console.log(str);
        $(".energy-value").html(str)
    })




    
// -----------------------------------------图层控件相关----------------------------------------
    $('#map_select').hide()
    $('#图层控件').click(function(){
        if ($('#map_select').is(':visible')) {
            $('#map_select').hide()
            // if($('li.one').hasClass('active')){
            //     $('li.one').removeClass("active")
            //     $('li.one').find("a").removeClass("active");
            // }
        } else {
            $('#map_select').show()
        }

    })

    slider.render({
        elem: '#slide',
        theme:"#02a7f0",
        max:100,
        value:100,
        change: function(value){
            GZHU_map.setOpacity(value/100)
            themeLayer.setOpacity(value/100)
        }
        ,setTips: function(value){ //自定义提示文本
            return value + '%';
        }
    });
    

    $("#vec_map").change(function () {
        $("#load").show()
        if($(this).prop("checked"))
            {
                
                vec.addTo(map)
                vec.setZIndex(0)
                img.removeFrom(map)
                $('#img_map').prop('checked', false);
                $("#load").hide()
            }else{
                img.addTo(map)
                $('#img_map').prop('checked', true);
                $("#load").hide()
            }
    });

    $("#img_map").change(function () {
        $("#load").show()
        if($(this).prop("checked"))
            {
                
                img.addTo(map)
                img.setZIndex(0)
                vec.removeFrom(map)
                $('#vec_map').prop('checked', false);
                $("#load").hide()
            }else{
                vec.addTo(map)
                $('#vec_map').prop('checked', true);
                $("#load").hide()
            }
    });

    $("#zhuji_map").change(function () {
        $("#load").show()
        if($(this).prop("checked"))
            {
                zhuji_map.addTo(map)
            }else{
                zhuji_map.removeFrom(map)
            }
    }); 




// ------------------------------------------对比控件--------------------------------------------
    var sideBySideControl
    // 添加
    $('li.four').click(function(){
        if(sideBySideControl){
            layui_layer_road1=layui_layer.msg('控件已加载', {
                time: 5000,
                btn: [ '知道了'],
                btnAlign: 'c'
            });
        }else{
            sideBySideControl = L.control.sideBySide(GZHU_map, zhuji_map).addTo(map)
            $('#zhuji_map').prop('checked', false);
            zhuji_map.removeFrom(map)
        }
    })
    // 移除
    $('li.four').siblings('li').click(function(){
        if(sideBySideControl){
            sideBySideControl.remove()
            sideBySideControl=undefined
        }
    })

// --------------------------------------------放大缩小----------------------------------------
    $('li.two').click(function(){
        map.on('click', function() { 
            var newZoom = map.getZoom();
            map.setZoom(newZoom-1)
         });
    })
    $('li.three').click(function(){
        map.on('click', function() { 
            var newZoom = map.getZoom();
            map.setZoom(newZoom+1)
         });
    })
    $('li.two, li.three').siblings('li').not('.two, .three').click(function(){
        map.off('click');
    })

// --------------------------------------------全屏---------------------------------------

    var isFullScreen  = false;    
    $('li.seven').click(function(){
        isFullScreen  = true;
        // 获取 .map_con 的宽度，并将其设置为 #map 的宽度
        function setWidth(){
            var width = $(window).width()
            //console.log(width);
            $("#map").css({
                "width":width,
                "z-index": 4000,
            })
            $("div.map_top").css({
                "width":width,
                "z-index": 4000,
            })
            map.invalidateSize()
        }
        setWidth()
        $(window).resize(function() {
            setWidth()
        })
        $(document).keydown(function(event) {
            // 检查是否按下了 'Esc' 键
            if (event.key === "Escape" || event.key === "Esc") {
                $("#map").css({
                    "width":$(".map_left").width(),
                    "z-index": 2000,
                })
                $("div.map_top").css({
                    "width":$(".map_left").width(),
                    "z-index": 2000,
                })
                isFullScreen  = false;
                $('#数据查询面板').css({ right: "21%" });
                $('#路径规划').css({ right: "21%" });
                $('#热力图可视化').css({ right: "21%" });
                $('#泰森多边形可视化').css({ right: "21%" });
                $('#饼图可视化').css({ right: "21%" });
                $('li.seven').removeClass("active")
                $('li.seven').find("a").removeClass("active");
            }
        });
    })
    
    
    


// ------------------------------------查询功能-------------------------------------   
   
    $('li.five').siblings('li').click(function(){
        $("#数据查询面板").remove()
        query_layers.clearLayers()
    })

    $('li.five').click(function(){
        if ($("#数据查询面板").length == 0){
            $("#main_control").after(" <div  id=\"数据查询面板\"  class=\"layui-card\" style=\"width: 250px; padding: 0;z-index: 4000;position: absolute;background-color: rgba(51, 122, 183,0.5);margin-top:8px;top: 20%;right: 21%; border: none;\">\n" +
            "        <div class=\"layui-card-header\" style=\"margin-left: -1px;margin-top: 0;line-height: 40px; height: 42px; background-color: rgba(51, 122, 183,0.5);font-weight: bold;font-size: 20px;color: white;text-align: center; border: none;\">校门位置查询</div>\n" +
            "        <div class=\"layui-card-body\" style=\"margin-left: -1px; border:0 none;\">\n" +
            "            <div  class=\"layui-form\" lay-filter=\"from\" style=\"border: none;\" >\n" +
            "\n" +
            "                <div class=\"layui-form-item\" >\n" +
            "                    <label class=\"layui-form-label\"  style=\"margin-left: -10px;text-align: left;width:105px;color: white;font-size: large;font-weight: 600;\">查询模式</label>\n" +
            "                    <div class=\"layui-input-inline\" style=\"background-color:unset\">\n" +
            "                        <select  id=\"query\" lay-filter=\"query\" >\n" +
            "                            <option value=\"0\" >框选查询</option>\n" +
            "                            <option  value=\"1\" >校门名称查询</option>\n" +
            "                        </select>\n" +
            "                    </div>\n" +
            "                </div>\n" +
            "\n" +
            "\n" +
            "                <div id=\"关键字输入框\" class=\"layui-form-item\" style=\"margin-bottom: 0\">\n" +
            "                   \n" +
            "                </div>\n" +
            "\n" +
            "                <div id=\"关键字外框\" class=\"layui-form-item\" style=\"margin-top: 0\" >\n" +
            "                    \n" +
            "                </div>\n" +
            "\n" +
            "\n" +
            "                <div id=\"按钮外框\" class=\"layui-form-item\" >\n" +
            "                   \n" +" <div class=\"layui-block\" style=\"padding: 0; text-align: center\">\n" +
            "                                    <button id=\"select\" type=\"button\" lay-filter=\"select\" lay-submit class=\"layui-btn layui-btn-normal layui-btn-fluid\" style=\"\" >开始拉框</button>\n" +
            "                                    </br>\n" +
            "                                    <button id=\"remove\" type=\"button\" lay-filter=\"remove\" lay-submit class=\"layui-btn layui-btn-normal layui-btn-fluid\"  style=\"margin-top: 5px\">清除结果图层</button>\n" +
            "                                </div>"+
            "                </div>\n" +
            "\n" +
            "            </div>\n" +
            "\n" +
            "        </div>\n" +
            "\n" +
            "    </div>")
        $("#remove").hide()
        form.render();
        if (isFullScreen) {
            $('#数据查询面板').css({ right: 0 });
        }
        }
        
    })
    //框选查询函数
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
                var len= serviceResult.result.features.features.length
                if(len==0){
                    layui_layer_road1=layui_layer.msg('该区域没有校门', {
                        time: 5000,
                        btn: [ '知道了'],
                        btnAlign: 'c'
                    });
                }else{
                    L.geoJSON(serviceResult.result.features,{
                        onEachFeature: function (feature, layer) {
                            console.log(feature)
                            var 名称=feature.properties.NAME
                            var popupContent="<div style='margin-left: 0'><span style='margin: 0;height: 30px;color:white;font-weight: bold;font-size: 20px;'>名称:</span>"+"<span style='font-size: 20px;color:#508CB5;font-weight: bold;'>"+名称+"</span>"+"</div>" 
                                +"<div style='margin-left: 0'>" +"<img src='img/" + 名称 + ".jpg' alt='图片描述' style='width: 165px; height: 100px; margin-top: 2px;' />" +"</div>";    
                            layer.bindPopup(popupContent).openPopup();
                            layer.on("click",function () {
                                map.setView([feature.geometry.coordinates[1],feature.geometry.coordinates[0]],18)
                            })
                            layer.addTo(query_layers)
                        },pointToLayer:function (geoJsonPoint, latlng) {
                            return L.marker(latlng,{icon:L.icon({
                                    iconUrl: 'img/定位.png',
                                    iconSize:[20,20]
                                })})
                        }
                    })
                    query_layers.addTo(map)
                    $("#remove").show()
                    $("#load").hide()
                }
            })

    }
    //框选查询函数

    //关键字查询函数
    function  QueryPoint_by_SQL(url,datasetName,string) {
        var filter=new SuperMap.FilterParameter({
            attributeFilter:"NAME like '%"+string+"%'"
        });
        var Param= new SuperMap.GetFeaturesBySQLParameters({
            datasetNames: datasetName,
            queryParameter:filter,
            toIndex:1000,//最大数据量
        });

        L.supermap.featureService(url)
            .getFeaturesBySQL(Param, function (serviceResult) {
                var len= serviceResult.result.features.features.length
                $("#关键字框").empty()
                if(len==0){
                    $("#关键字框").css("height","28px")
                    layui_layer_road1=layui_layer.msg('名称错误', {
                        time: 5000,
                        btn: [ '知道了'],
                        btnAlign: 'c'
                    });
                } 
                else if(len>=1&&len<=3)  $("#关键字框").css("height",28*len+"px")
                else if(len>3) {
                    $("#关键字框").css("height","84px")
                }
                for(i in serviceResult.result.features.features){
                    var name=serviceResult.result.features.features[i].properties.NAME
                    var a="  <a style=\"cursor: pointer\">"+name+"</a>\n" +
                        "                                        <hr style=\"margin-bottom: 3px;margin-top: 3px\">"
                    $("#关键字框").append(a)

                }
                $("#load").hide()
                $("#关键字框 a").each(function (i) {

                    $(this).click(function () {
                        $("#load").show()
                        var name=$(this).html()
                        var index=-1
                        for(i in serviceResult.result.features.features){
                            if(name==serviceResult.result.features.features[i].properties.NAME)
                                index=i
                        }
                        map.setView([serviceResult.result.features.features[index].geometry.coordinates[1],serviceResult.result.features.features[index].geometry.coordinates[0]],18)

                        L.geoJSON(serviceResult.result.features.features[index],{
                            onEachFeature: function (feature, layer) {
                                var 名称=feature.properties.NAME
                               
                                var popupContent="<div style='margin-left: 0'><span style='margin: 0;height: 30px;color:white;font-weight: bold;font-size: 20px;'>名称:</span>"+"<span style='font-size: 20px;color:#508CB5;font-weight: bold;'>"+名称+"</span>"+"</div>" 
                                +"<div style='margin-left: 0px'>" +"<img src='img/" + 名称 + ".jpg' alt='图片描述' style='width: 165px; height: 100px; margin-top: 2px;' />" +"</div>";    
                                layer.bindPopup(popupContent).openPopup();
                                layer.on("click",function () {
                                    map.setView([feature.geometry.coordinates[1],feature.geometry.coordinates[0]],18)
                                })
                                layer.addTo(query_layers)
                            },pointToLayer:function (geoJsonPoint, latlng) {
                                return L.marker(latlng,{icon:L.icon({
                                        iconUrl: 'img/定位.png',
                                        iconSize:[20,20]
                                    })})
                            }
                        })
                        query_layers.addTo(map)
                        $("#remove").show()
                        $("#load").hide()
                    })
                })

            })
    }
    //关键字查询函数

    form.on('select(query)', function() {
        if ($("#query").val() == 0) {
            $("#关键字外框").empty()
            $("#关键字输入框").empty()
            $("#select").html("开始拉框")

        } else if ($("#query option:selected").val() == 1) {
            $("#关键字外框").append("<div  id=\"关键字框\" style=\"height: 0; padding-bottom: 1px;padding-top: 5px;padding-left: 10px; font-size: 15px;line-height:20px;overflow: auto\">\n" +
                "\n" +
                "                                        </div>")
            $("#关键字输入框").append("<label class=\"layui-form-label\"  style=\"margin-left: -10px;text-align: left;width:110px;color: white;font-size: initial;font-weight: 600;\">输入校门名</label>\n" +
                "                                    <div class=\"layui-input-inline\">\n" +
                "                                        <input type=\"text\" id=\"关键字\"  class=\"layui-input\">\n" +
                "\n" +
                "                                    </div>")
            $("#select").html("开始查询")
        }

    })
    form.on('submit(select)', function(){
        if($("#query").val()==1){
            query_layers.clearLayers()
            $("#load").show()
            QueryPoint_by_SQL(url_data,datasetName,$("#关键字").val())
        }
        else if($("#query option:selected").val()==0){
            query_layers.clearLayers()
            var draw =new L.Draw.Rectangle(map)
            draw.enable()
            map.once(L.Draw.Event.CREATED, function (e) {
                var layer = e.layer;
                var geometry=layer.toGeoJSON()
                $("#load").show()
                QueryPoint_by_Bound(url_data,datasetName,geometry)
            });

        }

    });
    form.on('submit(remove)', function(){
        query_layers.clearLayers()
        $("#remove").hide()
    });



// ---------------------------------------------------------最佳路劲分析---------------------------------------------------

    var 网络分析url="http://localhost:8090/iserver/services/transportationAnalyst-CampusWorkspace/rest/networkanalyst/GZHU_Network@Campus"
    var 网络分析点_url = "http://localhost:8090/iserver/services/map-CampusWorkspace/rest/maps/CampusMap_03"
    var 路径分析点=L.supermap.tiledMapLayer(网络分析点_url, {
        transparent:true,
        pane:"GZHU"
    })
  

    $('li.one').click(function(){
        路径分析点.addTo(map)
        if ($("#路径规划").length == 0){
            $("#main_control").after("\n" +
                " <div  id=\"路径规划\"  class=\"layui-card\" style=\"width: 180px; padding: 0;z-index: 4000;position: absolute;background-color: rgba(51, 122, 183,0.5);margin-top:8px;top: 20%;right: 21%; border: none;\">\n" +
                " <div  id=\"路径规划标题\" class=\"layui-card-header\" style=\"margin-left: -1px;margin-top: 0;line-height: 40px; height: 42px; background-color: rgba(51, 122, 183,0.5);font-weight: bold;font-size: 20px;color: white;text-align: center; border: none;\">步行路径规划</div>\n" +
                " <div class=\"layui-card-body\" style=\"margin-left: -1px; border:0 none;\">\n" +
                "  <div  class=\"layui-form\" lay-filter=\"from\" style=\"border: none;\" >\n" +
                " <div class=\"layui-form-item\"  id=\"路径规划选择\">\n" +
        
                "                <div class=\"layui-input-inline\">\n" +
                " <div id='路径1对话框' class=\"layui-form\" lay-filter=\"\" >\n" +
                "                            <div class=\"layui-form-item\" >\n" +
                "                                <div id='路径按钮集' class=\"layui-block\" style=\"padding: 0; text-align: center\">\n" +
                "                                    <button id='点选出发地'  type=\"button\" lay-filter=\"点选出发地\" lay-submit class=\"layui-btn layui-btn-normal layui-btn-fluid\" style=\"margin-right: 35px;width:120px\" >点选出发地</button>\n" +
                "                                    </br>\n" +
                "                                    <button id='点选目的地'  type=\"button\" lay-filter=\"点选目的地\" lay-submit class=\"layui-btn layui-btn-normal layui-btn-fluid\" style=\"margin-right: 35px;width:120px;margin-top: 5px\" >点选目的地</button>\n" +

                "                                    </br>\n" +
                "                                    <button  id='开始路径规划' type=\"button\" lay-filter=\"开始路径规划\" lay-submit class=\"layui-btn layui-btn-normal layui-btn-fluid\"  style=\"margin-right: 35px;width:120px;margin-top: 5px\">开始路径规划</button>\n" +
                "                                    </br>\n" +
                "                                    <button  id='刷新' type=\"button\" lay-filter=\"刷新\" lay-submit class=\"layui-btn layui-btn-normal layui-btn-fluid\"  style=\"margin-right: 35px;width:120px;margin-top: 5px\">重新规划</button>\n" +
                "                                </div>\n" +
                "                            </div>\n" +
                "                        </div>\n"+
                
                "                            </div>\n" +
                "                   </div>\n" +
                "\n" +
                "\n" +
                "\n" +
                "          </div>\n" +
                "\n" +
                "        </div>\n" +
                "\n" +
                "    </div>\n")
            form.render();
            if (isFullScreen) {
                $('#路径规划').css({ right: 0 });
            }
        }
    })

    $('li.one').siblings('li').click(function(){
        map.off('click',handleMapClick_road);
        路径分析点.removeFrom(map)
        $("#路径规划").remove()
        commonFunction()
    })

    var road1_point
    var road1_point_
    var points=[]
    var layui_layer_road1
    var road1结果图层
    // 创建一个 LayerGroup 来存储每次点击生成的 circle
    var circleLayerGroup = L.layerGroup();

    form.on('submit(刷新)', function() {
        map.off('click')
        commonFunction() 
        layui_layer_road1=layui_layer.msg('请先指定一个出发地，并点击选择一个或多个目的地</br>系统将分析出最短路线', {
            time: 5000,
            btn: [ '知道了'],
            btnAlign: 'c'
        });
    });

    function commonFunction() {
        layui_layer.close(layui_layer_road1)
        if(map.hasLayer(road1_point)) map.removeLayer(road1_point)
        if(map.hasLayer(road1_point_)) map.removeLayer(road1_point_)
        if(map.hasLayer(road1结果图层 )) map.removeLayer(road1结果图层 )
        if (circleLayerGroup) {
            map.removeLayer(circleLayerGroup);
            circleLayerGroup.clearLayers();
        }
        if ($("#导航").length > 0) {  
            $("#导航").remove();  
        }
        if ($("#开始导航").length > 0) {  
            $("#开始导航").remove();  
        }
        is出发地Submitted = false
        is目的地Submitted = false
        is开始导航 = 0
        points=[]
    }
    
    //判断数组维度
    function getDepth(arr) {
        const eleDepths = []
        arr.forEach( ele => {
            let depth = 0
            if (Array.isArray(ele)) {
                depth = getDepth(ele)
            }
            eleDepths.push(depth)
        })
        return 1 + max(eleDepths)
    }

    function max(arr) {
        return arr.reduce( (accu, curr) => {
            if (curr > accu) return curr
            return accu
        })
    }
    //判断数组维度

     // 地图点击后执行的函数
     function handleMapClick_road(e) {
        $("#load").show();
        // 获取点击位置的坐标
        var latlng = e.latlng;
        // 设置缓冲区的半径（如 50 米）
        var bufferRadius = 10;
        var circle = L.circle(latlng, {radius: bufferRadius})
        
        // 使用 turf.js 将圆形转为多边形
        var buffered = turf.buffer(circle.toGeoJSON(), bufferRadius, {units: 'meters'});
        var geojsonGeometry = buffered.geometry;
            // 创建 GeoJSON Feature 格式的对象
            var geojsonFeature = {
                type: "Feature",
                geometry: geojsonGeometry,
                properties: {}
            };

        // 设置查询参数
        var geometryParam = new SuperMap.GetFeaturesByGeometryParameters({
            datasetNames: ["Campus:路劲分析用点"], // 数据集名称
            geometry: geojsonFeature,  // 使用转换后的多边形GeoJSON几何体
            spatialQueryMode: "INTERSECT",  // 空间查询模式：相交
            toIndex: 1000  // 返回结果的最大数据量
        });

        // 调用SuperMap的服务进行几何查询
        L.supermap.featureService(url_data).getFeaturesByGeometry(geometryParam, function(serviceResult) {
            //console.log(serviceResult);

            if (serviceResult.result.features.features.length < 1) {
                layui_layer_road1=layui_layer.msg('没有找到匹配的点，请点击其他区域', {
                    time: 5000,
                    btn: [ '知道了'],
                    btnAlign: 'c'
                });
            } else {
                // 处理返回的第一个点
                // map.off('click')
                circleLayerGroup.addLayer(circle);
                circleLayerGroup.addTo(map);
                var feature = serviceResult.result.features.features[0];
                // console.log(serviceResult.result.features);
                road1_point = L.geoJSON(feature, {
                    onEachFeature: function(feature, layer) {
                        points.push(L.point(feature.properties.X, feature.properties.Y));
                        console.log(points);
                        var 名称 = feature.properties.名称;
                        // console.log(名称);
                        var popupContent = "<div><span style='margin: 0;height: 30px;color:#485C6C;font-weight: bold;font-size: 20px;'>名称:</span>" +
                            "<span style='font-size: 15px;color:#508CB5;font-weight: bold;'>" + 名称 + "</span></div>";
                        layer.bindPopup(popupContent).openPopup();
                        layer.addTo(circleLayerGroup)
                    },
                    pointToLayer: function(geoJsonPoint, latlng) {
                        return L.marker(latlng, {
                            icon: L.icon({
                                iconUrl: 'img/定位.png',
                                iconSize: [40, 40]
                            })
                        });
                    }
                }).addTo(map);                      
                $("#load").hide(); // 隐藏加载状态
            }
        });
    }

    var is目的地Submitted = false
    form.on('submit(点选目的地)', function() {
        if(is出发地Submitted){
            if(!is目的地Submitted){
                is目的地Submitted = true
                layui_layer.close(layui_layer_road1)
                map.on('click',handleMapClick_road);
            }else{
                layui_layer_road1=layui_layer.msg('已点击点选目的地，如需增加目的地点</br>可直接在地图点选目的地并再次点击开始规划路径', {
                    time: 5000,
                    btn: [ '知道了'],
                    btnAlign: 'c'
                });
            }
        }else{
            layui_layer_road1=layui_layer.msg('请先选择出发地', {
                time: 5000,
                btn: [ '知道了'],
                btnAlign: 'c'
            });
        }
        
    })

    var is出发地Submitted = false;
    form.on('submit(点选出发地)', function() {
        points=[]
        is出发地Submitted = true;
        new L.Draw.Marker( map,
            {icon:L.icon({
                    iconUrl: 'img/小人.svg',
                    iconSize:[40,40]
                })
            }).enable();
        map.once(L.Draw.Event.CREATED, function (e) {
            if(map.hasLayer(road1_point_)) map.removeLayer(road1_point_)
            var layer = e.layer;
            points.push(L.point(layer._latlng.lng,layer._latlng.lat))
            road1_point_=layer
            road1_point_.addTo(map)
        });
    })

    var is开始导航 = 0
    form.on('submit(开始路径规划)', function() {
        if ($("#开始导航").length > 0) {  
            $("#开始导航").remove();  
        }
        if ($("#导航").length > 0) {  
            $("#导航").remove();  
        }
        if(map.hasLayer(road1结果图层 )) map.removeLayer(road1结果图层 )
        if(is出发地Submitted&&is目的地Submitted){
            $("#load").show()
            var resultSetting = new L.supermap.TransportationAnalystResultSetting({
                returnEdgeFeatures: true,
                returnEdgeGeometry: true,
                returnEdgeIDs:true,
                returnNodeFeatures: true,
                returnNodeGeometry: true,
                returnNodeIDs:true,
                returnPathGuides: true,
                returnRoutes:true
            });
            var analystParameter = new L.supermap.TransportationAnalystParameter({
                resultSetting: resultSetting,
                weightFieldName: "SmLength"
            });

            findPathParameter = new L.supermap.FindTSPPathsParameters({
                nodes: points,
                parameter: analystParameter
            });
            new L.supermap.NetworkAnalystService(网络分析url).findTSPPaths(findPathParameter, function (serviceResult) {
                // console.log(serviceResult);
                // console.log(serviceResult.result.tspPathList);
                var a=serviceResult.result.tspPathList[0].pathGuideItems.features
                var coords=[]
                var line_data=[]
                for( i in a){
                    if(getDepth(a[i].geometry.coordinates)==1){
                        coords.push(a[i].geometry.coordinates)
                    }
                    else {
                        for (j in a[i].geometry.coordinates){
                            coords.push(a[i].geometry.coordinates[j])
                        }
                    }
                }
                
                line_data.push({
                    coords: coords
                });
                option = {
                    tooltip:{
                        show:true,
                        trigger:'item',
                        hideDelay:1000,
                    },
                    series: [
                        {
                            type: 'lines',
                            coordinateSystem: 'leaflet',
                            //是否是多段线
                            polyline: true,
                            data: line_data,
                            z:5,
                            lineStyle: {
                                normal: {
                                    opacity: 1,
                                    width:5,
                                    color: "#e50606",
                                },
                                emphasis:{
                                    opacity: 1,
                                    width:5,
                                    color: "#e50606",
                                }
                            },
                        },
                        {//特效线
                            type: 'lines',
                            coordinateSystem: 'leaflet',
                            polyline: true,
                            data: line_data,
                            lineStyle: {
                                normal: {
                                    width: 0,
                                }
                            },
                            //线特效的配置
                            effect: {
                                constantSpeed: 50,//速度
                                show: true,//开启特效
                                trailLength: 0.01,//特效尾迹，残影
                                symbolSize: 20,//线特效大小
                                delay:0,//不要延迟,一起动
                                symbol:"img/小人.svg"
                            },
                            zlevel: 1
                        },
                    ]
                };
                road1结果图层=L.supermap.echartsLayer(option).addTo(map);
                $("#load").hide()
            })
            if (points.length == 2) {
                // console.log(points[0]);
                // console.log(points[1]);
                var gcj02Points = [];
                // 遍历 points 数组
                for (var i = 0; i < points.length; i++) {
                    var point = points[i];
                    // 转换为高德坐标系（GCJ-02）  
                    var gcj02Point = coordtransform.wgs84togcj02(parseFloat(point.x), parseFloat(point.y))
                    gcj02Points.push(gcj02Point);
                }
                // console.log(gcj02Points[0]);
                // console.log(gcj02Points[1]);
                
                $("#路径按钮集").append(开始导航);
               
                $("#开始导航").click(function(){
                    if (is开始导航==0) {
                        is开始导航 = 1
                        $("#开始导航").text("关闭导航");
                        $("#main_control").parent().append(导航窗口);
                        addNavigate(gcj02Points)
                        // 调用初始化拖动功能
                        initializeDraggable();
                        $("#全屏导航").click(function(){
                            function setWidth(){
                                var width = $(window).width()
                                //console.log(width);
                                $("#导航").css({
                                    "top":"9%",
                                    "left":0,
                                    "width":width,
                                    "height":$(".map_left").height(),
                                    "z-index": 4000,
                                })
                                map.invalidateSize()
                            }
                            setWidth()
                            $(window).resize(function() {
                                setWidth()
                            })
                            $(document).keydown(function(event) {
                                // 检查是否按下了 'Esc' 键
                                if (event.key === "Escape" || event.key === "Esc") {
                                    $("#导航").css({
                                        "top":"13%",
                                        "left":"5%",
                                        "width":600,
                                        "height":400,
                                    })
                                }
                            });
                        })
                    }else if((is开始导航==1)){
                        is开始导航 = 0
                        $("#开始导航").text("打开导航");
                        $("#导航").remove();  
                    }
                })
               
                
            }

        }else if(!is出发地Submitted && !is目的地Submitted) {
            ayui_layer_road1=layui_layer.msg('请先指定一个出发地，并点击选择一个或多个目的地</br>再点击开始规划路径', {
                time: 5000,
                btn: [ '知道了'],
                btnAlign: 'c'
            });
        }else{
            ayui_layer_road1=layui_layer.msg('请点击选择一个或多个目的地，再点击开始规划路径', {
                time: 5000,
                btn: [ '知道了'],
                btnAlign: 'c'
            });
        }
       
        

    })


    var 开始导航 = `<button id='开始导航' type="button" lay-filter="开始导航" lay-submit class="layui-btn layui-btn-normal layui-btn-fluid" style="margin-right: 45px;width:120px;margin-top: 5px">打开导航</button>  `
    var 导航窗口 =`
        <div id ="导航" style="width: 600px;height: 400px; padding: 0; z-index: 4000; position: absolute; background-color: rgba(51, 122, 183, 0.5); margin:0px; top: 13%; left: 5%; border: none;">
            <button id="全屏导航" style="position: absolute;right: 0;z-index: 4000;background-color: transparent;"><i class="glyphicon glyphicon-fullscreen"></i></button>
            
            <button id='drive' type="button" lay-filter="步行导航" lay-submit class="layui-btn layui-btn-normal layui-btn-fluid" style="width:94px;position: absolute;z-index: 4000;opacity: 0.7;">步行导航</button>  
            
            <div id='DHcontainer' style="width: 100%;height: 100%;"></div>
            <div id="DHpanel" style="width:280px;position:absolute;background-color: red;max-height: 90%;overflow-y: auto;top: 10px;right: 10px;"></div>
            
        </div>
    `
    function addNavigate(twoPoints){
    //     var point1 = twoPoints[0]
    //     console.log(point1);
    //     var point2 = twoPoints[1]
    //    console.log(point2);
        
        var map = new AMap.Map("DHcontainer", {
            resizeEnable: true,
            center: [116.397428, 39.90923],//地图中心点
            zoom: 13 //地图显示的缩放级别
        });
        AMap.plugin('AMap.Walking', function() {
            //步行导航
            var walking = new AMap.Walking({
                map: map,
                panel: "DHpanel"
            });

            //根据起终点坐标规划步行路线
            walking.search(twoPoints[0], twoPoints[1], function(status, result) {
                if (status === 'complete') {
                    log.success('绘制步行路线完成')
                } else {
                    log.error('步行路线数据查询失败' + result)
                } 
            });
        })
    }

   // 初始化拖动功能
    function initializeDraggable() {
        var isDragging = false;
        var offsetX, offsetY;

        // 当鼠标按下时，开始拖动
        $('#drive').mousedown(function(e) {
            isDragging = true;
            offsetX = e.clientX - $(this).offset().left;
            offsetY = e.clientY - $(this).offset().top;
            $(this).css('cursor', 'move');
        });

        // 当鼠标移动时，调整 div 位置，并限制在窗口内
        $(document).mousemove(function(e) {
            if (isDragging) {
                // 获取窗口宽度和高度
                var windowWidth = $(window).width();
                var windowHeight = $(window).height();

                // 获取当前拖动元素的宽度和高度
                var elementWidth = $('#导航').outerWidth();
                var elementHeight = $('#导航').outerHeight();

                // 计算新的位置，并限制在窗口内
                var newLeft = e.clientX - offsetX;
                var newTop = e.clientY - offsetY;

                // 限制范围：左边缘、右边缘、上边缘、下边缘
                if (newLeft < 0) newLeft = 0; // 不超过左边界
                if (newTop < 0) newTop = 0;   // 不超过上边界
                if (newLeft + elementWidth > windowWidth) newLeft = windowWidth - elementWidth; // 不超过右边界
                if (newTop + elementHeight > windowHeight) newTop = windowHeight - elementHeight; // 不超过下边界

                // 更新元素位置
                $('#导航').css({
                    'top': newTop + 'px',
                    'left': newLeft + 'px'
                });
            }
        });

        // 当鼠标松开时，停止拖动
        $(document).mouseup(function() {
            isDragging = false;
            $('#导航').css('cursor', 'default');
        });
    }


// ---------------------------------------------------------最佳路劲分析---------------------------------------------------


// -----------------------------------------打开工具栏---------------------------------------------
    $('.sidebar').hide()
    $('li.six').click(function(){
        if ($('.sidebar').is(':visible')) {
            $('.sidebar').hide()
            $('li.six').removeClass("active")
            $('li.six').find("a").removeClass("active");
        }else{
            $('.sidebar').show()
        }
    })

    $('li.six').siblings('li').click(function(){
        $('.sidebar').hide()
    })

// ---------------------------------------缓冲区分析------------------------------------------------
    var layui_layer_道路
    var serviceUrl="http://localhost:8090/iserver/services/spatialAnalysis-CampusWorkspace/restjsr/spatialanalyst"
    var resultLayer
    function bufferAnalystProcess() {
        var dsBufferAnalystService = new L.supermap.SpatialAnalystService(serviceUrl);
        // console.log(dsBufferAnalystService); 
        var dsBufferAnalystParameters = new L.supermap.DatasetBufferAnalystParameters({
            dataset: "道路@Campus",
            bufferSetting: new L.supermap.BufferSetting({
                endType: L.supermap.BufferEndType.ROUND,
                leftDistance: { value: 5 },
                rightDistance: { value: 5 },
                semicircleLineSegment: 10
            })
            
        });
        // console.log(dsBufferAnalystParameters);
        // console.log(dsBufferAnalystService.bufferAnalysis);
        // console.log(dsBufferAnalystService.bufferAnalysis(dsBufferAnalystParameters));
        dsBufferAnalystService.bufferAnalysis(dsBufferAnalystParameters, function(serviceResult) {
            if (serviceResult.result) {
                var result = serviceResult.result;
                resultLayer = L.geoJSON(result.recordset.features, {color: "rgb(94, 152, 214)"}).addTo(map);
            } else {
                console.error("Buffer analysis failed:", serviceResult);
            }
        });
    }

    $("#tool_a1").click(function () {
        if(resultLayer){
            resultLayer.removeFrom(map)
            resultLayer=undefined
            $("#tool_a1 span.a").html("查看道路");
            $(this).parent().css("backgroundColor"," rgb(51, 122, 183)")
            layui_layer.close(layui_layer_道路)
        }else{
            layui_layer_道路=layui_layer.msg("对学校道路进行缓冲区分析</br>可以更清楚的查看学校道路分布情况", {
                time: 5000,
                btn: [ '知道了'],
                btnAlign: 'c'
            });
            bufferAnalystProcess();
            // console.log(resultLayer);
            $("#tool_a1 span.a").html("关闭查看");
            $(this).parent().css("backgroundColor","#0297fa")
        }
        
    })
// ------------------------------------------缓冲区分析-----------------------------------


//---------------------------------------------点查询面，popup弹框echarts图标-----------------------------
    function QueryPoint(url, datasetName, latlng) {
        // 创建点几何对象
        var point = new SuperMap.Geometry.Point(latlng.lng, latlng.lat);
    
        var geometryParam = new SuperMap.GetFeaturesByGeometryParameters({
            datasetNames: datasetName,
            geometry: point,
            toIndex: 20, // 最大数据量
            spatialQueryMode: "INTERSECT" // 查询模式: 交叉
        });
        L.supermap.featureService(url).getFeaturesByGeometry(geometryParam, function (serviceResult) {
            var len = serviceResult.result.features.features.length;
            if (len == 0) {
                layui_layer_road1=layui_layer.msg('此位置不是教学楼', {
                    time: 5000,
                    btn: [ '知道了'],
                    btnAlign: 'c'
                });
            } else {
                L.geoJSON(serviceResult.result.features, {
                    onEachFeature: function (feature, layer) {
                        // console.log(feature);
                        var 名称 = feature.properties.名称;
                        var popupContent = "<div style='margin-left: -10px'><span style='margin: 0;height: 30px;color:white;font-weight: bold;font-size: 20px;'>名称:</span>" +
                            "<span style='font-size: 20px;color:#508CB5;font-weight: bold;'>" + 名称 + "</span></div>" +
                            "<div id='viewChart' style='margin-left: -14px;width:340px;height:230px'></div>";
                        layer.bindPopup(popupContent).openPopup();
                        // 监听弹框打开事件
                        layer.on('popupopen', function () {
                            $("div.leaflet-popup-content-wrapper").css({
                                "width": 352,
                                "padding-left": 10
                            })
                            // 获取图表数据并初始化echarts
                            var chartDiv = document.getElementById('viewChart');
                            if (chartDiv) {
                                var url = 'json/' + 名称 + '.json';
                                // console.log(url);
                                var myChart = echarts.init(chartDiv);
                                $.get(url, function (ret) {
                                    var option = {
                                        
                                        tooltip: {
                                            trigger: 'axis',
                                            axisPointer: {
                                                type: 'line',
                                                lineStyle: {
                                                    color: 'black'
                                                }
                                            },
                                        },
                                        legend: {
                                            data: ['占用教室', '学生人数'],
                                            left: 'center',
                                            textStyle: {
                                                color: 'white',
                                                fontSize: 16,
                                            },
                                        },
                                        grid: {
                                            left: '1%',
                                            right: '1%',
                                            bottom: 1,
                                            top: 30,
                                            containLabel: true
                                        },
                                        xAxis: [{
                                            type: 'category',
                                            data: [],
                                            axisLabel: {
                                                color: 'white'  // x轴标签字体颜色
                                            },
                                        }],
                                        yAxis: [{
                                            type: 'value',
                                            axisLabel: {
                                                show: true,
                                                color: 'white',
                                                fontSize: 12,
                                                formatter: function (value) {
                                                    if (value >= 1000) {
                                                        value = value / 1000 + 'k';
                                                    }
                                                    return value;
                                                }
                                            },
                                            axisLine: {
                                                show: true
                                            },
                                            splitLine: {
                                                show: true,
                                                lineStyle: {
                                                    color: 'black',
                                                    width: 1,
                                                    type: 'solid',
                                                }
                                            }
                                        }],
                                        series: [{
                                            name: '占用教室',
                                            type: 'line',
                                            smooth: true,
                                            data: [],
                                            lineStyle: {
                                                color: 'black'  // 设置占用教室的线为黑色
                                            }
                                        }, {
                                            name: '学生人数',
                                            type: 'line',
                                            smooth: true,
                                            data: [],
                                            lineStyle: {
                                                color: 'red'  // 设置占用教室的线为黑色
                                            }
                                        }]
                                    };
                                    var chinaDayAddList = ret;
                                    for (var day of chinaDayAddList) {
                                        option.xAxis[0].data.push(day.week);
                                        option.series[0].data.push(day.ZYJS);
                                        option.series[1].data.push(day.XSRS);
                                    }
                                    myChart.setOption(option);
                                    myChart.resize(); // 确保图表适应容器大小
                                    // 确保图表在窗口大小调整时也会调整
                                    window.addEventListener("resize", function () {
                                        myChart.resize();
                                    });
                                });
                            }
                        });    
                        layer.addTo(query_layers);
                    }
                });
                query_layers.addTo(map);
            }
        });
    }
    
    // 地图点击后执行的函数
    function handleMapClick(e) {
        var latlng = e.latlng; // 获取点击的经纬度
        // console.log(latlng);
        query_layers.clearLayers();
        QueryPoint(url_data, ["Campus:教学楼"], latlng);
    }
    var layui_layer_教室
    
    // 监听地图点击事件并进行查询
    $("#tool_a2").click(function () {
        if (!$("script[src='js1/echarts.js']").length) {
            // 创建一个新的 <script> 标签
            var script = document.createElement('script');
            script.src = 'js2/echarts.js';
            script.type = 'text/javascript';
            // script.onload = function() {
            //     // ECharts 脚本加载完成后，可以在这里初始化图表
            //     console.log("ECharts 已加载");
            // };
            // 将 <script> 标签插入到页面中
            document.head.appendChild(script);
        }
        layui_layer_教室=layui_layer.msg("点击需要查看的教学楼</br>可以查看本周该教学楼的教室占用情况和上课学生人数", {
            time: 5000,
            btn: [ '知道了'],
            btnAlign: 'c'
        });
        $(this).parent().css("backgroundColor","#0297fa")
        map.on('mouseover', function () {
            map._container.style.cursor = 'crosshair';  //
        });
        map.on('click',handleMapClick);
    })
    $("li").not($("#tool_a2").parents("li")).click(function () {
        //  // 找到已经加载的 echarts.js 脚本
        // var script = $("script[src='js1/echarts.js']");
        
        // // 检查是否存在该脚本
        // if (script.length) {
        //     // 移除该脚本
        //     script.remove();
        //     console.log("ECharts 脚本已移除");
        // }
        layui_layer.close(layui_layer_教室)
        // 移除指定的点击事件处理程序，但保留点击监听
        $("#tool_a2").parent().css("backgroundColor"," rgb(51, 122, 183)")
        query_layers.clearLayers()
        map.off('click', handleMapClick);
        map.on('mouseover', function () {
            map._container.style.cursor = '';  // 
        });
    })
//---------------------------------------------点查询面，popup弹框echarts图标-----------------------------
    

//------------------------------------------------------热力图功能----------------------------------------------------------
    var layer_heatMap
    var layui_layer_heat_map
    var colors1=["#508CB5",'blue',  'green', 'yellow', 'red']
    var colors_heat_map
    var colors2=["rgb(242, 134, 50)",'rgb(63, 195, 128)',  'rgb(100, 75, 200)', 'rgb(255, 180, 60)', 'rgb(50, 50, 200)']
    var colors3=["rgb(255, 150, 100)",'rgb(75, 120, 240)',  'rgb(200, 200, 50)', 'rgb(100, 255, 150)', 'rgb(255, 50, 150)']
    var a
    var b
    var heat_map_data
    //热力图配置项
    function heatMap(points,r1,r2,colors) {
        option = {
            visualMap: {
                type:"continuous",
                show: false ,
                top: '10%',
                left:"50%",
                min: 0,
                max: 10,
                seriesIndex: 0,
                calculable: true,
                inRange: {
                    color: colors
                }
            },
            series: [{
                type: 'heatmap',
                coordinateSystem: 'leaflet',
                data: points,
                pointSize: r1,
                blurSize: r2,

            }]
        };
        return option
    }
   
    //解析结果集
    function getResult (serviceResult) {
        var properties=[]
        for ( i in serviceResult.result.features.features) {
            properties.push(serviceResult.result.features.features[i].properties)
        }
        var geometry=[]
        for ( i in serviceResult.result.features.features) {
            geometry.push(serviceResult.result.features.features[i].geometry.coordinates)
        }
        return {"properties":properties,"geometry":geometry}
    }

    // 定义要插入的 HTML 内容
    var htmlContent = `
    <div id="热力图可视化" class="layui-card" style="width: 210px; padding: 0; z-index: 4000; position: absolute; background-color: rgba(51, 122, 183, 0.5); margin-top:8px; top: 20%; right: 21%; border: none;">
        <div id="热力图可视化标题" class="layui-card-header" style="margin-left: -1px; margin-top: 0; line-height: 40px; height: 42px; background-color: rgba(51, 122, 183,0.5); font-weight: bold; font-size: 20px; color: white; text-align: center; border: none;">热力图可视化</div>
        <div class="layui-form-item" id="热力图可视化选择">
            <div id="热力图">
                <div class="layui-form-item">
                    <label class="layui-form-label" style="text-align: left;line-height:26px; height: 31px;width:105px;color: white;font-size: large;font-weight: 600;">配色方案</label>
                    <br/><br/>
                    <input type="radio" name="color" id="color1" value="color1" style="margin-left: 16px; margin-top: 10px; line-height: 30px" checked>
                    <div style="display: inline; position: relative; top: 1px; right:-17px; font-size: 0;">
                        <div style="display: inline-block; background-color:#508CB5; width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: blue; width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: green; width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: yellow; width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: red; width: 30px; height: 15px;"></div>
                    </div>
                    <br/>
                    <input type="radio" name="color" id="color2" value="color2" style="margin-left: 16px; margin-top: 10px; line-height: 30px">
                    <div style="display: inline; position: relative; top: 1px; right: -17px; font-size: 0;">
                        <div style="display: inline-block; background-color: rgb(242, 134, 50); width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: rgb(63, 195, 128); width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: rgb(100, 75, 200); width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: rgb(255, 180, 60); width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: rgb(50, 50, 200); width: 30px; height: 15px;"></div>
                    </div>
                    <br/>
                    <input type="radio" name="color" id="color3" value="color3" style="margin-left: 16px; margin-top: 10px; line-height: 30px">
                    <div style="display: inline; position: relative; top: 1px; right: -17px; font-size: 0;">
                        <div style="display: inline-block; background-color: rgb(255, 150, 100); width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: rgb(75, 120, 240); width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: rgb(200, 200, 50); width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: rgb(100, 255, 150); width: 30px; height: 15px;"></div>
                        <div style="display: inline-block; background-color: rgb(255, 50, 150); width: 30px; height: 15px;"></div>
                    </div>
                </div>
                <div class="layui-form-item">
                    <label class="layui-form-label" style="text-align: left;line-height:26px; height: 31px;width:135px;color: white;font-size: medium;font-weight: 600;">热点半径</label>
                    <div class="layui-input-inline">
                        <div style="margin-top:10px;margin-left:10px" id="slide1"></div>
                    </div>
                </div>
                <div class="layui-form-item">
                    <label class="layui-form-label" style="text-align: left;line-height:26px; height: 31px;width:135px;color: white;font-size: medium;font-weight: 600;">热点模糊半径</label>
                    <div class="layui-input-inline">
                        <div style="margin-top:10px;margin-left:10px" id="slide2"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;

    $("#tool_a3").click(function () {
        colors_heat_map=colors1
        a=10
        b=10
        layui_layer.close(layui_layer_heat_map)
        map.setView([23.04382465, 113.365062],15)
        $("#load").show()
        $(this).parent().css("backgroundColor","#0297fa")
        if($("#热力图可视化").length == 0){
            $("#load").show()
            // 将内容插入到 #main_control 的父元素中
            $("#main_control").parent().append(htmlContent);
            if (isFullScreen) {
                $('#热力图可视化').css({ right: 0 });
            }
            L.supermap.featureService(url_data).
            getFeaturesBySQL(new  SuperMap.GetFeaturesBySQLParameters({
                datasetNames:["Campus:热力图用点"],
                queryParameter:new SuperMap.FilterParameter({attributeFilter:""}),
                toIndex:1000//最大数据量
            }),function (serviceResult) {
                console.log(serviceResult);
                var data=getResult(serviceResult).geometry
                // console.log(data);
                heat_map_data=data
                layer_heatMap=  L.supermap.echartsLayer( heatMap(data,10,10,colors1)).addTo(map)
                slider.render({
                    elem: '#slide1',
                    theme:"#02a7f0",
                    input:true,
                    max:50,
                    value:10,
                    change: function(value){
                        // console.log('热点半径:', value);
                        // console.log(b);
                        // console.log(colors_heat_map);
                        $("#load").show()
                        a=value
                        if(map.hasLayer(layer_heatMap)) map.removeLayer(layer_heatMap)
                        layer_heatMap=L.supermap.echartsLayer( heatMap(data,a,b,colors_heat_map))
                        // console.log(layer_heatMap);
                        map.addLayer(layer_heatMap)
                        $("#load").hide()
                    }
                });
                slider.render({
                    elem: '#slide2',
                    theme:"#02a7f0",
                    input:true,
                    max:50,
                    value:10,
                    change: function(value){
                        $("#load").show()
                        b = value
                        if(map.hasLayer(layer_heatMap)) map.removeLayer(layer_heatMap)
                        layer_heatMap=L.supermap.echartsLayer( heatMap(data,a,b,colors_heat_map))
                        map.addLayer(layer_heatMap)
                        $("#load").hide()
                    }
                });
                $("#load").hide()
                layui_layer_heat_map=layui_layer.msg("热力图可视化展示了校区建筑的疏密程度</br>拖动滑块可以自行改变热点半径和模糊半径，也可选择配色方案", {
                    time: 5000,
                    btn: [ '知道了'],
                    btnAlign: 'c'
                });
            })
        }
        $('#color1').on('change', function() {
            if ($(this).is(':checked')) {
                $("#load").show()
                colors_heat_map=colors1
                if(map.hasLayer(layer_heatMap)) map.removeLayer(layer_heatMap)
                layer_heatMap=L.supermap.echartsLayer( heatMap(heat_map_data,a,b,colors_heat_map))
                map.addLayer(layer_heatMap)
                $("#load").hide()
            }
        })
        $('#color2').on('change', function() {
            if ($(this).is(':checked')) {
                $("#load").show()
                colors_heat_map=colors2
                if(map.hasLayer(layer_heatMap)) map.removeLayer(layer_heatMap)
                layer_heatMap=L.supermap.echartsLayer( heatMap(heat_map_data,a,b,colors_heat_map))
                map.addLayer(layer_heatMap)
                $("#load").hide()
            }
        })
        $('#color3').on('change', function() {
            if ($(this).is(':checked')) {
                $("#load").show()
                colors_heat_map=colors3
                if(map.hasLayer(layer_heatMap)) map.removeLayer(layer_heatMap)
                layer_heatMap=L.supermap.echartsLayer( heatMap(heat_map_data,a,b,colors_heat_map))
                map.addLayer(layer_heatMap)
                $("#load").hide()
            }
        })
        
        
    })

    $("li").not($("#tool_a3").parents("li")).click(function () {
        // 移除指定的点击事件处理程序，但保留点击监听
        $("#tool_a3").parent().css("backgroundColor"," rgb(51, 122, 183)")
        if(map.hasLayer(layer_heatMap)) map.removeLayer(layer_heatMap)
        $("#热力图可视化").remove()
    })

//------------------------------------------------------热力图功能--------------------------------------------



//-------------------------------------------------泰森多边形-------------------------------------------------
    var TS_Layer=L.layerGroup()
    var layui_layer_TS
    var jiucan=L.supermap.tiledMapLayer(就餐地点_url, {
        transparent:true,
        pane:"GZHU"
    })
    $("#tool_a4").click(function () {
        $(this).parent().css("backgroundColor","#0297fa")
        map.setView([23.04382465, 113.365062],15)
        layui_layer.close(layui_layer_TS)
        $("#load").show()
        if ($("#泰森多边形可视化").length == 0){
            jiucan.addTo(map);
        $("#main_control").after("<div  id=\"泰森多边形可视化\"  class=\"layui-card\" style=\"width: 190px; padding: 0;z-index: 4000;position: absolute;background-color: rgba(51, 122, 183,0.5);margin-top:8px;top: 20%;right: 21%;border: none;\">\n" +
            " <div  id=\"标题\" class=\"layui-card-header\" style=\"margin-left: -1px;margin-top: 0;line-height: 40px; height: 42px;background-color: rgba(51, 122, 183,0.5);font-weight: bold;font-size: 20px;color: white;text-align: center;border: none;\">泰森多边形可视化</div>\n" +
            "</div>\n")
        $("#泰森多边形可视化").append("<div id='泰森多边形'>   <div  class=\"layui-form-item\" >\n" +
            "          <label class=\"layui-form-label\"  style=\"text-align: left;float:right;margin-right:25px;line-height:26px; height: 31px;width:105px;color: white;font-size: large;font-weight: 600;\">配色方案</label>\n" +
            "          <div class=\"layui-input-inline\">\n" +
            "              <div style=\"margin-top:-28px;margin-left:16px;position:absolute\" id=\"颜色选择器_泰森多边形\" ></div>\n" +
            "          </div>\n" +
            "          </div>\n" +
            "          </div>\n" +
            "      </div>\n" +
            "      </div>")
        form.render();
        if (isFullScreen) {
            $('#泰森多边形可视化').css({ right: 0 });
        }
        
        thiessenAnalystService = new L.supermap.SpatialAnalystService(serviceUrl);
        dsThiessenAnalystParameters = new L.supermap.DatasetThiessenAnalystParameters({
            dataset: "就餐地点@Campus"
        });
        thiessenAnalystService.thiessenAnalysis(dsThiessenAnalystParameters, function (serviceResult) {
            var d = randomColor({hue: 'random',luminosity: 'bright',alpha: 1, format: 'rgba',count:serviceResult.result.regions.features.length});
            for (i in serviceResult.result.regions.features){
                var Style = {
                    color: d[i],
                    stroke:true,
                    opacity: 1,
                    weight: 2,
                    fillOpacity:0.5
                };
                L.geoJSON(serviceResult.result.regions.features[i], {style:Style}).addTo(TS_Layer);
            }
            TS_Layer.addTo(map)
            colorpicker.render({
                elem: '#颜色选择器_泰森多边形' ,
                done: function(color){
                    $("#load").show()
                    TS_Layer.clearLayers()
                    if(map.hasLayer(TS_Layer)) map.removeLayer(TS_Layer)
                    for (i in serviceResult.result.regions.features){
                        var Style = {
                            color: color,
                            stroke:true,
                            opacity: 1,
                            weight: 1,
                            fillOpacity:0.5
                        };
                        L.geoJSON(serviceResult.result.regions.features[i], {style:Style}).addTo(TS_Layer);
                    }
                    TS_Layer.addTo(map)
                    $("#load").hide()
                }
            });
            $("#load").hide()
            layui_layer_TS=layui_layer.msg("按照泰森多边形法则展示学生可就餐地点分布情况</br>可以选择配色方案改变多边形颜色", {
                time: 5000,
                btn: [ '知道了'],
                btnAlign: 'c'
            });
        }); 
        }
        
    })

    $("li").not($("#tool_a4").parents("li")).click(function () {
        // 移除指定的点击事件处理程序，但保留点击监听
        $("#tool_a4").parent().css("backgroundColor"," rgb(51, 122, 183)")
        jiucan.removeFrom(map)
        TS_Layer.removeFrom(map)
        $("#泰森多边形可视化").remove()
    })
//-------------------------------------------------泰森多边形-------------------------------------------------



//-------------------------------------------------饼状专题图-------------------------------------------------
    var layui_layer_饼图
    var popup
    var features
    var  themeLayer_
    function showInfoWin(e) {
        if (e.target && e.target.refDataID && e.target.dataInfo) {
            closeInfoWin();
            // console.log(e);
            var fea = themeLayer_.getFeatureById(e.target.refDataID);
            var info = e.target.dataInfo;
            contentHTML= "<div style=' background-color:rgba(94, 152, 214,0.5)'><span style='margin: 0;height: 20px;'></span>"+"<span style='font-size: 20px;color:#508CB5;font-weight: bold;'>"+fea.attributes.NAME+"</span>"+"</div>" +
            "<div style=' background-color:rgba(94, 152, 214,0.5)'><span style='margin: 0;height: 20px;color:#485C6C;font-weight: bold;font-size: 20px;'>"+info.field+"学生数:"+"</span>"+"<span style='font-size: 20px;color: #508CB5;font-weight: bold;'>"+info.value+"</span>"+"</div>"
            var tempPoint = map.mouseEventToLatLng(e.event);
            // console.log(tempPoint, e.event);
            popup = L.tooltip({direction: 'top'})
                .setContent(contentHTML)
                .setLatLng([tempPoint.lat, tempPoint.lng])
                .addTo(map);
            return;
        }
    }
    function closeInfoWin(e) {
        if (popup) {
            popup.remove(map);
        }
    }

    $("#tool_a5").click(function () {
        $(this).parent().css("backgroundColor","#0297fa")
        map.setView([23.0435014, 113.3707329],16)
        layui_layer.close(layui_layer_饼图)
        if ($("#饼图可视化").length == 0){
            $("#load").show()
            $("#main_control").after("\n" +
                " <div  id=\"饼图可视化\"  class=\"layui-card\" style=\"width: 150px; padding: 0;z-index: 4000;position: absolute;background-color: rgba(51, 122, 183,0.5);margin-top:8px;top: 20%;right: 21%;border: none;\">\n" +
                    " <div  id=\"饼图可视化标题\" class=\"layui-card-header\" style=\"margin-left: -1px;margin-top: 0;line-height: 40px; height: 42px;background-color: rgba(51, 122, 183,0.5);font-weight: bold;font-size: 20px;color: white;text-align: center;border: none;\">饼状图可视化</div>\n" +
                    "<div class=\"layui-form-item\"  id=\"饼图可视化选择\">\n" +
                        "<label class=\"layui-form-label\"  style=\"text-align: left;line-height:26px; height: 31px;width:105px;color: white;font-size: large;font-weight: 600;\">配色方案</label>\n" +
                    "</div>\n" +
                "</div>\n")
            form.render();
            $("#饼图可视化选择").append("<div id='饼图'>\n"   + 
                "<div  class=\"layui-form-item\" style=\"margin-bottom: 0px\">\n" +
                "          </br><input type=\"radio\" name=\"color\" id=\"color1_饼图\" value=\"color1\" style='margin-left: 30px;margin-top: 0px;line-height: 30px'  checked>\n" +
                "          <div style=\"display: inline;position: relative;top: 0px;right:-3px;font-size: 0;\" >\n" +
                "              <div style=\"display: inline-block;background-color:rgb(51,193,188);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color:rgb(186,171,61);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(179,8,8);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(128,0,128);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(255,165,0);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(0,128,0);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(75,0,130);width: 13px;height: 15px;\"></div>\n" +
                "          </div>\n" +
                "          </br>\n" +
                "          <input type=\"radio\" name=\"color\" id=\"color2_饼图\" value=\"color2\" style='margin-left: 30px;margin-top: 10px;line-height: 30px' >\n" +
                "          <div style=\"display: inline;position: relative;top:0px;right:-3px;font-size: 0;\" >\n" +
                "              <div style=\"display: inline-block;background-color:rgb(0,240,255);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(0,172,255);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(0,120,255);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(45,190,255);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(0,210,240);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(80,150,255);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(100,100,250);width: 13px;height: 15px;\"></div>\n" +
                "          </div>\n" +
                "          </br>\n" +
                "          <input type=\"radio\" name=\"color\" id=\"color3_饼图\" value=\"color3\" style='margin-left: 30px;margin-top: 10px;line-height: 30px' >\n" +
                "          <div style=\"display: inline;position: relative;top:0px;right:-3px;font-size: 0;\" >\n" +
                "              <div style=\"display: inline-block;background-color:rgb(232,166,154);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(205,83,83);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(198,22,7);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(90,140,255);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(30,180,235);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(15,210,225);width: 13px;height: 15px;\"></div>\n" +
                "              <div style=\"display: inline-block;background-color: rgb(60,110,240);width: 13px;height: 15px;\"></div>\n" +
                "          </div>\n" +
                "                 </div></div>")
                form.render();
                if (isFullScreen) {
                    $('#饼图可视化').css({ right: 0 });
                }
                L.supermap.featureService(url_data).
                getFeaturesBySQL(new  SuperMap.GetFeaturesBySQLParameters({
                    datasetNames:["Campus:学生公寓"],
                    queryParameter:new SuperMap.FilterParameter({attributeFilter:""}),
                    toIndex:1000//最大数据量
                }),function (serviceResult) {
                var 大一={
                    'A5学生公寓':0,
                    "A6学生公寓":0,
                    "B1学生公寓":0,
                    "菊苑1号楼":0,
                    "菊苑2号楼":0,
                    "菊苑3号楼":0,
                    "菊苑4号楼":0,
                    "菊苑5号楼":0,
                    "兰苑1号楼":0,
                    "兰苑2号楼":0,
                    "兰苑3号楼":0,
                    "兰苑4号楼":0,
                    "兰苑5号楼":0,
                    "梅苑1号楼":0,
                    "梅苑2号楼":0,
                    "梅苑3号楼":0,
                    "梅苑4号楼":0,
                    "梅苑5号楼":0,
                    "梅苑6号楼":0,
                    "梅苑7号楼":0,
                    "梅苑8号楼":0,
                    "梅苑9号楼":0,
                    "梅苑10号楼":0,
                    "竹苑1号楼":0,
                    "竹苑2号楼":0,
                    "竹苑3号楼":0,
                    "竹苑4号楼":0,
                    "竹苑5号楼":0
                }
                var 大二={
                    'A5学生公寓':0,
                    "A6学生公寓":0,
                    "B1学生公寓":0,
                    "菊苑1号楼":0,
                    "菊苑2号楼":0,
                    "菊苑3号楼":0,
                    "菊苑4号楼":0,
                    "菊苑5号楼":0,
                    "兰苑1号楼":0,
                    "兰苑2号楼":0,
                    "兰苑3号楼":0,
                    "兰苑4号楼":0,
                    "兰苑5号楼":0,
                    "梅苑1号楼":0,
                    "梅苑2号楼":0,
                    "梅苑3号楼":0,
                    "梅苑4号楼":0,
                    "梅苑5号楼":0,
                    "梅苑6号楼":0,
                    "梅苑7号楼":0,
                    "梅苑8号楼":0,
                    "梅苑9号楼":0,
                    "梅苑10号楼":0,
                    "竹苑1号楼":0,
                    "竹苑2号楼":0,
                    "竹苑3号楼":0,
                    "竹苑4号楼":0,
                    "竹苑5号楼":0
                }
                var 大三={
                    'A5学生公寓':0,
                    "A6学生公寓":0,
                    "B1学生公寓":0,
                    "菊苑1号楼":0,
                    "菊苑2号楼":0,
                    "菊苑3号楼":0,
                    "菊苑4号楼":0,
                    "菊苑5号楼":0,
                    "兰苑1号楼":0,
                    "兰苑2号楼":0,
                    "兰苑3号楼":0,
                    "兰苑4号楼":0,
                    "兰苑5号楼":0,
                    "梅苑1号楼":0,
                    "梅苑2号楼":0,
                    "梅苑3号楼":0,
                    "梅苑4号楼":0,
                    "梅苑5号楼":0,
                    "梅苑6号楼":0,
                    "梅苑7号楼":0,
                    "梅苑8号楼":0,
                    "梅苑9号楼":0,
                    "梅苑10号楼":0,
                    "竹苑1号楼":0,
                    "竹苑2号楼":0,
                    "竹苑3号楼":0,
                    "竹苑4号楼":0,
                    "竹苑5号楼":0
                }
                var 大四={
                    'A5学生公寓':0,
                    "A6学生公寓":0,
                    "B1学生公寓":0,
                    "菊苑1号楼":0,
                    "菊苑2号楼":0,
                    "菊苑3号楼":0,
                    "菊苑4号楼":0,
                    "菊苑5号楼":0,
                    "兰苑1号楼":0,
                    "兰苑2号楼":0,
                    "兰苑3号楼":0,
                    "兰苑4号楼":0,
                    "兰苑5号楼":0,
                    "梅苑1号楼":0,
                    "梅苑2号楼":0,
                    "梅苑3号楼":0,
                    "梅苑4号楼":0,
                    "梅苑5号楼":0,
                    "梅苑6号楼":0,
                    "梅苑7号楼":0,
                    "梅苑8号楼":0,
                    "梅苑9号楼":0,
                    "梅苑10号楼":0,
                    "竹苑1号楼":0,
                    "竹苑2号楼":0,
                    "竹苑3号楼":0,
                    "竹苑4号楼":0,
                    "竹苑5号楼":0
                }
                var 研一={
                    'A5学生公寓':0,
                    "A6学生公寓":0,
                    "B1学生公寓":0,
                    "菊苑1号楼":0,
                    "菊苑2号楼":0,
                    "菊苑3号楼":0,
                    "菊苑4号楼":0,
                    "菊苑5号楼":0,
                    "兰苑1号楼":0,
                    "兰苑2号楼":0,
                    "兰苑3号楼":0,
                    "兰苑4号楼":0,
                    "兰苑5号楼":0,
                    "梅苑1号楼":0,
                    "梅苑2号楼":0,
                    "梅苑3号楼":0,
                    "梅苑4号楼":0,
                    "梅苑5号楼":0,
                    "梅苑6号楼":0,
                    "梅苑7号楼":0,
                    "梅苑8号楼":0,
                    "梅苑9号楼":0,
                    "梅苑10号楼":0,
                    "竹苑1号楼":0,
                    "竹苑2号楼":0,
                    "竹苑3号楼":0,
                    "竹苑4号楼":0,
                    "竹苑5号楼":0
                }
                var 研二={
                    'A5学生公寓':0,
                    "A6学生公寓":0,
                    "B1学生公寓":0,
                    "菊苑1号楼":0,
                    "菊苑2号楼":0,
                    "菊苑3号楼":0,
                    "菊苑4号楼":0,
                    "菊苑5号楼":0,
                    "兰苑1号楼":0,
                    "兰苑2号楼":0,
                    "兰苑3号楼":0,
                    "兰苑4号楼":0,
                    "兰苑5号楼":0,
                    "梅苑1号楼":0,
                    "梅苑2号楼":0,
                    "梅苑3号楼":0,
                    "梅苑4号楼":0,
                    "梅苑5号楼":0,
                    "梅苑6号楼":0,
                    "梅苑7号楼":0,
                    "梅苑8号楼":0,
                    "梅苑9号楼":0,
                    "梅苑10号楼":0,
                    "竹苑1号楼":0,
                    "竹苑2号楼":0,
                    "竹苑3号楼":0,
                    "竹苑4号楼":0,
                    "竹苑5号楼":0
                }
                var 研三={
                    'A5学生公寓':0,
                    "A6学生公寓":0,
                    "B1学生公寓":0,
                    "菊苑1号楼":0,
                    "菊苑2号楼":0,
                    "菊苑3号楼":0,
                    "菊苑4号楼":0,
                    "菊苑5号楼":0,
                    "兰苑1号楼":0,
                    "兰苑2号楼":0,
                    "兰苑3号楼":0,
                    "兰苑4号楼":0,
                    "兰苑5号楼":0,
                    "梅苑1号楼":0,
                    "梅苑2号楼":0,
                    "梅苑3号楼":0,
                    "梅苑4号楼":0,
                    "梅苑5号楼":0,
                    "梅苑6号楼":0,
                    "梅苑7号楼":0,
                    "梅苑8号楼":0,
                    "梅苑9号楼":0,
                    "梅苑10号楼":0,
                    "竹苑1号楼":0,
                    "竹苑2号楼":0,
                    "竹苑3号楼":0,
                    "竹苑4号楼":0,
                    "竹苑5号楼":0
                }
                for (i in serviceResult.result.features.features) {
                    var properties = serviceResult.result.features.features[i].properties;
                    var 名称 = properties.名称;
                    
                    // 确保名称存在于定义的对象中
                    if (大一.hasOwnProperty(名称)) {
                        // 将对应的 properties 值赋给各个年级的宿舍值
                        大一[名称] = properties.大一;
                        大二[名称] = properties.大二;
                        大三[名称] = properties.大三;
                        大四[名称] = properties.大四;
                        研一[名称] = properties.研一;
                        研二[名称] = properties.研二;
                        研三[名称] = properties.研三;
                    }
                }
                // console.log(研三);
                
                var 学生公寓=[ 'A5学生公寓',
                    "A6学生公寓",
                    "B1学生公寓",
                    "菊苑1号楼",
                    "菊苑2号楼",
                    "菊苑3号楼",
                    "菊苑4号楼",
                    "菊苑5号楼",
                    "兰苑1号楼",
                    "兰苑2号楼",
                    "兰苑3号楼",
                    "兰苑4号楼",
                    "兰苑5号楼",
                    "梅苑1号楼",
                    "梅苑2号楼",
                    "梅苑3号楼",
                    "梅苑4号楼",
                    "梅苑5号楼",
                    "梅苑6号楼",
                    "梅苑7号楼",
                    "梅苑8号楼",
                    "梅苑9号楼",
                    "梅苑10号楼",
                    "竹苑1号楼",
                    "竹苑2号楼",
                    "竹苑3号楼",
                    "竹苑4号楼",
                    "竹苑5号楼"]
                var 学生公寓_xy=[
                    [113.371639, 23.041286],[113.372257, 23.041222],[113.36714, 23.045476],
                    [113.367637, 23.04578],[113.368665, 23.045664],[113.36803, 23.046104],[113.369163, 23.046075],[113.368524, 23.046512],
                    [113.369738, 23.044262],[113.369017, 23.044594],[113.370053, 23.044683],[113.369443, 23.045098],[113.369872,23.045561],
                    [113.372471, 23.042276],[113.371689,23.042359],[113.37096, 23.042428],
                    [113.370144, 23.042508],[113.371772, 23.042814],[113.37093,23.042895],
                    [113.370238,23.042966],[113.371759,23.043268],[113.371068,23.043317],[113.370317, 23.043418],
                    [113.369122,23.04262],[113.368329,23.042717],[113.369231,23.043228],[113.36844,23.043345],[113.368655,23.043967]
                ]

                var feas=[]
                for (var i = 0, len = 学生公寓.length; i < len; i++) {
                    var fea = {
                        "type": "feature",
                        "geometry": {
                            "type": "Point",
                            "coordinates": [学生公寓_xy[i][0],学生公寓_xy[i][1]]
                        },
                        "properties": {
                            "NAME": 学生公寓[i],
                            "大一": 大一[学生公寓[i]],
                            "大二": 大二[学生公寓[i]],
                            "大三": 大三[学生公寓[i]],
                            "大四": 大四[学生公寓[i]],
                            "研一": 研一[学生公寓[i]],
                            "研二": 研二[学生公寓[i]],
                            "研三": 研三[学生公寓[i]],

                        }
                    };
                    feas.push(fea);
                }
                features = {
                    "type": "FeatureCollection",
                    "features": feas
                };
                themeLayerOptions = {
                    map: map,
                    isOverLay: true,
                    attributions: " ",
                    themeFields: ["大一", "大二", "大三","大四","研一","研二","研三"],
                    opacity: 0.9,
                    chartsSetting: {
                        width:50,
                        height: 50,
                        codomain: [0, 400],       // 允许图表展示的值域范围，此范围外的数据将不制作图表
                        sectorStyleByFields: [
                            { fillColor: "rgb(51,193,188)" },  // 大一
                            { fillColor: "rgb(186,171,61)" },  // 大二
                            { fillColor: "rgb(179,8,8)" },     // 大三
                            { fillColor: "rgb(128,0,128)" },   // 大四 (随机生成的颜色)
                            { fillColor: "rgb(255,165,0)" },   // 研一 (随机生成的颜色)
                            { fillColor: "rgb(0,128,0)" },     // 研二 (随机生成的颜色)
                            { fillColor: "rgb(75,0,130)" }     // 研三 (随机生成的颜色)
                        ],
                        sectorHoverStyle: {fillOpacity: 1},
                    },
                };
                themeLayer_ = new L.supermap.GraphThemeLayer("PieLayer", "Pie", themeLayerOptions);
                themeLayer_.addFeatures(features);
                map.addLayer(themeLayer_);
                $("#load").hide()
                layui_layer_饼图=layui_layer.msg("图表专题图展示了各年级学生的在各栋宿舍的分布</br>可以切换不同的配色方案", {
                    time: 5000,
                    btn: [ '知道了'],
                    btnAlign: 'c'
                });
                themeLayer_.on('mousemove', showInfoWin);
                themeLayer_.on("mouseout", closeInfoWin);
            })
        }

        $('#color1_饼图').on('change', function() {
            if ($(this).is(':checked')) {
                // 在这里处理你选择后的逻辑
                $("#load").show()
                layui_layer.close(layui_layer_饼图)
                if(map.hasLayer(themeLayer_)) {
                    themeLayer_.removeFrom(map)
                }
                themeLayerOptions = {
                    map: map,
                    isOverLay: true,
                    attributions: " ",
                    themeFields: ["大一", "大二", "大三","大四","研一","研二","研三"],
                    opacity: 0.9,
                    chartsSetting: {
                        width: 50,
                        height: 50,
                        codomain: [0, 40000],       // 允许图表展示的值域范围，此范围外的数据将不制作图表
                        sectorStyleByFields: [
                            { fillColor: "rgb(51,193,188)" },  // 大一
                                    { fillColor: "rgb(186,171,61)" },  // 大二
                                    { fillColor: "rgb(179,8,8)" },     // 大三
                                    { fillColor: "rgb(128,0,128)" },   // 大四 (随机生成的颜色)
                                    { fillColor: "rgb(255,165,0)" },   // 研一 (随机生成的颜色)
                                    { fillColor: "rgb(0,128,0)" },     // 研二 (随机生成的颜色)
                                    { fillColor: "rgb(75,0,130)" }     // 研三 (随机生成的颜色)
                        ],
                        sectorHoverStyle: {fillOpacity: 1},
                    },
                };
                themeLayer_ = new L.supermap.GraphThemeLayer("PieLayer", "Pie", themeLayerOptions);
                themeLayer_.addFeatures(features);
                map.addLayer(themeLayer_);
                themeLayer_.on('mousemove', showInfoWin);
                themeLayer_.on("mouseout", closeInfoWin);
                $("#load").hide()
            }
        })

        $('#color2_饼图').on('change', function() {
            if ($(this).is(':checked')) {
                // 在这里处理你选择后的逻辑
                layui_layer.close(layui_layer_饼图)
                $("#load").show()
                if(map.hasLayer(themeLayer_)) {
                    themeLayer_.removeFrom(map)
                }
                themeLayerOptions = {
                    map: map,
                    isOverLay: true,
                    attributions: " ",
                    themeFields: ["大一", "大二", "大三","大四","研一","研二","研三"],
                    opacity: 0.9,
                    chartsSetting: {
                        width: 50,
                        height: 50,
                        codomain: [0, 40000],       // 允许图表展示的值域范围，此范围外的数据将不制作图表
                        sectorStyleByFields: [
                            {fillColor: "rgb(0,240,255)"},
                            {fillColor: "rgb(0,172,255)"},
                            {fillColor: "rgb(0,120,255)"},
                            {fillColor: "rgb(45,190,255)"},  
                            {fillColor: "rgb(0,210,240)"},  
                            {fillColor: "rgb(80,150,255)"},
                            {fillColor: "rgb(100,100,250)"}
                        ],
                        sectorHoverStyle: {fillOpacity: 1},
                    },
                };
                themeLayer_ = new L.supermap.GraphThemeLayer("PieLayer", "Pie", themeLayerOptions);
                themeLayer_.addFeatures(features);
                map.addLayer(themeLayer_);
                themeLayer_.on('mousemove', showInfoWin);
                themeLayer_.on("mouseout", closeInfoWin);
                $("#load").hide()
            }
        })

        $('#color3_饼图').on('change', function() {
            if ($(this).is(':checked')) {
                // 在这里处理你选择后的逻辑
                layui_layer.close(layui_layer_饼图)
                $("#load").show()
                if(map.hasLayer(themeLayer_)) {
                    themeLayer_.removeFrom(map)
                }
                themeLayerOptions = {
                    map: map,
                    isOverLay: true,
                    attributions: " ",
                    themeFields: ["大一", "大二", "大三","大四","研一","研二","研三"],
                    opacity: 0.9,
                    chartsSetting: {
                        width: 50,
                        height: 50,
                        codomain: [0, 40000],       // 允许图表展示的值域范围，此范围外的数据将不制作图表
                        sectorStyleByFields: [
                            {fillColor: "rgb(232,166,154)"},
                            {fillColor: "rgb(205,83,83)"},
                            {fillColor: "rgb(198,22,7)"},
                            {fillColor: "rgb(90,140,255)"},  
                            {fillColor: "rgb(30,180,235)"},  
                            {fillColor: "rgb(15,210,225)"},  
                            {fillColor: "rgb(60,110,240)"}
                        ],
                        sectorHoverStyle: {fillOpacity: 1},
                    },
                };
                themeLayer_ = new L.supermap.GraphThemeLayer("PieLayer", "Pie", themeLayerOptions);
                themeLayer_.addFeatures(features);
                map.addLayer(themeLayer_);
                themeLayer_.on('mousemove', showInfoWin);
                themeLayer_.on("mouseout", closeInfoWin);
                $("#load").hide()
            }
            
        })
    })

    $("li").not($("#tool_a5").parents("li")).click(function () {
        // 移除指定的点击事件处理程序，但保留点击监听
        closeInfoWin
        $("#tool_a5").parent().css("backgroundColor"," rgb(51, 122, 183)")
        if(map.hasLayer(themeLayer_)) {
            themeLayer_.removeFrom(map)
        }
        $("#饼图可视化").remove()
    })

   
//-------------------------------------------------饼状专题图-------------------------------------------------
})


// //加载地图
// function initMap(){
// // 百度地图API功能
//     var map = new BMap.Map("map_box");    // 创建Map实例
//     map.centerAndZoom(new BMap.Point(113.376469,23.046046), 15);  // 初始化地图,设置中心点坐标和地图级别
//     //添加地图类型控件
//     var size1 = new BMap.Size(10, 50);
//     map.addControl(new BMap.MapTypeControl({
//         offset: size1,
//         mapTypes:[
//             BMAP_NORMAL_MAP,
//             BMAP_HYBRID_MAP,

//         ]}));
//     // // 编写自定义函数,创建标注
//     // function addMarker(point){
//     //     var marker = new BMap.Marker(point);
//     //     map.addOverlay(marker);
//     // }
//     // // 随机向地图添加25个标注
//     // var bounds = map.getBounds();
//     // var sw = bounds.getSouthWest();
//     // var ne = bounds.getNorthEast();
//     // var lngSpan = Math.abs(sw.lng - ne.lng);
//     // var latSpan = Math.abs(ne.lat - sw.lat);
//     // for (var i = 0; i < 25; i ++) {
//     //     var point = new BMap.Point(sw.lng + lngSpan * (Math.random() * 0.7), ne.lat - latSpan * (Math.random() * 0.7));
//     //     addMarker(point);
//     // };

//     map.setCurrentCity("广州");          // 设置地图显示的城市 此项是必须设置的
//     map.enableScrollWheelZoom(true);     //开启鼠标滚轮缩放
//     ////设备地图颜色
//     //var mapStyle={
//     //    style:"midnight"
//     //};
//     //map.setMapStyle(mapStyle);





// //加载城市控件
//     var size = new BMap.Size(10, 50);
//     map.addControl(new BMap.CityListControl({
//         anchor: BMAP_ANCHOR_TOP_LEFT,
//         offset: size,


//     }));
// }


// 工具条点击效果


function mapActive(){
    $(".map_top>ul>li").click(function(){
        $(this).addClass("active").siblings().removeClass("active");
        $(this).find("a").addClass("active");
        $(this).find("a").parents("li").siblings().find("a").removeClass("active");
    })
};

//统计分析图
function char1() {

    var myChart = echarts.init($("#char1")[0]);

    option = {
        title: {
            text: '访客类型占比',  // 标题内容
            left: 'left',        // 标题位置，居中
            top: 'top',            // 标题在图表顶部
            textStyle: {
                color: '#ffffff',  // 标题文字颜色
                fontSize: 20       // 标题字体大小
            }
        },
        tooltip : {
            trigger: 'item',
            formatter: "{a} <br/>{b} : {c} ({d}%)"
        },
        legend: {
            orient : 'vertical',
            x : 'right',
            textStyle : {
                color : '#ffffff',

            },
            data:['本科生','研究生','教职工','其他职工']
        },

        calculable : false,
        series : [
            {
                name:'人员类型',
                type:'pie',
                radius : ['40%', '70%'],
                itemStyle : {
                    normal : {
                        label : {
                            show : false
                        },
                        labelLine : {
                            show : false
                        }
                    },
                    emphasis : {
                        label : {
                            show : true,
                            position : 'center',
                            textStyle : {
                                fontSize : '18',
                                fontWeight : 'bold'
                            }
                        }
                    }
                },
                data:[
                    {value:335, name:'本科生',itemStyle: {color: 'red'}},
                    {value:310, name:'研究生',itemStyle: {color: 'pink'}},
                    {value:234, name:'教职工',itemStyle: {color: 'yellow'}},
                    {value:135, name:'其他职工',itemStyle: {color: 'green'}}

                ]
            }
        ]
    };

    myChart.setOption(option);
    window.addEventListener('resize', function () {myChart.resize();})

}
function page(){
    $("#page").Page({
        totalPages: 9,//分页总数
        liNums: 1,//分页的数字按钮数(建议取奇数)
        activeClass: 'activP', //active 类样式定义
        callBack : function(page){
            //console.log(page)
        }
    });
}
//专题图点击
function mapRestList(){
    $(".map_work>ul>li").click(function(){
        $(".map_work>ul").hide();
        $(".map_resList").show();
    })
}
//返回
function back(){
    $(".map_work>ul").show();
    $(".map_resList").hide();
}
//右侧功能界面切换
function rightChange(){
    $(".map_right_top>ul>li").click(function(){
        var ins=$(this).index();
        $(this).addClass("li_active").siblings().removeClass("li_active");
        $(".map_con .map_con_div").eq(ins).show().siblings().hide();
    })
}




var a_list = [{
    "学院简介": "https://geo.gzhu.edu.cn/xygk/xyjj.htm",
    "历史沿革": "https://geo.gzhu.edu.cn/xygk/lsyg.htm",
    "学院领导": "https://geo.gzhu.edu.cn/xygk/xyld.htm",
    "组织机构": "https://geo.gzhu.edu.cn/xygk/zzjg.htm",
    "地图学与地理信息系统": "https://geo.gzhu.edu.cn/info/1128/3012.htm",
    "测绘工程": "https://geo.gzhu.edu.cn/info/1128/3016.htm",  
    "人文地理": "https://geo.gzhu.edu.cn/info/1128/3014.htm",
    "学科地理": "https://geo.gzhu.edu.cn/info/1128/3015.htm",
    "土地资源管理": "https://geo.gzhu.edu.cn/info/1128/3013.htm",
    "地理科学（师范）": "https://geo.gzhu.edu.cn/info/1123/5055.htm",
    "地理科学": "https://geo.gzhu.edu.cn/info/1123/5053.htm",
    "人文地理与城乡规划": "https://geo.gzhu.edu.cn/info/1123/5049.htm",
    "地理信息科学": "https://geo.gzhu.edu.cn/info/1123/5048.htm",
    "遥感科学与技术": "https://geo.gzhu.edu.cn/info/1123/5047.htm",
    "师资概况": "https://geo.gzhu.edu.cn/szdw/szgk.htm",
    "系教研室": "https://geo.gzhu.edu.cn/szdw/xjys1.htm",
    "专任教师": "https://geo.gzhu.edu.cn/szdw/zrjs.htm",
    "学术动态": "https://geo.gzhu.edu.cn/kxyj/xsdt.htm",
    "科研项目": "https://geo.gzhu.edu.cn/kxyj/kyxm.htm",
    "科研成果": "https://geo.gzhu.edu.cn/kxyj/kycg.htm",
    "组织机构": "https://geo.gzhu.edu.cn/xsgz/zzjg.htm",
    "办事指南": "https://geo.gzhu.edu.cn/xsgz/bszn.htm",
    "学工动态": "https://geo.gzhu.edu.cn/xsgz/xgdt.htm",
    "学术竞赛": "https://geo.gzhu.edu.cn/xsgz/xsjs.htm",
}]

function 打印() {
    var text
    $(".map_right_top > ul > li:nth-child(3)").click(function(){  
        $('#treeDemo_13_switch').on('click', function() {
            // 等待树展开后，选中元素
            setTimeout(function() {
                $('#treeDemo_13_ul').on('click', '.node_name', function() {  
                     // 获得每个元素的文本内容  
                    text = $(this).text()
                    var url=a_list[0][text]
                    if (url) {
                        // 在新窗口/标签页打开 URL
                        window.open(url, '_blank');
                    }
                });
            }, 500); // 0.5 秒延时等待 DOM 渲染完成
        });
        $('#treeDemo_19_switch').on('click', function() {
            // 等待树展开后，选中元素
            setTimeout(function() {
                $('#treeDemo_19_ul').on('click', '.node_name', function() {  
                       // 获得每个元素的文本内容  
                       text = $(this).text()
                       var url=a_list[0][text]
                       if (url) {
                           // 在新窗口/标签页打开 URL
                           window.open(url, '_blank');
                       }
                });
            }, 500); // 0.5 秒延时等待 DOM 渲染完成
        });
        $('#treeDemo_23_switch').on('click', function() {
            // 等待树展开后，选中元素
            setTimeout(function() {
                $('#treeDemo_23_ul').on('click', '.node_name', function() {  
                       // 获得每个元素的文本内容  
                       text = $(this).text()
                       var url=a_list[0][text]
                       if (url) {
                           // 在新窗口/标签页打开 URL
                           window.open(url, '_blank');
                       }
                });
            }, 500); // 0.5 秒延时等待 DOM 渲染完成
        });
        $('#treeDemo_27_switch').on('click', function() {
            // 等待树展开后，选中元素
            setTimeout(function() {
                $('#treeDemo_27_ul').on('click', '.node_name', function() {  
                       // 获得每个元素的文本内容  
                       text = $(this).text()
                       var url=a_list[0][text]
                       if (url) {
                           // 在新窗口/标签页打开 URL
                           window.open(url, '_blank');
                       }
                });
            }, 500); // 0.5 秒延时等待 DOM 渲染完成
        });

        $('#treeDemo_2_ul').on('click', '.node_name', function() {  
               // 获得每个元素的文本内容  
               text = $(this).text()
               var url=a_list[0][text]
               if (url) {
                   // 在新窗口/标签页打开 URL
                   window.open(url, '_blank');
               }
        });
        $('#treeDemo_7_ul').on('click', '.node_name', function() {  
               // 获得每个元素的文本内容  
                    text = $(this).text()
                    var url=a_list[0][text]
                    if (url) {
                        // 在新窗口/标签页打开 URL
                        window.open(url, '_blank');
                    }
        });
              
    });
    
}