import{j as e,V as t,R as g,k as j,l as n,m as D,n as y,o as B,p as P,M as E,A as v,h as k,P as M}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const V={title:"Components/Screen Building Blocks"};function f(){const[a,r]=n.useState("tally"),[o,s]=n.useState("15");return e.jsxs(t,{style:{maxWidth:350,gap:24},children:[e.jsx(y,{value:a,onChange:r}),a==="tally"&&e.jsx(B,{value:o,onChange:s})]})}function w({missing:a=!1}){return e.jsxs(t,{style:{height:"100%",width:"100%",gap:12,alignItems:"center",justifyContent:"center"},children:[a?e.jsx(v,{name:"photo",size:40}):e.jsx(k,{id:"basic.book",size:72}),e.jsx(M,{children:a?"사진을 불러올 수 없어요":"사진 미리보기 영역"})]})}function p({initialAttached:a=!1,missing:r=!1,withMemo:o=!1}){const[s,S]=n.useState(""),[A,x]=n.useState(a);return e.jsxs(t,{style:{maxWidth:350,gap:20},children:[e.jsx(P,{actionsInFrame:!0,preview:A?e.jsx(w,{missing:r}):void 0,onChoose:()=>x(!0),onTakePhoto:()=>x(!0),onRemove:()=>x(!1)}),o&&e.jsx(E,{value:s,onChange:S})]})}function R(){const[a,r]=n.useState({year:2026,month:9});return e.jsx(t,{style:{maxWidth:350},children:e.jsx(D,{...a,onChange:(o,s)=>r({year:o,month:s})})})}const u={name:"판 종류, 칸 수",render:()=>e.jsx(f,{})},c={name:"기본 스티커 요약",render:()=>e.jsx(t,{style:{maxWidth:350},children:e.jsx(j,{value:"basic.clover",onChange:()=>{}})})},i={name:"기록 요약",render:()=>e.jsx(t,{style:{maxWidth:350},children:e.jsx(g,{goalName:"책 읽기",date:"2026년 9월 21일",sticker:"basic.clover"})})},m={name:"사진, 메모, 빈 상태",render:()=>e.jsx(p,{withMemo:!0})},d={name:"사진 프레임, 찍기, 고르기",render:()=>e.jsx(p,{})},C={name:"사진 프레임, 오른쪽 위 삭제",render:()=>e.jsx(p,{initialAttached:!0})},l={name:"사진 프레임, 불러오기 실패",render:()=>e.jsx(p,{initialAttached:!0,missing:!0})},h={name:"달력 월 이동",render:()=>e.jsx(R,{})},N=["GoalOptions","StickerSummaryRow","RecordMetadata","PhotoAndMemo","PhotoEmpty","PhotoAttached","PhotoMissing","CalendarNavigation"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: '판 종류, 칸 수',
  render: () => <BoardDemo />
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '기본 스티커 요약',
  render: () => <View style={{
    maxWidth: 350
  }}><StickerSummary value="basic.clover" onChange={() => {}} /></View>
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: '기록 요약',
  render: () => <View style={{
    maxWidth: 350
  }}><RecordSummary goalName="책 읽기" date="2026년 9월 21일" sticker="basic.clover" /></View>
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: '사진, 메모, 빈 상태',
  render: () => <PhotoState withMemo />
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '사진 프레임, 찍기, 고르기',
  render: () => <PhotoState />
}`,...d.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '사진 프레임, 오른쪽 위 삭제',
  render: () => <PhotoState initialAttached />
}`,...C.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '사진 프레임, 불러오기 실패',
  render: () => <PhotoState initialAttached missing />
}`,...l.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '달력 월 이동',
  render: () => <MonthDemo />
}`,...h.parameters?.docs?.source}}};export{h as CalendarNavigation,u as GoalOptions,m as PhotoAndMemo,C as PhotoAttached,d as PhotoEmpty,l as PhotoMissing,i as RecordMetadata,c as StickerSummaryRow,N as __namedExportsOrder,V as default};
