const leftBtn = document.querySelector(".buttons .left")
const rightBtn = document.querySelector(".buttons .right_next")
const slide = document.querySelector("#slide")
let openClick = true // 节流处理 (保证动画执行过程，按钮不被重复点击)

leftBtn.addEventListener("click", () => {
    if (openClick) {
        openClick = false // 触发点击后，禁用按钮
        const items = document.querySelectorAll(".item")
        slide.prepend(items[items.length - 1])

        setTimeout(() => openClick = true, 1000) // 1s 再开放按钮的点击
        // $('this').sbilings('.item').css('opacity',0.5)
    }
})
rightBtn.addEventListener("click", () => {
    if (openClick) {
        openClick = false
        const items = document.querySelectorAll
        (".item")
        slide.appendChild(items[0])

        setTimeout(() => openClick = true, 1000)
        // $('this').sbilings('.item').css('opacity',0.5)
    }
})

const downloadBtn = document.querySelector("#downloadBtn");
downloadBtn.addEventListener("click", () => {
    // 获取当前显示图片的背景图片URL
    const currentImage = slide.querySelector(".item").style.backgroundImage;

    // 去掉 `url("` 和 `")` 以获取纯图片路径
    const imageUrl = currentImage.slice(5, -2);

    // 创建一个隐藏的<a>元素，用于触发下载
    const link = document.createElement('a');
    link.href = imageUrl;

    // 设置下载文件的默认名称
    link.download = 'wallpaper.jpg';

    // 触发点击事件下载图片
    link.click();
});