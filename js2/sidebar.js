$(document).ready(function(){
    $(".sidebar ul li").hover(
        function(e) {
             // 获取当前 li 中的 span 的文本内容
             var tooltipText = $(this).find("span").text();
            // 鼠标悬浮时显示提示框
            $("#tooltip").css({
                display: "block",
                "z-index":5000,
                left: e.pageX - 10 + "px",  // 控制提示框相对于鼠标的位置
                top: e.pageY - 120 + "px"
            }).text(tooltipText);
        },
        function() {
            // 鼠标移出时隐藏提示框
            $("#tooltip").css("display", "none");
        }
    );

    // 更新提示框位置，随着鼠标移动
    $(".sidebar ul li").mousemove(function(e) {
        $("#tooltip").css({
            left: e.pageX - 10 + "px",
            top: e.pageY - 120 + "px"
        });
    });
});
