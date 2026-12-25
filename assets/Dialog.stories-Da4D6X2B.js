import{t as e,j as r,V as l,r as B,bd as j,e as k,aH as F,u as P,P as p,be as x,bf as n,aE as o,a6 as d,bg as _,bh as M}from"./iframe-DGVZiK8X.js";import{a as W}from"./WinterTree-7c8UKckm.js";import{W as G}from"./WinterForestScene-CVpH9Dcw.js";import{n as A}from"./look-B2Dp5K1a.js";import{d as f}from"./pocketAdapter-Bf22e_bm.js";import"./preload-helper-PPVm8Dsz.js";import"./board-C4sXsR96.js";const t={confirmLast:a=>({title:e("dialog.confirmComplete"),description:a==="tally"?e("dialog.confirmLastTally"):e("dialog.confirmLastCalendar"),secondaryLabel:e("common.cancel"),primaryLabel:e("dialog.complete")}),get confirmManual(){return{title:e("dialog.confirmComplete"),description:e("dialog.confirmManual"),secondaryLabel:e("common.cancel"),primaryLabel:e("dialog.complete")}},completed:a=>({title:a==="period"?e("dialog.completedPeriodTitle"):e("dialog.completedBoardTitle"),description:e(a==="tally"?"dialog.completedTally":a==="period"?"dialog.completedPeriod":"dialog.completedOpen"),secondaryLabel:e("common.close"),primaryLabel:e("dialog.continue")}),get removeSticker(){return{title:e("dialog.removeStickerTitle"),description:e("dialog.removeStickerSlot"),secondaryLabel:e("common.cancel"),primaryLabel:e("dialog.remove")}},get removeStickerInRecord(){return{title:e("dialog.removeStickerTitle"),description:e("dialog.removeStickerRecord"),secondaryLabel:e("common.cancel"),primaryLabel:e("dialog.remove")}},deleteGoal:a=>({title:e("dialog.deleteGoalTitle"),description:a,secondaryLabel:e("common.cancel"),primaryLabel:e("common.delete")}),get afterWinter(){return{title:e("winter.afterTitle"),description:e("winter.afterBody"),secondaryLabel:e("winter.afterKeep"),primaryLabel:e("winter.afterChange")}},get unsaved(){return{title:e("dialog.unsavedTitle"),description:e("dialog.unsavedDescription"),primaryLabel:e("dialog.keepWriting"),secondaryLabel:e("dialog.leave")}},get photoDenied(){return{title:e("dialog.photoDeniedTitle"),description:e("dialog.photoDeniedDescription"),secondaryLabel:e("dialog.noteOnly"),primaryLabel:e("dialog.openSettings")}},get cameraDenied(){return{title:e("dialog.cameraDeniedTitle"),description:e("dialog.cameraDeniedDescription"),secondaryLabel:e("common.close"),primaryLabel:e("dialog.openSettings")}},get cameraUnavailable(){return{title:e("dialog.cameraUnavailableTitle"),description:e("dialog.cameraUnavailableDescription"),primaryLabel:e("common.ok")}},saveFailed:a=>({title:a,description:e("dialog.saveFailedDescription"),primaryLabel:e("common.ok")})},u=()=>{},L=["basic.clover","weather_normal.sun","life_normal.piggy","basic.star","weather_normal.blossom","snack_normal.cake","emotions_normal.love"],E=390,S=.73,H=-72,O=226;function $(){return[["example.reading",7],["example.water",5],["example.walkEveryEvening",4]].map(([a,i],s)=>({id:`example-${s}`,name:e(a),lit:i*4,done:!1,emptySlots:[],ornaments:Array.from({length:i},(v,c)=>({slot:c,key:`${s}-${c}`,sticker:L[(c+s*2)%L.length]}))}))}function I({look:a}){return r.jsx(l,{pointerEvents:"none",accessible:!1,"aria-hidden":!0,accessibilityElementsHidden:!0,importantForAccessibility:"no-hide-descendants",style:{width:"100%",maxWidth:E*S,height:O,borderWidth:2,borderColor:B.color.ink,overflow:"hidden"},children:r.jsx(l,{style:{position:"absolute",left:"50%",marginLeft:-284.7/2,top:H,width:E,transformOrigin:"top left",transform:[{scale:S}]},children:r.jsx(j.Provider,{value:!0,children:r.jsx(W.Provider,{value:a,children:r.jsx(G,{trees:$(),front:0,onFrontChange:u,onPressTree:u,onPressOrnament:u,onLongPressOrnament:u,onPressSign:u,onPressGear:u})})})})})}function T(a,i){const s={art:r.jsx(I,{look:a}),title:e("newTheme.title",e(`theme.${a.id}`))};return i==="applied"?{...s,description:`${e(`newTheme.${a.id}`)}
${e("newTheme.canChange")}`,secondaryLabel:e("newTheme.others"),primaryLabel:e("newTheme.good")}:{...s,description:e("newTheme.kept"),secondaryLabel:e("newTheme.keep"),primaryLabel:e("newTheme.try")}}const X={title:"Components/Dialog",component:k,args:{title:"목표 만들기",description:"＋를 눌러 목표를 만들어요",primaryLabel:"다음",secondaryLabel:"이전",onSkip:()=>{}},parameters:{docs:{description:{component:"같은 다이얼로그 표면의 tutorial/basic 변형입니다. 실제 Modal 호스트가 위치, 포커스, 닫기, 배경 차단을 담당합니다."}}}},g={args:{step:"1 / 5",secondaryDisabled:!0}},C={args:{step:"2 / 5",title:"스티커 고르기",description:"목표마다 스티커를 정해요"}},b={args:{step:"5 / 5",title:"완성한 판",description:"판을 다 채우면 완성! 완성한 뒤에도 빠진 칸과 기록을 고칠 수 있어요",primaryLabel:"시작하기",onSkip:void 0}};function w(a){const{width:i}=P();return r.jsx(l,{style:{width:Math.min(i,390),height:844,marginHorizontal:"auto",backgroundColor:B.color.screen,justifyContent:"center",padding:20},children:r.jsx(k,{...a})})}const y={name:"일반 화면, 중앙",args:{variant:"basic",...t.deleteGoal(f({stickers:6,records:2}))},parameters:{layout:"fullscreen",edgeToEdge:!0},render:a=>r.jsx(w,{...a})},D={name:"일반 화면, Modal 호스트",args:{variant:"basic",...t.unsaved},parameters:{layout:"fullscreen",edgeToEdge:!0},render:({variant:a,step:i,...s})=>r.jsx(F,{visible:!0,onRequestClose:()=>{},...s})},h={name:"일반 화면, 버튼 하나",args:{variant:"basic",single:!0,...t.saveFailed("저장하지 못했어요")},parameters:{layout:"fullscreen",edgeToEdge:!0},render:a=>r.jsx(w,{...a})},R=()=>[["목표, 판 (boardDialogs)",[["판, 마지막 칸 붙이기 전",t.confirmLast("tally")],["판, 기간 마지막 빈 날 붙이기 전",t.confirmLast("calendar")],["판, 완성 뒤 (적립판)",t.completed("tally")],["판, 완성 뒤 (종료일 지남)",t.completed("period")],["판, 완성 뒤 (수동 완성)",t.completed("open")],["판, 기록 있는 칸 떼기",t.removeSticker],["목표 설정, 수동 완성",t.confirmManual],["목표 설정, 삭제",t.deleteGoal(f({stickers:6,records:2}))],["목표 설정, 삭제 (붙인 것 없음)",t.deleteGoal(f({stickers:0,records:0}))],["고치는 화면, 저장 않고 나가기",t.unsaved],["저장 실패",t.saveFailed("저장하지 못했어요")],["겨울 숲, 12월이 지난 뒤 처음 열 때 (시즌마다 한 번)",t.afterWinter]]],["기록 (boardDialogs)",[["기록, 스티커 떼기",t.removeStickerInRecord],["기록, 사진 권한 없음",t.photoDenied],["기록, 카메라 권한 없음",t.cameraDenied],["기록, 카메라를 열 수 없음",t.cameraUnavailable]]],["계정 (accountDialogs)",[["앱 열 때, 로그인 필요",n.session],["앱 열 때, 약관 변경",n.termsChanged("10월 15일")],["앱 열 때, 처리방침 변경",n.privacyChanged("11월 25일")],["새 계정 동의, 그만하기",n.quitSignup],["새 계정 동의, 계정을 못 지움",n.quitFailed],["로그인, 만 14세 미만 구간(미국 나이 확인, 임시 문구)",n.underAge],["복원, 실패",n.restoreFailed],["로그아웃, 확인",n.logout],["로그아웃, 백업 중",{...n.logout,loading:!0}],["로그아웃, 백업 실패",n.logoutFailed],["로그아웃, 백업할 수 없는 기록",n.logoutHeld(2)],["계정 삭제, 최종 확인",n.deleteAccount],["계정 삭제, 삭제 중",{...n.deleteAccount,loading:!0}],["계정 삭제, 실패",n.deleteFailed],["계정 삭제, 로그인이 풀려 있음",n.deleteNeedsLogin]]],["스티커 묶음, 구매 (stickerShopDialogs)",[["묶음, 사기 전 확인",o.confirmBuy(d("objects_normal","locked").label,d("objects_normal","locked").stickers.length,"2,200원")],["묶음, 사기 전 확인 (가격을 못 받아 왔을 때)",o.confirmBuy(d("objects_normal","locked").label,d("objects_normal","locked").stickers.length)],["겨울 숲, 크리스마스 묶음 안내 (11월과 12월, 시즌마다 처음 한 번)",o.christmasPromo],["새 스티커 묶음 안내 (가장 최근 묶음, 전부터 쓰던 사람에게 묶음마다 한 번)",o.newPackPromo("life_normal",_("life_normal"))],["새 테마 알림 (고른 적이 없어 새 테마로 바뀐 사람에게 테마마다 한 번)",T(A,"applied")],["새 테마 알림 (직접 고른 테마가 그대로인 사람)",T(A,"kept")],["묶음, 산 직후",o.bought(d("objects_normal","locked").label)],["묶음, 결제 실패",o.buyFailed],["묶음, 보호자 승인 기다림",o.purchasePending],["묶음, 광고를 못 불러옴",o.adUnavailable],["묶음, 광고를 다 본 뒤",o.adTrialStarted(e("shop.trialEnd",!1,23,0))],["묶음, 오늘 광고를 다 봤을 때",o.adLimit(e("shop.trialEnd",!1,0,0))],["판, 체험이 끝난 뒤 붙이려 할 때",o.trialEnded("3일")],["판, 구독이 끝난 뒤 붙이려 할 때",o.subscriptionEnded],["설정, 광고 제거 사기 전",o.confirmAdFree("5,500원")],["설정, 광고 제거 실패",o.adFreeFailed],["설정, 구매 복원 찾음",o.restoreDone([e("sub.title"),e("shop.packTitle",d("snack_normal","locked").label),e("shop.packTitle",d("objects_normal","locked").label),e("shop.adFree")])],["설정, 구매 복원 없음",o.restoreNone],["설정, 구매 복원 실패",o.restoreFailed],["구독, 구독한 직후",o.subscribed],["구독, 구독 실패",o.subscribeFailed]]],["도움말과 정보 (contactDialogs)",[["문의하기, 메일 앱을 열지 못함",M.noMail("chagok.app.help@gmail.com")]]]];function U(){const a={color:B.color.buttonText};return r.jsx(l,{style:{gap:40,padding:16,backgroundColor:B.color.screen},children:R().map(([i,s])=>r.jsxs(l,{style:{gap:16},children:[r.jsx(p,{variant:"title",children:i}),r.jsxs(l,{style:{flexDirection:"row",flexWrap:"wrap",gap:24,alignItems:"flex-start"},children:[s.map(([v,c])=>r.jsxs(l,{style:{width:350,gap:8},children:[r.jsx(p,{variant:"caption",style:a,children:v}),r.jsx(k,{variant:"basic",...c,single:c.single??c.secondaryLabel===void 0})]},v)),i.startsWith("계정")&&r.jsxs(l,{style:{width:350,gap:8},children:[r.jsx(p,{variant:"caption",style:a,children:"복원, 기록 가져오는 중 (버튼 없음)"}),r.jsx(x,{...n.restoring})]}),i.startsWith("계정")&&r.jsxs(l,{style:{width:350,gap:8},children:[r.jsx(p,{variant:"caption",style:a,children:"로그인, 로그인하는 중 (버튼 없음)"}),r.jsx(x,{...n.signingIn})]})]})]},i))})}const m={name:"문구 모음",parameters:{layout:"fullscreen"},render:()=>r.jsx(U,{})},Y=["FirstStep","StickerStep","LastStep","Basic","BasicModal","BasicSingle","Copy"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    step: '1 / 5',
    secondaryDisabled: true
  }
}`,...g.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    step: '2 / 5',
    title: '스티커 고르기',
    description: '목표마다 스티커를 정해요'
  }
}`,...C.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    step: '5 / 5',
    title: '완성한 판',
    description: '판을 다 채우면 완성! 완성한 뒤에도 빠진 칸과 기록을 고칠 수 있어요',
    primaryLabel: '시작하기',
    onSkip: undefined
  }
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: '일반 화면, 중앙',
  args: {
    variant: 'basic',
    ...boardDialogs.deleteGoal(deleteDescription({
      stickers: 6,
      records: 2
    }))
  },
  parameters: {
    layout: 'fullscreen',
    edgeToEdge: true
  },
  render: args => <CenteredPreview {...args} />
}`,...y.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: '일반 화면, Modal 호스트',
  args: {
    variant: 'basic',
    ...boardDialogs.unsaved
  },
  parameters: {
    layout: 'fullscreen',
    edgeToEdge: true
  },
  render: ({
    variant: _variant,
    step: _step,
    ...args
  }) => <PixelDialogModal visible onRequestClose={() => {}} {...args} />
}`,...D.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '일반 화면, 버튼 하나',
  args: {
    variant: 'basic',
    single: true,
    ...boardDialogs.saveFailed('저장하지 못했어요')
  },
  parameters: {
    layout: 'fullscreen',
    edgeToEdge: true
  },
  render: args => <CenteredPreview {...args} />
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: '문구 모음',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <Catalog />
}`,...m.parameters?.docs?.source},description:{story:"앱의 확인 창. 문구를 바꾸면 이 표가 같이 바뀐다 — 화면마다 다이얼로그 스토리를 따로 두지 않는다. 함께 목표 창(togetherDialogs)은 Screens/함께 목표에 있다.",...m.parameters?.docs?.description}}};export{y as Basic,D as BasicModal,h as BasicSingle,m as Copy,g as FirstStep,b as LastStep,C as StickerStep,Y as __namedExportsOrder,X as default};
