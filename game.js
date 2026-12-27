const screen=document.getElementById('screen');const label=document.getElementById('chapterLabel');const health=document.getElementById('health');let hp=3,quizIndex=0,boss=3,selected=null,tiles=[1,2,3,4,5,6,7,8,0];
const A='assets/';function setScene(title,body,buttons=''){screen.innerHTML=`<div class="shade"></div><div class="content"><div class="panel"><p class="eyebrow">THE BLACK HOLE PALACE</p><h2>${title}</h2><div class="story">${body}</div><div class="actions">${buttons}</div></div><div class="mobilepad"><button data-move="up">▲</button><button data-move="left">◀</button><button data-move="down">▼</button><button data-move="right">▶</button></div></div>`;screen.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>go(b.dataset.next));screen.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>move(b.dataset.move));}
function btn(text,next,cls='choice'){return `<button class="${cls}" data-next="${next}">${text}</button>`}function go(id){label.textContent=id.toUpperCase().replaceAll('_',' ');({road,disappear,inside,puzzle,quiz,rescue,bossfight,escape,ending,cast}[id]||menu)()}
function menu(){label.textContent='PROLOGUE';screen.innerHTML=`<div class="shade"></div><div class="content"><p class="eyebrow">A 2D HORROR ADVENTURE</p><h1>THE BLACK<br><em>HOLE PALACE</em></h1><p class="intro">Four friends. One abandoned mansion. A door that should never have opened.</p><button class="primary" id="begin">ENTER THE PALACE</button><button class="secondary" id="cast">MEET THE CHARACTERS</button><p class="small">Best played in landscape · Keyboard and touch controls</p></div>`;document.getElementById('begin').onclick=()=>go('road');document.getElementById('cast').onclick=()=>go('cast')}
function cast(){let people=[['ARJUN','arjun.png'],['MAYA','maya.png'],['KAVIN','kavin.png'],['PORTRAIT WITCH','portrait_witch.jpg'],['SHADOW GUARDIAN','shadow_guardian.jpg']];setScene('CHARACTER FILES',`<div class="cast">${people.map((p,i)=>`<div class="person ${i>2?'enemy':''}"><img src="${A+p[1]}"><b>${p[0]}</b></div>`).join('')}</div>`,btn('BACK TO TITLE','menu'))}
function road(){setScene('THE LONELY ROAD',`<img class="gameart" src="${A}arjun.png"><p>Arjun, Maya and Kavin walk along a deserted road. Through the trees, an old mansion appears. Its windows glow although no one has lived there for years.</p><p><b>Arjun:</b> “We should take a look. Stay close.”</p>`,btn('APPROACH THE MANSION','disappear'))}
function disappear(){setScene('THE VANISHING',`<p>The mansion door creaks open. A cold wind pulls the friends inside. Maya and Kavin vanish into the darkness. The door slams shut behind them.</p><div class="cast"><div class="person"><img src="${A}maya.png"><b>MAYA — MISSING</b></div><div class="person"><img src="${A}kavin.png"><b>KAVIN — MISSING</b></div></div><p>Arjun is alone. He must find them.</p>`,btn('ENTER AND SEARCH','inside'))}
function inside(){setScene('THE PALACE BREATHES',`<p>Inside, the mansion stretches impossibly far. Corridors bend into themselves like a black hole. A whisper echoes: “Restore what was broken, and the way shall open.”</p>`,btn('FOLLOW THE WHISPER','puzzle'))}
function puzzle(){
  // Number-swap puzzle: three optional hints; the player must finish the remaining swaps.
  tiles=[1,2,3,0,5,4,6,7,8];
  selected=null;
  let hintsLeft=3;
  let solved=false;
  setScene('CHALLENGE 1 — THE BROKEN PORTRAIT',`
    <img class="portrait-art" src="${A}portrait_witch.jpg" alt="The Portrait Witch">
    <p class="portrait-caption">THE PORTRAIT WITCH</p>
    <p>The Portrait Witch has shattered a magical portrait. Restore the numbers from 1 to 8 in order, with the empty square (0) at the bottom-right. Tap any two tiles to swap them.</p>
    <div class="puzzle" id="puzzle"></div>
    <p id="puzzleMsg" class="puzzle-message" aria-live="polite">Put the numbers in order. You have <b>3 hints</b>.</p>
    <div class="hintbar"><button class="secondary" id="hintBtn" type="button">GET A HINT</button><span id="hintCount">Hints left: 3</span></div>
    <div class="actions"><button class="primary" id="puzzleContinue" type="button" disabled>CONTINUE TO CHALLENGE 2</button></div>
  `,'');
  const goal=[1,2,3,4,5,6,7,8,0];
  const puzzleEl=document.getElementById('puzzle');
  const msg=document.getElementById('puzzleMsg');
  const hintBtn=document.getElementById('hintBtn');
  const hintCount=document.getElementById('hintCount');
  const continueBtn=document.getElementById('puzzleContinue');
  function isSolved(){return tiles.every((v,i)=>v===goal[i]);}
  function draw(){
    puzzleEl.innerHTML=tiles.map((n,i)=>`<button type="button" class="tile ${selected===i?'selected':''} ${n===0?'empty':''}" data-i="${i}" aria-label="${n===0?'Empty space':'Tile '+n}">${n||''}</button>`).join('');
    puzzleEl.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{
      if(solved)return;
      const i=Number(b.dataset.i);
      if(selected===null){selected=i;draw();return;}
      if(selected===i){selected=null;draw();return;}
      [tiles[selected],tiles[i]]=[tiles[i],tiles[selected]];
      selected=null;
      if(isSolved()){
        solved=true;
        msg.textContent='The portrait glows. A hidden passage opens! The puzzle is complete.';
        msg.classList.add('success-message');
        continueBtn.disabled=false;
        hintBtn.disabled=true;
        continueBtn.scrollIntoView({behavior:'smooth',block:'center'});
      }else{
        msg.textContent='Not quite yet. Keep arranging the numbers from 1 to 8, with the empty square last.';
        msg.classList.remove('success-message');
      }
      draw();
    });
  }
  function getNextCorrectSwap(){
    for(let targetIndex=0;targetIndex<8;targetIndex++){
      const wanted=goal[targetIndex];
      if(tiles[targetIndex]!==wanted)return {from:tiles.indexOf(wanted),to:targetIndex,value:wanted};
    }
    if(tiles[8]!==0)return {from:tiles.indexOf(0),to:8,value:0};
    return null;
  }
  hintBtn.onclick=()=>{
    if(hintsLeft<=0||solved)return;
    const move=getNextCorrectSwap();
    if(!move)return;
    hintsLeft--;
    const a=tiles[move.from]===0?'the empty square (0)':`tile ${tiles[move.from]}`;
    const b=tiles[move.to]===0?'the empty square (0)':`tile ${tiles[move.to]}`;
    msg.textContent=`Hint: tap ${a}, then tap ${b} to swap them.`;
    hintCount.textContent=`Hints left: ${hintsLeft}`;
    if(hintsLeft===0){hintBtn.textContent='NO HINTS LEFT';hintBtn.disabled=true;}
  };
  continueBtn.onclick=()=>{if(solved)go('quiz');};
  draw();
}

