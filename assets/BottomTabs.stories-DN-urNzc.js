import{j as e,a0 as $,a1 as L,a2 as F,l as p,a3 as q,a4 as z,a5 as I,a6 as O,a7 as J,a8 as K}from"./iframe-DGVZiK8X.js";import{S as r,n as a,a as Q}from"./frame-Bggxf7F2.js";import{b as U,c as R,s as W,g as X}from"./goals-C0C_2iLN.js";import{s as o}from"./photos-D9Cuv1Qe.js";import"./preload-helper-PPVm8Dsz.js";import"./pocketAdapter-Bf22e_bm.js";import"./board-C4sXsR96.js";const ce={title:"Screens/Bottom Tabs",globals:{viewport:{value:"phone",isRotated:!1}},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"하단 탭 (2026-10-12 확정 시안 4차: 떠 있는 바 + 살구색 아이콘, 목표, 기록, 스티커, 설정. 2026-10-15: 글자 없이 아이콘 32, 기록 아이콘은 노트, 누른 채 끌면 민트 도트 칸이 따라오고 놓으면 바뀜). 판, 기록, 묶음 화면은 탭 위에 쌓여 탭 바가 없다. 광고는 목표 탭에서만 탭 바 바로 위(8pt 띄움). 앱 동작에 연결되지 않습니다."}}}},Y=[R("reading"),R("walk"),R("water")],Z=[R("stretch")];function d({trial:i=!1,initialTab:u="active",list:t=Y,done:l=Z}){const[n,m]=p.useState(u);return e.jsx(q,{tab:n,onTab:m,active:t,completed:l,onOpen:a,onAdd:a,notice:i&&n==="active"?e.jsx(z,{days:7,onChoose:a,onClose:a}):void 0})}const v=[{key:"2026-10-12",label:"10월 12일 월요일",date:"10월 12일",weekday:"월요일",entries:[{id:"s1",goalName:"책 읽기",sticker:"basic.clover",memo:"데미안 3장까지. 싱클레어가 처음으로 자기 길을 생각하는 장면이 좋았다.",photo:o.shelf},{id:"s2",goalName:"매일 저녁 동네 한 바퀴 걷기",sticker:"basic.moon",memo:"노을이 예뻐서 한 바퀴 더 돌았다.",photo:o.sunset}]},{key:"2026-10-11",label:"10월 11일 일요일",date:"10월 11일",weekday:"일요일",entries:[{id:"s3",goalName:"물 여덟 잔 마시기",sticker:"basic.flower",memo:"오후에 몰아서 마셨다."}]},{key:"2026-10-10",label:"10월 10일 토요일",date:"10월 10일",weekday:"토요일",entries:[{id:"s5",goalName:"매일 저녁 동네 한 바퀴 걷기",sticker:"basic.moon",photo:o.tree},{id:"s6",goalName:"물 여덟 잔 마시기",sticker:"basic.flower",memo:"물 대신 보리차도 한 잔.",photo:o.tea}]},{key:"2026-10-09",label:"10월 9일 금요일",date:"10월 9일",weekday:"금요일",entries:[{id:"s4",goalName:"책 읽기",sticker:"basic.clover",memo:"카페 창가 자리에서 한 시간."}]},{key:"2026-10-03",label:"10월 3일 토요일",date:"10월 3일",weekday:"토요일",entries:[{id:"s7",goalName:"매일 저녁 동네 한 바퀴 걷기",sticker:"basic.moon",photo:o.clouds}]}],P=[{key:"2026-12-02",label:"12월 2일 화요일",date:"12월 2일",weekday:"화요일",entries:[{id:"f1",goalName:"매일 저녁 동네 한 바퀴 걷기",sticker:"basic.flower",who:"지우",memo:"퇴근길에 한 정거장 먼저 내려서 걸었다. 노을이 예뻤다.",photo:o.sunset},{id:"m1",goalName:"매일 저녁 동네 한 바퀴 걷기",sticker:"basic.moon",memo:"점심 먹고 회사 한 바퀴."},{id:"f2",goalName:"아침마다 스트레칭하고 물 한 잔 마시기",sticker:"basic.star",who:"민서연",memo:"비 와서 지하상가로 걸음."}]},{key:"2026-12-01",label:"12월 1일 월요일",date:"12월 1일",weekday:"월요일",entries:[{id:"f3",goalName:"매일 저녁 동네 한 바퀴 걷기",sticker:"basic.cat",who:"하늘",photo:o.clouds},{id:"m2",goalName:"책 읽기",sticker:"basic.clover",memo:"카페 창가 자리에서 한 시간.",photo:o.shelf}]}],V=[{id:"reading",name:"책 읽기",sticker:"basic.clover"},{id:"walk",name:"매일 저녁 동네 한 바퀴 걷기",sticker:"basic.moon"},{id:"water",name:"물 여덟 잔 마시기",sticker:"basic.flower"}];function N({initialGoal:i=null,initialView:u="timeline"}){const[t,l]=p.useState(i),[n,m]=p.useState(u),s=t?v.map(c=>({...c,entries:c.entries.filter(H=>V.find(M=>M.id===t)?.name===H.goalName)})).filter(c=>c.entries.length):v;return e.jsx(F,{days:s,goals:V,goal:t,onGoal:l,onOpen:a,view:n,onView:m})}function _({featured:i}={}){const[u,t]=p.useState(!1),[l,n]=p.useState([]),m=I.map(s=>s.free?O(s.id,"free"):s.id==="objects_normal"?O(s.id,"trial","2일 남음"):{...O(s.id,"locked"),price:"2,200원"});return e.jsx(J,{packs:m,mine:u,onChangeMine:t,openPacks:l,onToggle:s=>n(c=>K(c,s)),reward:{days:5,goal:7},onOpenPack:a,featured:i,newest:"life_normal"})}const C={name:"1 목표 탭",render:()=>e.jsx(r,{tab:"index",ad:!0,children:e.jsx(d,{})})},g={name:"1 목표 탭, 체험 열림 카드",render:()=>e.jsx(r,{tab:"index",ad:!0,children:e.jsx(d,{trial:!0})})},b={name:"1 목표 탭, 완성한 판",render:()=>e.jsx(r,{tab:"index",ad:!0,children:e.jsx(d,{initialTab:"completed"})})},S={name:"1 목표 탭, 완성한 판 없음",render:()=>e.jsx(r,{tab:"index",ad:!0,children:e.jsx(d,{initialTab:"completed",done:[]})})},D={name:"1 목표 탭, 목표 없음",render:()=>e.jsx(r,{tab:"index",ad:!0,children:e.jsx(d,{list:[],done:[]})})},k={name:"1 목표 탭, 광고 제거를 산 뒤",render:()=>e.jsx(r,{tab:"index",children:e.jsx(d,{})})},A={name:"2 기록 탭",render:()=>e.jsx(r,{tab:"records",children:e.jsx(N,{})})},B={name:"2 기록 탭, 목표 고름",render:()=>e.jsx(r,{tab:"records",children:e.jsx(N,{initialGoal:"reading"})})},x={name:"2 기록 탭, 사진으로 보기",render:()=>e.jsx(r,{tab:"records",children:e.jsx(N,{initialView:"feed"})})},E={name:"2 기록 탭, 사진으로 보기, 목표 고름",render:()=>e.jsx(r,{tab:"records",children:e.jsx(N,{initialView:"feed",initialGoal:"walk"})})},h={name:"2 기록 탭, 함께 목표 친구 기록 (1.4.0)",render:()=>e.jsx(r,{tab:"records",children:e.jsx(F,{days:P,goals:[],goal:null,onGoal:a,onOpen:a,view:"timeline",onView:a})})},T={name:"2 기록 탭, 함께 목표 친구 기록, 사진으로 보기 (1.4.0)",render:()=>e.jsx(r,{tab:"records",children:e.jsx(F,{days:P,goals:[],goal:null,onGoal:a,onOpen:a,view:"feed",onView:a})})},j={name:"2 기록 탭, 비었을 때",render:()=>e.jsx(r,{tab:"records",children:e.jsx(F,{days:[],goals:[],goal:null,onGoal:a,onOpen:a})})},f={name:"3 스티커 탭: 새 묶음(생활)이 맨 위",render:()=>e.jsx(r,{tab:"stickers",children:e.jsx(_,{})})},w={name:"3 스티커 탭: 12월에는 크리스마스 묶음이 맨 위, 그다음 새 묶음",render:()=>e.jsx(r,{tab:"stickers",children:e.jsx(_,{featured:"christmas_normal"})})},y={name:"4 설정 탭",render:()=>e.jsx(r,{tab:"settings",children:e.jsx(Q,{status:{state:"local"}})})},G={name:"5 판 완성 뒤, 다음 판 권하기",render:()=>e.jsx(r,{children:e.jsx($,{...U(X.stretch,W.stretch),onBack:a,onSettings:a,notice:e.jsx(L,{onStickers:a,onHome:a,onClose:a})})})},de=["GoalsTab","GoalsTabTrial","GoalsTabCompleted","GoalsTabNoneCompleted","GoalsTabEmpty","GoalsTabAdFree","RecordsTab","RecordsTabFiltered","RecordsTabFeed","RecordsTabFeedFiltered","RecordsTabShared","RecordsTabSharedFeed","RecordsTabEmpty","StickersTab","StickersTabDecember","SettingsTab","CompletionNudgeOnBoard"];C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '1 목표 탭',
  render: () => <Stage tab="index" ad><Goals /></Stage>
}`,...C.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '1 목표 탭, 체험 열림 카드',
  render: () => <Stage tab="index" ad><Goals trial /></Stage>
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: '1 목표 탭, 완성한 판',
  render: () => <Stage tab="index" ad><Goals initialTab="completed" /></Stage>
}`,...b.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: '1 목표 탭, 완성한 판 없음',
  render: () => <Stage tab="index" ad><Goals initialTab="completed" done={[]} /></Stage>
}`,...S.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: '1 목표 탭, 목표 없음',
  render: () => <Stage tab="index" ad><Goals list={[]} done={[]} /></Stage>
}`,...D.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '1 목표 탭, 광고 제거를 산 뒤',
  render: () => <Stage tab="index"><Goals /></Stage>
}`,...k.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '2 기록 탭',
  render: () => <Stage tab="records"><Records /></Stage>
}`,...A.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: '2 기록 탭, 목표 고름',
  render: () => <Stage tab="records"><Records initialGoal="reading" /></Stage>
}`,...B.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: '2 기록 탭, 사진으로 보기',
  render: () => <Stage tab="records"><Records initialView="feed" /></Stage>
}`,...x.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: '2 기록 탭, 사진으로 보기, 목표 고름',
  render: () => <Stage tab="records"><Records initialView="feed" initialGoal="walk" /></Stage>
}`,...E.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '2 기록 탭, 함께 목표 친구 기록 (1.4.0)',
  render: () => <Stage tab="records"><RecordTimelineScreen days={sharedDays} goals={[]} goal={null} onGoal={noop} onOpen={noop} view="timeline" onView={noop} /></Stage>
}`,...h.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '2 기록 탭, 함께 목표 친구 기록, 사진으로 보기 (1.4.0)',
  render: () => <Stage tab="records"><RecordTimelineScreen days={sharedDays} goals={[]} goal={null} onGoal={noop} onOpen={noop} view="feed" onView={noop} /></Stage>
}`,...T.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '2 기록 탭, 비었을 때',
  render: () => <Stage tab="records"><RecordTimelineScreen days={[]} goals={[]} goal={null} onGoal={noop} onOpen={noop} /></Stage>
}`,...j.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: '3 스티커 탭: 새 묶음(생활)이 맨 위',
  render: () => <Stage tab="stickers"><Stickers /></Stage>
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '3 스티커 탭: 12월에는 크리스마스 묶음이 맨 위, 그다음 새 묶음',
  render: () => <Stage tab="stickers"><Stickers featured="christmas_normal" /></Stage>
}`,...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: '4 설정 탭',
  render: () => <Stage tab="settings"><Settings status={{
      state: 'local'
    }} /></Stage>
}`,...y.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: '5 판 완성 뒤, 다음 판 권하기',
  render: () => <Stage>
  <BoardDetailScreen {...boardOf(fixtures.stretch, stickersOf.stretch)} onBack={noop} onSettings={noop} notice={<CompletionNudge onStickers={noop} onHome={noop} onClose={noop} />} />
</Stage>
}`,...G.parameters?.docs?.source}}};export{G as CompletionNudgeOnBoard,C as GoalsTab,k as GoalsTabAdFree,b as GoalsTabCompleted,D as GoalsTabEmpty,S as GoalsTabNoneCompleted,g as GoalsTabTrial,A as RecordsTab,j as RecordsTabEmpty,x as RecordsTabFeed,E as RecordsTabFeedFiltered,B as RecordsTabFiltered,h as RecordsTabShared,T as RecordsTabSharedFeed,y as SettingsTab,f as StickersTab,w as StickersTabDecember,de as __namedExportsOrder,ce as default};
