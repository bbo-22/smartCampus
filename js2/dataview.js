$(function () {

    ceshis();
    ceshis1();
    ceshis2();
    ceshis3();
    ceshis4();
    ceshis5()

   function ceshis() {
        var myChart = echarts.init(document.getElementById('chart1'));




        var uploadedDataURL = "./json/test.json";
        var geoCoordMap = {
            // "广州大学生活区":[113.37012456855807,23.044309445088548],
            // "广州大学教学区":[113.36447005741238,23.04259913182723],
            // "广州大学商业中心":[113.36732200517022,23.0442151566141],
            "菊苑餐厅":[113.3681981030186,23.045126220682995],
            "梅苑餐厅":[113.37231122870577,23.042897667393312],
            "兰苑餐厅":[113.37049353560491,23.045145251865794],
            "竹苑餐厅":[113.36373646187786,23.041597743092073],
            
            
            
        };
        
        //周一数据
        var d1 = {
            "菊苑餐厅":8000,
            "兰苑餐厅":6600,
            "竹苑餐厅":5600,
            "梅苑餐厅":7000
        };
        //周一数据
        var d2 = {
            "菊苑餐厅":8400,
            "兰苑餐厅":5960,
            "竹苑餐厅":6620,
            "梅苑餐厅":7168
        };
        //周一数据
        var d3 = {
            "菊苑餐厅":7536,
            "兰苑餐厅":8536,
            "竹苑餐厅":5232,
            "梅苑餐厅":6652
        };
        //周一数据
        var d4 = {
            "菊苑餐厅":7932,
            "兰苑餐厅":7725,
            "竹苑餐厅":5623,
            "梅苑餐厅":5984
        };
        //周一数据
        var d5 = {
            "菊苑餐厅":8021,
            "兰苑餐厅":6689,
            "竹苑餐厅":5013,
            "梅苑餐厅":5682
        };
        //周一数据
        var d6 = {
            "菊苑餐厅":4672,
            "兰苑餐厅":3968,
            "竹苑餐厅":2056,
            "梅苑餐厅":3569
        };
        //周一数据
        var d7 = {
            "菊苑餐厅":4212,
            "兰苑餐厅":3233,
            "竹苑餐厅":1992,
            "梅苑餐厅":4653
        };


        var day = ["周一","周二","周三","周四","周五","周六","周日"];
        var colors = [
            ["#1DE9B6", "#ffb6c1", "#87cefa", "#DD6B66", "#759AA0", "#EEDD78", "#73A373", "#73B9BC", "#7289AB", "#91CA8C", "#F49F42","#E69D87","#e0ffff", "#8DC1A9", "#FB95D5", "#afeeee", "#6E7074", "#546570", "#C4CCD3"],

        ];
        var colorIndex = 0;

        $(function() {
           
            /*柱子Y名称*/
            var categoryData = [];
            var barData = [];
            var mapData = [[],
            [],
            [],
            [],
            [],
            [],
            []];

            for (var key in geoCoordMap) {
                mapData[0].push({
                    "day": '周一',
                    "name": key,
                    "value": d1[key],
                });
                mapData[1].push({
                    "day": '周二',
                    "name": key,
                    "value": d2[key],
                });
                mapData[2].push({
                    "day": '周三',
                    "name": key,
                    "value": d3[key],
                });
                mapData[3].push({
                    "day": '周四',
                    "name": key,
                    "value": d4[key],
                });
                mapData[4].push({
                    "day": '周五',
                    "name": key,
                    "value": d5[key],
                });
                mapData[5].push({
                    "day": '周六',
                    "name": key,
                    "value": d6[key],
                });
                mapData[6].push({
                    "day": '周日',
                    "name": key,
                    "value": d7[key],
                });
                
            }

            for (var i = 0; i < mapData.length; i++) {
                mapData[i].sort(function sortNumber(a, b) {
                    return a.value - b.value
                });
                barData.push([]);
                categoryData.push([]);
                for (var j = 0; j < mapData[i].length; j++) {
                    barData[i].push(mapData[i][j].value);
                    categoryData[i].push(mapData[i][j].name);
                }
            }

            $.getJSON(uploadedDataURL, function(geoJson) {
                console.log(geoJson);
                echarts.registerMap('学校', geoJson);
                var convertData = function(data) {
                    var res = [];
                    for (var i = 0; i < data.length; i++) {
                        var geoCoord = geoCoordMap[data[i].name];
                        if (geoCoord) {
                            res.push({
                                name: data[i].name,
                                value: geoCoord.concat(data[i].value)
                            });
                        }
                    }
                    return res;
                };
                
                //底部时间轴的属性
                optionXyMap01 = {
                    timeline: {
                        data: day,
                        axisType: 'category',
                        autoPlay: true,
                        playInterval: 3000,
                        left: '4%',
                        right: '8%',
                        bottom: '3%',
                        width: '60%',
                        label: {
                            normal: {
                                textStyle: {
                                    color: '#ddd'
                                }
                            },
                            emphasis: {
                                textStyle: {
                                    color: '#fff'
                                }
                            }
                        },
                        symbolSize: 10,
                        lineStyle: {
                            color: '#555'
                        },
                        checkpointStyle: {
                            borderColor: '#777',
                            borderWidth: 2
                        },
                        controlStyle: {
                            showNextBtn: true,
                            showPrevBtn: true,
                            normal: {
                                color: '#666',
                                borderColor: '#666'
                            },
                            emphasis: {
                                color: '#aaa',
                                borderColor: '#aaa'
                            }
                        },

                    },

                    baseOption: {
                        animation: true,
                        animationDuration: 1000,
                        animationEasing: 'cubicInOut',
                        animationDurationUpdate: 1000,
                        animationEasingUpdate: 'cubicInOut',
                        grid: {
                            right: '3%',
                            top: '19%',
                            bottom: '10%',
                            width: '25%'
                        },
                        tooltip: {
                            trigger: 'axis', // hover触发器
                            axisPointer: { // 坐标轴指示器，坐标轴触发有效
                                type: 'shadow', // 默认为直线，可选为：'line' | 'shadow'
                                shadowStyle: {
                                    color: 'rgba(150,150,150,0.1)' //hover颜色
                                }
                            }
                        },

                        geo: {
                            show: true,
                            map: '学校',
                            roam: true,
                            zoom: 1,
                            center: [113.37012456855807,23.044309445088548],
                            label: {
                                emphasis: {
                                    show: false
                                }
                            },
                            itemStyle: {
                                normal: {
                                    borderColor: 'rgba(158, 188, 219, 1)',
                                    borderWidth: 1,
                                    areaColor: {
                                        type: 'radial',
                                        x: 0.5,
                                        y: 0.5,
                                        r: 0.8,
                                        colorStops: [{
                                            offset: 0,
                                            color: 'rgba(255,105 ,180, 0)' // 0% 处的颜色
                                        }, {
                                            offset: 1,
                                            color: 'rgba(255 ,105 ,180, .2)' // 100% 处的颜色
                                        }],
                                        globalCoord: false // 缺省为 false
                                    },
                                    shadowColor: 'rgba(128, 217, 248, 1)',
                                    // shadowColor: 'rgba(255, 255, 255, 1)',
                                    shadowOffsetX: -2,
                                    shadowOffsetY: 2,
                                    shadowBlur: 10
                                },
                                emphasis: {
                                    areaColor: '#389BB7',
                                    borderWidth: 0
                                }
                            }
                        },
                    },
                    options: []

                };

                for (var n = 0; n < day.length; n++) {
                    optionXyMap01.options.push({
                        //backgroundColor: 'red',
                    // 
                        title:
                            [
                                {
                                    id: 'data tips',
                                    text: '近一周各食堂人流量汇总',
                                    left: '5%',
                                    top:'3%',
                                    textStyle: {
                                        color: '#fff',
                                        fontSize: 20
                                    }
                                },
                                {
                                    id: 'data unit',
                                    text: '( 单位：人 )',
                                    right: '9%',
                                    top:'12.5%',
                                    textStyle: {
                                        color: '#fff',
                                        fontSize: 15
                                    }
                                }
                            ],
                        xAxis: {
                            type: 'value',
                            scale: true,
                            position: 'top',
                            min: 0,
                            boundaryGap: false,
                            splitLine: {
                                show: false
                            },
                            axisLine: {
                                show: false
                            },
                            axisTick: {
                                show: false
                            },
                            axisLabel: {
                                margin: 2,
                                textStyle: {
                                    color: '#aaa'
                                }
                            },
                        },
                        yAxis: {
                            type: 'category',
                            //  name: 'TOP 20',
                            nameGap: 16,
                            axisLine: {
                                show: true,
                                lineStyle: {
                                    color: '#ddd'
                                }
                            },
                            axisTick: {
                                show: false,
                                lineStyle: {
                                    color: '#ddd'
                                }
                            },
                            axisLabel: {
                                interval: 0,
                                textStyle: {
                                    color: '#ddd'
                                }
                            },
                            data: categoryData[n]
                        },
                        
                        //地图
                        series: [
                            
                            {
                                type: 'map',
                                map: '学校',
                                geoIndex: 0,
                                aspectScale: 0.75, //长宽比
                                showLegendSymbol: false, // 存在legend时显示
                                label: {
                                    normal: {
                                        show: false
                                    },
                                    emphasis: {
                                        show: false,
                                        textStyle: {
                                            color: '#fff'
                                        }
                                    }
                                },
                                roam: true,
                                itemStyle: {
                                    normal: {
                                        areaColor: '#031525',
                                        borderColor: '#FFFFFF',
                                    },
                                    emphasis: {
                                        areaColor: '#2B91B7'
                                    }
                                },
                                animation: false,
                                data: mapData
                            },
                            
                            //地图中闪烁的点
                            {
                                //  name: 'Top 5',
                                type: 'effectScatter',
                                coordinateSystem: 'geo',
                                data: convertData(mapData[n].sort(function(a, b) {
                                    return b.value - a.value;
                                }).slice(0, 10000)),
                                symbolSize: function(val) {
                                    return val[2] / 100;
                                },
                                showEffectOn: 'render',
                                rippleEffect: {
                                    brushType: 'stroke'
                                },
                                hoverAnimation: true,
                                label: {
                                    normal: {
                                        formatter: '{b}',
                                        position: 'top',
                                        show: true
                                    }
                                },
                                itemStyle: {
                                    normal: {
                                        color: colors[colorIndex][n],
                                        shadowBlur: 10,
                                        shadowColor: colors[colorIndex][n]
                                    }
                                },
                                zlevel: 1
                            },

                            //柱状图
                            {
                                zlevel: 1.5,
                                type: 'bar',
                                symbol: 'none',
                                itemStyle: {
                                    normal: {
                                        color: colors[colorIndex][n]
                                    }
                                },
                                data: barData[n]
                            }
                        ]
                    })
                }
                myChart.setOption(optionXyMap01);
            });
        });

        window.addEventListener("resize",function(){
            myChart.resize();
        });
    }

    function ceshis1() {
        var myChart = echarts.init(document.getElementById('chart2'));

            // 指定图表的配置项和数据
            // ----------左2的配置项-------------------
            var option = {
                // title: {
                //     text: '全国新增趋势',
                //     textStyle: {
                //         color: 'white',
                //     },
                //     left: 'left',
                // },
                tooltip: {
                    trigger: 'axis',
                    //指示器
                    axisPointer: {
                        type: 'line',
                        lineStyle: {
                            color: '#7171C6'
                        }
                    },
                },
                //图例
                legend: {
                    data: ['教职工成果', '学生成果'],
                    left: 'right',
                    textStyle: {
                        "color": "#fff",
                        // "fontSize": 10
                    },
                },
                //图形位置
                grid: {
                    left: '4%',
                    right: '6%',
                    bottom: 30,
                    top: 30,
                    containLabel: true
                },
                xAxis: [{
                    type: 'category',
                    data: [] // ['03.20', '03.21', '03.22']
                }],
                yAxis: [{
                    type: 'value',
                    //y轴字体设置
                    axisLabel: {
                        show: true,
                        color: 'white',
                        fontSize: 12,
                        formatter: function(value) {
                            if (value >= 1000) {
                                value = value / 500;
                            }
                            return value;
                        }
                    },
                    //y轴线设置显示
                    axisLine: {
                        show: true
                    },
                    //与x轴平行的线样式
                    splitLine: {
                        show: true,
                        lineStyle: {
                            color: '#17273B',
                            width: 1,
                            type: 'solid',
                        }
                    }
                }],
                series: [{
                    name: '教职工成果',
                    type: 'line',
                    smooth: true,
                    data: [] // [20, 406, 529]
                }, {
                    name: '学生成果',
                    type: 'line',
                    smooth: true,
                    data: [] // [25, 75, 122]
                }]
            };

            var chinaDayAddList = data.chinaDayAddList


            for (var day of chinaDayAddList) {
                // 将每个省的累计确诊病例数添加到配置项的data中
                option.xAxis[0].data.push(day.date)
                option.series[0].data.push(day.confirm)
                option.series[1].data.push(day.suspect)
            }

            // 使用刚指定的配置项和数据显示图表。
            myChart.setOption(option);
            window.addEventListener("resize",function(){
                myChart.resize();
            });

    }
    function ceshis2() {
        var myChart = echarts.init(document.getElementById('chart3'));

        option = {
            /*backgroundColor: '#000',*/
            "animation": true,
            
            "legend": {
               // orient: "vartical",
                "width": "100%",
                "left": "right",
                "textStyle": {
                    "color": "#fff",
                    "fontSize": 10
                },
                "icon": "circle",
                "right": "0",
                bottom: 0,
                "padding": [70, 20,0,20],
                "itemGap": 5,
                "data": ['18岁以下','18岁','19岁以上']
            },
            
            "series": [{
                "type": "pie",
                top:-10,
                "center": ["50%", "40%"],
                "radius": ["30%", "63%"],
                "color": ["#FEE449", "#00FFFF", "#00FFA8", "#9F17FF", "#FFE400", "#F76F01", "#01A4F7", "#FE2C8A"],
                "startAngle": 135,
                "labelLine": {
                    lineStyle:{
                        opacity:0,
                    }
                },
                "label": {
                    "normal": {
                        "formatter": "{b|{b}:}  {per|{d}%} ",
                        "backgroundColor": "rgba(255, 147, 38, 0)",
                        "borderColor": "transparent",
                        "borderRadius": 4,
                        "rich": {
                            "a": {
                                "color": "#999",
                                "lineHeight": 12,
                                "align": "center"
                            },
                            "hr": {
                                "borderColor": "#aaa",
                                "width": "100%",
                                "borderWidth": 1,
                                "height": 0
                            },
                            "b": {
                                "color": "#b3e5ff",
                                "fontSize": 12,
                                "lineHeight": 33
                            },
                            "c": {
                                "fontSize": 14,
                                "color": "#eee"
                            },
                            "per": {
                                "color": "#FDF44E",
                                "fontSize": 14,
                                "padding": [5, 8],
                                "borderRadius": 2
                            }
                        },
                        "textStyle": {
                            "color": "#fff",
                            "fontSize": 12
                        }
                    }
                },
                "emphasis": {
                    "labelLine": {
                        length: 15,
                        lineStyle:{
                            opacity:1,
                        }
                    
                },
                    "label": {
                        "show": true,
                        "formatter": "{b|{b}:}  {per|{d}%}  ",
                        "backgroundColor": "rgba(255, 147, 38, 0)",
                        "borderColor": "transparent",
                        "borderRadius": 4,
                        "rich": {
                            "a": {
                                "color": "#999",
                                "lineHeight": 22,
                                "align": "center"
                            },
                            "hr": {
                                "borderColor": "#aaa",
                                "width": "100%",
                                "borderWidth": 1,
                                "height": 0
                            },
                            "b": {
                                "color": "#fff",
                                "fontSize": 14,
                                "lineHeight": 33
                            },
                            "c": {
                                "fontSize": 14,
                                "color": "#eee"
                            },
                            "per": {
                                "color": "#FDF44E",
                                "fontSize": 14,
                                "padding": [5, 6],
                                "borderRadius": 2
                            }
                        }
                    }
                },
                
                "data": [{
                    "name": "18岁以下",
                    "value": 0.0225
                },  {
                    "name": "18岁",
                    "value": 0.5884
                }, {
                    "name": "19岁以上",
                    "value": 0.3861
                }]
            },{
                "type": "pie",
                top:-10,
                "center": ["50%", "40%"],
                "radius": ["15%", "14%"],
                "label": {
                    "show": false
                },
                "data": [{
                    "value": 78,
                    "name": "实例1",
                    "itemStyle": {
                        "normal": {
                            "color": {
                                "x": 0,
                                "y": 0,
                                "x2": 1,
                                "y2": 0,
                                "type": "linear",
                                "global": false,
                                "colorStops": [{
                                    "offset": 0,
                                    "color": "#9F17FF"
                                }, {
                                    "offset": 0.2,
                                    "color": "#01A4F7"
                                }, {
                                    "offset": 0.5,
                                    "color": "#FE2C8A"
                                }, {
                                    "offset": 0.8,
                                    "color": "#FEE449"
                                }, {
                                    "offset": 1,
                                    "color": "#00FFA8"
                                }]
                            }
                        }
                    }
                }]
            } ]
        }

        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize",function(){
            myChart.resize();
        });
    }

    function ceshis3() {
        var myChart = echarts.init(document.getElementById('chart4'));

        var colors = ['rgb(46, 199, 201)', 'rgb(90, 177, 239)', 'rgb(255, 185, 128)'];

        option = {
            color: colors,

            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'cross'
                },
                formatter: function(params) {
                    // 系列
                    let html = params[0].name + "十人<br>";

                    for (var i = 0; i < params.length; i++) {

                        // 获取每个系列对应的颜色值
                        html += '<span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:' + params[i].color + ';"></span>';

                        // 检查 option.series 是否存在，防止 undefined 错误
                        if (option.series && option.series[params[i].seriesIndex]) {
                            if (option.series[params[i].seriesIndex].type === "line") {
                                html += params[i].seriesName + ": " + params[i].value + "人<br>";
                            } else {
                                html += params[i].seriesName + ": " + params[i].value + "人<br>";
                            }
                        } else {
                            // 当 series 未定义时的默认处理
                            html += params[i].seriesName + ": " + params[i].value + "人<br>";
                        }
                    }
                    return html;
                }
            },
            grid: {
                right: '20%',
                bottom:17
            },
            toolbox: {
                feature: {
                    dataView: {
                        show: true,
                        readOnly: false
                    },
                    restore: {
                        show: true
                    },
                    saveAsImage: {
                        show: true
                    }
                }
            },
            legend: {
                textStyle: {
                    color: '#fff'
                },
                data: ['女生人数', '男生人数', '总人数']
            },
            // 缩放组件
            /*dataZoom: {
                type: 'slider'
            },*/
            xAxis: [{
                type: 'category',
                axisTick: {
                    alignWithLabel: true
                },
                axisLabel: {
                    formatter: '{value} ',
                    textStyle: {
                        color: "#ffffff" //X轴文字颜色
                    }
                },
                data: ["大一","大二","大三","大四","研一","研二 ","研三","博士"]
            }],
            yAxis: [{
                type: 'value',
                name: '女生人数',
                min: 0,
                max: 80,
                position: 'right',
                axisLine: {
                    lineStyle: {
                        color: colors[0]
                    }
                },
                axisLabel: {
                    formatter: '{value} 十人'
                }
            },
                {
                    type: 'value',
                    name: '男生人数',
                    min: 0,
                    max: 90,
                    position: 'right',
                    offset: 80,
                    axisLine: {
                        lineStyle: {
                            color: colors[1]
                        }
                    },
                    axisLabel: {
                        formatter: '{value} 十人'
                    }
                },
                {
                    type: 'value',
                    name: '总人数',
                    min: 0,
                    max: 160,
                    position: 'left',
                    axisLine: {
                        lineStyle: {
                            color: colors[2]
                        }
                    },
                    axisLabel: {
                        formatter: '{value} 十人'
                    }
                }
            ],
            series: [{
                name: '女生人数',
                type: 'bar',
                data: [],
                itemStyle: {
                    normal: {
                        barBorderRadius: 2
                    }
                }
            },
                {
                    barGap: '-50%', // 增加偏移量使重叠显示
                    name: '男生人数',
                    type: 'bar',
                    yAxisIndex: 1,
                    data: [],
                    itemStyle: {
                        normal: {
                            barBorderRadius: 2
                        }
                    }
                },
                {
                    name: '总人数',
                    type: 'line',
                    yAxisIndex: 2,
                    data: [],
                }
            ]
        };

        // 遍历每一天的数据
        for (var i of 年级Arr) {
            // 将每天的累计确诊病例数添加到配置项的data中
            //option.xAxis[0].data.push(i.date)
            option.series[0].data.push(i.女生)
            //console.log(i.LJQZM);
            option.series[1].data.push(i.男生)
            option.series[2].data.push(i.总人数)
        }
        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize",function(){
            myChart.resize();
        });
    }
    function ceshis4() {
        var myChart = echarts.init(document.getElementById('chart5'));
        var option = {
            // title: {
            //     text: "全国累计趋势",
            //     textStyle: {
            //         color: 'white',
            //     },
            //     left: 'left',
            // },
            tooltip: {
                trigger: 'axis',
                //指示器
                axisPointer: {
                    type: 'line',
                    lineStyle: {
                        color: '#7171C6'
                    }
                },
            },
            //图例
            legend: {
                data: ['大学城', "桂花岗", "黄埔"],
               
                left: 'right',
                    textStyle: {
                        "color": "#fff",
                        // "fontSize": 10
                    },
            },
            //图形位置
            grid: {
                left: '4%',
                right: '6%',
                bottom: '1%',
                top: 50,
                containLabel: true
            },
            xAxis: [{
                type: 'category',
                data: [] //['03.20', '03.21', '03.22']
            }],
            yAxis: [{
                type: 'value',
                //y轴字体设置
                axisLabel: {
                    show: true,
                    color: 'white',
                    fontSize: 12,
                    formatter: function(value) {
                        if (value >= 1000) {
                            value = value / 20 ;
                        }
                        return value;
                    }
                },
                //y轴线设置显示
                axisLine: {
                    show: true
                },
                //与x轴平行的线样式
                splitLine: {
                    show: true,
                    lineStyle: {
                        color: '#17273B',
                        width: 1,
                        type: 'solid',
                    }
                }
            }],
            series: [{
                name: "大学城",
                type: 'line',
                smooth: true,
                data: [] //[260, 406, 529]
            }, {
                name: "桂花岗",
                type: 'line',
                smooth: true,
                data: [] //[25, 25, 25]
            }, {
                name: "黄埔",
                type: 'line',
                smooth: true,
                data: [] //[6, 9, 17]
            }]
        };
        
        
        var chinaDayList = data.chinaDayList
        
        // 遍历每一天的数据
        for (var day of chinaDayList) {
            // 将每天的累计确诊病例数添加到配置项的data中
            option.xAxis[0].data.push(day.date)
            option.series[0].data.push(day.confirm)
            option.series[1].data.push(day.heal)
            option.series[2].data.push(day.dead)
        }
        
        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize",function(){
                myChart.resize();
            });
    }

   //统计分析图