// Challenge 2 contains exactly three GK questions. Wrong answers can be retried;
// all three must be answered correctly to unlock the rescue and escape sequence.
const qs=[
  ['Which planet is known as the Red Planet?',['Venus','Mars','Jupiter'],'Mars'],
  ['What is the largest ocean on Earth?',['Atlantic Ocean','Indian Ocean','Pacific Ocean'],'Pacific Ocean'],
  ['Which gas do plants absorb from the atmosphere?',['Oxygen','Carbon dioxide','Hydrogen'],'Carbon dioxide']
];
function quiz(){quizIndex=0;askQ();}
function askQ(){
  const q=qs[quizIndex];
  setScene('CHALLENGE 2 — THE WITCH’S QUIZ',`
    <p>The Portrait Witch's spell guards the exit. Answer all three general-knowledge questions correctly to unlock the prison chamber.</p>
    <div class="quiz-progress">QUESTION ${quizIndex+1} OF 3</div>
    <h3>${q[0]}</h3>
    <div class="quiz">${q[1].map(a=>`<button class="choice" data-answer="${a}">${a}</button>`).join('')}</div>
    <p id="feedback" class="quiz-feedback" aria-live="polite">Choose your answer, Arjun.</p>
    <p class="quiz-score">Correct answers: ${quizIndex} / 3</p>
  `,'');
  screen.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
    const good=b.dataset.answer===q[2];
    const feedback=document.getElementById('feedback');
    if(good){
      screen.querySelectorAll('[data-answer]').forEach(x=>x.disabled=true);
      feedback.textContent='Correct! The magical seal weakens.';
      feedback.classList.add('success-message');
      setTimeout(()=>{quizIndex++;quizIndex<qs.length?askQ():go('rescue');},750);
    }else{
      feedback.textContent='That answer is incorrect. Try another option to break the seal.';
      feedback.classList.remove('success-message');
      b.disabled=true;
    }
  });
}
function rescue(){setScene('THE FRIENDS ARE FOUND',`<div class="cast"><div class="person"><img src="${A}maya.png"><b>MAYA</b></div><div class="person"><img src="${A}kavin.png"><b>KAVIN</b></div></div><p>Arjun finds Maya and Kavin trapped behind a dark seal. The quiz answers break the lock. But a huge shadow rises at the end of the hall.</p>`,btn('FACE THE SHADOW GUARDIAN','bossfight'))}
function bossfight(){boss=3;bossTurn()}function bossTurn(){setScene('FINAL BOSS — SHADOW GUARDIAN',`<img class="gameart bossart" src="${A}shadow_guardian.jpg"><p>The Shadow Guardian blocks the exit. Choose an action. Find the opening and weaken it three times.</p><div class="meter"><span style="width:${boss/3*100}%"></span></div><p>Guardian strength: ${boss}/3</p>`,`${btn('USE THE PORTRAIT CLUE','hit')}${btn('DODGE AND STRIKE','hit')}${btn('RUN AWAY','escape')}`);screen.querySelectorAll('[data-next="hit"]').forEach(b=>b.onclick=()=>{boss--;if(boss<=0)go('escape');else bossTurn()})}
function escape(){setScene('THE ESCAPE',`<p>Arjun uses the clue from the portrait to break the Guardian’s shadow seal. The palace begins collapsing into its own black hole. The three friends run toward the front doors.</p>`,btn('RUN TO THE EXIT','ending'))}
function ending(){setScene('YOU ESCAPED',`<h2>THE END… FOR NOW</h2><p>Arjun, Maya and Kavin escape the Black Hole Palace. Behind them, the mansion disappears into the mist. Somewhere inside the darkness, two golden eyes open again.</p><p><b>THE BLACK HOLE PALACE</b><br>Thanks for playing.</p>`,btn('PLAY AGAIN','menu','primary'))}
function move(dir){/* Touch movement hook for future free-roam level; story prototype uses scene actions. */let msg=document.getElementById('feedback');if(msg)msg.textContent='Arjun moves '+dir+'.'}document.addEventListener('keydown',e=>{let d={ArrowUp:'up',w:'up',ArrowDown:'down',s:'down',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'}[e.key];if(d)move(d)});menu();
