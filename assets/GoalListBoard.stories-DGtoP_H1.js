import{j as e,V as t,v as G,P as j,w,C as A,D as L,E as O,s as V,r as v,B as y,G as u,l as n,x as R,S as F,b as H,y as I,z as N,H as $,O as W,I as _,J as z}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const Z={title:"Components/Goal list & board",decorators:[r=>e.jsx(t,{style:{width:350,maxWidth:"100%",gap:16},children:e.jsx(r,{})})],parameters:{docs:{description:{component:"홈 목록, 판 상세, 목표 설정 시안에서 추출한 컴포넌트. 배지 색은 `badgeTones`에 tone을 추가해 늘린다."}}}},o={name:"배지, tone",render:()=>e.jsxs(t,{style:{gap:12},children:[Object.keys(G).map(r=>e.jsxs(t,{style:{flexDirection:"row",gap:8,alignItems:"center"},children:[e.jsx(j,{style:{width:80},children:r}),e.jsx(w,{tone:r,label:r==="ink"?"적립판":"완성"}),r==="ink"&&e.jsx(w,{label:"달력판"})]},r)),e.jsx(j,{variant:"caption",children:"badge 12/18, 새 배지는 badgeTones에 tone을 추가한다"})]})},c={name:"완성 스티커",render:()=>e.jsxs(t,{style:{gap:16,alignItems:"flex-start"},children:[e.jsx(A,{sticker:"basic.star"}),e.jsx(A,{sticker:"basic.clover"}),e.jsx(A,{sticker:"basic.moon",tilted:!0})]})};function J(){const[r,s]=n.useState("active");return e.jsx(z,{items:[{key:"active",label:"내 목표 5"},{key:"completed",label:"완성한 판 4"}],value:r,onChange:s})}const i={name:"탭",render:()=>e.jsx(J,{})};function M(){const[r,s]=n.useState("active");return e.jsxs(e.Fragment,{children:[e.jsx(N,{}),e.jsx($,{tab:r,counts:{active:5,completed:4},onTab:s,onAdd:()=>{}})]})}const C={name:"앱 헤더 + 목록 헤더",render:()=>e.jsx(M,{})},d={name:"목록 카드",render:()=>e.jsxs(t,{style:{gap:12},children:[e.jsx(u,{name:"책 읽기",sticker:"basic.clover",kind:"적립판",status:["40% 채웠어요"],percent:40}),e.jsx(u,{name:"물 여덟 잔 마시기",sticker:"basic.flower",kind:"달력판",status:["17% 채웠어요"],percent:17}),e.jsx(u,{name:"매일 저녁 동네 한 바퀴 걷기",sticker:"basic.moon",kind:"달력판",status:["이번 달 30% 채웠어요"],percent:30}),e.jsx(u,{name:"자기 전 스트레칭 십 분",sticker:"basic.star",kind:"적립판",status:["100%","9월 29일 완성"],percent:100}),e.jsx(u,{name:"기타 코드 연습",sticker:"basic.book",kind:"달력판",status:["9월 33%","9월 20일 완성"],percent:33})]})},l={name:"판 상세 진행 줄",render:()=>e.jsxs(t,{style:{gap:8,backgroundColor:v.color.lcd,padding:12},children:[e.jsx(y,{value:6,total:15,percentLabel:"40%",sticker:"basic.clover"}),e.jsx(y,{value:9,total:30,percentLabel:"이번 달 30%",sticker:"basic.moon"}),e.jsx(y,{value:20,total:20,percentLabel:"100%",completed:!0,sticker:"basic.star"})]})},m={name:"빈 목록",render:()=>e.jsx(O,{title:"아직 완성한 판이 없어요",description:"판을 다 채우거나 달력판을 완성하면 여기에 모여요."})};function q(){const[r,s]=n.useState("none");return e.jsx(W,{options:[{key:"none",label:"정하지 않기"},{key:"pick",label:"날짜 고르기"}],value:r,onChange:s})}const p={name:"선택 버튼 줄",render:()=>e.jsx(q,{})};function K(){const[r,s]=n.useState();return e.jsx(I,{firstAllowed:"2026-09-29",selected:r,onSelect:s,hint:"시작일은 오늘(9월 29일)이에요."})}const D={name:"종료일 고르기",render:()=>e.jsx(K,{})};function f({initialEnd:r,lastPlacedDate:s}){const[a,P]=n.useState(r),[T,h]=n.useState(!1);return e.jsx(_,{startDate:"2026-09-10",endDate:a,lastPlacedDate:s,picking:T,onPick:()=>h(S=>!S),onChange:S=>{P(S),h(!1)},onClear:()=>P(void 0)})}const B={name:"기간, 종료일 있음",render:()=>e.jsx(f,{initialEnd:"2026-10-31",lastPlacedDate:"2026-09-29"})},x={name:"기간, 종료일 없음",render:()=>e.jsx(f,{})},b={name:"삭제 영역",render:()=>e.jsx(L,{onDelete:()=>{}})},g={name:"강조 안내 (완성한 판 설정 맨 위)",render:()=>e.jsx(V,{emphasis:!0,title:"완성한 판이에요",detail:"9월 24일에 완성했어요. 판의 칸과 기록은 고칠 수 있고, 목표는 삭제만 할 수 있어요."})};function Q(){const[r,s]=n.useState("칸을 눌러 보세요");return e.jsxs(t,{style:{gap:12},children:[e.jsx(t,{style:{backgroundColor:v.color.lcd,padding:8},children:e.jsx(F,{children:[1,2,3].map(a=>e.jsx(H,{number:a,sticker:"basic.star",state:a<3?"filled":"available",enabled:!0,hasRecord:a===2,onPress:()=>s(a<3?`${a}번: 꾹 → 떼기`:`${a}번: 붙이기`),onOpenRecord:()=>s(`${a}번: 한 번 → 기록 열기`)},a))})}),e.jsx(j,{variant:"caption",children:r})]})}const k={name:"칸 조작, 한 번 / 꾹",render:()=>e.jsx(Q,{})};function U(){const[r,s]=n.useState("날짜를 눌러 보세요");return e.jsxs(t,{style:{gap:12},children:[e.jsx(R,{year:2026,month:9,records:{"2026-09-02":"basic.moon","2026-09-04":"basic.moon"},recordedDates:new Set(["2026-09-04"]),selectedDate:"2026-09-29",onSelect:a=>s(`${a}: 빈 날 한 번 → 붙이기 / 붙인 날 꾹 → 떼기`),onOpenRecord:a=>s(`${a}: 한 번 → 기록 열기`),onMonthChange:()=>{},isDateEnabled:a=>a<="2026-09-23",canGoNext:!1}),e.jsx(j,{variant:"caption",children:r})]})}const E={name:"달력, 9월 23일 종료 + 기록 열기",render:()=>e.jsx(U,{})},ee=["Badges","Completion","Tabs","ListHeader","SummaryCards","ProgressRows","Empty","Options","DatePicker","PeriodWithEnd","PeriodOpen","Delete","NoticeEmphasis","CellGestures","CalendarPeriod"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: '배지, tone',
  render: () => <View style={{
    gap: 12
  }}>
  {(Object.keys(badgeTones) as (keyof typeof badgeTones)[]).map(tone => <View key={tone} style={{
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center'
    }}>
    <PixelText style={{
        width: 80
      }}>{tone}</PixelText><PixelBadge tone={tone} label={tone === 'ink' ? '적립판' : '완성'} />{tone === 'ink' && <PixelBadge label="달력판" />}
  </View>)}
  <PixelText variant="caption">badge 12/18, 새 배지는 badgeTones에 tone을 추가한다</PixelText>
</View>
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '완성 스티커',
  render: () => <View style={{
    gap: 16,
    alignItems: 'flex-start'
  }}>
  <CompletionSticker sticker="basic.star" /><CompletionSticker sticker="basic.clover" /><CompletionSticker sticker="basic.moon" tilted />
</View>
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: '탭',
  render: () => <TabsDemo />
}`,...i.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '앱 헤더 + 목록 헤더',
  render: () => <ListHeaderDemo />
}`,...C.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '목록 카드',
  render: () => <View style={{
    gap: 12
  }}>
  <GoalSummaryCard name="책 읽기" sticker="basic.clover" kind="적립판" status={['40% 채웠어요']} percent={40} />
  <GoalSummaryCard name="물 여덟 잔 마시기" sticker="basic.flower" kind="달력판" status={['17% 채웠어요']} percent={17} />
  <GoalSummaryCard name="매일 저녁 동네 한 바퀴 걷기" sticker="basic.moon" kind="달력판" status={['이번 달 30% 채웠어요']} percent={30} />
  <GoalSummaryCard name="자기 전 스트레칭 십 분" sticker="basic.star" kind="적립판" status={['100%', '9월 29일 완성']} percent={100} />
  <GoalSummaryCard name="기타 코드 연습" sticker="basic.book" kind="달력판" status={['9월 33%', '9월 20일 완성']} percent={33} />
