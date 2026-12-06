import{j as e,T as S,U as D,V as A,W as t,l as x,X as b,P as j,r as L}from"./iframe-CNdEAGd2.js";import{S as o,a,n}from"./frame-CnY24fp-.js";import"./preload-helper-PPVm8Dsz.js";const F={title:"Screens/Account backup",globals:{viewport:{value:"phone",isRotated:!1}},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"계정, 백업 화면 (2026-10-01 확정 시안). 설정은 2026-10-12부터 하단 「설정」 탭이다. 로그아웃, 복원, 삭제, 구매 확인 창 문구는 Components/Dialog 「문구 모음」에 있다. 앱 동작에 연결되지 않습니다."}}}},k=L.color;function r({children:m}){return e.jsx(A,{style:{marginTop:8},children:e.jsx(j,{variant:"caption",style:{color:k.buttonText},children:`▸ ${m}`})})}function E(){const[m,B]=x.useState("server");return e.jsx(b,{value:m,onChange:B,onConfirm:n,onBack:n,server:{goals:4,stickers:38,goalNames:["책 읽기","매일 산책하기","물 여덟 잔 마시기","일기 쓰기"],updatedAt:"9월 27일"},device:{goals:2,stickers:12,goalNames:["물 여덟 잔 마시기","일기 쓰기"],updatedAt:"9월 28일"}})}const s={name:"2 설정, 연결됨",render:()=>e.jsx(o,{tab:"settings",children:e.jsx(a,{})})},u={name:"2 설정, 계정 칸 상태별",render:()=>e.jsx(o,{auto:!0,children:e.jsxs(A,{style:{padding:20,gap:12},children:[e.jsx(r,{children:"계정 없음"}),e.jsx(t,{status:{state:"local"},onConnect:n,onLogin:n,onLogout:n,onDelete:n}),e.jsx(r,{children:"백업 못 한 기록"}),e.jsx(t,{status:{state:"pending",provider:"Apple"},onConnect:n,onLogin:n,onLogout:n,onDelete:n,onBlocked:n}),e.jsx(r,{children:"첫 백업 중"}),e.jsx(t,{status:{state:"firstBackup",provider:"Google"},onConnect:n,onLogin:n,onLogout:n,onDelete:n,onBlocked:n}),e.jsx(r,{children:"기록 가져오는 중"}),e.jsx(t,{status:{state:"restoring",provider:"Apple"},onConnect:n,onLogin:n,onLogout:n,onDelete:n,onBlocked:n}),e.jsx(r,{children:"로그인 필요"}),e.jsx(t,{status:{state:"needsLogin",provider:"Apple"},onConnect:n,onLogin:n,onLogout:n,onDelete:n})]})})},c={name:"3 복원 충돌",render:()=>e.jsx(o,{children:e.jsx(E,{})})},C={name:"6 계정 삭제, 내용 확인",render:()=>e.jsx(o,{children:e.jsx(S,{onDelete:n,onCancel:n,onBack:n})})},i={name:"6 계정 삭제, 완료",render:()=>e.jsx(o,{children:e.jsx(D,{onDone:n})})},p={name:"8 구매, 광고 제거를 산 뒤",render:()=>e.jsx(o,{tab:"settings",children:e.jsx(a,{adFree:!0})})},l={name:"8 구매 복원, 기다리는 중",render:()=>e.jsx(o,{tab:"settings",children:e.jsx(a,{busy:"restore"})})},d={name:"8 광고 제거, 가격을 못 받아 왔을 때",render:()=>e.jsx(o,{tab:"settings",children:e.jsx(a,{price:null})})},g={name:"8 광고 제거, 결제 기다리는 중",render:()=>e.jsx(o,{tab:"settings",children:e.jsx(a,{busy:"adFree"})})},y=["SettingsSynced","SettingsStates","RestoreConflict","DeleteConfirm","DeleteDone","SettingsAdFree","RestoreWaiting","AdFreeNoPrice","AdFreeWaiting"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: '2 설정, 연결됨',
  render: () => <Stage tab="settings"><SettingsTab /></Stage>
}`,...s.parameters?.docs?.source},description:{story:"로그인해 있으면 계정 칸 맨 아래에 「차단한 사람」 줄이 있다 (PRD 4.15)",...s.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: '2 설정, 계정 칸 상태별',
  render: () => <Stage auto><View style={{
      padding: 20,
      gap: 12
    }}>
  <Label>계정 없음</Label>
  <AccountBackupPanel status={{
        state: 'local'
      }} onConnect={noop} onLogin={noop} onLogout={noop} onDelete={noop} />
  <Label>백업 못 한 기록</Label>
  <AccountBackupPanel status={{
        state: 'pending',
        provider: 'Apple'
      }} onConnect={noop} onLogin={noop} onLogout={noop} onDelete={noop} onBlocked={noop} />
  <Label>첫 백업 중</Label>
  <AccountBackupPanel status={{
        state: 'firstBackup',
        provider: 'Google'
      }} onConnect={noop} onLogin={noop} onLogout={noop} onDelete={noop} onBlocked={noop} />
  <Label>기록 가져오는 중</Label>
  <AccountBackupPanel status={{
        state: 'restoring',
        provider: 'Apple'
      }} onConnect={noop} onLogin={noop} onLogout={noop} onDelete={noop} onBlocked={noop} />
  <Label>로그인 필요</Label>
  <AccountBackupPanel status={{
        state: 'needsLogin',
        provider: 'Apple'
      }} onConnect={noop} onLogin={noop} onLogout={noop} onDelete={noop} />
</View></Stage>
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '3 복원 충돌',
  render: () => <Stage><Conflict /></Stage>
}`,...c.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '6 계정 삭제, 내용 확인',
  render: () => <Stage><DeleteAccountScreen onDelete={noop} onCancel={noop} onBack={noop} /></Stage>
}`,...C.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: '6 계정 삭제, 완료',
  render: () => <Stage><AccountDeletedScreen onDone={noop} /></Stage>
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: '8 구매, 광고 제거를 산 뒤',
  render: () => <Stage tab="settings"><SettingsTab adFree /></Stage>
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '8 구매 복원, 기다리는 중',
  render: () => <Stage tab="settings"><SettingsTab busy="restore" /></Stage>
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '8 광고 제거, 가격을 못 받아 왔을 때',
  render: () => <Stage tab="settings"><SettingsTab price={null} /></Stage>
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '8 광고 제거, 결제 기다리는 중',
  render: () => <Stage tab="settings"><SettingsTab busy="adFree" /></Stage>
}`,...g.parameters?.docs?.source}}};export{d as AdFreeNoPrice,g as AdFreeWaiting,C as DeleteConfirm,i as DeleteDone,c as RestoreConflict,l as RestoreWaiting,p as SettingsAdFree,u as SettingsStates,s as SettingsSynced,y as __namedExportsOrder,F as default};
