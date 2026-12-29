const $=id=>document.getElementById(id);
const startDate=new Date(2026,11,28), endDate=new Date(2027,5,28);
const routines={
  monday:{name:"MONDAY · UPPER BODY",items:[
    ["Push-ups","Keep your body comfortably aligned. Lower with control, then press back up.","8–12 reps","💪"],
    ["Dumbbell rows","Hinge comfortably, keep your back steady and draw the weights toward your waist.","10–12 reps","🏋️"],
    ["Shoulder press","Press the weights upward smoothly without forcing your range of motion.","8–10 reps","🙌"],
    ["Biceps curls","Keep elbows close to your sides and lift without swinging.","10–12 reps","💪"],
    ["Plank","Keep a comfortable straight line and breathe steadily.","15–30 sec","🧘"]
  ]},
  wednesday:{name:"WEDNESDAY · LOWER BODY & CORE",items:[
    ["Bodyweight squats","Sit your hips back and bend only as far as feels comfortable.","10–12 reps","🦵"],
    ["Reverse lunges","Step back carefully and lower only as far as you can control.","8 each side","🚶"],
    ["Glute bridges","Lift your hips smoothly, pause briefly, then lower with control.","10–12 reps","🧘"],
    ["Calf raises","Rise onto your toes slowly, then lower with control.","12 reps","🦶"],
    ["Bird dogs","Reach opposite arm and leg while keeping your trunk steady.","8 each side","🐦"]
  ]},
  friday:{name:"FRIDAY · FULL BODY",items:[
    ["Comfortable push-ups","Choose a version you can perform with good control.","8–12 reps","💪"],
    ["Dumbbell rows","Use a manageable weight and keep the movement controlled.","10–12 reps","🏋️"],
    ["Bodyweight squats","Move smoothly and stay within a comfortable range.","10–12 reps","🦵"],
    ["Biceps curls","Avoid swinging; stop if you feel pain.","10–12 reps","💪"],
    ["Dead bugs","Move opposite arm and leg slowly while keeping your back comfortable.","8 each side","🧘"]
  ]}
};
let currentItems=[], index=0, timerId=null, seconds=30, running=false, sessionStarted=false;
let water=Number(localStorage.water||0), history=JSON.parse(localStorage.history||"[]");
function dayKey(d=new Date()){return d.toISOString().slice(0,10)}
function loadDaily(){const key=dayKey();if(localStorage.dailyKey!==key){localStorage.dailyKey=key;localStorage.checks="[]";localStorage.meals="[]";localStorage.water="0";water=0}
 const checks=JSON.parse(localStorage.checks||"[]"), meals=JSON.parse(localStorage.meals||"[]");
 document.querySelectorAll(".daily-check").forEach((e,i)=>e.checked=checks.includes(i));
 document.querySelectorAll(".meal-check").forEach((e,i)=>e.checked=meals.includes(i));
 updateCounts();}