</View>
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '판 상세 진행 줄',
  render: () => <View style={{
    gap: 8,
    backgroundColor: retro.color.lcd,
    padding: 12
  }}>
  <BoardProgressRow value={6} total={15} percentLabel="40%" sticker="basic.clover" />
  <BoardProgressRow value={9} total={30} percentLabel="이번 달 30%" sticker="basic.moon" />
  <BoardProgressRow value={20} total={20} percentLabel="100%" completed sticker="basic.star" />
</View>
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: '빈 목록',
  render: () => <EmptyState title="아직 완성한 판이 없어요" description="판을 다 채우거나 달력판을 완성하면 여기에 모여요." />
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: '선택 버튼 줄',
  render: () => <OptionDemo />
}`,...p.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: '종료일 고르기',
  render: () => <PickerDemo />
}`,...D.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: '기간, 종료일 있음',
  render: () => <PeriodDemo initialEnd="2026-10-31" lastPlacedDate="2026-09-29" />
}`,...B.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: '기간, 종료일 없음',
  render: () => <PeriodDemo />
}`,...x.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: '삭제 영역',
  render: () => <DeleteSection onDelete={() => {}} />
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '강조 안내 (완성한 판 설정 맨 위)',
  render: () => <ShortNotice emphasis title="완성한 판이에요" detail="9월 24일에 완성했어요. 판의 칸과 기록은 고칠 수 있고, 목표는 삭제만 할 수 있어요." />
}`,...g.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '칸 조작, 한 번 / 꾹',
  render: () => <CellGestureDemo />
}`,...k.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: '달력, 9월 23일 종료 + 기록 열기',
  render: () => <CalendarDemo />
}`,...E.parameters?.docs?.source}}};export{o as Badges,E as CalendarPeriod,k as CellGestures,c as Completion,D as DatePicker,b as Delete,m as Empty,C as ListHeader,g as NoticeEmphasis,p as Options,x as PeriodOpen,B as PeriodWithEnd,l as ProgressRows,d as SummaryCards,i as Tabs,ee as __namedExportsOrder,Z as default};
