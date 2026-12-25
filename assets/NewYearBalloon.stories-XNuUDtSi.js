import{j as e,az as he,g as Ee,r as de,P as re,t as l,V as m,L as U,l as A,K as Ce}from"./iframe-DGVZiK8X.js";import{F as be,a as fe,W as xe}from"./WinterTree-7c8UKckm.js";import{n as X}from"./look-B2Dp5K1a.js";import{a as ye,W as we}from"./WinterTutorial-DtHV8QzO.js";import{S as je}from"./frame-Bggxf7F2.js";import"./preload-helper-PPVm8Dsz.js";import"./WinterForestScene-CVpH9Dcw.js";const le="#1A1426";function pe({members:r,pins:n=!1,onClose:s}){return e.jsx(he,{onPress:s,accessibilityRole:"button",accessibilityLabel:l("common.close"),children:e.jsxs(Ee,{variant:"dialog",fill:de.color.dialog,contentStyle:{padding:12,gap:8},children:[e.jsx(re,{style:{fontSize:15,lineHeight:22},children:l("together.memberCount",r.length)}),e.jsx(m,{style:{flexDirection:"row",flexWrap:"wrap",columnGap:14,rowGap:6},children:r.map((a,d)=>e.jsxs(m,{style:{flexDirection:"row",alignItems:"center",gap:6},children:[a.color?n?e.jsx(be,{color:a.color}):e.jsx(Fe,{color:a.color}):null,e.jsx(re,{style:{fontSize:15,lineHeight:22},children:a.me?`${a.name}(${l("winter.me")})`:a.name})]},d))}),r.some(a=>a.color)?e.jsx(re,{variant:"caption",style:{color:de.color.buttonText},children:l(n?"newyear.membersHint":"winter.membersHint")}):null]})})}function Fe({color:r}){return e.jsxs(m,{style:{width:9,height:22,alignItems:"center"},children:[e.jsx(m,{style:{width:9,height:3,backgroundColor:le}}),e.jsx(m,{style:{width:5,flex:1,backgroundColor:r,borderLeftWidth:1,borderRightWidth:1,borderColor:le}})]})}pe.__docgenInfo={description:`함께 목표 트리 팻말의 「n명」 꼬리표를 누르면 뜨는 카드: 함께하는 사람마다 끈 색과 이름 (시안 「겨울 숲 함께 목표」 3판).
트리에 글자를 더하지 않고 끈 색으로 누가 걸었는지 가르기 때문에, 어떤 색이 누구인지는 여기서 본다. 누르면 닫힌다.
숲 화면의 안내 자리(notice)에 그린다.`,methods:[],displayName:"ForestMembersCard",props:{members:{required:!0,tsType:{name:"unknown"},description:""},pins:{required:!1,tsType:{name:"boolean"},description:"새해 열기구: 끈 대신 스티커 위의 핀 색",defaultValue:{value:"false",computed:!1}},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};const We={title:"Components/New year balloon",parameters:{docs:{description:{component:"새해 열기구 테마. 겨울 숲 화면(WinterForestScreen)에 look={newyearLook}을 넘기면 트리 대신 열기구가 뜬다. 붙일수록 떠오르고 다 채우면 줄이 풀린다. 그림은 시안 「새해 테마 18판」 18쇄 그대로이고 원본은 docs/design/newyear/newyear-art.json."}}}},o={globals:{viewport:{value:"phoneWide",isRotated:!1}},parameters:{edgeToEdge:!0}},Ae=["basic.clover","weather_normal.sun","life_normal.piggy","christmas_normal.bell","basic.star","weather_normal.blossom","christmas_normal.gift","snack_normal.cake","animals_normal.rabbit","emotions_normal.love"],B=(r,n=0)=>Array.from({length:r},(s,a)=>({slot:a,key:`s${a}`,sticker:Ae[(a+n)%10]})),ne=r=>Array.from({length:10-r},(n,s)=>r+s),c=({count:r=0,...n}={})=>(U("ko"),e.jsx(fe.Provider,{value:X,children:e.jsx(m,{style:{backgroundColor:"#CBE6F3",paddingTop:72,paddingHorizontal:24,paddingBottom:24,alignSelf:"flex-start"},children:e.jsx(xe,{name:"새해 저금하기",detail:"front",lit:0,done:!1,ornaments:B(r),emptySlots:ne(r),onPressTree:()=>{},onPressOrnament:()=>{},onLongPressOrnament:()=>{},onPressSign:()=>{},onPressGear:()=>{},...n})})})),f={name:"열기구: 아직 하나도 안 붙임 (안내 말풍선)",render:()=>c()},x={name:"열기구: 절반",render:()=>c({count:5,lit:21})},y={name:"열기구: 완성 (줄이 풀리고 뱃지)",render:()=>c({count:10,lit:41,done:!0})},w={name:"열기구: 메모나 사진이 있는 스티커",render:()=>c({lit:9,ornaments:B(4).map(r=>r.slot%2?{...r,recorded:!0}:r),emptySlots:ne(4)})},j={name:"열기구: 달력판 (날짜 꼬리표)",render:()=>c({lit:20,ornaments:B(6).map((r,n)=>({...r,tag:`01/0${n+1}`})),emptySlots:ne(6)})},F={name:"열기구: 함께 목표 (n명 꼬리표)",render:()=>c({count:4,lit:12,members:3})},k={name:"열기구: 함께 목표 한 판 (친구 스티커에 색 핀)",render:()=>c({count:7,lit:20,members:3,ornaments:B(7).map((r,n)=>n%3?{...r,string:n%3===1?"#8A5630":"#EFAE3C"}:r)})},T={name:"함께하는 사람 카드",render:()=>(U("ko"),e.jsx(m,{style:{width:330,padding:12,backgroundColor:"#B2DCF0"},children:e.jsx(pe,{pins:!0,onClose:()=>{},members:[{name:"나래",me:!0},{name:"민지",color:"#8A5630"},{name:"하루",color:"#EFAE3C"}]})}))},P={name:"열기구: 가장 긴 이름 (20자, 두 줄)",render:()=>c({name:"가나다라마바사아자차카타파하가나다라마바",count:3,lit:12,done:!0})},v={name:"열기구: 뒤 목표 (선물 상자)",render:()=>c({detail:"side",count:4,lit:19,name:"매일 저녁 동네 한 바퀴 걷기",onPressSign:void 0,onPressGear:void 0})},L={name:"열기구: 먼 목표",render:()=>c({detail:"bare",lit:19})},ke={ko:[["새해 저금하기",10,0],["매일 걷기",30,16],["물 여덟 잔",100,97],["영양제 챙기기",30,4],["책 읽기",30,18]],en:[["Save a little",10,0],["Daily walk",30,16],["Drink water",100,97],["Vitamins",30,4],["Read a book",30,18]],ja:[["毎日ちょきん",10,0],["毎日さんぽ",30,16],["水を飲む",100,97],["サプリ",30,4],["本を読む",30,18]]},Te=(r,n)=>r>=n?41:r<=0?0:Math.max(1,Math.min(40,Math.round(41*r/n))),Pe=([r,n,s],a,d=[])=>{const i=s>=n,C=i?Math.ceil(n/10)-1:Math.floor(s/10),p=s-C*10,Z=Math.min(10,n-C*10);return{id:`g${a}`,name:r,lit:Te(s,n),done:i,ornaments:B(p,a*3).map((D,t)=>d[t]?{...D,sticker:d[t]}:D),emptySlots:Array.from({length:Z-p},(D,t)=>p+t),accessibilityLabel:l("winter.treeLabel",r,s,n)}};function u({language:r="ko",placed:n=0,count:s=5,startFront:a=0,pickerOpen:d=!1,completed:i=!1,empty:C=!1,size:p=[402,697],top:Z=62,toast:D}){U(r);const[t,ae]=A.useState([]),[ee,Be]=A.useState(a),[oe,g]=A.useState(d),[se,ue]=A.useState(),[De,E]=A.useState(D),te=A.useMemo(()=>C?[]:ke[r].slice(0,i?3:s).map(([S,ie,ge],b)=>{const me=Pe([S,ie,i?ie:b===0?Math.min(10,n+t.length):ge],b,b===0?[...B(n).map(Se=>Se.sticker),...t]:[]);return b===0?{...me,justHung:se}:me}),[i,s,C,se,r,t,n]),ce=n+t.length>=10;return e.jsx(Ce.Provider,{value:{top:Z,bottom:0,left:0,right:0},children:e.jsx(m,{style:{width:p[0],height:p[1]},children:e.jsx(ye,{look:X,tab:i?"completed":"active",onTab:()=>{},counts:{active:i?5:te.length,completed:i&&C?0:3},trees:te,front:ee,onFrontChange:S=>{Be(S),g(!1)},toast:oe?null:De,picker:oe?Ae:null,onPick:S=>{g(!1),E(void 0),ee===0&&!ce&&(ue(n+t.length),ae([...t,S]))},onMore:()=>g(!1),onClosePicker:()=>g(!1),onPressTree:()=>{E(void 0),ee===0&&ce?E(l("winter.full")):g(!0)},onPressOrnament:()=>{},onLongPressOrnament:()=>{ue(void 0),ae(t.slice(0,-1)),E(l("winter.removed"))},onOpen:()=>{},onGoalSettings:()=>{},onAdd:()=>{}})})})}const M={...o,name:"화면: 직접 붙여 보기 (풍선을 누르고, 위아래로 밀어서 옮겨 가기)",render:()=>e.jsx(u,{})},h={...o,name:"화면: 광고와 하단 탭까지",render:()=>e.jsx(je,{tab:"index",ad:!0,floor:X.floor,children:e.jsx(u,{placed:7,size:[390,688]})})},_={...o,name:"화면: 일곱 장 붙임",render:()=>e.jsx(u,{placed:7})},z={...o,name:"화면: 스티커 고르는 창",render:()=>e.jsx(u,{placed:7,pickerOpen:!0})},H={...o,name:"화면: 완성한 판 탭",render:()=>e.jsx(u,{completed:!0})},O={...o,name:"화면: 알림",render:()=>e.jsx(u,{placed:7,toast:"오늘은 이미 붙였어요"})},W={...o,name:"화면: 목표가 없을 때",render:()=>e.jsx(u,{empty:!0})},G={...o,name:"화면: 작은 화면 (375 × 667)",render:()=>e.jsx(u,{size:[375,510],top:20})},R={...o,name:"화면: 작은 화면, 완성",render:()=>e.jsx(u,{size:[375,510],top:20,placed:10})},N={...o,name:"화면: 작은 화면, 목표가 없을 때",render:()=>e.jsx(u,{size:[375,510],top:20,empty:!0})},V={name:"화면: 큰 화면 (440 × 956)",render:()=>e.jsx(u,{size:[440,779]})},$={...o,name:"화면: 영어",render:()=>e.jsx(u,{language:"en"})},I={...o,name:"화면: 일본어",render:()=>e.jsx(u,{language:"ja"})},Y=(r,n,s,a,d="ko")=>(U(d),e.jsx(Ce.Provider,{value:{top:s,bottom:a,left:0,right:0},children:e.jsx(m,{style:{width:r,height:n,backgroundColor:"#9FD6EE"},children:e.jsx(we,{look:X,autoFocus:!1,onFinish:()=>{}})})})),J={...o,name:"튜토리얼 5단계",render:()=>Y(402,874,62,34)},q={...o,name:"튜토리얼: 작은 화면",render:()=>Y(375,667,20,0)},K={...o,name:"튜토리얼: 영어",render:()=>Y(402,874,62,34,"en")},Q={...o,name:"튜토리얼: 일본어",render:()=>Y(402,874,62,34,"ja")},Ge=["Empty","Half","Done","Recorded","Calendar","Together","TogetherOneBoard","MembersCard","LongName","Side","Bare","Screen","ScreenWithTabs","ScreenHigh","ScreenPicker","ScreenCompleted","ScreenToast","ScreenEmpty","ScreenSmall","ScreenSmallHigh","ScreenSmallEmpty","ScreenLarge","ScreenEnglish","ScreenJapanese","Tutorial","TutorialSmall","TutorialEnglish","TutorialJapanese"];f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: '열기구: 아직 하나도 안 붙임 (안내 말풍선)',
  render: () => balloon()
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: '열기구: 절반',
  render: () => balloon({
    count: 5,
    lit: 21
  })
}`,...x.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: '열기구: 완성 (줄이 풀리고 뱃지)',
  render: () => balloon({
    count: 10,
    lit: 41,
    done: true
  })
}`,...y.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '열기구: 메모나 사진이 있는 스티커',
  render: () => balloon({
    lit: 9,
    ornaments: stuck(4).map(o => o.slot % 2 ? {
      ...o,
      recorded: true
    } : o),
    emptySlots: rest(4)
  })
}`,...w.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '열기구: 달력판 (날짜 꼬리표)',
  render: () => balloon({
    lit: 20,
    ornaments: stuck(6).map((o, i) => ({
      ...o,
      tag: \`01/0\${i + 1}\`
    })),
    emptySlots: rest(6)
  })
}`,...j.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: '열기구: 함께 목표 (n명 꼬리표)',
  render: () => balloon({
    count: 4,
    lit: 12,
    members: 3
  })
}`,...F.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '열기구: 함께 목표 한 판 (친구 스티커에 색 핀)',
  render: () => balloon({
    count: 7,
    lit: 20,
    members: 3,
    ornaments: stuck(7).map((o, i) => i % 3 ? {
      ...o,
      string: i % 3 === 1 ? '#8A5630' : '#EFAE3C'
    } : o)
  })
}`,...k.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '함께하는 사람 카드',
  render: () => {
    setLanguage('ko');
    return <View style={{
      width: 330,
      padding: 12,
      backgroundColor: '#B2DCF0'
    }}><ForestMembersCard pins onClose={() => {}} members={[{
        name: '나래',
        me: true
      }, {
        name: '민지',
        color: '#8A5630'
      }, {
        name: '하루',
        color: '#EFAE3C'
      }]} /></View>;
  }
}`,...T.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: '열기구: 가장 긴 이름 (20자, 두 줄)',
  render: () => balloon({
    name: '가나다라마바사아자차카타파하가나다라마바',
    count: 3,
    lit: 12,
    done: true
  })
}`,...P.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: '열기구: 뒤 목표 (선물 상자)',
  render: () => balloon({
    detail: 'side',
    count: 4,
    lit: 19,
    name: '매일 저녁 동네 한 바퀴 걷기',
    onPressSign: undefined,
    onPressGear: undefined
  })
}`,...v.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: '열기구: 먼 목표',
  render: () => balloon({
    detail: 'bare',
    lit: 19
  })
}`,...L.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 직접 붙여 보기 (풍선을 누르고, 위아래로 밀어서 옮겨 가기)',
  render: () => <Demo />
}`,...M.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 광고와 하단 탭까지',
  render: () => <Stage tab="index" ad floor={newyearLook.floor}><Demo placed={7} size={[390, 688]} /></Stage>
}`,...h.parameters?.docs?.source},description:{story:"앱처럼 광고 칸과 탭 바까지. 바탕이 하늘에서 끊기지 않는지 본다 (2026-12-24)",...h.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 일곱 장 붙임',
  render: () => <Demo placed={7} />
}`,..._.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 스티커 고르는 창',
  render: () => <Demo placed={7} pickerOpen />
}`,...z.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 완성한 판 탭',
  render: () => <Demo completed />
}`,...H.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 알림',
  render: () => <Demo placed={7} toast="오늘은 이미 붙였어요" />
}`,...O.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 목표가 없을 때',
  render: () => <Demo empty />
}`,...W.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 작은 화면 (375 × 667)',
  render: () => <Demo size={[375, 510]} top={20} />
}`,...G.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 작은 화면, 완성',
  render: () => <Demo size={[375, 510]} top={20} placed={10} />
}`,...R.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 작은 화면, 목표가 없을 때',
  render: () => <Demo size={[375, 510]} top={20} empty />
}`,...N.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: '화면: 큰 화면 (440 × 956)',
  render: () => <Demo size={[440, 779]} />
}`,...V.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 영어',
  render: () => <Demo language="en" />
}`,...$.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '화면: 일본어',
  render: () => <Demo language="ja" />
}`,...I.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '튜토리얼 5단계',
  render: () => tutorial(402, 874, 62, 34)
}`,...J.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '튜토리얼: 작은 화면',
  render: () => tutorial(375, 667, 20, 0)
}`,...q.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '튜토리얼: 영어',
  render: () => tutorial(402, 874, 62, 34, 'en')
}`,...K.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  ...wide,
  name: '튜토리얼: 일본어',
  render: () => tutorial(402, 874, 62, 34, 'ja')
}`,...Q.parameters?.docs?.source}}};export{L as Bare,j as Calendar,y as Done,f as Empty,x as Half,P as LongName,T as MembersCard,w as Recorded,M as Screen,H as ScreenCompleted,W as ScreenEmpty,$ as ScreenEnglish,_ as ScreenHigh,I as ScreenJapanese,V as ScreenLarge,z as ScreenPicker,G as ScreenSmall,N as ScreenSmallEmpty,R as ScreenSmallHigh,O as ScreenToast,h as ScreenWithTabs,v as Side,F as Together,k as TogetherOneBoard,J as Tutorial,K as TutorialEnglish,Q as TutorialJapanese,q as TutorialSmall,Ge as __namedExportsOrder,We as default};
