import{j as e,V as n,r as d,P as a,ap as B,aq as g,ar as C,as as w,at as A}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const F={title:"Brand/Mascot",parameters:{docs:{description:{component:"메인 캐릭터 「차곡이」. 원본은 docs/design/character/character-data.json. 표정 쓰임새는 2026-10-04 확정(PRD 4.11)."}}}},y={basic:"기본, 앱 머리글, 평소",smile:"미소, 스티커를 붙였을 때",grin:"활짝, 새 목표를 만들었을 때",excited:"신남, 판을 완성했을 때",surprised:"놀람, 칸을 늘리거나 이어 쓸 때",sleepy:"졸림, 목표가 하나도 없을 때",wink:"윙크, 튜토리얼을 마쳤을 때",sparkle:"반짝, 새 스티커, 새 기능",shy:"수줍, 사진, 메모를 남겼을 때",curious:"갸웃, 연결이 필요하거나 안 될 때",sleepyBubble:"숨방울, 나중에 쓸 졸림 변형",armsDotSide:"점 팔 1, 옆으로",armsDotDown:"점 팔 2, 아래로",b0:"판 0장",b1:"판 1장",b2:"판 2장",b3:"판 3장",winterFront:"겨울 숲: 앞모습",winterFrontExcited:"겨울 숲: 붙였을 때",winterBack:"겨울 숲: 뒷모습"},m={backgroundColor:d.color.screen,padding:16,gap:16,alignSelf:"flex-start"};function h({pose:s,size:r=96}){return e.jsxs(n,{style:{width:160,gap:8,alignItems:"center"},children:[e.jsx(C,{pose:s,size:r}),e.jsx(a,{variant:"caption",style:{textAlign:"center"},children:s}),e.jsx(a,{variant:"caption",style:{textAlign:"center"},children:y[s]})]})}function p({poses:s,size:r}){return e.jsx(n,{style:{...m,flexDirection:"row",flexWrap:"wrap",maxWidth:900},children:s.map(x=>e.jsx(h,{pose:x,size:r},x))})}const o={name:"표정 10가지",render:()=>e.jsx(p,{poses:g})},t={name:"머리 위 판 0~3장",render:()=>e.jsx(p,{poses:B})},i={name:"변형, 숨방울, 점 팔",render:()=>e.jsx(p,{poses:w})},c={name:"겨울 차림",render:()=>e.jsx(p,{poses:A})},j=[24,48,72,96,168],u={name:"크기 24, 48, 72, 96, 168px",render:()=>e.jsxs(n,{style:m,children:[e.jsx(a,{variant:"caption",children:"24칸 그림이라 24의 배수에서 칸이 고르게 보입니다."}),["basic","smile","sleepy"].map(s=>e.jsxs(n,{style:{flexDirection:"row",alignItems:"flex-end",gap:16},children:[e.jsx(a,{style:{width:64},children:s}),j.map(r=>e.jsx(C,{pose:s,size:r},r))]},s))]})};function f({size:s}){const r=s/1024;return e.jsx(n,{style:{width:s,height:s,borderRadius:s*.2237,overflow:"hidden",backgroundColor:d.color.screen,borderWidth:1,borderColor:d.color.ink},children:e.jsx(n,{style:{position:"absolute",left:80*r,top:60*r},children:e.jsx(C,{size:864*r})})})}const l={name:"앱 아이콘 1안 (기본) 미리보기",render:()=>e.jsxs(n,{style:{...m,backgroundColor:d.color.secondary},children:[e.jsx(a,{variant:"caption",children:"iOS 모서리 모양을 흉내 낸 기본 아이콘(1안) 미리보기입니다. 지금 앱은 겨울 아이콘(assets/winter/icon.png)을 씁니다."}),e.jsx(n,{style:{flexDirection:"row",alignItems:"flex-end",gap:24},children:[180,120,60].map(s=>e.jsx(f,{size:s},s))})]})},k=["Faces","Blocks","Variants","Winter","Sizes","AppIcon"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: '표정 10가지',
  render: () => <Grid poses={mascotFaces} />
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: '머리 위 판 0~3장',
  render: () => <Grid poses={mascotBlockStates} />
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: '변형, 숨방울, 점 팔',
  render: () => <Grid poses={mascotVariants} />
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '겨울 차림',
  render: () => <Grid poses={mascotWinter} />
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: '크기 24, 48, 72, 96, 168px',
  render: () => <View style={ground}>
  <PixelText variant="caption">24칸 그림이라 24의 배수에서 칸이 고르게 보입니다.</PixelText>
  {(['basic', 'smile', 'sleepy'] as const).map(pose => <View key={pose} style={{
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 16
    }}>
    <PixelText style={{
        width: 64
      }}>{pose}</PixelText>
    {sizes.map(size => <Mascot key={size} pose={pose} size={size} />)}
  </View>)}
</View>
}`,...u.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '앱 아이콘 1안 (기본) 미리보기',
  render: () => <View style={{
    ...ground,
    backgroundColor: retro.color.secondary
  }}>
  <PixelText variant="caption">iOS 모서리 모양을 흉내 낸 기본 아이콘(1안) 미리보기입니다. 지금 앱은 겨울 아이콘(assets/winter/icon.png)을 씁니다.</PixelText>
  <View style={{
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 24
    }}>{[180, 120, 60].map(s => <IconPreview key={s} size={s} />)}</View>
</View>
}`,...l.parameters?.docs?.source}}};export{l as AppIcon,t as Blocks,o as Faces,u as Sizes,i as Variants,c as Winter,k as __namedExportsOrder,F as default};
