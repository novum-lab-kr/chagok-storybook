import{j as e,t as K,l as t,af as re,al as ne,ah as te,ag as oe,aj as se,am as ue,an as ie,ao as me}from"./iframe-CNdEAGd2.js";import{a as ce,b as I,M as z,m as le,G as P,c as Ce,p as q,g as V,S as H,f as de,h as Q}from"./board-BuxgwHw4.js";import{S as C,n as a}from"./frame-CnY24fp-.js";import"./preload-helper-PPVm8Dsz.js";const Ae={title:"Rules/입력 검사",globals:{viewport:{value:"phone",isRotated:!1}},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"목표 이름 20자, 메모 500자, 칸 수 검사 문구 (2026-10-08). 함께 목표는 내 이름 10자와 적립판 1000칸까지이고, 금칙어와 이미 쓰는 스티커는 서버가 알려 줍니다. 입력칸에 직접 써 보면 문구가 바뀝니다."}}}},W="매일 아침 일어나서 물 한 잔 마시기",pe="오늘은 아침 일찍 일어나서 공원을 한 바퀴 천천히 걸었다. 바람이 시원해서 기분이 좋았다. ".repeat(20).slice(0,z),c={id:"reading",name:"책 읽기",kind:"tally",total:15,sticker:"basic.clover",filled:[1,2,3,4,5,6],calendarRecords:{}};function g({initialName:n,initialCount:o="15"}){const[r,i]=t.useState(n),[u,s]=t.useState(o),[m,d]=t.useState(n!==""),l=/^\d+$/.test(u)&&Number(u)>0;return e.jsx(C,{children:e.jsx(oe,{name:r,onChangeName:p=>{i(p),p!==""&&d(!0)},nameMaxLength:P,nameError:Ce(r,m),onNameBlur:()=>d(!0),kind:"tally",onChangeKind:a,count:u,onChangeCount:s,sticker:c.sticker,onChooseSticker:a,endMode:"none",onChangeEndMode:a,onChangeEndDate:a,today:"2026-10-08",todayLabel:"10월 8일",error:!l&&r.trim().length>0?K("validation.slotCountRequired"):void 0,submitDisabled:!l||r.trim().length===0,onSubmit:a,onBack:a})})}function S({initialName:n=c.name,initialSlots:o=String(c.total)}){const[r,i]=t.useState(n),[u,s]=t.useState(o),m=q(u,c.total);return e.jsx(C,{children:e.jsx(se,{name:r,onChangeName:i,nameMaxLength:P,nameError:V(r),sticker:c.sticker,onChooseSticker:a,slots:{current:c.total,value:u,onChange:s,error:m.ok?void 0:m.reason},saveDisabled:r.trim().length===0||!m.ok,onSave:a,onDelete:a,onBack:a})})}const B={name:"목표 이름, 새 목표, 쓰는 중",render:()=>e.jsx(g,{initialName:"책 읽기"})},A={name:"목표 이름, 새 목표, 20자",render:()=>e.jsx(g,{initialName:W})},h={name:"목표 이름, 새 목표, 비움",render:()=>e.jsx(g,{initialName:"   "})},x={name:"목표 이름, 목표 설정, 20자",render:()=>e.jsx(S,{initialName:W})},D={name:"목표 이름, 목표 설정, 비움",render:()=>e.jsx(S,{initialName:""})};function U({initialMemo:n}){const[o,r]=t.useState(n);return e.jsx(C,{children:e.jsx(te,{goal:c,sticker:c.sticker,date:"2026년 10월 8일",initialMemo:n,onMemoChange:r,memoMaxLength:z,memoError:le(o),photoActionsInFrame:!0,onChoosePhoto:a,onTakePhoto:a,onRemovePhoto:a,onBack:a,onSave:a,onRemoveSticker:a})})}const M={name:"메모, 쓰는 중",render:()=>e.jsx(U,{initialMemo:"열 페이지만 읽으려다가 한 챕터를 다 읽었다."})},k={name:"메모, 500자",render:()=>e.jsx(U,{initialMemo:pe})},j={name:"칸 수, 새 목표, 비움",render:()=>e.jsx(g,{initialName:"책 읽기",initialCount:""})},b={name:"칸 수, 새 목표, 0",render:()=>e.jsx(g,{initialName:"책 읽기",initialCount:"0"})},y={name:"칸 수, 목표 설정, 비움",render:()=>e.jsx(S,{initialSlots:""})},T={name:"칸 수, 목표 설정, 숫자 아님",render:()=>e.jsx(S,{initialSlots:"1.5"})},w={name:"칸 수, 목표 설정, 0",render:()=>e.jsx(S,{initialSlots:"0"})},F={name:"칸 수, 목표 설정, 지금보다 적음",render:()=>e.jsx(S,{initialSlots:"10"})};function Y({initialAdd:n}){const[o,r]=t.useState(n);return e.jsx(C,{children:e.jsx(re,{name:c.name,total:c.total,add:o,onChangeAdd:r,onSubmit:a,onBack:a})})}const v={name:"칸 수, 칸 늘리기, 쓰는 중",render:()=>e.jsx(Y,{initialAdd:"15"})},f={name:"칸 수, 칸 늘리기, 비움",render:()=>e.jsx(Y,{initialAdd:""})};function N({initialName:n,touched:o=!1,serverError:r,sticker:i="basic.music",stickerError:u}){const[s,m]=t.useState(n),[d,l]=t.useState(o),p=s===n&&r?r:ce(s,d);return e.jsx(C,{children:e.jsx(ne,{goalName:"11월 만 보 걷기",kind:"tally",total:30,ownerName:"나래",members:[],myName:s,onChangeMyName:E=>{m(E),l(!0)},myNameMaxLength:I,myNameError:p,sticker:i,onChooseSticker:a,stickerError:u,onJoin:a,joinDisabled:s.trim()==="",onBack:a})})}function ee({initialName:n,initialCount:o="30"}){const[r,i]=t.useState("each"),[u,s]=t.useState(n),[m,d]=t.useState("tally"),[l,p]=t.useState(o),[E,ae]=t.useState("나래"),$=q(l,1,H);return e.jsx(C,{children:e.jsx(ue,{mode:r,onChangeMode:i,name:u,onChangeName:s,nameMaxLength:P,nameError:V(u),kind:m,onChangeKind:d,count:l,onChangeCount:p,myName:E,onChangeMyName:ae,myNameMaxLength:I,myNameError:Q(E),sticker:"basic.flame",onChooseSticker:a,maxFriends:de-1,countMax:H,countError:m==="tally"&&!$.ok?$.reason:void 0,onSubmit:a,onBack:a})})}function Se({initialSlots:n}){const[o,r]=t.useState("11월 만 보 걷기"),[i,u]=t.useState(n),s=q(i,30,H);return e.jsx(C,{auto:!0,children:e.jsx(ie,{role:"owner",mode:"each",goalName:o,onChangeGoalName:r,goalNameMaxLength:P,goalNameError:V(o),slots:{current:30,value:i,onChange:u,error:s.ok?void 0:s.reason},ownerName:"나래",boardLabel:K("board.tallyWithSlots",30),myName:"나래",onChangeMyName:a,myNameMaxLength:I,myNameError:Q("나래"),sticker:"basic.flame",onChooseSticker:a,members:e.jsx(me,{members:[{id:"me",name:"나래",sticker:"basic.flame",me:!0,owner:!0}],max:6}),onSave:a,saveDisabled:!s.ok,onReport:a,onBlock:a,onLeave:a,onDelete:a,onBack:a})})}const G={name:"내 이름, 함께하기, 쓰는 중",render:()=>e.jsx(N,{initialName:"소라"})},_={name:"내 이름, 함께하기, 10자",render:()=>e.jsx(N,{initialName:"산책하는 나래 언니"})},R={name:"내 이름, 함께하기, 비움",render:()=>e.jsx(N,{initialName:"",touched:!0})},L={name:"내 이름, 함께하기, 금칙어 (서버)",render:()=>e.jsx(N,{initialName:"바보",serverError:K("validation.nameNotAllowed")})},J={name:"내 스티커, 함께하기, 이미 쓰는 스티커 (서버)",render:()=>e.jsx(N,{initialName:"소라",sticker:"basic.flower",stickerError:K("validation.stickerTaken")})},O={name:"목표 이름, 친구와 함께, 20자",render:()=>e.jsx(ee,{initialName:W})},X={name:"칸 수, 친구와 함께, 1000칸 넘음",render:()=>e.jsx(ee,{initialName:"11월 만 보 걷기",initialCount:"1001"})},Z={name:"칸 수, 함께 목표 설정, 1000칸 넘음",render:()=>e.jsx(Se,{initialSlots:"1001"})},he=["NameNewTyping","NameNewFull","NameNewBlank","NameSettingsFull","NameSettingsBlank","MemoTyping","MemoFull","SlotsNewEmpty","SlotsNewZero","SlotsSettingsEmpty","SlotsSettingsNotNumber","SlotsSettingsZero","SlotsSettingsFewer","ExtendTyping","ExtendEmpty","MemberNameTyping","MemberNameFull","MemberNameBlank","MemberNameBanned","StickerTaken","NameTogetherFull","SlotsTogetherMax","SlotsTogetherSettingsMax"];B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: '목표 이름, 새 목표, 쓰는 중',
  render: () => <NewGoal initialName="책 읽기" />
}`,...B.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '목표 이름, 새 목표, 20자',
  render: () => <NewGoal initialName={NAME_20} />
}`,...A.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '목표 이름, 새 목표, 비움',
  render: () => <NewGoal initialName="   " />
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: '목표 이름, 목표 설정, 20자',
  render: () => <GoalSettings initialName={NAME_20} />
}`,...x.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: '목표 이름, 목표 설정, 비움',
  render: () => <GoalSettings initialName="" />
}`,...D.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '메모, 쓰는 중',
  render: () => <Record initialMemo="열 페이지만 읽으려다가 한 챕터를 다 읽었다." />
}`,...M.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '메모, 500자',
  render: () => <Record initialMemo={MEMO_500} />
}`,...k.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '칸 수, 새 목표, 비움',
  render: () => <NewGoal initialName="책 읽기" initialCount="" />
}`,...j.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: '칸 수, 새 목표, 0',
  render: () => <NewGoal initialName="책 읽기" initialCount="0" />
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: '칸 수, 목표 설정, 비움',
  render: () => <GoalSettings initialSlots="" />
}`,...y.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '칸 수, 목표 설정, 숫자 아님',
  render: () => <GoalSettings initialSlots="1.5" />
}`,...T.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '칸 수, 목표 설정, 0',
  render: () => <GoalSettings initialSlots="0" />
}`,...w.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: '칸 수, 목표 설정, 지금보다 적음',
  render: () => <GoalSettings initialSlots="10" />
}`,...F.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: '칸 수, 칸 늘리기, 쓰는 중',
  render: () => <Extend initialAdd="15" />
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: '칸 수, 칸 늘리기, 비움',
  render: () => <Extend initialAdd="" />
}`,...f.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: '내 이름, 함께하기, 쓰는 중',
  render: () => <Join initialName="소라" />
}`,...G.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: '내 이름, 함께하기, 10자',
  render: () => <Join initialName="산책하는 나래 언니" />
}`,..._.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: '내 이름, 함께하기, 비움',
  render: () => <Join initialName="" touched />
}`,...R.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: '내 이름, 함께하기, 금칙어 (서버)',
  render: () => <Join initialName="바보" serverError={t('validation.nameNotAllowed')} />
}`,...L.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: '내 스티커, 함께하기, 이미 쓰는 스티커 (서버)',
  render: () => <Join initialName="소라" sticker="basic.flower" stickerError={t('validation.stickerTaken')} />
}`,...J.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: '목표 이름, 친구와 함께, 20자',
  render: () => <Together initialName={NAME_20} />
}`,...O.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: '칸 수, 친구와 함께, 1000칸 넘음',
  render: () => <Together initialName="11월 만 보 걷기" initialCount="1001" />
}`,...X.parameters?.docs?.source}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: '칸 수, 함께 목표 설정, 1000칸 넘음',
  render: () => <TogetherSettings initialSlots="1001" />
}`,...Z.parameters?.docs?.source}}};export{f as ExtendEmpty,v as ExtendTyping,L as MemberNameBanned,R as MemberNameBlank,_ as MemberNameFull,G as MemberNameTyping,k as MemoFull,M as MemoTyping,h as NameNewBlank,A as NameNewFull,B as NameNewTyping,D as NameSettingsBlank,x as NameSettingsFull,O as NameTogetherFull,j as SlotsNewEmpty,b as SlotsNewZero,y as SlotsSettingsEmpty,F as SlotsSettingsFewer,T as SlotsSettingsNotNumber,w as SlotsSettingsZero,X as SlotsTogetherMax,Z as SlotsTogetherSettingsMax,J as StickerTaken,he as __namedExportsOrder,Ae as default};
