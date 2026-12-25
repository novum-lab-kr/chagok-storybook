import{j as n,V as r,ax as o,P as t,ay as i,r as y,l as S,az as B}from"./iframe-DGVZiK8X.js";import"./preload-helper-PPVm8Dsz.js";const H={title:"Brand/Splash",parameters:{docs:{description:{component:'스플래시 S2-B (2026-10-04 확정). 1.6.0부터 새해 모양(기본 움직임에 깃발과 양옆 색종이)을 쓴다. 겨울 모양(털모자 차곡이, 판 없이 좌우로 오가기, 함박눈)은 1.3.1부터 1.5까지 썼고, 기본 모양은 시즌을 되돌릴 때 쓴다(src/design-system/brandSeason.ts). OS 정지 화면(윤곽선만 있는 몸)에서 이어받아 색 채우기 → 판 세 장 낙하(캐릭터가 두 칸씩 좌우로 받음) → "차곡차곡" 한 자씩 + 커서. 기준: docs/design/character/README.md 「스플래시」. 앱을 켤 때 보인다(app/_layout.tsx).'}}}};function l({scale:e=.5,children:a}){return n.jsx(r,{style:{width:393*e,height:852*e,overflow:"hidden",borderRadius:28*e,borderWidth:1,borderColor:y.color.ink},children:n.jsx(r,{style:{width:393,height:852,transform:[{translateX:-393*(1-e)/2},{translateY:-852*(1-e)/2},{scale:e}]},children:a})})}function g({look:e}){const a=i(void 0,4,e).total,[w,f]=S.useState(0),[P,j]=S.useState(!1);return n.jsxs(r,{style:{padding:16,gap:12,alignItems:"flex-start"},children:[n.jsx(l,{scale:.6,children:n.jsx(o,{look:e,reduceMotion:!1,onDone:()=>j(!0)},w)}),n.jsxs(r,{style:{flexDirection:"row",gap:12,alignItems:"center"},children:[n.jsx(B,{accessibilityRole:"button",onPress:()=>{j(!1),f(A=>A+1)},style:{borderWidth:2,borderColor:y.color.ink,paddingHorizontal:10,paddingVertical:4,backgroundColor:y.color.secondary},children:n.jsx(t,{children:"처음부터 다시"})}),n.jsx(t,{children:P?"끝 → 여기서 첫 화면으로 넘어간다":`재생 중, 약 ${(a/1e3).toFixed(1)}초`})]})]})}const d={name:"재생 (새해, 지금 앱)",render:()=>n.jsx(g,{look:"newyear"})},c={name:"재생 (겨울)",render:()=>n.jsx(g,{look:"winter"})},u={name:"재생 (기본)",render:()=>n.jsx(g,{look:"basic"})},b=i(void 0,4,"basic").events,s=e=>b.find(e).t,D=[[0,"OS 정지 화면과 같은 첫 장면"],[s(e=>e.fill===16),"아래에서 위로 색 채우기"],[s(e=>e.falling===0&&e.dy===4),"첫 판, 왼쪽으로 받으러"],[s(e=>e.falling===1&&e.dy===4),"두 번째 판, 오른쪽으로"],[s(e=>e.falling===2&&e.dy===4),"세 번째 판, 가운데로"],[s(e=>e.text===2),"한 자씩 + 커서"],[i(void 0,4,"basic").total,"마지막 장면"]],p={name:"장면별 (기본)",render:()=>n.jsx(r,{style:{padding:16,flexDirection:"row",flexWrap:"wrap",gap:16},children:D.map(([e,a])=>n.jsxs(r,{style:{gap:6},children:[n.jsx(l,{scale:.36,children:n.jsx(o,{look:"basic",at:e})}),n.jsx(t,{style:{fontSize:13,lineHeight:18},children:`${(e/1e3).toFixed(2)}초, ${a}`})]},e))})},k=[[0,"OS 정지 화면과 같은 첫 장면"],[s(e=>e.falling===1&&e.dy===4),"기본처럼 판을 받는다"],[s(e=>e.landed===3),"마지막 판을 받으면 깃발(재생할 때는 색종이도)"],[i(void 0,4,"newyear").total,"마지막 장면"]],x={name:"장면별 (새해)",render:()=>n.jsx(r,{style:{padding:16,flexDirection:"row",flexWrap:"wrap",gap:16},children:k.map(([e,a])=>n.jsxs(r,{style:{gap:6},children:[n.jsx(l,{scale:.36,children:n.jsx(o,{look:"newyear",at:e})}),n.jsx(t,{style:{fontSize:13,lineHeight:18},children:`${(e/1e3).toFixed(2)}초, ${a}`})]},e))})},C=i(void 0,4,"winter").events,F=i(void 0,4,"winter").total,V=[[0,"OS 정지 화면과 같은 첫 장면"],[C.find(e=>e.fill===12).t,"아래에서 위로 색 채우기"],[C.find(e=>e.dx===-2).t,"왼쪽으로"],[C.find(e=>e.text===1).t,"오가는 중간부터 한 자씩"],[F,"마지막 장면"]],m={name:"장면별 (겨울)",render:()=>n.jsx(r,{style:{padding:16,flexDirection:"row",flexWrap:"wrap",gap:16},children:V.map(([e,a])=>n.jsxs(r,{style:{gap:6},children:[n.jsx(l,{scale:.36,children:n.jsx(o,{look:"winter",at:e})}),n.jsx(t,{style:{fontSize:13,lineHeight:18},children:`${(e/1e3).toFixed(2)}초, ${a}`})]},e))})},h={name:"모션 줄이기",render:()=>n.jsxs(r,{style:{padding:16,gap:8},children:[n.jsx(l,{scale:.5,children:n.jsx(o,{reduceMotion:!0})}),n.jsx(t,{style:{fontSize:13,lineHeight:18},children:"마지막 장면만 보여 주고 바로 넘어간다"})]})},$=["Play","PlayWinter","PlayBasic","Frames","FramesNewYear","FramesWinter","Reduced"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '재생 (새해, 지금 앱)',
  render: () => <Player look="newyear" />
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '재생 (겨울)',
  render: () => <Player look="winter" />
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: '재생 (기본)',
  render: () => <Player look="basic" />
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: '장면별 (기본)',
  render: () => <View style={{
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16
  }}>
  {stills.map(([t, label]) => <View key={t} style={{
      gap: 6
    }}><Phone scale={0.36}><SplashAnimation look="basic" at={t} /></Phone><PixelText style={{
        fontSize: 13,
        lineHeight: 18
      }}>{\`\${(t / 1000).toFixed(2)}초, \${label}\`}</PixelText></View>)}
</View>
}`,...p.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: '장면별 (새해)',
  render: () => <View style={{
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16
  }}>
  {newyearStills.map(([t, label]) => <View key={t} style={{
      gap: 6
    }}><Phone scale={0.36}><SplashAnimation look="newyear" at={t} /></Phone><PixelText style={{
        fontSize: 13,
        lineHeight: 18
      }}>{\`\${(t / 1000).toFixed(2)}초, \${label}\`}</PixelText></View>)}
</View>
}`,...x.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: '장면별 (겨울)',
  render: () => <View style={{
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16
  }}>
  {winterStills.map(([t, label]) => <View key={t} style={{
      gap: 6
    }}><Phone scale={0.36}><SplashAnimation look="winter" at={t} /></Phone><PixelText style={{
        fontSize: 13,
        lineHeight: 18
      }}>{\`\${(t / 1000).toFixed(2)}초, \${label}\`}</PixelText></View>)}
</View>
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '모션 줄이기',
  render: () => <View style={{
    padding: 16,
    gap: 8
  }}>
  <Phone scale={0.5}><SplashAnimation reduceMotion /></Phone>
  <PixelText style={{
      fontSize: 13,
      lineHeight: 18
    }}>마지막 장면만 보여 주고 바로 넘어간다</PixelText>
</View>
}`,...h.parameters?.docs?.source}}};export{p as Frames,x as FramesNewYear,m as FramesWinter,d as Play,u as PlayBasic,c as PlayWinter,h as Reduced,$ as __namedExportsOrder,H as default};
