import{j as e,V as t,P as o,r as a,g as u,h as d}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const p={title:"Foundations/Tokens",parameters:{docs:{description:{component:"사용자가 지정한 팔레트 7색(입력 오류 색 포함)과 글꼴 실제 렌더링. 한국어와 영어는 Neo둥근모 v1.601, 일본어는 DotGothic16입니다. 모든 앱 글씨는 Regular 400이며 합성 굵게 처리를 하지 않습니다."}}}},i={name:"색상, 사용자 지정값",render:()=>e.jsxs(t,{style:{gap:24,maxWidth:840},children:[e.jsx(o,{variant:"brand",children:"고정 컬러"}),e.jsx(t,{style:{flexDirection:"row",flexWrap:"wrap",gap:20},children:[["Viewport",a.color.screen],["Main frame",a.color.lcd],["Primary",a.color.primary],["Secondary / Dialog",a.color.secondary],["Main text / Frame",a.color.ink],["Button text",a.color.buttonText],["Invalid",a.color.invalid]].map(([r,n])=>e.jsxs(t,{style:{width:240,gap:8},children:[e.jsx(t,{style:{height:96,backgroundColor:n,borderColor:a.color.ink,borderWidth:1}}),e.jsx(o,{children:r}),e.jsx(o,{selectable:!0,children:n})]},r))})]})},l={name:"글씨, 한글 / 영문 / 숫자",render:()=>e.jsxs(t,{style:{maxWidth:760,gap:28},children:[e.jsx(o,{variant:"brand",children:"Neo둥근모"}),Object.keys(a.typography).map(r=>e.jsxs(t,{style:{gap:8},children:[e.jsxs(o,{children:[r,", ",a.typography[r].fontSize,"/",a.typography[r].lineHeight,", Regular 400"]}),e.jsx(o,{variant:r,children:"차곡차곡 책 읽기 기본 스티커"}),e.jsx(o,{variant:r,children:"Aa Bb Cc, 0123456789, 6 / 15"})]},r))]})},s={name:"도트 프레임",render:()=>e.jsx(t,{style:{maxWidth:420,gap:24},children:["panel","button","input","dialog","slot"].map(r=>e.jsx(u,{variant:r,fill:r==="panel"||r==="slot"?a.color.lcd:a.color.secondary,contentStyle:{padding:24},children:e.jsx(o,{children:r})},r))})},c={name:"기본 스티커, 컬러 원본",render:()=>e.jsxs(t,{style:{gap:24,maxWidth:620},children:[e.jsx(o,{variant:"title",children:"하나의 원본, 여러 크기"}),e.jsx(o,{children:"24 / 48 / 72 / 96px, 배경은 투명"}),[a.color.lcd,a.color.screen,a.color.secondary].map(r=>e.jsx(t,{style:{backgroundColor:r,padding:20,flexDirection:"row",gap:20,alignItems:"center"},children:[24,48,72,96].map(n=>e.jsx(d,{id:"basic.clover",size:n},n))},r)),e.jsx(o,{children:"앱의 기본 스티커인 네잎클로버(basic.clover)의 컬러 원본입니다. 24칸 도트라 24의 배수로만 그립니다."})]})},m=["Colors","Typography","Frames","StickerMaster"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: '색상, 사용자 지정값',
  render: () => <View style={{
    gap: 24,
    maxWidth: 840
  }}><PixelText variant="brand">고정 컬러</PixelText><View style={{
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 20
    }}>{[['Viewport', retro.color.screen], ['Main frame', retro.color.lcd], ['Primary', retro.color.primary], ['Secondary / Dialog', retro.color.secondary], ['Main text / Frame', retro.color.ink], ['Button text', retro.color.buttonText], ['Invalid', retro.color.invalid]].map(([name, hex]) => <View key={name} style={{
        width: 240,
        gap: 8
      }}><View style={{
          height: 96,
          backgroundColor: hex,
          borderColor: retro.color.ink,
          borderWidth: 1
        }} /><PixelText>{name}</PixelText><PixelText selectable>{hex}</PixelText></View>)}</View></View>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '글씨, 한글 / 영문 / 숫자',
  render: () => <View style={{
    maxWidth: 760,
    gap: 28
  }}><PixelText variant="brand">Neo둥근모</PixelText>{(Object.keys(retro.typography) as TextVariant[]).map(role => <View key={role} style={{
      gap: 8
    }}><PixelText>{role}, {retro.typography[role].fontSize}/{retro.typography[role].lineHeight}, Regular 400</PixelText><PixelText variant={role}>차곡차곡 책 읽기 기본 스티커</PixelText><PixelText variant={role}>Aa Bb Cc, 0123456789, 6 / 15</PixelText></View>)}</View>
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: '도트 프레임',
  render: () => <View style={{
    maxWidth: 420,
    gap: 24
  }}>{(['panel', 'button', 'input', 'dialog', 'slot'] as const).map(variant => <PixelFrame key={variant} variant={variant} fill={variant === 'panel' || variant === 'slot' ? retro.color.lcd : retro.color.secondary} contentStyle={{
      padding: 24
    }}><PixelText>{variant}</PixelText></PixelFrame>)}</View>
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '기본 스티커, 컬러 원본',
  render: () => <View style={{
    gap: 24,
    maxWidth: 620
  }}><PixelText variant="title">하나의 원본, 여러 크기</PixelText><PixelText>24 / 48 / 72 / 96px, 배경은 투명</PixelText>{[retro.color.lcd, retro.color.screen, retro.color.secondary].map(bg => <View key={bg} style={{
      backgroundColor: bg,
      padding: 20,
      flexDirection: 'row',
      gap: 20,
      alignItems: 'center'
    }}>{[24, 48, 72, 96].map(size => <StickerGlyph key={size} id="basic.clover" size={size} />)}</View>)}<PixelText>앱의 기본 스티커인 네잎클로버(basic.clover)의 컬러 원본입니다. 24칸 도트라 24의 배수로만 그립니다.</PixelText></View>
}`,...c.parameters?.docs?.source}}};export{i as Colors,s as Frames,c as StickerMaster,l as Typography,m as __namedExportsOrder,p as default};
