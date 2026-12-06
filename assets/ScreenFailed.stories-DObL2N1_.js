import{j as e,au as n}from"./iframe-CNdEAGd2.js";import{S as o,n as r}from"./frame-CnY24fp-.js";import"./preload-helper-PPVm8Dsz.js";const g={title:"Screens/Screen failed",globals:{viewport:{value:"phone",isRotated:!1}},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"`LoadingScreen`(읽는 중 → 실패)과 `ScreenFailed`(안내 본문). 앱의 대기 화면 16곳과 화면 오류(ErrorBoundary)가 같이 쓴다. 탭 화면(목표, 기록, 스티커)에서는 [홈으로]가 없다. 종류를 넘기지 않는 화면(테마, 차단한 사람)은 화면 오류 문구를 쓴다."}}}},a={name:"기록 (판, 목표 설정, 칸 늘리기, 기록, 친구 기록)",render:()=>e.jsx(o,{children:e.jsx(n,{failed:!0,kind:"records",onRetry:r,onHome:r})})},s={name:"목표 (목표 탭, [홈으로] 없음)",render:()=>e.jsx(o,{children:e.jsx(n,{failed:!0,kind:"goals",onRetry:r})})},u={name:"스티커 (고르기, 묶음)",render:()=>e.jsx(o,{children:e.jsx(n,{failed:!0,kind:"stickers",onRetry:r,onHome:r})})},t={name:"스티커 탭 ([홈으로] 없음)",render:()=>e.jsx(o,{children:e.jsx(n,{failed:!0,kind:"stickers",onRetry:r})})},d={name:"기록 탭 ([홈으로] 없음)",render:()=>e.jsx(o,{children:e.jsx(n,{failed:!0,kind:"records",onRetry:r})})},c={name:"구독 (스토어에서 상품을 받지 못함)",render:()=>e.jsx(o,{children:e.jsx(n,{failed:!0,kind:"subscription",onRetry:r,onHome:r})})},i={name:"초대 (초대 내용을 받지 못함)",render:()=>e.jsx(o,{children:e.jsx(n,{failed:!0,kind:"invite",onRetry:r,onHome:r})})},m={name:"화면 오류 (그 밖, 테마, 차단한 사람)",render:()=>e.jsx(o,{children:e.jsx(n,{failed:!0,kind:"screen",onRetry:r,onHome:r})})},C={name:"읽는 중",render:()=>e.jsx(o,{children:e.jsx(n,{failed:!1,onRetry:r})})},B=["Records","Goals","Stickers","StickersTab","RecordsTab","Subscription","Invite","Screen","Loading"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: '기록 (판, 목표 설정, 칸 늘리기, 기록, 친구 기록)',
  render: () => <Stage><LoadingScreen failed kind="records" onRetry={noop} onHome={noop} /></Stage>
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: '목표 (목표 탭, [홈으로] 없음)',
  render: () => <Stage><LoadingScreen failed kind="goals" onRetry={noop} /></Stage>
}`,...s.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: '스티커 (고르기, 묶음)',
  render: () => <Stage><LoadingScreen failed kind="stickers" onRetry={noop} onHome={noop} /></Stage>
}`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: '스티커 탭 ([홈으로] 없음)',
  render: () => <Stage><LoadingScreen failed kind="stickers" onRetry={noop} /></Stage>
}`,...t.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '기록 탭 ([홈으로] 없음)',
  render: () => <Stage><LoadingScreen failed kind="records" onRetry={noop} /></Stage>
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '구독 (스토어에서 상품을 받지 못함)',
  render: () => <Stage><LoadingScreen failed kind="subscription" onRetry={noop} onHome={noop} /></Stage>
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: '초대 (초대 내용을 받지 못함)',
  render: () => <Stage><LoadingScreen failed kind="invite" onRetry={noop} onHome={noop} /></Stage>
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: '화면 오류 (그 밖, 테마, 차단한 사람)',
  render: () => <Stage><LoadingScreen failed kind="screen" onRetry={noop} onHome={noop} /></Stage>
}`,...m.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '읽는 중',
  render: () => <Stage><LoadingScreen failed={false} onRetry={noop} /></Stage>
}`,...C.parameters?.docs?.source}}};export{s as Goals,i as Invite,C as Loading,a as Records,d as RecordsTab,m as Screen,u as Stickers,t as StickersTab,c as Subscription,B as __namedExportsOrder,g as default};