function updateCounts(){let c=document.querySelectorAll(".daily-check:checked").length;$("checkCount").textContent=`${c}/5`;let m=document.querySelectorAll(".meal-check:checked").length;$("mealCount").textContent=`${m} / 4`;$("waterCount").textContent=`${water} logged`;}
document.querySelectorAll(".daily-check").forEach((e)=>e.addEventListener("change",()=>{localStorage.checks=JSON.stringify([...document.querySelectorAll(".daily-check")].map((x,i)=>x.checked?i:null).filter(x=>x!==null));updateCounts()}));
document.querySelectorAll(".meal-check").forEach(e=>e.addEventListener("change",()=>{localStorage.meals=JSON.stringify([...document.querySelectorAll(".meal-check")].map((x,i)=>x.checked?i:null).filter(x=>x!==null));updateCounts()}));
function speak(t){if(!("speechSynthesis"in window)){alert("Voice guidance is not supported in this browser.");return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.rate=.92;u.pitch=1; speechSynthesis.speak(u)}
function routineForToday(){let d=new Date().getDay();return d===1?routines.monday:d===3?routines.wednesday:d===5?routines.friday:routines.monday}
function renderExercise(){let item=currentItems[index];if(!item)return;$("exerciseName").textContent=item[0];$("exerciseDesc").textContent=item[1];$("targetReps").textContent=item[2];$("exerciseArt").textContent=item[3];$("setNumber").textContent=`${index+1} / ${currentItems.length}`;$("coachLine").textContent=`“${item[1]} Take your time. Breathe steadily and stop if anything hurts.”`;$("timer").textContent="00:30";$("exerciseList").innerHTML=currentItems.map((x,i)=>`<div class="exercise-item"><span>${i+1}. ${x[0]}</span><span>${x[2]}</span></div>`).join("");}
function stopTimer(){if(timerId)clearInterval(timerId);timerId=null;running=false}
function startTimer(){if(running)return;running=true;timerId=setInterval(()=>{seconds--;let mm=String(Math.floor(seconds/60)).padStart(2,"0"),ss=String(seconds%60).padStart(2,"0");$("timer").textContent=`${mm}:${ss}`;if(seconds<=0){stopTimer();speak("Time is up. Take a comfortable rest, then continue when you're ready.");$("sessionStatus").textContent="Timer finished. Rest, then continue."; }},1000)}
function setCurrentRoutine(){let r=routineForToday();currentItems=r.items;index=0;$("sessionName").textContent=r.name;renderExercise();$("todayWorkout").textContent=r.name.split(" · ")[1].toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());}
$("speakBtn").onclick=()=>{let x=currentItems[index];speak(`${x[0]}. ${x[1]} Target: ${x[2]}. Move with control and breathe. Stop if you feel pain.`)};
$("startBtn").onclick=()=>{if(!sessionStarted){sessionStarted=true;$("sessionStatus").textContent="Session started. Follow the coach at your own pace.";speak("Welcome to your workout. We'll take this one exercise at a time. Focus on controlled movement and comfortable effort.");}seconds=30;$("timer").textContent="00:30";startTimer();};
$("pauseBtn").onclick=()=>{if(running){stopTimer();$("sessionStatus").textContent="Paused.";speak("Workout paused.");}else{$("sessionStatus").textContent="Timer resumed.";startTimer();}};
$("nextBtn").onclick=()=>{stopTimer();if(!sessionStarted){sessionStarted=true;}if(index<currentItems.length-1){index++;seconds=30;renderExercise();speak(`Next exercise: ${currentItems[index][0]}. ${currentItems[index][1]}`);}else{sessionStarted=false;$("sessionStatus").textContent="Session complete. Nice work. Remember to recover.";speak("Session complete. Nice work. Take time to recover and drink water when you're thirsty.");history.unshift({date:dayKey(),routine:$("sessionName").textContent});history=history.slice(0,30);localStorage.history=JSON.stringify(history);renderHistory();index=0;renderExercise();}};
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>showTab(b.dataset.go));
function showTab(id){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===id));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));}
$("waterBtn").onclick=()=>{water++;localStorage.water=String(water);updateCounts();};
$("saveReflection").onclick=()=>{localStorage.reflection=$("reflection").value;localStorage.energy=$("energy").value;$("reflectionStatus").textContent="Reflection saved on this device.";};
$("reflection").value=localStorage.reflection||"";$("energy").value=localStorage.energy||"Choose one";
function renderHistory(){$("history").textContent=history.length?history.map(x=>`${x.date} — ${x.routine}`).join(" · "):"No completed sessions recorded yet.";}
$("clearData").onclick=()=>{if(confirm("Clear saved check-ins, reflections and workout history on this device?")){["dailyKey","checks","meals","water","history","reflection","energy","reminders"].forEach(k=>localStorage.removeItem(k));location.reload();}};
const reminderIds=["breakfastTime","lunchTime","workoutTime","dinnerTime"];
$("saveReminders").onclick=()=>{let times=Object.fromEntries(reminderIds.map(id=>[id,$(id).value]));localStorage.reminders=JSON.stringify(times);$("reminderStatus").textContent="Reminder times saved. Keep this app open for in-app alerts.";};
function checkReminders(){let times=JSON.parse(localStorage.reminders||"{}"),now=new Date(),stamp=dayKey()+" "+now.toTimeString().slice(0,5);Object.entries(times).forEach(([id,time])=>{let key="alerted_"+id+"_"+dayKey();if(time&&time===now.toTimeString().slice(0,5)&&localStorage[key]!==stamp){localStorage[key]=stamp;let label={breakfastTime:"Breakfast",lunchTime:"Lunch",workoutTime:"Workout",dinnerTime:"Dinner"}[id];if("Notification"in window&&Notification.permission==="granted")new Notification(`${label} reminder`,{body:"It's time for the routine you scheduled."});else speak(`Reminder. It's time for ${label.toLowerCase()}.`);}});}
$("notifyBtn").onclick=async()=>{
  try {
    if (window.OneSignal && OneSignal.Notifications) {
      await OneSignal.Notifications.requestPermission();
      const permission = ("Notification" in window) ? Notification.permission : "default";
      $("reminderStatus").textContent = permission === "granted"
        ? "Push permission granted. Your device can now receive OneSignal notifications."
        : "Notifications were not enabled. You can allow them in your browser settings.";
      return;
    }
    if (!("Notification" in window)) {
      alert("Notifications are not supported in this browser.");
      return;
    }
    const p = await Notification.requestPermission();
    $("reminderStatus").textContent = p === "granted"
      ? "Browser notification permission granted. Push setup is still loading."
      : "Notifications were not enabled.";
  } catch (error) {
    $("reminderStatus").textContent = "Could not open the notification prompt. Check that the app is online over HTTPS and reload.";
  }
};
function journey(){let now=new Date();let day=Math.max(1,Math.min(182,Math.floor((now-startDate)/86400000)+1));$("dayCount").textContent=`DAY ${String(day).padStart(2,"0")}`;$("dateRange").textContent="Dec 28, 2026 – Jun 28, 2027";$("daysLeft").textContent=`${Math.max(0,182-day)} days remaining`; $("journeyProgress").style.width=`${Math.min(100,day/182*100)}%`;}
loadDaily();setCurrentRoutine();renderHistory();journey();setInterval(checkReminders,15000);checkReminders();
if("serviceWorker"in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
