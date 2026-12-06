import{j as e,l as m,aA as W,a6 as q,a4 as s,aB as z}from"./iframe-CNdEAGd2.js";import{S as a,n as o}from"./frame-CnY24fp-.js";import"./preload-helper-PPVm8Dsz.js";const X={title:"Screens/Sticker Shop",globals:{viewport:{value:"phone",isRotated:!1}},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"스티커 묶음과 구매 (PRD 4.12, 2026-10-08 확정 시안 19판). 사기 전 확인, 실패, 체험 안내 문구는 Components/Dialog 「문구 모음」에 있다. 결제 팝업은 Apple, Google이, 보상형 광고는 AdMob이 그린다. 앱 동작에 연결되지 않습니다."}}}};function n({packs:r,selected:u="basic.book",days:f=5,initialMine:v=!1,initialOpen:_,initialFav:y=[]}){const[P,M]=m.useState(y),[R,H]=m.useState(v),[T,O]=m.useState(u),[N,G]=m.useState([_??u.split(".")[0]]);return e.jsx(W,{packs:r,mine:R,onChangeMine:H,selected:T,onSelect:O,openPacks:N,onToggle:C=>G(i=>q(i,C)),reward:{days:f,goal:7},onOpenPack:o,onDone:o,onBack:o,favorites:{ids:P,onToggle:C=>M(i=>i.includes(C)?i.filter(V=>V!==C):[C,...i])}})}const t=(r,u="2,200원")=>({...s(r,"locked"),...u?{price:u}:{}}),c=[s("basic","free"),s("snack_normal","owned"),t("objects_normal"),t("weather_normal")],I=r=>[s("basic","free"),s("snack_normal","owned"),s("objects_normal","trial",r),t("weather_normal")],J=[s("basic","free"),s("snack_normal","owned"),s("objects_normal","owned"),t("weather_normal")],D=t("objects_normal"),K=[0,4,7,2,9].map(r=>D.stickers[r]),d=(r,u,f,v=D)=>e.jsx(z,{pack:v,sample:K,adFree:r,reward:{days:u,goal:7},onBuy:o,onWatchAd:o,onTrial:o,onSubscribe:o,onBack:o,busy:f}),l={name:"1 기본 스티커",render:()=>e.jsx(a,{children:e.jsx(n,{packs:c})})},p={name:"1 기본 스티커, 내 스티커",render:()=>e.jsx(a,{children:e.jsx(n,{packs:c,initialMine:!0})})},w=["basic.book","snack_normal.cookie","basic.moon","objects_normal.mug"],g={name:"1 기본 스티커, 즐겨찾기 있음 (전체)",render:()=>e.jsx(a,{children:e.jsx(n,{packs:c,initialFav:w})})},B={name:"1 기본 스티커, 즐겨찾기 있음 (내 스티커)",render:()=>e.jsx(a,{children:e.jsx(n,{packs:c,initialFav:w,initialMine:!0})})},k={name:"1 기본 스티커, 즐겨찾기 비었음 (내 스티커)",render:()=>e.jsx(a,{children:e.jsx(n,{packs:c,initialFav:[],initialMine:!0})})},S={name:"1 기본 스티커, 붙인 날이 찼을 때",render:()=>e.jsx(a,{children:e.jsx(n,{packs:c,days:7})})},A={name:"1 기본 스티커, 3일 써 보는 중",render:()=>e.jsx(a,{children:e.jsx(n,{packs:I("3일 남음"),selected:"objects_normal.mug"})})},h={name:"2 묶음 화면",render:()=>e.jsx(a,{children:d(!1,5)})},E={name:"2 묶음 화면, 붙인 날이 찼을 때",render:()=>e.jsx(a,{children:d(!1,7)})},j={name:"2 묶음 화면, 광고 제거를 산 사람",render:()=>e.jsx(a,{children:d(!0,5)})},F={name:"2 묶음 화면, 가격을 못 받아 왔을 때",render:()=>e.jsx(a,{children:d(!1,5,void 0,t("objects_normal",null))})},x={name:"2 묶음 화면, 결제 기다리는 중",render:()=>e.jsx(a,{children:d(!1,5,"buy")})},b={name:"3 산 직후",render:()=>e.jsx(a,{children:e.jsx(n,{packs:J,initialOpen:"objects_normal"})})},Y=["Chooser","ChooserMine","ChooserFavorites","ChooserFavoritesMine","ChooserFavoritesEmpty","ChooserRewardReady","ChooserTrial","Pack","PackRewardReady","PackAdFree","PackNoPrice","PackBuying","ChooserBought"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '1 기본 스티커',
  render: () => <Stage><ChooserHost packs={owned} /></Stage>
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: '1 기본 스티커, 내 스티커',
  render: () => <Stage><ChooserHost packs={owned} initialMine /></Stage>
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '1 기본 스티커, 즐겨찾기 있음 (전체)',
  render: () => <Stage><ChooserHost packs={owned} initialFav={favs} /></Stage>
}`,...g.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: '1 기본 스티커, 즐겨찾기 있음 (내 스티커)',
  render: () => <Stage><ChooserHost packs={owned} initialFav={favs} initialMine /></Stage>
}`,...B.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '1 기본 스티커, 즐겨찾기 비었음 (내 스티커)',
  render: () => <Stage><ChooserHost packs={owned} initialFav={[]} initialMine /></Stage>
}`,...k.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: '1 기본 스티커, 붙인 날이 찼을 때',
  render: () => <Stage><ChooserHost packs={owned} days={7} /></Stage>
}`,...S.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '1 기본 스티커, 3일 써 보는 중',
  render: () => <Stage><ChooserHost packs={trying('3일 남음')} selected="objects_normal.mug" /></Stage>
}`,...A.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '2 묶음 화면',
  render: () => <Stage>{pack(false, 5)}</Stage>
}`,...h.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: '2 묶음 화면, 붙인 날이 찼을 때',
  render: () => <Stage>{pack(false, 7)}</Stage>
}`,...E.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '2 묶음 화면, 광고 제거를 산 사람',
  render: () => <Stage>{pack(true, 5)}</Stage>
}`,...j.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: '2 묶음 화면, 가격을 못 받아 왔을 때',
  render: () => <Stage>{pack(false, 5, undefined, locked('objects_normal', null))}</Stage>
}`,...F.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: '2 묶음 화면, 결제 기다리는 중',
  render: () => <Stage>{pack(false, 5, 'buy')}</Stage>
}`,...x.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: '3 산 직후',
  render: () => <Stage><ChooserHost packs={afterBuy} initialOpen="objects_normal" /></Stage>
}`,...b.parameters?.docs?.source}}};export{l as Chooser,b as ChooserBought,g as ChooserFavorites,k as ChooserFavoritesEmpty,B as ChooserFavoritesMine,p as ChooserMine,S as ChooserRewardReady,A as ChooserTrial,h as Pack,j as PackAdFree,x as PackBuying,F as PackNoPrice,E as PackRewardReady,Y as __namedExportsOrder,X as default};