function ceshis5() {

    var myChart = echarts.init($("#chart6")[0]);

    option = {
        // title: {
        //     text: '24级本科学生年龄占比',  // 标题内容
        //     left: 'left',        // 标题位置，居中
        //     top: 'top',            // 标题在图表顶部
        //     textStyle: {
        //         color: '#ffffff',  // 标题文字颜色
        //         fontSize: 20       // 标题字体大小
        //     }
        // },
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
            data:['推荐免试','港澳台招生','全国统考','申请考核','硕博连读','西部高校博士','科研博士']
        },
        
        calculable : false,
        series : [
            {
                top:-20,
                name:'人员类型',
                type:'pie',
                radius : ['30%', '70%'],
                startAngle:135,
               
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
                    {value:65, name:'推荐免试',itemStyle: {color: 'red'}},
                    {value:3, name:'港澳台招生',itemStyle: {color: 'pink'}},
                    {value:3107, name:'全国统考',itemStyle: {color: '#00FFA8'}},
                    {value:203, name:'申请考核',itemStyle: {color: 'green'}},
                    {value:7, name:'硕博连读',itemStyle: {color: '#FFE400'}},
                    {value:1, name:'西部高校博士',itemStyle: {color: '#01A4F7'}},
                    {value:35, name:'科研博士',itemStyle: {color: '#FE2C8A'}},

                ]
            }
        ]
    };

    myChart.setOption(option);
    window.addEventListener('resize', function () {myChart.resize();})

}


});