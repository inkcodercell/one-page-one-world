// 流星背景
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let meteors = [];
function createMeteor(){
    meteors.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.3,
        len: Math.random() * 80 + 40,
        speed: Math.random() * 4 + 2,
        opacity: 1
    })
}

function draw(){
    ctx.fillStyle = 'rgba(0,0,0,0.04)';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    for(let i=0;i<meteors.length;i++){
        let m = meteors[i];
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.len, m.y + m.len);
        ctx.strokeStyle = `rgba(255,255,255,${m.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        m.x -= m.speed;
        m.y += m.speed;
        m.opacity -= 0.012;
        if(m.opacity <=0) meteors.splice(i,1);
    }
    if(Math.random()<0.06) createMeteor();
    requestAnimationFrame(draw);
}
draw();

// 实时时间
function showTime(){
    let now = new Date();
    let t = now.toLocaleString('zh-CN');
    document.getElementById('time').innerText = "🕒 当前时间：" + t;
}
showTime();
setInterval(showTime,1000);

// 按钮切换文字
const btn = document.getElementById('btn');
const textList = [
    "继续加油写代码！",
    "C语言结构体别忘记\\0！",
    "流星很好看吧✨",
    "有空继续做动画"
];
let idx = 0;
btn.onclick = function(){
    idx = (idx +1) % textList.length;
    alert(textList[idx]);
}
// JavaScript Document