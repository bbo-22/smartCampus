/*大屏*/
var setting = {
    view: {
        dblClickExpand: false
    },
    check: {
        enable: false
    }

};
var zNodes =[
    {"id":0,"name":"地理科学与遥感学院","open":true,icon:"img/down1.png",children:[
        { "id":4,"pid":0, "name":"学院概况","open":true, icon:"img/page.png",
            children: [
                { "id":41,"pid":1, "name":"学院简介"},
                { "id":42, "pid":1,"name":"历史沿革"},
                { "id":43,"pid":1, "name":"学院领导"},
                { "id":43,"pid":1, "name":"组织机构"},
            ]
        },
        { "id":1,"pid":0, "name":"研究生教育","open":true, icon:"img/page.png",
            children: [
                { "id":11,"pid":1, "name":"地图学与地理信息系统"},
                { "id":12, "pid":1,"name":"测绘工程"},
                { "id":13,"pid":1, "name":"人文地理"},
                { "id":14,"pid":1, "name":"学科地理"},
                { "id":15,"pid":1, "name":"土地资源管理"},
            ]
        },
        {"id":2,"pid":0,"name":"本科生教育",icon:"img/page.png",
            children: [
                { "id":21,"pid":2, "name":"地理科学（师范）"},
                { "id":22,"pid":2, "name":"地理科学"},
                { "id":23,"pid":2, "name":"人文地理与城乡规划"},
                { "id":24,"pid":2, "name":"地理信息科学"},
                { "id":25,"pid":2, "name":"遥感科学与技术"}
            ]
        },
        {"id":3,"pid":0,"name":"师资队伍", icon:"img/page.png",
            children: [
                { "id":31,"pid":3, "name":"师资概况"},
                { "id":32,"pid":3, "name":"系教研室"},
                { "id":33,"pid":3, "name":"专任教师"}
            ]
        },
        
        { "id":5,"pid":0, "name":"科学研究", icon:"img/page.png",
            children: [
                { "id":51,"pid":1, "name":"学术动态"},
                { "id":52, "pid":1,"name":"科研项目"},
                { "id":53,"pid":1, "name":"科研成果"}
            ]
        },
        { "id":6,"pid":0, "name":"学生工作", icon:"img/page.png",
            children: [
                { "id":61,"pid":1, "name":"组织机构"},
                { "id":62, "pid":1,"name":"办事指南"},
                { "id":63,"pid":1, "name":"学工动态"},
                { "id":64,"pid":1, "name":"学术竞赛"}
            ]
        }
    ]}

];





var zTree;
$(document).ready(function(){
    $.fn.zTree.init($("#treeDemo"), setting, zNodes);
    $.fn.zTree.init($("#treeDemo1"), setting, zNodes);
    $.fn.zTree.init($("#treeDemo2"), setting, zNodes);
    
    zTree = $.fn.zTree.getZTreeObj("treeDemo");


});



function init(){
    $(".dataTabUl li").click(function(){
        var ins=$(this).index();
        $(this).find("a").addClass("dataActive").end().siblings().find("a").removeClass("dataActive");
        $(".dataConBox .dataBoxSub").eq(ins).show().siblings().hide();
    })
}
// function Tail(){
//     layer.open({
//         type: 2,
//         title: '涉案人员详情',
//         shadeClose: true,
//         shade: 0.5,
//         skin: 'layui-layer-rim',
//         closeBtn:1,
//         area: ['1100px', '600px'],
//         content: 'openPerTail.html'
//     });
// }
// function TailLaw(){
//     layer.open({
//         type: 2,
//         title: '法律文书详情',
//         shadeClose: true,
//         shade: 0.5,
//         skin: 'layui-layer-rim',
//         closeBtn:1,
//         area: ['1100px', '300px'],
//         content: 'lawTail.html'
//     });
// }
// function TailList(){
//     layer.open({
//         type: 2,
//         title: '宗卷详情',
//         shadeClose: true,
//         shade: 0.5,
//         skin: 'layui-layer-rim',
//         closeBtn:1,
//         area: ['1100px', '300px'],
//         content: 'caseListTail.html'
//     });
// }
