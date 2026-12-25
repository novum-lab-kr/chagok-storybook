import{j as e,aG as Ze,aH as g,aI as c,aJ as h,aK as Pe,aL as je,aM as Fe,aN as er,t,a3 as rr,ap as Me,aq as Ne,a0 as G,aO as Te,l as A,an as or,Q as ar,T as nr,aP as Le,f as qe,V as ur,r as sr,aQ as tr,ao as Cr,P as ir}from"./iframe-DGVZiK8X.js";import{b as Ee,h as Ie,G as We,g as cr}from"./board-C4sXsR96.js";import{l as dr,b as Ge}from"./pocketAdapter-Bf22e_bm.js";import{A as lr}from"./appleButton-Xs5qlMKc.js";import{S as a,n as r}from"./frame-Bggxf7F2.js";import{T as b,c as Oe,b as K,a as ke,g as W,d as mr,s as Ke}from"./goals-C0C_2iLN.js";import"./preload-helper-PPVm8Dsz.js";const Fr={title:"Screens/함께 목표",globals:{viewport:{value:"phone",isRotated:!1}},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"함께 목표: 만들기, 초대 받기, 각자 판과 한 판, 친구 판 크게, 목표 설정의 함께하는 사람과 문제가 있을 때, 차단. 친구 판에는 칸 수, %, 순위를 쓰지 않는다. 휴대폰 공유 창은 OS 화면이라 그리지 않는다. 앱 동작에 연결되지 않습니다."}}}},_e=sr.color,pr={color:_e.buttonText};function Br({children:o}){return e.jsx(ir,{variant:"caption",style:pr,children:o})}const C={id:"walk30",mode:"each",name:"11월 만 보 걷기",boardType:"tally",totalSlots:30,defaultStickerId:"basic.flame",createdAt:new Date(2026,8,1).getTime(),endDate:null,completedAt:null},s={name:"나래",sticker:"basic.flame"},_=6,He=o=>new Set(Array.from({length:o},(n,u)=>u+1)),B=o=>({kind:"tally",total:30,filled:He(o)}),i=(o,n,u,d)=>({id:o,name:n,sticker:u,board:d}),l=[i("jiwoo","지우","basic.flower",B(18)),i("min","민","basic.star",B(9)),i("haneul","하늘","basic.cat",B(13)),i("sora","소라","basic.music",B(7)),i("doyoon","도윤","basic.book",B(21))],xe=o=>new Set(o.map(n=>`2026-09-${String(n).padStart(2,"0")}`)),E=o=>({kind:"calendar",today:b,start:"2026-09-10",dates:xe(o)}),gr=[i("jiwoo","지우","basic.star",E([20,21,22,24,25,27,28,29])),i("min","민","basic.cat",E([21,23,26,28])),i("haneul","하늘","basic.moon",E([20,22,24,27,29])),i("sora","소라","basic.music",E([25,29])),i("doyoon","도윤","basic.book",E([20,21,22,23,24,25,26,27,28]))];function x({friends:o=l,owner:n=!0}){return e.jsx(G,{...K(C,ke(C,11),{recorded:new Set([10])}),title:C.name,name:t("together.myBoard"),hideProgress:!0,boardRows:2,below:e.jsx(Te,{friends:o,onOpen:r,onResend:n?r:void 0}),onBack:r,onSettings:r})}function fe(){return e.jsx(G,{...K(W.water,Ke.water),title:W.water.name,name:t("together.myBoard"),hideProgress:!0,boardRows:2,below:e.jsx(Te,{friends:gr,onOpen:r,onResend:r}),onBack:r,onSettings:r})}const Dr={1:"basic.flame",2:"basic.flower",3:"basic.flower",4:"basic.star",5:"basic.flame",6:"basic.cat",7:"basic.flower",8:"basic.flame",9:"basic.star",10:"basic.star",11:"basic.flame",12:"basic.flower",13:"basic.cat"},Sr=o=>[{id:"me",...s,me:!0},...l.slice(0,3)].map(n=>({...n,placed:Object.values(o).filter(u=>u===n.sticker).length}));function be({hidden:o,waiting:n=!1}){const u=K(C,[]),d=n?{1:s.sticker,2:s.sticker,3:s.sticker}:Object.fromEntries(Object.entries(Dr).filter(([D])=>!o?.has(Number(D)))),p=u.board.kind==="tally"?{...u.board,filled:d,hidden:o,recorded:new Set([1,5])}:u.board;return e.jsx(G,{...u,board:p,title:C.name,name:t("together.ourBoard"),hideProgress:!0,boardRows:4,members:e.jsx(qe,{people:[{id:"me",...s,me:!0},...n?[]:l.slice(0,3)]}),above:n?e.jsx(tr,{onResend:r}):void 0,below:n?void 0:e.jsx(Le,{members:Sr(d)}),onBack:r,onSettings:r})}function ye(){const o=K(W.water,Ke.water);if(o.board.kind!=="calendar")return null;const{records:n}=o.board,u=Object.keys(n).sort(),d=["basic.cat","basic.star","basic.flower","basic.music","basic.book","basic.flame"],p={...Object.fromEntries(u.filter((S,k)=>k%3!==0).map((S,k)=>[S,d.slice(0,2+k%5)])),[b]:d},D=Object.fromEntries(Object.keys(p).map(S=>[S,0]));return e.jsx(G,{...o,board:{...o.board,records:{[b]:"basic.cat",...n},piles:p,mineAt:D},title:W.water.name,name:t("together.ourBoard"),hideProgress:!0,boardRows:4,calendarMonth:!0,members:e.jsx(qe,{people:[{id:"me",...s,me:!0},...l.slice(0,2)]}),below:e.jsx(Le,{members:[{id:"me",...s,me:!0,placed:9},{...l[0],placed:6},{...l[1],placed:0}]}),onBack:r,onSettings:r})}function Je({dialog:o}){return e.jsxs(a,{children:[e.jsx(be,{}),e.jsx(g,{visible:!0,...o,single:!o.secondaryLabel,onPrimary:r,onSecondary:r,onRequestClose:r})]})}function Ar(){const o={...W.reading,totalSlots:30};return e.jsx(G,{...K(o,ke(o,12)),title:"지우의 책 읽기",name:t("together.boardOf","지우"),readOnly:!0,hideProgress:!0,boardRows:4,below:e.jsx(Br,{children:t("together.viewOnlyNote","지우")}),onBack:r,onSettings:r})}function Re({children:o,width:n=440}){return e.jsx(ur,{style:{width:n,height:956,backgroundColor:_e.screen},children:o})}const H={name:"각자 판 390 폭",render:()=>e.jsx(a,{children:e.jsx(x,{})})},J={name:"각자 판 440 폭",render:()=>e.jsx(Re,{children:e.jsx(x,{})})},Er=[i("jiwoo","지우","basic.flower",B(30)),l[1],i("sora","소라","basic.music",{kind:"tally",total:10,filled:He(4)})],X={name:"각자 판 친구가 다 채웠을 때",render:()=>e.jsx(a,{children:e.jsx(x,{friends:Er})})},U={name:"각자 판 친구를 기다릴 때",render:()=>e.jsx(a,{children:e.jsx(x,{friends:[]})})},f={name:"각자 판 친구를 기다릴 때 만든 사람 아님",render:()=>e.jsx(a,{children:e.jsx(x,{friends:[],owner:!1})})},V={name:"각자 판 달력판 두 주",render:()=>e.jsx(a,{children:e.jsx(fe,{})})},Q={name:"친구 판 크게",render:()=>e.jsxs(a,{children:[e.jsx(x,{}),e.jsx(je,{visible:!0,name:"지우",sticker:"basic.flower",board:B(18),onRequestClose:r})]})},Y={name:"친구 판 크게 달력판",render:()=>e.jsxs(a,{children:[e.jsx(fe,{}),e.jsx(je,{visible:!0,name:"지우",sticker:"basic.star",board:E([10,11,13,15,16,17,20,21,22,24,25,27,28,29]),onRequestClose:r})]})},y={name:"친구 판 크게 친구 기록 있음",render:()=>e.jsxs(a,{children:[e.jsx(fe,{}),e.jsx(je,{visible:!0,name:"지우",sticker:"basic.star",board:{kind:"calendar",today:b,start:"2026-09-10",dates:xe([10,11,13,15,16,17,20,21,22,24,25,27,28,29]),recorded:xe([13,21,28])},onRequestClose:r,onOpenRecord:r})]})},$={name:"한 판에 같이",render:()=>e.jsx(a,{children:e.jsx(be,{})})},z={name:"한 판 달력판 하루 여러 장",render:()=>e.jsx(a,{children:e.jsx(ye,{})})},R={name:"한 판 달력판 하루 여러 장 402 폭",render:()=>e.jsx(Re,{width:402,children:e.jsx(ye,{})})},Z={name:"한 판 달력판 하루 여러 장 440 폭",render:()=>e.jsx(Re,{children:e.jsx(ye,{})})},v={name:"한 판 친구를 기다릴 때",render:()=>e.jsx(a,{children:e.jsx(be,{waiting:!0})})},w={name:"한 판에 같이 가려진 칸",render:()=>e.jsx(a,{children:e.jsx(be,{hidden:new Set([4,9])})})},O={name:"한 판 이미 누가 붙였어요",render:()=>e.jsx(Je,{dialog:c.slotTaken})},P={name:"한 판 연결 없을 때",render:()=>e.jsx(Je,{dialog:c.offlineOne})},ee={name:"보여주기 받은 판 보기만",render:()=>e.jsx(a,{children:e.jsx(Ar,{})})},br=mr(C,ke(C,11),4);function Xe(){return e.jsx(rr,{tab:"active",onTab:r,active:[Oe("reading"),br,Oe("water")],completed:[],onOpen:r,onAdd:r})}const re={name:"더하기 시트",render:()=>e.jsxs(a,{tab:"index",children:[e.jsx(Xe,{}),e.jsx(Ze,{visible:!0,onSolo:r,onTogether:r,onRequestClose:r})]})},F={name:"더하기 시트 로그인 전",render:()=>e.jsxs(a,{tab:"index",children:[e.jsx(Xe,{}),e.jsx(g,{visible:!0,...c.login,onPrimary:r,onSecondary:r,onRequestClose:r})]})};function Ue({initialMode:o="each",initialName:n=C.name,initialMyName:u=s.name,myNameError:d}){const[p,D]=A.useState(o),[S,k]=A.useState(n),[Ve,Qe]=A.useState("tally"),[Ye,$e]=A.useState("30"),[we,ze]=A.useState(u);return e.jsx(a,{children:e.jsx(Cr,{mode:p,onChangeMode:D,name:S,onChangeName:k,nameMaxLength:We,nameError:cr(S),kind:Ve,onChangeKind:Qe,count:Ye,onChangeCount:$e,end:{mode:"none",onChangeMode:r,onChangeDate:r,today:b,todayLabel:"9월 29일"},myName:we,onChangeMyName:ze,myNameMaxLength:Ee,myNameError:d??Ie(we),sticker:s.sticker,onChooseSticker:r,maxFriends:_,onSubmit:r,onBack:r})})}const oe={name:"친구와 함께 각자 판에",render:()=>e.jsx(Ue,{})},ae={name:"친구와 함께 한 판에 같이",render:()=>e.jsx(Ue,{initialMode:"one"})},hr=e.jsxs(e.Fragment,{children:[e.jsx(ar,{onPress:r}),e.jsx(nr,{onPress:r}),e.jsx(lr,{})]}),ne={name:"초대 링크 로그인 전",render:()=>e.jsx(a,{children:e.jsx(er,{ownerName:"나래",goalName:C.name,loginButtons:hr})})};function xr({initialName:o="소라",sticker:n="basic.music",nameError:u,stickerError:d}){const[p,D]=A.useState(o);return e.jsx(a,{children:e.jsx(or,{goalName:C.name,kind:"tally",total:30,ownerName:"나래",members:[i("narae","나래","basic.flame",B(11)),l[0]],myName:p,onChangeMyName:D,myNameMaxLength:Ee,myNameError:u??Ie(p),sticker:n,onChooseSticker:r,stickerError:d,onJoin:r,onBack:r})})}const ue={name:"함께하기",render:()=>e.jsx(xr,{})},se={name:"초대 문제 자리가 다 참",render:()=>e.jsx(a,{children:e.jsx(Fe,{problem:"full",max:_,onHome:r,onBack:r})})},te={name:"초대 문제 들어갈 수 없음",render:()=>e.jsx(a,{children:e.jsx(Fe,{problem:"closed",max:_,onHome:r,onBack:r})})},jr=[{id:"me",...s,me:!0,owner:!0},...l.slice(0,3)],kr=[{id:"narae",...s,owner:!0},{id:"me",name:"소라",sticker:"basic.music",me:!0},...l.slice(0,2)];function ve(){return e.jsx(Me,{role:"owner",mode:"each",goalName:C.name,onChangeGoalName:r,goalNameMaxLength:We,ownerName:s.name,boardLabel:Ge(C),slots:{current:30,value:"30",onChange:r},myName:s.name,onChangeMyName:r,myNameMaxLength:Ee,sticker:s.sticker,onChooseSticker:r,members:e.jsx(Ne,{members:jr,max:_,onKick:r,onInvite:r,onRotate:r}),onSave:r,onReport:r,onBlock:r,onLeave:r,onDelete:r,onBack:r})}function m({completed:o=!1,reportsRecords:n=!0}){return e.jsx(Me,{role:"member",mode:"each",goalName:C.name,ownerName:s.name,boardLabel:Ge(C),completedLabel:o?dr(b):void 0,myName:"소라",onChangeMyName:r,myNameMaxLength:Ee,sticker:"basic.music",onChooseSticker:r,members:e.jsx(Ne,{members:kr,max:_}),onSave:r,onReport:r,reportsRecords:n,onBlock:r,onLeave:r,onBack:r})}const Ce={name:"목표 설정 만든 사람",render:()=>e.jsx(a,{auto:!0,children:e.jsx(ve,{})})},ie={name:"목표 설정 함께하는 사람",render:()=>e.jsx(a,{auto:!0,children:e.jsx(m,{})})},ce={name:"목표 설정 함께하는 사람 완성한 판",render:()=>e.jsx(a,{auto:!0,children:e.jsx(m,{completed:!0})})},M={name:"목표 설정 만든 사람 칸 수",render:()=>e.jsx(a,{children:e.jsx(ve,{})})};function he({member:o=!1,dialog:n}){return e.jsxs(a,{children:[o?e.jsx(m,{}):e.jsx(ve,{}),e.jsx(g,{visible:!0,...n,single:!n.secondaryLabel,onPrimary:r,onSecondary:r,onRequestClose:r})]})}const de={name:"나가기 확인",render:()=>e.jsx(he,{member:!0,dialog:c.leave("each")})},le={name:"내보내기 확인",render:()=>e.jsx(he,{dialog:c.kick("지우")})},me={name:"초대 링크 새로 만들기 확인",render:()=>e.jsx(he,{dialog:c.rotate})},pe={name:"볼 수 없는 목표",render:()=>e.jsx(he,{member:!0,dialog:c.gone})},j=[{id:"narae",...s},...l.slice(0,3)],Be={name:"차단 누구를 차단할까요",render:()=>e.jsxs(a,{children:[e.jsx(m,{}),e.jsx(h,{visible:!0,people:j,onPick:r,onRequestClose:r})]})},N={name:"신고 무엇을 신고할까요",render:()=>e.jsxs(a,{children:[e.jsx(m,{}),e.jsx(h,{visible:!0,title:t("report.pickTitle"),extraRows:[{id:"goal",label:t("report.goalName")}],people:j,onPick:r,onRequestClose:r})]})},T={name:"신고 확인, 이름만 (일본 App Store)",render:()=>e.jsxs(a,{children:[e.jsx(m,{reportsRecords:!1}),e.jsx(h,{visible:!0,title:t("report.pickTitle"),extraRows:[{id:"goal",label:t("report.goalName")}],people:j,onPick:r,onRequestClose:r,overlay:e.jsx(g,{visible:!0,...c.report(t("report.personName","지우")),onPrimary:r,onSecondary:r,onRequestClose:r})})]})},L={name:"목표 설정 함께하는 사람, 이름만 신고 (일본 App Store)",render:()=>e.jsx(a,{auto:!0,children:e.jsx(m,{reportsRecords:!1})})},ge={name:"신고 확인, 이름과 기록",render:()=>e.jsxs(a,{children:[e.jsx(m,{reportsRecords:!0}),e.jsx(h,{visible:!0,title:t("report.pickTitle"),extraRows:[{id:"goal",label:t("report.goalName")}],people:j,onPick:r,onRequestClose:r,overlay:e.jsx(g,{visible:!0,...c.reportPerson("지우"),onPrimary:r,onSecondary:r,onRequestClose:r})})]})},De={name:"신고했어요",render:()=>e.jsxs(a,{children:[e.jsx(m,{}),e.jsx(h,{visible:!0,title:t("report.pickTitle"),extraRows:[{id:"goal",label:t("report.goalName")}],people:j,onPick:r,onRequestClose:r,overlay:e.jsx(g,{visible:!0,single:!0,...c.reportDone,onPrimary:r,onRequestClose:r})})]})},q={name:"차단 확인 시트 위",render:()=>e.jsxs(a,{children:[e.jsx(m,{}),e.jsx(h,{visible:!0,people:j,onPick:r,onRequestClose:r,overlay:e.jsx(g,{visible:!0,...c.blockConfirm("지우"),onPrimary:r,onSecondary:r,onRequestClose:r})})]})},Se={name:"차단 확인",render:()=>e.jsxs(a,{children:[e.jsx(m,{}),e.jsx(g,{visible:!0,...c.blockConfirm("지우"),onPrimary:r,onSecondary:r,onRequestClose:r})]})},I={name:"차단한 사람",render:()=>e.jsx(a,{children:e.jsx(Pe,{people:[{id:"jiwoo",name:"지우"},{id:"min",name:"민"}],onUnblock:r,onBack:r})})},Ae={name:"차단한 사람 없음",render:()=>e.jsx(a,{children:e.jsx(Pe,{people:[],onUnblock:r,onBack:r})})},Mr=["SharedBoard390","SharedBoard440","SharedBoardCompleted","SharedWaiting","SharedWaitingMember","SharedCalendarBoard","FriendDialog","FriendDialogCalendar","FriendDialogRecords","OneBoardScreen","OneBoardCalendarTwo","OneBoardCalendarTwo402","OneBoardCalendarTwo440","OneBoardWaitingScreen","OneBoardHidden","SlotTakenDialog","OneBoardOffline","ShowBoardReadOnly","AddSheet","AddSheetLogin","TogetherEach","TogetherOne","InviteLogin","InviteJoinDefault","InviteFull","InviteClosed","SettingsOwner","SettingsMember","SettingsMemberCompleted","SettingsOwnerSlots","LeaveConfirm","KickConfirm","RotateConfirm","GoneDialog","BlockSheet","ReportSheet","ReportConfirm","SettingsMemberRecords","ReportConfirmRecords","ReportDone","BlockConfirmOnSheet","BlockConfirm","BlockedPeople","BlockedPeopleEmpty"];H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: '각자 판 390 폭',
  render: () => <Stage><SharedBoard /></Stage>
}`,...H.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: '각자 판 440 폭',
  render: () => <Wide><SharedBoard /></Wide>
}`,...J.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: '각자 판 친구가 다 채웠을 때',
  render: () => <Stage><SharedBoard friends={COMPLETED_FRIENDS} /></Stage>
}`,...X.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: '각자 판 친구를 기다릴 때',
  render: () => <Stage><SharedBoard friends={[]} /></Stage>
}`,...U.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: '각자 판 친구를 기다릴 때 만든 사람 아님',
  render: () => <Stage><SharedBoard friends={[]} owner={false} /></Stage>
}`,...f.parameters?.docs?.source},description:{story:"초대 코드는 만든 사람만 읽는다. 함께하는 사람에게는 [링크 다시 보내기]가 없다",...f.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: '각자 판 달력판 두 주',
  render: () => <Stage><SharedCalendar /></Stage>
}`,...V.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: '친구 판 크게',
  render: () => <Stage><SharedBoard />
  <FriendBoardModal visible name="지우" sticker="basic.flower" board={tally(18)} onRequestClose={noop} /></Stage>
}`,...Q.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: '친구 판 크게 달력판',
  render: () => <Stage><SharedCalendar />
  <FriendBoardModal visible name="지우" sticker="basic.star" board={calendarOf([10, 11, 13, 15, 16, 17, 20, 21, 22, 24, 25, 27, 28, 29])} onRequestClose={noop} /></Stage>
}`,...Y.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: '친구 판 크게 친구 기록 있음',
  render: () => <Stage><SharedCalendar />
  <FriendBoardModal visible name="지우" sticker="basic.star" board={{
      kind: 'calendar',
      today: TODAY,
      start: '2026-09-10',
      dates: sept([10, 11, 13, 15, 16, 17, 20, 21, 22, 24, 25, 27, 28, 29]),
      recorded: sept([13, 21, 28])
    }} onRequestClose={noop} onOpenRecord={noop} /></Stage>
}`,...y.parameters?.docs?.source},description:{story:"1.4.0 (2026-12-03 사용자): 친구 기록이 있는 칸에 기록 표시, 누르면 「(이름)의 기록」을 연다",...y.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: '한 판에 같이',
  render: () => <Stage><OneBoard /></Stage>
}`,...$.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: '한 판 달력판 하루 여러 장',
  render: () => <Stage><OneCalendar /></Stage>
}`,...z.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: '한 판 달력판 하루 여러 장 402 폭',
  render: () => <Wide width={402}><OneCalendar /></Wide>
}`,...R.parameters?.docs?.source},description:{story:"작은 폰(402pt)과 큰 폰(440pt): 겹친 장이 그날 칸 안에 들고 옆 칸을 넘지 않는다. 402는 세 장, 440은 네 장까지 그린다",...R.parameters?.docs?.description}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: '한 판 달력판 하루 여러 장 440 폭',
  render: () => <Wide><OneCalendar /></Wide>
}`,...Z.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: '한 판 친구를 기다릴 때',
  render: () => <Stage><OneBoard waiting /></Stage>
}`,...v.parameters?.docs?.source},description:{story:"2026-11-05 시안 T1 A안: 각자 판과 같은 기다림 카드를 판 위에, 둘째 줄만 한 판 문구",...v.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '한 판에 같이 가려진 칸',
  render: () => <Stage><OneBoard hidden={new Set([4, 9])} /></Stage>
}`,...w.parameters?.docs?.source},description:{story:"차단한 사람이 붙인 칸은 이름과 스티커 없이 흐리게(투명도 0.4), 누를 수 없다. 판 칸 수에는 든다",...w.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: '한 판 이미 누가 붙였어요',
  render: () => <OneBoardWith dialog={togetherDialogs.slotTaken} />
}`,...O.parameters?.docs?.source},description:{story:"내가 붙인 칸을 다른 사람이 먼저 붙였다. 칸은 이미 떼어졌다",...O.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: '한 판 연결 없을 때',
  render: () => <OneBoardWith dialog={togetherDialogs.offlineOne} />
}`,...P.parameters?.docs?.source},description:{story:"연결 없이 빈칸을 눌렀다. 붙이지 않는다",...P.parameters?.docs?.description}}};ee.parameters={...ee.parameters,docs:{...ee.parameters?.docs,source:{originalSource:`{
  name: '보여주기 받은 판 보기만',
  render: () => <Stage><ShowBoard /></Stage>
}`,...ee.parameters?.docs?.source}}};re.parameters={...re.parameters,docs:{...re.parameters?.docs,source:{originalSource:`{
  name: '더하기 시트',
  render: () => <Stage tab="index"><GoalList /><AddGoalSheet visible onSolo={noop} onTogether={noop} onRequestClose={noop} /></Stage>
}`,...re.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: '더하기 시트 로그인 전',
  render: () => <Stage tab="index"><GoalList />
  <PixelDialogModal visible {...togetherDialogs.login} onPrimary={noop} onSecondary={noop} onRequestClose={noop} /></Stage>
}`,...F.parameters?.docs?.source},description:{story:"[친구와 함께]를 로그인 전에 눌렀을 때. 앱은 시트를 닫은 뒤 목표 탭 위에 togetherDialogs.login을 띄운다",...F.parameters?.docs?.description}}};oe.parameters={...oe.parameters,docs:{...oe.parameters?.docs,source:{originalSource:`{
  name: '친구와 함께 각자 판에',
  render: () => <TogetherForm />
}`,...oe.parameters?.docs?.source}}};ae.parameters={...ae.parameters,docs:{...ae.parameters?.docs,source:{originalSource:`{
  name: '친구와 함께 한 판에 같이',
  render: () => <TogetherForm initialMode="one" />
}`,...ae.parameters?.docs?.source}}};ne.parameters={...ne.parameters,docs:{...ne.parameters?.docs,source:{originalSource:`{
  name: '초대 링크 로그인 전',
  render: () => <Stage><InviteLoginPrompt ownerName="나래" goalName={walk.name} loginButtons={iosButtons} /></Stage>
}`,...ne.parameters?.docs?.source}}};ue.parameters={...ue.parameters,docs:{...ue.parameters?.docs,source:{originalSource:`{
  name: '함께하기',
  render: () => <InviteJoin />
}`,...ue.parameters?.docs?.source}}};se.parameters={...se.parameters,docs:{...se.parameters?.docs,source:{originalSource:`{
  name: '초대 문제 자리가 다 참',
  render: () => <Stage><InviteProblemScreen problem="full" max={MAX} onHome={noop} onBack={noop} /></Stage>
}`,...se.parameters?.docs?.source}}};te.parameters={...te.parameters,docs:{...te.parameters?.docs,source:{originalSource:`{
  name: '초대 문제 들어갈 수 없음',
  render: () => <Stage><InviteProblemScreen problem="closed" max={MAX} onHome={noop} onBack={noop} /></Stage>
}`,...te.parameters?.docs?.source}}};Ce.parameters={...Ce.parameters,docs:{...Ce.parameters?.docs,source:{originalSource:`{
  name: '목표 설정 만든 사람',
  render: () => <Stage auto><OwnerSettings /></Stage>
}`,...Ce.parameters?.docs?.source}}};ie.parameters={...ie.parameters,docs:{...ie.parameters?.docs,source:{originalSource:`{
  name: '목표 설정 함께하는 사람',
  render: () => <Stage auto><MemberSettings /></Stage>
}`,...ie.parameters?.docs?.source}}};ce.parameters={...ce.parameters,docs:{...ce.parameters?.docs,source:{originalSource:`{
  name: '목표 설정 함께하는 사람 완성한 판',
  render: () => <Stage auto><MemberSettings completed /></Stage>
}`,...ce.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '목표 설정 만든 사람 칸 수',
  render: () => <Stage><OwnerSettings /></Stage>
}`,...M.parameters?.docs?.source},description:{story:"칸 수 칸은 혼자 목표 설정과 같은 SlotsField. 늘리기만 된다. 스크롤해 아래쪽을 본다",...M.parameters?.docs?.description}}};de.parameters={...de.parameters,docs:{...de.parameters?.docs,source:{originalSource:`{
  name: '나가기 확인',
  render: () => <SettingsWith member dialog={togetherDialogs.leave('each')} />
}`,...de.parameters?.docs?.source}}};le.parameters={...le.parameters,docs:{...le.parameters?.docs,source:{originalSource:`{
  name: '내보내기 확인',
  render: () => <SettingsWith dialog={togetherDialogs.kick('지우')} />
}`,...le.parameters?.docs?.source}}};me.parameters={...me.parameters,docs:{...me.parameters?.docs,source:{originalSource:`{
  name: '초대 링크 새로 만들기 확인',
  render: () => <SettingsWith dialog={togetherDialogs.rotate} />
}`,...me.parameters?.docs?.source}}};pe.parameters={...pe.parameters,docs:{...pe.parameters?.docs,source:{originalSource:`{
  name: '볼 수 없는 목표',
  render: () => <SettingsWith member dialog={togetherDialogs.gone} />
}`,...pe.parameters?.docs?.source}}};Be.parameters={...Be.parameters,docs:{...Be.parameters?.docs,source:{originalSource:`{
  name: '차단 누구를 차단할까요',
  render: () => <Stage><MemberSettings />
  <BlockPickSheet visible people={PICK} onPick={noop} onRequestClose={noop} /></Stage>
}`,...Be.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: '신고 무엇을 신고할까요',
  render: () => <Stage><MemberSettings />
  <BlockPickSheet visible title={t('report.pickTitle')} extraRows={[{
      id: 'goal',
      label: t('report.goalName')
    }]} people={PICK} onPick={noop} onRequestClose={noop} /></Stage>
}`,...N.parameters?.docs?.source},description:{story:"차단 고르기 시트에 제목을 바꾸고 「목표 이름」 줄을 사람 위에 둔다. 사유는 고정 낱말 name",...N.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '신고 확인, 이름만 (일본 App Store)',
  render: () => <Stage><MemberSettings reportsRecords={false} />
  <BlockPickSheet visible title={t('report.pickTitle')} extraRows={[{
      id: 'goal',
      label: t('report.goalName')
    }]} people={PICK} onPick={noop} onRequestClose={noop} overlay={<PixelDialogModal visible {...togetherDialogs.report(t('report.personName', '지우'))} onPrimary={noop} onSecondary={noop} onRequestClose={noop} />} /></Stage>
}`,...T.parameters?.docs?.source},description:{story:"앱은 확인 창을 시트 위(overlay)에 띄운다. 기록 나누기를 끈 일본 App Store에서는 이름만 신고한다",...T.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: '목표 설정 함께하는 사람, 이름만 신고 (일본 App Store)',
  render: () => <Stage auto><MemberSettings reportsRecords={false} /></Stage>
}`,...L.parameters?.docs?.source},description:{story:"1.4.0부터 기본(시안 3판 신고 A)은 신고 줄이 「불쾌한 이름이나 기록 신고하기」, 사람 신고는 이름과 그 목표에 남긴 기록을 함께 본다. 아래 「목표 설정 함께하는 사람」과 「신고 확인, 이름과 기록」이 기본이고, 이 스토리는 기록 나누기를 끈 일본 App Store다",...L.parameters?.docs?.description}}};ge.parameters={...ge.parameters,docs:{...ge.parameters?.docs,source:{originalSource:`{
  name: '신고 확인, 이름과 기록',
  render: () => <Stage><MemberSettings reportsRecords />
  <BlockPickSheet visible title={t('report.pickTitle')} extraRows={[{
      id: 'goal',
      label: t('report.goalName')
    }]} people={PICK} onPick={noop} onRequestClose={noop} overlay={<PixelDialogModal visible {...togetherDialogs.reportPerson('지우')} onPrimary={noop} onSecondary={noop} onRequestClose={noop} />} /></Stage>
}`,...ge.parameters?.docs?.source}}};De.parameters={...De.parameters,docs:{...De.parameters?.docs,source:{originalSource:`{
  name: '신고했어요',
  render: () => <Stage><MemberSettings />
  <BlockPickSheet visible title={t('report.pickTitle')} extraRows={[{
      id: 'goal',
      label: t('report.goalName')
    }]} people={PICK} onPick={noop} onRequestClose={noop} overlay={<PixelDialogModal visible single {...togetherDialogs.reportDone} onPrimary={noop} onRequestClose={noop} />} /></Stage>
}`,...De.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: '차단 확인 시트 위',
  render: () => <Stage><MemberSettings />
  <BlockPickSheet visible people={PICK} onPick={noop} onRequestClose={noop} overlay={<PixelDialogModal visible {...togetherDialogs.blockConfirm('지우')} onPrimary={noop} onSecondary={noop} onRequestClose={noop} />} /></Stage>
}`,...q.parameters?.docs?.source},description:{story:"앱은 차단 확인을 시트 위(overlay)에 띄운다",...q.parameters?.docs?.description}}};Se.parameters={...Se.parameters,docs:{...Se.parameters?.docs,source:{originalSource:`{
  name: '차단 확인',
  render: () => <Stage><MemberSettings />
  <PixelDialogModal visible {...togetherDialogs.blockConfirm('지우')} onPrimary={noop} onSecondary={noop} onRequestClose={noop} /></Stage>
}`,...Se.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: '차단한 사람',
  render: () => <Stage><BlockedPeopleScreen people={[{
      id: 'jiwoo',
      name: '지우'
    }, {
      id: 'min',
      name: '민'
    }]} onUnblock={noop} onBack={noop} /></Stage>
}`,...I.parameters?.docs?.source},description:{story:"이름만 보인다(2026-11-05 사용자: 이름만). 스티커와 차단한 목표 이름은 그리지 않는다",...I.parameters?.docs?.description}}};Ae.parameters={...Ae.parameters,docs:{...Ae.parameters?.docs,source:{originalSource:`{
  name: '차단한 사람 없음',
  render: () => <Stage><BlockedPeopleScreen people={[]} onUnblock={noop} onBack={noop} /></Stage>
}`,...Ae.parameters?.docs?.source}}};export{re as AddSheet,F as AddSheetLogin,Se as BlockConfirm,q as BlockConfirmOnSheet,Be as BlockSheet,I as BlockedPeople,Ae as BlockedPeopleEmpty,Q as FriendDialog,Y as FriendDialogCalendar,y as FriendDialogRecords,pe as GoneDialog,te as InviteClosed,se as InviteFull,ue as InviteJoinDefault,ne as InviteLogin,le as KickConfirm,de as LeaveConfirm,z as OneBoardCalendarTwo,R as OneBoardCalendarTwo402,Z as OneBoardCalendarTwo440,w as OneBoardHidden,P as OneBoardOffline,$ as OneBoardScreen,v as OneBoardWaitingScreen,T as ReportConfirm,ge as ReportConfirmRecords,De as ReportDone,N as ReportSheet,me as RotateConfirm,ie as SettingsMember,ce as SettingsMemberCompleted,L as SettingsMemberRecords,Ce as SettingsOwner,M as SettingsOwnerSlots,H as SharedBoard390,J as SharedBoard440,X as SharedBoardCompleted,V as SharedCalendarBoard,U as SharedWaiting,f as SharedWaitingMember,ee as ShowBoardReadOnly,O as SlotTakenDialog,oe as TogetherEach,ae as TogetherOne,Mr as __namedExportsOrder,Fr as default};
