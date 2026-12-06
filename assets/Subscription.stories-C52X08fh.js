import{j as e,V as A,r as j,e as h,aC as k,l as S,a5 as E,a6 as f,a4 as b,aD as v}from"./iframe-CNdEAGd2.js";import{S as n,n as r,a as C}from"./frame-CnY24fp-.js";import"./preload-helper-PPVm8Dsz.js";const V={title:"Screens/Subscription",globals:{viewport:{value:"phone",isRotated:!1}},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"구독 (2026-11-02 구독 흐름 시안 1판 확정). 가격과 날짜는 예시이고 앱에서는 스토어 값으로 만든다."}}}},P={price:"4,900원",range:"2026.11.02 ~ 2026.12.01",next:"2026년 12월 2일"},T={price:"24,900원",savePercent:57,saveAmount:"33,900원",range:"2026.11.02 ~ 2027.11.01",next:"2027년 11월 2일"},g=(m={})=>e.jsx(n,{auto:!0,children:e.jsx(v,{month:P,year:T,onSubscribe:r,onRestore:r,onTerms:r,onPrivacy:r,onBack:r,...m})}),s={name:"1 구독 화면",render:()=>g()},a={name:"1 구독 화면, 목표 탭 [+]에서 열었을 때",render:()=>g({goalLimit:!0})},t={name:"1 구독 화면, 결제 기다리는 중",render:()=>g({busy:"year"})},o={name:"2 앱 설정, 구독 전",render:()=>e.jsx(n,{tab:"settings",children:e.jsx(C,{subscription:{state:"none"}})})},c={name:"2 앱 설정, 구독 중",render:()=>e.jsx(n,{tab:"settings",children:e.jsx(C,{subscription:{state:"active",plan:"year",date:"2027년 11월 2일"}})})},i={name:"2 앱 설정, 해지 예약",render:()=>e.jsx(n,{tab:"settings",children:e.jsx(C,{subscription:{state:"cancelling",plan:"month",date:"2026년 12월 1일"}})})};function w(){const[m,D]=S.useState(!1),[x,B]=S.useState(["christmas_normal"]),p=l=>b(l,"trial");return e.jsx(E,{packs:[b("basic","free"),p("christmas_normal"),p("study_normal"),p("food_normal")],mine:m,onChangeMine:D,openPacks:x,onToggle:l=>B(y=>f(y,l)),reward:{days:5,goal:7},onOpenPack:r,hideReward:!0})}const u={name:"3 스티커 탭, 구독 중",render:()=>e.jsx(n,{tab:"stickers",children:e.jsx(w,{})})},d={name:"4 구독이 끝난 뒤",render:()=>e.jsx(n,{children:e.jsx(A,{style:{flex:1,justifyContent:"center",padding:16,backgroundColor:j.color.screen},children:e.jsx(h,{variant:"basic",...k.subscriptionEnded,onPrimary:r,onSecondary:r})})})},O=["Subscribe","SubscribeGoalLimit","SubscribeBuying","SettingsNone","SettingsActive","SettingsCancelling","StickersSubscribed","Ended"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: '1 구독 화면',
  render: () => screen()
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: '1 구독 화면, 목표 탭 [+]에서 열었을 때',
  render: () => screen({
    goalLimit: true
  })
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: '1 구독 화면, 결제 기다리는 중',
  render: () => screen({
    busy: 'year'
  })
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: '2 앱 설정, 구독 전',
  render: () => <Stage tab="settings"><SettingsTab subscription={{
      state: 'none'
    }} /></Stage>
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '2 앱 설정, 구독 중',
  render: () => <Stage tab="settings"><SettingsTab subscription={{
      state: 'active',
      plan: 'year',
      date: '2027년 11월 2일'
    }} /></Stage>
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: '2 앱 설정, 해지 예약',
  render: () => <Stage tab="settings"><SettingsTab subscription={{
      state: 'cancelling',
      plan: 'month',
      date: '2026년 12월 1일'
    }} /></Stage>
}`,...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: '3 스티커 탭, 구독 중',
  render: () => <Stage tab="stickers"><Collection /></Stage>
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '4 구독이 끝난 뒤',
  render: () => <Stage><View style={{
      flex: 1,
      justifyContent: 'center',
      padding: 16,
      backgroundColor: retro.color.screen
    }}><PixelDialog variant="basic" {...stickerShopDialogs.subscriptionEnded} onPrimary={noop} onSecondary={noop} /></View></Stage>
}`,...d.parameters?.docs?.source}}};export{d as Ended,c as SettingsActive,i as SettingsCancelling,o as SettingsNone,u as StickersSubscribed,s as Subscribe,t as SubscribeBuying,a as SubscribeGoalLimit,O as __namedExportsOrder,V as default};
