import{j as r,Y as s,Z as t}from"./iframe-CNdEAGd2.js";import{S as a,n as e}from"./frame-CnY24fp-.js";import"./preload-helper-PPVm8Dsz.js";const i={title:"Screens/Analytics Consent",globals:{viewport:{value:"phone",isRotated:!1}},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"사용 기록 동의와 보내는 정보 (PRD 8.2). 시트의 자세히 보기를 눌러 펼친다."}}}},n={name:"동의 시트",render:()=>r.jsx(a,{children:r.jsx(s,{visible:!0,onAgree:e,onDecline:e})})},o={name:"보내는 정보",render:()=>r.jsx(a,{children:r.jsx(t,{analyticsEnabled:!1,errorReportEnabled:!0,onBack:e,onToggleAnalytics:e,onToggleErrorReport:e})})},C=["Default","SendInfo"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: '동의 시트',
  render: () => <Stage><AnalyticsConsentSheet visible onAgree={noop} onDecline={noop} /></Stage>
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: '보내는 정보',
  render: () => <Stage><SendInfoScreen analyticsEnabled={false} errorReportEnabled onBack={noop} onToggleAnalytics={noop} onToggleErrorReport={noop} /></Stage>
}`,...o.parameters?.docs?.source}}};export{n as Default,o as SendInfo,C as __namedExportsOrder,i as default};
