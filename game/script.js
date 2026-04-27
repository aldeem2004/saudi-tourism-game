let selected=false;
let current=null;

let score=0;
let completed=0;
let timeLeft=300;

// Data Analytics Variables
let questionStartTime = 0;
let times = [];

let x=50;
let y=50;

const speed=20;

const bg=document.getElementById("bg");
const win=document.getElementById("win");
const lose=document.getElementById("lose");

const player=document.getElementById("player");

// الأسئلة (صح/خطأ حقيقي)
const places=[

{question:"هل جزر فرسان أكبر أرخبيل طبيعي في السعودية؟",answer:true},
{question:"هل الأحساء تضم 2.5 مليون نخلة؟",answer:true},
{question:"هل حافة العالم تطل على وادٍ قديم؟",answer:true},
{question:"هل العلا تضم جبل الفيل؟",answer:true},
{question:"هل شرم أبحر تقع جنوب جدة؟",answer:false},
{question:"هل فيفاء ارتفاعها 3500 متر؟",answer:false},
{question:"هل الشفا مصيف مشهور بالطائف؟",answer:true},
{question:"هل الجبل الأخضر في أبها؟",answer:true},
{question:"هل عسير فيها تنوع طيور كبير؟",answer:true},
{question:"هل خريم محمية طبيعية؟",answer:true},
{question:"هل رغدان من غابات الباحة؟",answer:true},
{question:"هل البحر الأحمر فيه 90 جزيرة فقط؟",answer:false},
{question:"هل الرياض الخضراء تستهدف 7.5 مليون شجرة؟",answer:true},
{question:"هل نيوم مشروع مدينة ذكية؟",answer:true}

];

// اختيار شخصية
function pick(type,el){

selected=true;

document.getElementById("playerSprite")
.src="images/"+type+".png";

document.querySelectorAll(".avatar")
.forEach(a=>a.classList.remove("selected"));

el.classList.add("selected");

}

// بدء اللعبة
function startGame(){

let n=document.getElementById("name").value;

if(!n || !selected){
alert("ادخلي الاسم واختاري شخصية");
return;
}

document.getElementById("startScreen").style.display="none";
document.getElementById("ui").classList.remove("hidden");
document.getElementById("gameArea").classList.remove("hidden");

document.getElementById("playerName").innerText="اللاعب: "+n;

bg.play();

startTimer();

}

// المؤقت
function startTimer(){

setInterval(()=>{

timeLeft--;

document.getElementById("timer").innerText=timeLeft;

if(timeLeft<=0){
endGame();
}

},1000);

}

// الحركة
document.addEventListener("keydown",(e)=>{

if(e.key==="ArrowRight") x+=speed;
if(e.key==="ArrowLeft") x-=speed;
if(e.key==="ArrowUp") y-=speed;
if(e.key==="ArrowDown") y+=speed;

player.style.left=x+"px";
player.style.top=y+"px";

checkCollision();

});

// التصادم
function checkCollision(){

for(let i=0;i<places.length;i++){

let obj=document.getElementById("place"+i);
if(!obj || obj.style.display=="none") continue;

let a=player.getBoundingClientRect();
let b=obj.getBoundingClientRect();

if(
a.left<b.right &&
a.right>b.left &&
a.top<b.bottom &&
a.bottom>b.top
){
openQuestion(i);
break;
}

}

}

// السؤال
function openQuestion(i){

current=i;

document.getElementById("qText").innerText=places[i].question;

document.getElementById("qBox").classList.remove("hidden");

questionStartTime = Date.now();

}

// الإجابة (صح/خطأ حقيقي)
function answer(playerAnswer){

let timeSpent = (Date.now() - questionStartTime) / 1000;
times.push({ questionIndex: current, time: timeSpent, correct: playerAnswer === places[current].answer });

document.getElementById("qBox").classList.add("hidden");

if(playerAnswer === places[current].answer){

score+=10;
completed++;

document.getElementById("place"+current).style.display="none";

win.play();

}else{

score-=5;
lose.play();

}

document.getElementById("score").innerText=score;

if(completed===places.length){
endGame();
}

}

// النهاية
function endGame(){

bg.pause();

document.getElementById("finalScore").innerText="مجموع النقاط: "+score;

// Data Analytics: Render Chart
const ctx = document.getElementById('analyticsChart');
if(ctx) {
    const labels = times.map((t, index) => 'س ' + (index + 1));
    const dataTime = times.map(t => t.time);
    const bgColors = times.map(t => t.correct ? '#4CAF50' : '#F44336');

    new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'الوقت المستغرق (ثواني)',
                data: dataTime,
                backgroundColor: bgColors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'الثواني' }
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: 'تحليل الأداء: الوقت المستغرق لكل سؤال (أخضر=صح، أحمر=خطأ)'
                },
                legend: { display: false }
            }
        }
    });
}

document.getElementById("endScreen").classList.remove("hidden");

}