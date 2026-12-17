const quiz=[
  {
    "topic": "中3・社会",
    "prompt": "日本国憲法第65条で、行政権が属するとされているのは？",
    "answers": [
      "内閣",
      "最高裁判所",
      "地方裁判所",
      "国会"
    ],
    "correct": 0,
    "why": "行政権は内閣に属します。国会の立法、裁判所の司法と区別します。"
  },
  {
    "topic": "中2・英語",
    "prompt": "「私たちは昨日、その博物館へ行きました」に合う語は？\nWe (   ) to the museum yesterday.",
    "answers": [
      "go",
      "going",
      "went",
      "goes"
    ],
    "correct": 2,
    "why": "yesterdayは過去の時を示しています。goの過去形は不規則に変化するwentです。"
  },
  {
    "topic": "中1・理科",
    "prompt": "質量60g、体積20cm³の均一な物体の密度は？",
    "answers": [
      "40g/cm³",
      "0.33g/cm³",
      "1200g/cm³",
      "3g/cm³"
    ],
    "correct": 3,
    "why": "密度は質量を体積で割って求めます。60g÷20cm³=3g/cm³です。"
  },
  {
    "topic": "中1・国語",
    "prompt": "学校文法で、単語「机」の品詞は？",
    "answers": [
      "形容詞",
      "名詞",
      "副詞",
      "動詞"
    ],
    "correct": 1,
    "why": "「机」は物の名前を表す名詞です。名詞は自立語で、活用しません。"
  }
];
const byId=id=>document.getElementById(id)
let index=0, answered=false
const next=byId('next'),choices=byId('answers'),statusText=byId('result')
function show(){
 const item=quiz[index]
 byId('counter').textContent='お試し　'+(index+1)+' / '+quiz.length
 byId('topic').textContent=item.topic
 byId('question').textContent=item.prompt
 choices.replaceChildren()
 statusText.textContent='答えをひとつ選んでみてください。'
 next.hidden=true
 answered=false
 item.answers.forEach((ans,idx)=>{
   const button=document.createElement('button'),letter=document.createElement('span')
   letter.textContent='ABCD'[idx]
   button.append(letter,ans)
   button.onclick=()=>{
    if(answered) return
    answered=true
    for (const opt of choices.children) opt.disabled=true
    const right=idx===item.correct
    if(!right) button.classList.add('wrong')
    choices.children[item.correct].classList.add('right')
    statusText.textContent=(right?'正解！ ':'正解は「'+item.answers[item.correct]+'」。')+item.why
    next.textContent=index===quiz.length-1?'もう一度試す ↻':'次の問題へ →'
    next.hidden=false
    next.focus({preventScroll:true})
    next.scrollIntoView({block:'nearest',inline:'nearest'})
   }
   choices.append(button)
 })
}
next.onclick=()=>{
 if(!answered)return
 index=(index+1)%quiz.length
 show()
 const question=byId('question')
 question.focus({preventScroll:true})
 question.scrollIntoView({block:'nearest',inline:'nearest'})
}
show()
