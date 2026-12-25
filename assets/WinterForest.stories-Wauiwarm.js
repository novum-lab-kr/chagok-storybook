import{j as e,V as B,K as re,l,P as pe,L as Be,t as Se}from"./iframe-DGVZiK8X.js";import{W as oe}from"./WinterTree-7c8UKckm.js";import{W as De}from"./WinterForestScene-CVpH9Dcw.js";import{W as ue,a as ge}from"./WinterTutorial-DtHV8QzO.js";import"./preload-helper-PPVm8Dsz.js";const Te={title:"Components/Winter forest",parameters:{docs:{description:{component:"겨울 숲(1.3.0부터 기본 테마)의 트리 한 그루, 300 × 366pt. 목표 하나가 트리 한 그루이고 붙인 스티커가 장식으로 걸린다. 그림은 시안 「겨울 숲 기획」 20판 그대로이고 원본은 docs/design/winter/winter-art.json (PRD 4.16)."}}}},C={globals:{viewport:{value:"phoneWide",isRotated:!1}},parameters:{edgeToEdge:!0}},te=["gift","bell","reindeer","cane","hat","stocking","ginger","wreath","mitten","tree"].map(r=>`christmas_normal.${r}`),S=(r,n=[])=>Array.from({length:r},(a,u)=>({slot:u,key:`s${u}`,sticker:te[u],tag:n[u]})),Y=r=>Array.from({length:10-r},(n,a)=>r+a),ce={backgroundColor:"#F2F8F8",padding:24,alignSelf:"flex-start"},m=r=>{const{count:n=0,...a}=r;return e.jsx(B,{style:ce,children:e.jsx(oe,{name:"아침 일기",detail:"front",lit:0,done:!1,ornaments:S(n),emptySlots:Y(n),onPressTree:()=>{},onPressOrnament:()=>{},onLongPressOrnament:()=>{},onPressSign:()=>{},onPressGear:()=>{},...a})})},A={name:"트리: 아직 하나도 안 붙임 (0/20)",render:()=>m({})},h={name:"트리: 절반 (10/20, 전구 21개)",render:()=>m({lit:21,count:0})},y={name:"트리: 하나 남음 (19/20)",render:()=>m({lit:39,count:9})},E={name:"트리: 완성 (뱃지)",render:()=>m({lit:41,count:10,done:!0})},f={name:"트리: 메모나 사진이 있는 장식 (기록 표시)",render:()=>m({lit:9,ornaments:S(4).map(r=>r.slot%2?{...r,recorded:!0}:r),emptySlots:Y(4)})},x={name:"트리: 달력판 (날짜 꼬리표)",render:()=>m({lit:5,ornaments:S(4,["12/01","12/02","12/04","12/14"]),emptySlots:Y(4)})},j={name:"트리: 옆 트리 (줄인 팻말)",render:()=>m({name:"매일 저녁 동네 한 바퀴 걷기",detail:"side",lit:19,count:4,onPressSign:void 0,onPressGear:void 0})},T={name:"트리: 먼 트리 (나무와 별만)",render:()=>m({detail:"bare"})},F={name:"트리: 긴 이름",render:()=>m({name:"매일 저녁 동네 한 바퀴 걷기",lit:30,count:2})},P={name:"트리: 가장 긴 이름 (20자, 앞 팻말은 두 줄로 나눈다)",render:()=>e.jsx(B,{style:{...ce,paddingHorizontal:64},children:e.jsx(oe,{name:"가나다라마바사아자차카타파하가나다라마바",detail:"front",lit:12,done:!0,ornaments:S(3),emptySlots:Y(3)})})},ne=[["아침 일기",20,19],["매일 저녁 동네 한 바퀴 걷기",30,22],["물 여덟 잔 마시기",100,17],["영양제 챙겨 먹기",30,4],["책 읽기",30,12],["영어 단어 열 개",50,10],["방 정리",30,8],["가계부 쓰기",30,27],["일찍 자기",30,2],["산책",20,10],["스트레칭",30,14],["물 주기",20,6],["기타 연습",50,21],["도시락 싸기",30,9],["감사 일기",100,33],["계단 오르기",30,18],["명상",20,3],["영어 듣기",50,40],["비타민",30,11],["일기 쓰기",30,25]],Ae=(r,n)=>r>=n?41:r<=0?0:Math.max(1,Math.min(40,Math.round(41*r/n))),me=([r,n,a],u)=>{const d=a>=n,t=d?Math.ceil(n/10)-1:Math.floor(a/10),c=a-t*10,o=Math.min(10,n-t*10);return{id:`g${u}`,name:r,lit:Ae(a,n),done:d,ornaments:S(c),emptySlots:Array.from({length:o-c},(i,p)=>c+p),accessibilityLabel:`${r}, ${n}칸 가운데 ${a}개`}};function Z({count:r,first:n=ne}){const[a,u]=l.useState(0),[d,t]=l.useState("위아래로 밀거나 다른 트리를 눌러 보세요"),c=l.useMemo(()=>n.slice(0,r).map(me),[r,n]);return e.jsxs(B,{style:{gap:12,alignSelf:"flex-start"},children:[e.jsx(De,{trees:c,front:a,onFrontChange:o=>{u(o),t(`${c[o].name} 앞에 섰어요`)},onPressTree:o=>t(`트리 누름: ${o}`),onPressOrnament:(o,i)=>t(`스티커 누름: ${o} ${i}`),onLongPressOrnament:(o,i)=>t(`스티커 꾹 누름: ${o} ${i}`),onPressSign:o=>t(`팻말 이름 누름: ${o}`),onPressGear:o=>t(`톱니바퀴 누름: ${o}`)}),e.jsx(pe,{variant:"caption",children:d})]})}const w={name:"숲: 목표 하나",render:()=>e.jsx(Z,{count:1})},v={name:"숲: 목표 다섯",render:()=>e.jsx(Z,{count:5})},k={name:"숲: 목표 스무 개 (여섯째 뒤는 나무와 별만)",render:()=>e.jsx(Z,{count:20})},b={name:"숲: 앞 트리가 완성",render:()=>e.jsx(Z,{count:5,first:[["아침 일기",20,20],...ne.slice(1)]})},he=[];function s({count:r=5,pickerOpen:n=!1,completed:a=!1,language:u="ko",small:d=!1,toast:t,empty:c=!1,startFront:o=0}){Be(u);const i={ko:ne,en:[["Morning journal",20,19],["Walk around the block every evening",30,22],["Eight glasses of water",100,17],["Take vitamins",30,4],["Read a book",30,12]],ja:[["朝の日記",20,19],["毎晩ご近所をひとまわり歩く",30,22],["水を八杯飲む",100,17],["サプリを飲む",30,4],["本を読む",30,12]]},p=c?he:a?i[u].slice(0,2).map(([ee,se])=>[ee,se,se]):i[u].slice(0,r),de=l.useMemo(()=>p.map(me),[p]),[Ce,ie]=l.useState(o),[ae,D]=l.useState(n),[le,g]=l.useState(t);return e.jsx(re.Provider,{value:{top:d?20:62,bottom:0,left:0,right:0},children:e.jsx(B,{style:{width:d?375:402,height:d?510:697},children:e.jsx(ge,{tab:a?"completed":"active",onTab:()=>{},counts:{active:a?3:p.length,completed:c?0:a?p.length:1},trees:de,front:Ce,onFrontChange:ee=>{ie(ee),g(void 0)},toast:ae?null:le,picker:ae?te:null,onPick:()=>{D(!1),g(void 0)},onMore:()=>D(!1),onClosePicker:()=>D(!1),onPressTree:()=>{D(!0),g(void 0)},onPressOrnament:()=>{},onLongPressOrnament:()=>g(Se("winter.removed")),onOpen:()=>{},onGoalSettings:()=>{},onAdd:()=>{}})})})}const O={...C,name:"화면: 내 목표",render:()=>e.jsx(s,{})},L={...C,name:"화면: 스티커 고르는 창",render:()=>e.jsx(s,{pickerOpen:!0})},$={...C,name:"화면: 완성한 판 탭",render:()=>e.jsx(s,{completed:!0})},W={name:"화면: 알림",render:()=>e.jsx(s,{toast:"오늘은 이미 붙였어요"})},M={...C,name:"화면: 작은 화면 (이정표)",render:()=>e.jsx(s,{small:!0})},N={name:"화면: 작은 화면, 고르는 창",render:()=>e.jsx(s,{small:!0,pickerOpen:!0})},G={name:"화면: 작은 화면, 알림",render:()=>e.jsx(s,{small:!0,toast:"오늘은 이미 붙였어요"})},V={name:"화면: 긴 이름이 앞 트리",render:()=>e.jsx(s,{count:2,startFront:1})},_={name:"화면: 작은 화면, 긴 이름이 앞 트리",render:()=>e.jsx(s,{small:!0,count:2,startFront:1})},R={...C,name:"화면: 목표가 없을 때",render:()=>e.jsx(s,{empty:!0})},I={...C,name:"화면: 완성한 판이 없을 때",render:()=>e.jsx(s,{empty:!0,completed:!0})},H={name:"화면: 작은 화면, 목표가 없을 때",render:()=>e.jsx(s,{empty:!0,small:!0})},J={name:"화면: 작은 화면, 완성한 판이 없을 때",render:()=>e.jsx(s,{empty:!0,completed:!0,small:!0})},z={name:"화면: 완성한 판이 없을 때, 영어",render:()=>e.jsx(s,{empty:!0,completed:!0,small:!0,language:"en"})},K={name:"화면: 완성한 판이 없을 때, 일본어",render:()=>e.jsx(s,{empty:!0,completed:!0,small:!0,language:"ja"})},q={name:"화면: 영어",render:()=>e.jsx(s,{language:"en"})},Q={name:"화면: 일본어",render:()=>e.jsx(s,{language:"ja"})},U={...C,name:"튜토리얼 5단계",render:()=>e.jsx(re.Provider,{value:{top:62,bottom:34,left:0,right:0},children:e.jsx(B,{style:{width:402,height:874,backgroundColor:"#AFE1CB"},children:e.jsx(ue,{autoFocus:!1,onFinish:()=>{}})})})},X={...C,name:"튜토리얼: 작은 화면",render:()=>e.jsx(re.Provider,{value:{top:20,bottom:0,left:0,right:0},children:e.jsx(B,{style:{width:375,height:667,backgroundColor:"#AFE1CB"},children:e.jsx(ue,{autoFocus:!1,onFinish:()=>{}})})})},Fe=["TreeEmpty","TreeHalf","TreeAlmost","TreeDone","TreeRecorded","TreeCalendar","TreeSide","TreeBare","TreeLongName","TreeMaxName","SceneOne","SceneFive","SceneTwenty","SceneDoneFront","ScreenActive","ScreenPickerOpen","ScreenCompletedTab","ScreenToast","ScreenSmall","ScreenSmallPicker","ScreenSmallToast","ScreenLongName","ScreenLongNameSmall","ScreenEmpty","ScreenEmptyCompleted","ScreenEmptySmall","ScreenEmptyCompletedSmall","ScreenEmptyCompletedEnglish","ScreenEmptyCompletedJapanese","ScreenEnglish","ScreenJapanese","Tutorial","TutorialSmall"];A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '트리: 아직 하나도 안 붙임 (0/20)',
  render: () => tree({})
}`,...A.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '트리: 절반 (10/20, 전구 21개)',
  render: () => tree({
    lit: 21,
    count: 0
  })
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: '트리: 하나 남음 (19/20)',
  render: () => tree({
    lit: 39,
    count: 9
  })
}`,...y.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: '트리: 완성 (뱃지)',
  render: () => tree({
    lit: 41,
    count: 10,
    done: true
  })
}`,...E.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: '트리: 메모나 사진이 있는 장식 (기록 표시)',
  render: () => tree({
    lit: 9,
    ornaments: hung(4).map(o => o.slot % 2 ? {
      ...o,
      recorded: true
    } : o),
    emptySlots: empty(4)
  })
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: '트리: 달력판 (날짜 꼬리표)',
  render: () => tree({
    lit: 5,
    ornaments: hung(4, ['12/01', '12/02', '12/04', '12/14']),
    emptySlots: empty(4)
  })
}`,...x.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '트리: 옆 트리 (줄인 팻말)',
  render: () => tree({
    name: '매일 저녁 동네 한 바퀴 걷기',
    detail: 'side',
    lit: 19,
    count: 4,
    onPressSign: undefined,
    onPressGear: undefined
  })
}`,...j.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '트리: 먼 트리 (나무와 별만)',
  render: () => tree({
    detail: 'bare'
  })
}`,...T.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: '트리: 긴 이름',
  render: () => tree({
    name: '매일 저녁 동네 한 바퀴 걷기',
    lit: 30,
    count: 2
  })
}`,...F.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: '트리: 가장 긴 이름 (20자, 앞 팻말은 두 줄로 나눈다)',
  render: () => <View style={{
    ...snow,
    paddingHorizontal: 64
  }}><WinterTree name="가나다라마바사아자차카타파하가나다라마바" detail="front" lit={12} done ornaments={hung(3)} emptySlots={empty(3)} /></View>
}`,...P.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '숲: 목표 하나',
  render: () => <SceneDemo count={1} />
}`,...w.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: '숲: 목표 다섯',
  render: () => <SceneDemo count={5} />
}`,...v.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '숲: 목표 스무 개 (여섯째 뒤는 나무와 별만)',
  render: () => <SceneDemo count={20} />
}`,...k.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: '숲: 앞 트리가 완성',
  render: () => <SceneDemo count={5} first={[['아침 일기', 20, 20], ...sceneGoals.slice(1)]} />
}`,...b.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 내 목표',
  render: () => <ScreenDemo />
}`,...O.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 스티커 고르는 창',
  render: () => <ScreenDemo pickerOpen />
}`,...L.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 완성한 판 탭',
  render: () => <ScreenDemo completed />
}`,...$.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: '화면: 알림',
  render: () => <ScreenDemo toast="오늘은 이미 붙였어요" />
}`,...W.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 작은 화면 (이정표)',
  render: () => <ScreenDemo small />
}`,...M.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: '화면: 작은 화면, 고르는 창',
  render: () => <ScreenDemo small pickerOpen />
}`,...N.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: '화면: 작은 화면, 알림',
  render: () => <ScreenDemo small toast="오늘은 이미 붙였어요" />
}`,...G.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: '화면: 긴 이름이 앞 트리',
  render: () => <ScreenDemo count={2} startFront={1} />
}`,...V.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: '화면: 작은 화면, 긴 이름이 앞 트리',
  render: () => <ScreenDemo small count={2} startFront={1} />
}`,..._.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 목표가 없을 때',
  render: () => <ScreenDemo empty />
}`,...R.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 완성한 판이 없을 때',
  render: () => <ScreenDemo empty completed />
}`,...I.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: '화면: 작은 화면, 목표가 없을 때',
  render: () => <ScreenDemo empty small />
}`,...H.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: '화면: 작은 화면, 완성한 판이 없을 때',
  render: () => <ScreenDemo empty completed small />
}`,...J.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: '화면: 완성한 판이 없을 때, 영어',
  render: () => <ScreenDemo empty completed small language="en" />
}`,...z.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: '화면: 완성한 판이 없을 때, 일본어',
  render: () => <ScreenDemo empty completed small language="ja" />
}`,...K.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: '화면: 영어',
  render: () => <ScreenDemo language="en" />
}`,...q.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: '화면: 일본어',
  render: () => <ScreenDemo language="ja" />
}`,...Q.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '튜토리얼 5단계',
  render: () => <SafeAreaInsetsContext.Provider value={{
    top: 62,
    bottom: 34,
    left: 0,
    right: 0
  }}><View style={{
      width: 402,
      height: 874,
      backgroundColor: '#AFE1CB'
    }}><WinterTutorial autoFocus={false} onFinish={() => {}} /></View></SafeAreaInsetsContext.Provider>
}`,...U.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '튜토리얼: 작은 화면',
  render: () => <SafeAreaInsetsContext.Provider value={{
    top: 20,
    bottom: 0,
    left: 0,
    right: 0
  }}><View style={{
      width: 375,
      height: 667,
      backgroundColor: '#AFE1CB'
    }}><WinterTutorial autoFocus={false} onFinish={() => {}} /></View></SafeAreaInsetsContext.Provider>
}`,...X.parameters?.docs?.source}}};export{b as SceneDoneFront,v as SceneFive,w as SceneOne,k as SceneTwenty,O as ScreenActive,$ as ScreenCompletedTab,R as ScreenEmpty,I as ScreenEmptyCompleted,z as ScreenEmptyCompletedEnglish,K as ScreenEmptyCompletedJapanese,J as ScreenEmptyCompletedSmall,H as ScreenEmptySmall,q as ScreenEnglish,Q as ScreenJapanese,V as ScreenLongName,_ as ScreenLongNameSmall,L as ScreenPickerOpen,M as ScreenSmall,N as ScreenSmallPicker,G as ScreenSmallToast,W as ScreenToast,y as TreeAlmost,T as TreeBare,x as TreeCalendar,E as TreeDone,A as TreeEmpty,h as TreeHalf,F as TreeLongName,P as TreeMaxName,f as TreeRecorded,j as TreeSide,U as Tutorial,X as TutorialSmall,Fe as __namedExportsOrder,Te as default};
