import{j as e,V as oe,r as ne,a0 as q,ab as z,ac as te,ad as se,ae as H,af as Ce,l as s,ag as de,ah as ce,ai as ie,aj as le,ak as me,al as pe,u as Be,am as De}from"./iframe-DGVZiK8X.js";import{p as J,l as Q,t as G,b as Ee}from"./pocketAdapter-Bf22e_bm.js";import{e as ge,d as Ae,M as Se,m as xe,l as U,p as he,G as Te,s as we,g as ke}from"./board-C4sXsR96.js";import{g as n,a as Z,b as $,s as X,T as Y,N as je}from"./goals-C0C_2iLN.js";import{s as ee}from"./photos-D9Cuv1Qe.js";import{n as a,S as t}from"./frame-Bggxf7F2.js";import"./preload-helper-PPVm8Dsz.js";const Oe={title:"Screens/Board & goal",globals:{viewport:{value:"phone",isRotated:!1}},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"판 상세, 목표 설정, 새 목표, 달력판 기간, 완성 흐름, 첫 실행 튜토리얼. 목표 목록은 Screens/Bottom Tabs, 확인 창 문구는 Components/Dialog에 있다. 앱 동작에 연결되지 않습니다."}}}},Fe=ne.color;function re({goal:r,stickers:u,recorded:o}){return e.jsx(t,{children:e.jsx(q,{...$(r,u,{recorded:o}),onBack:a,onSettings:a})})}const p=(r,u)=>e.jsx(re,{goal:n[r],stickers:X[r],recorded:u});function ve(){return e.jsx(t,{children:e.jsx(le,{goal:G(n.stretch,X.stretch),sticker:G(n.stretch,X.stretch).sticker,date:"2026년 9월 12일",initialMemo:"오늘은 허리까지 쭉 펴졌다.",photoActionsInFrame:!0,photo:ee.tree,memoMaxLength:Se,memoError:xe("오늘은 허리까지 쭉 펴졌다."),onChoosePhoto:a,onTakePhoto:a,onRemovePhoto:a,onBack:a,onSave:a,onRemoveSticker:a})})}function ye(){const r=n.vitamin,[u,o]=s.useState("2026-09-30");return e.jsx(t,{children:e.jsx(de,{name:r.name,periodLabel:J(r),firstAllowed:ge(r,je),selected:u,onSelect:o,onSubmit:a,onBack:a})})}function be(){const r=n.stretch,[u,o]=s.useState(String(Ae(r)));return e.jsx(t,{children:e.jsx(ce,{name:r.name,total:r.totalSlots??0,add:u,onChangeAdd:o,onSubmit:a,onBack:a})})}function L({goal:r,picking:u=!1}){const[o,C]=s.useState(r.endDate??void 0),[O,W]=s.useState(u),V=r.totalSlots??0,[I,ue]=s.useState(String(V)),d=r.boardType==="tally"?he(I,V):null;return e.jsx(t,{children:e.jsx(pe,{name:r.name,onChangeName:a,nameMaxLength:Te,nameError:ke(r.name),sticker:G(r,[]).sticker,onChooseSticker:a,onSave:a,onDelete:a,onBack:a,slots:d?{current:V,value:I,onChange:ue,error:d.ok?void 0:d.reason}:void 0,saveDisabled:d!==null&&!d.ok,period:r.boardType==="calendar"?{startDate:we(r),endDate:o,lastPlacedDate:r.lastPlacedAt!==null?U(r.lastPlacedAt):void 0,picking:O,onPick:()=>W(K=>!K),onChange:K=>{C(K),W(!1)},onClear:()=>{C(void 0),W(!1)}}:void 0,onComplete:r.boardType==="calendar"&&!o?a:void 0})})}function fe({goal:r}){return e.jsx(t,{children:e.jsx(me,{name:r.name,sticker:G(r,[]).sticker,completedLabel:Q(U(r.completedAt)),onDelete:a,onBack:a,boardLabel:Ee(r),periodLabel:r.boardType==="calendar"?J(r):void 0})})}function ae({withEnd:r}){const[u,o]=s.useState(r?"pick":"none"),[C,O]=s.useState("2026-09-30");return e.jsx(t,{children:e.jsx(ie,{name:"물 여덟 잔 마시기",onChangeName:a,kind:"calendar",onChangeKind:a,count:"15",onChangeCount:a,sticker:"basic.flower",onChooseSticker:a,endMode:u,onChangeEndMode:o,endDate:C,onChangeEndDate:O,today:Y,todayLabel:Q(Y),onSubmit:a,onBack:a})})}function B({index:r,children:u,autoFocus:o=!0}){const{width:C}=Be();return e.jsx(De,{index:r,autoFocus:o,onNext:a,onPrev:a,onSkip:a,style:{width:Math.min(C,390),height:844},children:u})}const _={...n.reading,totalSlots:100},c={name:"상세, 적립판 진행중",render:()=>p("reading",new Set([2,5]))},D={name:"상세, 적립판 100칸 (빈칸으로 스크롤)",render:()=>e.jsx(re,{goal:_,stickers:Z(_,33)})},i={name:"상세, 적립판 100칸 440 폭 (한 줄 5칸)",render:()=>e.jsx(oe,{style:{width:440,height:956,backgroundColor:Fe.screen},children:e.jsx(q,{...$(_,Z(_,33)),onBack:a,onSettings:a})})},E={name:"상세, 달력판 기간 진행중",render:()=>p("water")},g={name:"상세, 달력판 종료일 없음",render:()=>p("walk")},A={name:"완성 흐름, 달력판 종료일 늘리기",render:()=>e.jsx(ye,{})},S={name:"완성 흐름, 적립판 칸 늘리기",render:()=>e.jsx(be,{})},x={name:"완성한 판, 적립판",render:()=>p("stretch")},h={name:"완성한 판, 달력판 9월 23일 종료",render:()=>p("vitamin")},T={name:"완성한 판, 기록",render:()=>e.jsx(ve,{})},l={name:"친구 기록 (1.4.0)",render:()=>e.jsx(t,{children:e.jsx(z,{title:"지우의 기록",goalName:"매일 저녁 동네 한 바퀴 걷기",sticker:"basic.flower",date:"2026년 12월 2일",photo:ee.sunset,memo:"퇴근길에 한 정거장 먼저 내려서 걸었다. 노을이 예뻤다.",onBack:a})})},w={name:"친구 기록, 사진을 아직 못 받음 (1.4.0)",render:()=>e.jsx(t,{children:e.jsx(z,{title:"민의 기록",goalName:"매일 저녁 동네 한 바퀴 걷기",sticker:"basic.star",date:"2026년 12월 2일",photoMissing:!0,memo:null,onBack:a})})},k={name:"완성한 판, 목표 설정 (삭제만)",render:()=>e.jsx(fe,{goal:n.vitamin})},j={name:"목표 설정, 적립판",render:()=>e.jsx(L,{goal:n.reading})},m={name:"목표 설정, 적립판 30칸 (늘리기만)",render:()=>e.jsx(L,{goal:{...n.reading,totalSlots:30}})},F={name:"목표 설정, 종료일 바꾸기",render:()=>e.jsx(L,{goal:n.water,picking:!0})},v={name:"목표 설정, 종료일 없음과 완성",render:()=>e.jsx(L,{goal:n.walk})},y={name:"새 목표, 달력판 종료일 없음",render:()=>e.jsx(ae,{withEnd:!1})},b={name:"새 목표, 달력판 종료일 고르기",render:()=>e.jsx(ae,{withEnd:!0})},f={name:"첫 실행 튜토리얼 1, 목표 만들기",render:(r,{viewMode:u})=>e.jsx(B,{index:0,autoFocus:u!=="docs",children:e.jsx(te,{})})},R={name:"첫 실행 튜토리얼 2, 스티커 고르기",render:(r,{viewMode:u})=>e.jsx(B,{index:1,autoFocus:u!=="docs",children:e.jsx(se,{})})},M={name:"첫 실행 튜토리얼 3, 빈칸에 톡",render:(r,{viewMode:u})=>e.jsx(B,{index:2,autoFocus:u!=="docs",children:e.jsx(H,{})})},N={name:"첫 실행 튜토리얼 4, 기록 남기기",render:(r,{viewMode:u})=>e.jsx(B,{index:3,autoFocus:u!=="docs",children:e.jsx(H,{})})},P={name:"첫 실행 튜토리얼 5, 완성한 판",render:(r,{viewMode:u})=>e.jsx(B,{index:4,autoFocus:u!=="docs",children:e.jsx(Ce,{})})},We=["DetailTally","DetailTallyLong","DetailTallyWide","DetailPeriod","DetailOpenEnded","FlowExtendEndDate","FlowExtendSlots","DetailTallyDone","DetailPeriodEnded","RecordCompleted","FriendRecord","FriendRecordPhotoMissing","SettingsCompleted","SettingsTally","SettingsTally30","SettingsPeriod","SettingsOpenEnded","NewWithoutEnd","NewWithEnd","Tutorial1","Tutorial2","Tutorial3","Tutorial4","Tutorial5"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '상세, 적립판 진행중',
  render: () => detail('reading', new Set([2, 5]))
}`,...c.parameters?.docs?.source},description:{story:"2, 5번 칸에 사진, 메모가 있다(오른쪽 위 표식).",...c.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: '상세, 적립판 100칸 (빈칸으로 스크롤)',
  render: () => <Detail goal={longTally} stickers={slots(longTally, 33)} />
}`,...D.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: '상세, 적립판 100칸 440 폭 (한 줄 5칸)',
  render: () => <View style={{
    width: 440,
    height: 956,
    backgroundColor: c.screen
  }}>
  <BoardDetailScreen {...boardOf(longTally, slots(longTally, 33))} onBack={noop} onSettings={noop} /></View>
}`,...i.parameters?.docs?.source},description:{story:"넓은 폰(440pt): 판 안 폭이 330 이상이라 한 줄 5칸 (PRD 4.2, 2026-11-05). 390 폭은 위 스토리처럼 4칸",...i.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: '상세, 달력판 기간 진행중',
  render: () => detail('water')
}`,...E.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '상세, 달력판 종료일 없음',
  render: () => detail('walk')
}`,...g.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '완성 흐름, 달력판 종료일 늘리기',
  render: () => <ExtendEndDate />
}`,...A.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: '완성 흐름, 적립판 칸 늘리기',
  render: () => <ExtendSlots />
}`,...S.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: '완성한 판, 적립판',
  render: () => detail('stretch')
}`,...x.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '완성한 판, 달력판 9월 23일 종료',
  render: () => detail('vitamin')
}`,...h.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '완성한 판, 기록',
  render: () => <CompletedRecord />
}`,...T.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '친구 기록 (1.4.0)',
  render: () => <Stage><FriendRecordScreen title="지우의 기록" goalName="매일 저녁 동네 한 바퀴 걷기" sticker="basic.flower" date="2026년 12월 2일" photo={samplePhotos.sunset} memo="퇴근길에 한 정거장 먼저 내려서 걸었다. 노을이 예뻤다." onBack={noop} /></Stage>
}`,...l.parameters?.docs?.source},description:{story:"1.4.0 함께 목표 친구 기록(시안 3판 4쇄): 기록 탭에서 친구 줄을 누르면 열리는 읽기 전용 화면. 버튼과 입력 칸이 없다",...l.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '친구 기록, 사진을 아직 못 받음 (1.4.0)',
  render: () => <Stage><FriendRecordScreen title="민의 기록" goalName="매일 저녁 동네 한 바퀴 걷기" sticker="basic.star" date="2026년 12월 2일" photoMissing memo={null} onBack={noop} /></Stage>
}`,...w.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '완성한 판, 목표 설정 (삭제만)',
  render: () => <CompletedSettings goal={goals.vitamin} />
}`,...k.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '목표 설정, 적립판',
  render: () => <GoalSettings goal={goals.reading} />
}`,...j.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: '목표 설정, 적립판 30칸 (늘리기만)',
  render: () => <GoalSettings goal={{
    ...goals.reading,
    totalSlots: 30
  }} />
}`,...m.parameters?.docs?.source},description:{story:"30칸으로 만든 판: 15, 20은 비활성, 직접 입력은 30 이상만 받는다 (2026-09-30).",...m.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: '목표 설정, 종료일 바꾸기',
  render: () => <GoalSettings goal={goals.water} picking />
}`,...F.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: '목표 설정, 종료일 없음과 완성',
  render: () => <GoalSettings goal={goals.walk} />
}`,...v.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: '새 목표, 달력판 종료일 없음',
  render: () => <NewCalendarGoal withEnd={false} />
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: '새 목표, 달력판 종료일 고르기',
  render: () => <NewCalendarGoal withEnd />
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: '첫 실행 튜토리얼 1, 목표 만들기',
  render: (_, {
    viewMode
  }) => <FirstRunTutorial index={0} autoFocus={viewMode !== 'docs'}><TutorialListExample /></FirstRunTutorial>
}`,...f.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: '첫 실행 튜토리얼 2, 스티커 고르기',
  render: (_, {
    viewMode
  }) => <FirstRunTutorial index={1} autoFocus={viewMode !== 'docs'}><TutorialNewGoalExample /></FirstRunTutorial>
}`,...R.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '첫 실행 튜토리얼 3, 빈칸에 톡',
  render: (_, {
    viewMode
  }) => <FirstRunTutorial index={2} autoFocus={viewMode !== 'docs'}><TutorialBoardExample /></FirstRunTutorial>
}`,...M.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: '첫 실행 튜토리얼 4, 기록 남기기',
  render: (_, {
    viewMode
  }) => <FirstRunTutorial index={3} autoFocus={viewMode !== 'docs'}><TutorialBoardExample /></FirstRunTutorial>
}`,...N.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: '첫 실행 튜토리얼 5, 완성한 판',
  render: (_, {
    viewMode
  }) => <FirstRunTutorial index={4} autoFocus={viewMode !== 'docs'}><TutorialCompletedExample /></FirstRunTutorial>
}`,...P.parameters?.docs?.source}}};export{g as DetailOpenEnded,E as DetailPeriod,h as DetailPeriodEnded,c as DetailTally,x as DetailTallyDone,D as DetailTallyLong,i as DetailTallyWide,A as FlowExtendEndDate,S as FlowExtendSlots,l as FriendRecord,w as FriendRecordPhotoMissing,b as NewWithEnd,y as NewWithoutEnd,T as RecordCompleted,k as SettingsCompleted,v as SettingsOpenEnded,F as SettingsPeriod,j as SettingsTally,m as SettingsTally30,f as Tutorial1,R as Tutorial2,M as Tutorial3,N as Tutorial4,P as Tutorial5,We as __namedExportsOrder,Oe as default};
