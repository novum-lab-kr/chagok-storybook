import{j as e,q as n,t as a,s,V as u}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const m={title:"Components/Feedback",decorators:[i=>e.jsx(u,{style:{width:350,maxWidth:"100%"},children:e.jsx(i,{})})],parameters:{docs:{description:{component:"짧은 알림과 로딩 표시. 앱에서 짧은 알림은 완성한 판의 설정 맨 위 안내와 겨울 숲 알림에 쓰고, 로딩 표시는 화면을 불러오는 동안 보입니다. 저장 실패는 알림이 아니라 확인 창으로 알립니다(Components/Dialog)."}}}},t={name:"짧은 알림, 완성한 판 설정",render:()=>e.jsx(s,{emphasis:!0,title:a("goal.completedNoticeTitle"),detail:a("goal.completedNoticeDetail","2026년 11월 20일")})},o={name:"짧은 알림, 겨울 숲에서 장식을 뗐을 때",render:()=>e.jsx(s,{title:a("winter.removed")})},r={name:"로딩 표시, 불러오는 중",render:()=>e.jsx(n,{label:a("common.loading")})},C=["NoticeCompleted","NoticeWinter","Loading"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: '짧은 알림, 완성한 판 설정',
  render: () => <ShortNotice emphasis title={t('goal.completedNoticeTitle')} detail={t('goal.completedNoticeDetail', '2026년 11월 20일')} />
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: '짧은 알림, 겨울 숲에서 장식을 뗐을 때',
  render: () => <ShortNotice title={t('winter.removed')} />
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: '로딩 표시, 불러오는 중',
  render: () => <PixelLoadingIndicator label={t('common.loading')} />
}`,...r.parameters?.docs?.source}}};export{r as Loading,t as NoticeCompleted,o as NoticeWinter,C as __namedExportsOrder,m as default};
