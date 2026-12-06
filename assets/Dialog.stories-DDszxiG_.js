import{t as e,e as h,j as o,aF as L,u as S,V as l,r as y,P as d,b0 as f,b1 as i,aC as t,a4 as n,b2 as x}from"./iframe-CNdEAGd2.js";import{d as v}from"./pocketAdapter-CGnr7LGS.js";import"./preload-helper-PPVm8Dsz.js";import"./board-BuxgwHw4.js";const r={confirmLast:a=>({title:e("dialog.confirmComplete"),description:a==="tally"?e("dialog.confirmLastTally"):e("dialog.confirmLastCalendar"),secondaryLabel:e("common.cancel"),primaryLabel:e("dialog.complete")}),get confirmManual(){return{title:e("dialog.confirmComplete"),description:e("dialog.confirmManual"),secondaryLabel:e("common.cancel"),primaryLabel:e("dialog.complete")}},completed:a=>({title:a==="period"?e("dialog.completedPeriodTitle"):e("dialog.completedBoardTitle"),description:e(a==="tally"?"dialog.completedTally":a==="period"?"dialog.completedPeriod":"dialog.completedOpen"),secondaryLabel:e("common.close"),primaryLabel:e("dialog.continue")}),get removeSticker(){return{title:e("dialog.removeStickerTitle"),description:e("dialog.removeStickerSlot"),secondaryLabel:e("common.cancel"),primaryLabel:e("dialog.remove")}},get removeStickerInRecord(){return{title:e("dialog.removeStickerTitle"),description:e("dialog.removeStickerRecord"),secondaryLabel:e("common.cancel"),primaryLabel:e("dialog.remove")}},deleteGoal:a=>({title:e("dialog.deleteGoalTitle"),description:a,secondaryLabel:e("common.cancel"),primaryLabel:e("common.delete")}),get afterWinter(){return{title:e("winter.afterTitle"),description:e("winter.afterBody"),secondaryLabel:e("winter.afterKeep"),primaryLabel:e("winter.afterChange")}},get unsaved(){return{title:e("dialog.unsavedTitle"),description:e("dialog.unsavedDescription"),primaryLabel:e("dialog.keepWriting"),secondaryLabel:e("dialog.leave")}},get photoDenied(){return{title:e("dialog.photoDeniedTitle"),description:e("dialog.photoDeniedDescription"),secondaryLabel:e("dialog.noteOnly"),primaryLabel:e("dialog.openSettings")}},get cameraDenied(){return{title:e("dialog.cameraDeniedTitle"),description:e("dialog.cameraDeniedDescription"),secondaryLabel:e("common.close"),primaryLabel:e("dialog.openSettings")}},get cameraUnavailable(){return{title:e("dialog.cameraUnavailableTitle"),description:e("dialog.cameraUnavailableDescription"),primaryLabel:e("common.ok")}},saveFailed:a=>({title:a,description:e("dialog.saveFailedDescription"),primaryLabel:e("common.ok")})},_={title:"Components/Dialog",component:h,args:{title:"목표 만들기",description:"＋를 눌러 목표를 만들어요",primaryLabel:"다음",secondaryLabel:"이전",onSkip:()=>{}},parameters:{docs:{description:{component:"같은 다이얼로그 표면의 tutorial/basic 변형입니다. 실제 Modal 호스트가 위치, 포커스, 닫기, 배경 차단을 담당합니다."}}}},u={args:{step:"1 / 5",secondaryDisabled:!0}},p={args:{step:"2 / 5",title:"스티커 고르기",description:"목표마다 스티커를 정해요"}},m={args:{step:"5 / 5",title:"완성한 판",description:"판을 다 채우면 완성! 완성한 뒤에도 빠진 칸과 기록을 고칠 수 있어요",primaryLabel:"시작하기",onSkip:void 0}};function k(a){const{width:s}=S();return o.jsx(l,{style:{width:Math.min(s,390),height:844,marginHorizontal:"auto",backgroundColor:y.color.screen,justifyContent:"center",padding:20},children:o.jsx(h,{...a})})}const g={name:"일반 화면, 중앙",args:{variant:"basic",...r.deleteGoal(v({stickers:6,records:2}))},parameters:{layout:"fullscreen",edgeToEdge:!0},render:a=>o.jsx(k,{...a})},C={name:"일반 화면, Modal 호스트",args:{variant:"basic",...r.unsaved},parameters:{layout:"fullscreen",edgeToEdge:!0},render:({variant:a,step:s,...b})=>o.jsx(L,{visible:!0,onRequestClose:()=>{},...b})},D={name:"일반 화면, 버튼 하나",args:{variant:"basic",single:!0,...r.saveFailed("저장하지 못했어요")},parameters:{layout:"fullscreen",edgeToEdge:!0},render:a=>o.jsx(k,{...a})},E=()=>[["목표, 판 (boardDialogs)",[["판, 마지막 칸 붙이기 전",r.confirmLast("tally")],["판, 기간 마지막 빈 날 붙이기 전",r.confirmLast("calendar")],["판, 완성 뒤 (적립판)",r.completed("tally")],["판, 완성 뒤 (종료일 지남)",r.completed("period")],["판, 완성 뒤 (수동 완성)",r.completed("open")],["판, 기록 있는 칸 떼기",r.removeSticker],["목표 설정, 수동 완성",r.confirmManual],["목표 설정, 삭제",r.deleteGoal(v({stickers:6,records:2}))],["목표 설정, 삭제 (붙인 것 없음)",r.deleteGoal(v({stickers:0,records:0}))],["고치는 화면, 저장 않고 나가기",r.unsaved],["저장 실패",r.saveFailed("저장하지 못했어요")],["겨울 숲, 12월이 지난 뒤 처음 열 때 (시즌마다 한 번)",r.afterWinter]]],["기록 (boardDialogs)",[["기록, 스티커 떼기",r.removeStickerInRecord],["기록, 사진 권한 없음",r.photoDenied],["기록, 카메라 권한 없음",r.cameraDenied],["기록, 카메라를 열 수 없음",r.cameraUnavailable]]],["계정 (accountDialogs)",[["앱 열 때, 로그인 필요",i.session],["앱 열 때, 약관 변경",i.termsChanged("10월 15일")],["앱 열 때, 처리방침 변경",i.privacyChanged("11월 25일")],["새 계정 동의, 그만하기",i.quitSignup],["새 계정 동의, 계정을 못 지움",i.quitFailed],["로그인, 만 14세 미만 구간(미국 나이 확인, 임시 문구)",i.underAge],["복원, 실패",i.restoreFailed],["로그아웃, 확인",i.logout],["로그아웃, 백업 중",{...i.logout,loading:!0}],["로그아웃, 백업 실패",i.logoutFailed],["로그아웃, 백업할 수 없는 기록",i.logoutHeld(2)],["계정 삭제, 최종 확인",i.deleteAccount],["계정 삭제, 삭제 중",{...i.deleteAccount,loading:!0}],["계정 삭제, 실패",i.deleteFailed],["계정 삭제, 로그인이 풀려 있음",i.deleteNeedsLogin]]],["스티커 묶음, 구매 (stickerShopDialogs)",[["묶음, 사기 전 확인",t.confirmBuy(n("objects_normal","locked").label,n("objects_normal","locked").stickers.length,"2,200원")],["묶음, 사기 전 확인 (가격을 못 받아 왔을 때)",t.confirmBuy(n("objects_normal","locked").label,n("objects_normal","locked").stickers.length)],["겨울 숲, 크리스마스 묶음 안내 (11월과 12월, 시즌마다 처음 한 번)",t.christmasPromo],["묶음, 산 직후",t.bought(n("objects_normal","locked").label)],["묶음, 결제 실패",t.buyFailed],["묶음, 보호자 승인 기다림",t.purchasePending],["묶음, 광고를 못 불러옴",t.adUnavailable],["묶음, 광고를 다 본 뒤",t.adTrialStarted(e("shop.trialEnd",!1,23,0))],["묶음, 오늘 광고를 다 봤을 때",t.adLimit(e("shop.trialEnd",!1,0,0))],["판, 체험이 끝난 뒤 붙이려 할 때",t.trialEnded("3일")],["판, 구독이 끝난 뒤 붙이려 할 때",t.subscriptionEnded],["설정, 광고 제거 사기 전",t.confirmAdFree("5,500원")],["설정, 광고 제거 실패",t.adFreeFailed],["설정, 구매 복원 찾음",t.restoreDone([e("sub.title"),e("shop.packTitle",n("snack_normal","locked").label),e("shop.packTitle",n("objects_normal","locked").label),e("shop.adFree")])],["설정, 구매 복원 없음",t.restoreNone],["설정, 구매 복원 실패",t.restoreFailed],["구독, 구독한 직후",t.subscribed],["구독, 구독 실패",t.subscribeFailed]]],["도움말과 정보 (contactDialogs)",[["문의하기, 메일 앱을 열지 못함",x.noMail("chagok.app.help@gmail.com")]]]];function j(){const a={color:y.color.buttonText};return o.jsx(l,{style:{gap:40,padding:16,backgroundColor:y.color.screen},children:E().map(([s,b])=>o.jsxs(l,{style:{gap:16},children:[o.jsx(d,{variant:"title",children:s}),o.jsxs(l,{style:{flexDirection:"row",flexWrap:"wrap",gap:24,alignItems:"flex-start"},children:[b.map(([A,B])=>o.jsxs(l,{style:{width:350,gap:8},children:[o.jsx(d,{variant:"caption",style:a,children:A}),o.jsx(h,{variant:"basic",...B,single:B.single??B.secondaryLabel===void 0})]},A)),s.startsWith("계정")&&o.jsxs(l,{style:{width:350,gap:8},children:[o.jsx(d,{variant:"caption",style:a,children:"복원, 기록 가져오는 중 (버튼 없음)"}),o.jsx(f,{...i.restoring})]}),s.startsWith("계정")&&o.jsxs(l,{style:{width:350,gap:8},children:[o.jsx(d,{variant:"caption",style:a,children:"로그인, 로그인하는 중 (버튼 없음)"}),o.jsx(f,{...i.signingIn})]})]})]},s))})}const c={name:"문구 모음",parameters:{layout:"fullscreen"},render:()=>o.jsx(j,{})},M=["FirstStep","StickerStep","LastStep","Basic","BasicModal","BasicSingle","Copy"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    step: '1 / 5',
    secondaryDisabled: true
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    step: '2 / 5',
    title: '스티커 고르기',
    description: '목표마다 스티커를 정해요'
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    step: '5 / 5',
    title: '완성한 판',
    description: '판을 다 채우면 완성! 완성한 뒤에도 빠진 칸과 기록을 고칠 수 있어요',
    primaryLabel: '시작하기',
    onSkip: undefined
  }
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '문구 모음',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <Catalog />
}`,...c.parameters?.docs?.source},description:{story:"앱의 확인 창. 문구를 바꾸면 이 표가 같이 바뀐다 — 화면마다 다이얼로그 스토리를 따로 두지 않는다. 함께 목표 창(togetherDialogs)은 Screens/함께 목표에 있다.",...c.parameters?.docs?.description}}};export{g as Basic,C as BasicModal,D as BasicSingle,c as Copy,u as FirstStep,m as LastStep,p as StickerStep,M as __namedExportsOrder,_ as default};
