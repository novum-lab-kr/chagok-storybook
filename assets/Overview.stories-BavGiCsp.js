import{j as e,V as i,P as l,G as C,a as d,B as x,r as a,S as B,b as m,C as c,c as p,d as u,M as D,e as b,f as h,F as g}from"./iframe-CNdEAGd2.js";import{W as A}from"./WinterTree-pPxR8FqT.js";import{n as o,T as j}from"./frame-CnY24fp-.js";import"./preload-helper-PPVm8Dsz.js";const v={title:"Design System/Overview",parameters:{docs:{description:{component:"차곡차곡 디자인 시스템. 앱과 같은 React Native 컴포넌트를 그대로 그립니다. 글꼴은 Neo둥근모 1.601(한국어, 영어)과 DotGothic16(일본어)이고, 굵기나 외곽선을 덧대지 않습니다. 화면 사이 흐름은 Flows/앱 전체에서 볼 수 있습니다."}}}},k=340,r=({title:n,children:t})=>e.jsxs(i,{style:{width:k,gap:20},children:[e.jsx(l,{variant:"title",children:n}),t]}),E=["gift","bell","reindeer","cane","hat"].map(n=>`christmas_normal.${n}`),w=[["화면 바탕",a.color.screen],["판 바탕",a.color.lcd],["글자",a.color.ink],["버튼 글자",a.color.buttonText]],s={name:"공통 컴포넌트 한눈에",render:()=>e.jsxs(i,{style:{gap:32,maxWidth:1100},children:[e.jsxs(i,{style:{gap:8},children:[e.jsx(l,{variant:"brand",children:"차곡차곡"}),e.jsx(l,{children:"앱과 같은 컴포넌트로 그린 공통 부품"})]}),e.jsxs(i,{style:{flexDirection:"row",flexWrap:"wrap",gap:32,alignItems:"flex-start"},children:[e.jsxs(r,{title:"목표와 적립판",children:[e.jsx(C,{name:"책 읽기",sticker:"basic.clover",kind:"적립판",percent:40,status:["40% 채웠어요"]}),e.jsxs(d,{title:"책 읽기",children:[e.jsx(x,{value:6,total:15,percentLabel:"40%",sticker:"basic.clover"}),e.jsx(i,{style:{height:a.layout.progressGridGap}}),e.jsx(B,{children:Array.from({length:9},(n,t)=>e.jsx(m,{number:t+1,sticker:"basic.clover",state:t<6?"filled":t===6?"available":"empty",onPress:o},t))})]}),e.jsxs(i,{style:{gap:8},children:[e.jsx(l,{children:"판을 다 채우면"}),e.jsxs(i,{style:{flexDirection:"row",gap:16},children:[e.jsx(c,{sticker:"basic.star"}),e.jsx(c,{sticker:"basic.moon",tilted:!0})]})]})]}),e.jsxs(r,{title:"입력과 버튼",children:[e.jsx(p,{label:"목표 이름",defaultValue:"책 읽기"}),e.jsx(u,{label:"저장하기"}),e.jsx(u,{label:"바꾸기",variant:"secondary"}),e.jsx(u,{label:"저장하기",disabled:!0}),e.jsx(D,{value:"오늘도 한 칸을 채웠다.",onChange:o,maxLength:500})]}),e.jsx(r,{title:"튜토리얼",children:e.jsx(b,{step:"3 / 5",title:"빈칸에 톡!",description:"어느 빈칸이든 누르면 스티커가 붙어요. 꾹 누르면 떼져요"})}),e.jsxs(r,{title:"함께 목표",children:[e.jsx(l,{children:"한 판에 함께 붙이는 사람. 각자 고른 스티커로 누가 붙였는지 알아봐요"}),e.jsx(h,{people:[{id:"me",name:"나",sticker:"basic.moon",me:!0},{id:"a",name:"지우",sticker:"basic.flower"},{id:"b",name:"민",sticker:"basic.star"}]})]}),e.jsx(r,{title:"하단 탭",children:e.jsx(g,{items:j,value:"index",onChange:o})}),e.jsx(r,{title:"겨울 숲 (기본 테마)",children:e.jsx(i,{style:{backgroundColor:"#F2F8F8",padding:20,alignSelf:"flex-start"},children:e.jsx(A,{name:"아침 일기",detail:"front",lit:21,done:!1,ornaments:E.map((n,t)=>({slot:t,key:`s${t}`,sticker:n})),emptySlots:[5,6,7,8,9]})})}),e.jsx(r,{title:"색",children:w.map(([n,t])=>e.jsxs(i,{style:{flexDirection:"row",alignItems:"center",gap:12},children:[e.jsx(i,{style:{width:32,height:32,backgroundColor:t,borderWidth:2,borderColor:a.color.ink}}),e.jsxs(l,{children:[n," ",t]})]},n))})]})]})},F=["ComponentBoard"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: '공통 컴포넌트 한눈에',
  render: () => <View style={{
    gap: 32,
    maxWidth: 1100
  }}>
  <View style={{
      gap: 8
    }}><PixelText variant="brand">차곡차곡</PixelText><PixelText>앱과 같은 컴포넌트로 그린 공통 부품</PixelText></View>
  <View style={{
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 32,
      alignItems: 'flex-start'
    }}>
    <Section title="목표와 적립판">
      <GoalSummaryCard name="책 읽기" sticker="basic.clover" kind="적립판" percent={40} status={['40% 채웠어요']} />
      <PixelPanel title="책 읽기"><BoardProgressRow value={6} total={15} percentLabel="40%" sticker="basic.clover" /><View style={{
            height: retro.layout.progressGridGap
          }} /><StickerGrid>{Array.from({
              length: 9
            }, (_, i) => <GoalStickerCell key={i} number={i + 1} sticker="basic.clover" state={i < 6 ? 'filled' : i === 6 ? 'available' : 'empty'} onPress={noop} />)}</StickerGrid></PixelPanel>
      <View style={{
          gap: 8
        }}><PixelText>판을 다 채우면</PixelText><View style={{
            flexDirection: 'row',
            gap: 16
          }}><CompletionSticker sticker="basic.star" /><CompletionSticker sticker="basic.moon" tilted /></View></View>
    </Section>
    <Section title="입력과 버튼"><PixelInput label="목표 이름" defaultValue="책 읽기" /><PixelButton label="저장하기" /><PixelButton label="바꾸기" variant="secondary" /><PixelButton label="저장하기" disabled /><MemoEditor value="오늘도 한 칸을 채웠다." onChange={noop} maxLength={500} /></Section>
    <Section title="튜토리얼"><PixelDialog step="3 / 5" title="빈칸에 톡!" description="어느 빈칸이든 누르면 스티커가 붙어요. 꾹 누르면 떼져요" /></Section>
    <Section title="함께 목표"><PixelText>한 판에 함께 붙이는 사람. 각자 고른 스티커로 누가 붙였는지 알아봐요</PixelText><MemberBadgeRow people={[{
          id: 'me',
          name: '나',
          sticker: 'basic.moon',
          me: true
        }, {
          id: 'a',
          name: '지우',
          sticker: 'basic.flower'
        }, {
          id: 'b',
          name: '민',
          sticker: 'basic.star'
        }]} /></Section>
    <Section title="하단 탭"><FloatingTabBar items={TABS} value="index" onChange={noop} /></Section>
    <Section title="겨울 숲 (기본 테마)"><View style={{
          backgroundColor: '#F2F8F8',
          padding: 20,
          alignSelf: 'flex-start'
        }}><WinterTree name="아침 일기" detail="front" lit={21} done={false} ornaments={christmas.map((sticker, slot) => ({
            slot,
            key: \`s\${slot}\`,
            sticker
          }))} emptySlots={[5, 6, 7, 8, 9]} /></View></Section>
    <Section title="색">{colors.map(([label, value]) => <View key={label} style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12
        }}><View style={{
            width: 32,
            height: 32,
            backgroundColor: value,
            borderWidth: 2,
            borderColor: retro.color.ink
          }} /><PixelText>{label} {value}</PixelText></View>)}</Section>
  </View>
</View>
}`,...s.parameters?.docs?.source}}};export{s as ComponentBoard,F as __namedExportsOrder,v as default};
