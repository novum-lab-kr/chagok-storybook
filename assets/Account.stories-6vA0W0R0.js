import{j as e,K as u,u as j,V as S,L as g,N as B,l as p,Q as P}from"./iframe-CNdEAGd2.js";import{A as L}from"./appleButton-Bdykcsvn.js";import"./preload-helper-PPVm8Dsz.js";const D={title:"Screens/Account login",globals:{viewport:{value:"phone",isRotated:!1}},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"계정으로 시작하기 (2026-10-21 로그인 먼저 시안, 2026-10-22 시안 3판: 머리글 없이 판을 가운데, 판 위에 차곡이, 「반가워요」 인사, 버튼 높이 40). 시작 화면에는 로그인 버튼만 두고, 처음 만든 계정에만 로그인 뒤 「처음 오셨네요」 시트로 동의를 받는다(시안 a). Apple 버튼은 앱에서 로고 파일이 있으면 직접 만든 버튼(HIG 모양)이고, 없으면 네이티브 기본 버튼이다. 카카오와 Google 버튼은 각 가이드 모양이고, 글자는 셋 다 「계속하기」, 순서는 카카오, Google, Apple이다(2026-10-22). 동의 시트 제목 아래에 무엇을 하는지 안내한다. 앱 동작에 연결되지 않습니다."}}}},n=()=>{},C=e.jsxs(e.Fragment,{children:[e.jsx(g,{onPress:n}),e.jsx(B,{onPress:n}),e.jsx(L,{})]}),E=e.jsxs(e.Fragment,{children:[e.jsx(g,{onPress:n}),e.jsx(B,{onPress:n})]});function c({children:i}){const{width:d}=j();return e.jsx(S,{style:{width:Math.min(d,390),height:844},children:i})}function x({age:i=!1,terms:d=!1}){const[m,A]=p.useState(i),[l,h]=p.useState(d);return e.jsxs(c,{children:[e.jsx(u,{loginButtons:C,onLocal:n}),e.jsx(P,{visible:!0,ageChecked:m,termsChecked:l,onToggleAge:()=>A(!m),onToggleTerms:()=>h(!l),onViewTerms:n,onViewPrivacy:n,onAgree:n,onRequestClose:n})]})}const o={name:"1 첫 실행",render:()=>e.jsx(c,{children:e.jsx(u,{loginButtons:C,onLocal:n})})},s={name:"1 앱 설정에서 계정 연결",render:()=>e.jsx(c,{children:e.jsx(u,{loginButtons:C,onBack:n})})},r={name:"1 첫 실행, Android",render:()=>e.jsx(c,{children:e.jsx(u,{loginButtons:E,onLocal:n})})},t={name:"2 처음 만든 계정, 체크 전",render:()=>e.jsx(x,{})},a={name:"2 처음 만든 계정, 모두 체크",render:()=>e.jsx(x,{age:!0,terms:!0})},T=["Start","Settings","Android","ConsentEmpty","ConsentReady"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: '1 첫 실행',
  render: () => <Phone><AccountLoginScreen loginButtons={iosButtons} onLocal={noop} /></Phone>
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: '1 앱 설정에서 계정 연결',
  render: () => <Phone><AccountLoginScreen loginButtons={iosButtons} onBack={noop} /></Phone>
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: '1 첫 실행, Android',
  render: () => <Phone><AccountLoginScreen loginButtons={androidButtons} onLocal={noop} /></Phone>
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: '2 처음 만든 계정, 체크 전',
  render: () => <Consent />
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: '2 처음 만든 계정, 모두 체크',
  render: () => <Consent age terms />
}`,...a.parameters?.docs?.source}}};export{r as Android,t as ConsentEmpty,a as ConsentReady,s as Settings,o as Start,T as __namedExportsOrder,D as default};
