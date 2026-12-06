import{j as n,V as r,av as p,P as a,aw as i,r as h,l as w,ax as S}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const V={title:"Brand/Splash",parameters:{docs:{description:{component:'스플래시 S2-B (2026-10-04 확정). 1.3.1부터 겨울 모양(털모자 차곡이, 판 없이 좌우로 오가기, 함박눈)을 쓰고, 기본 모양은 시즌을 되돌릴 때 쓴다(src/design-system/brandSeason.ts). OS 정지 화면(윤곽선만 있는 몸)에서 이어받아 색 채우기 → 판 세 장 낙하(캐릭터가 두 칸씩 좌우로 받음) → "차곡차곡" 한 자씩 + 커서. 기준: docs/design/character/README.md 「스플래시」. 앱을 켤 때 보인다(app/_layout.tsx).'}}}};function x({scale:e=.5,children:t}){return n.jsx(r,{style:{width:393*e,height:852*e,overflow:"hidden",borderRadius:28*e,borderWidth:1,borderColor:h.color.ink},children:n.jsx(r,{style:{width:393,height:852,transform:[{translateX:-393*(1-e)/2},{translateY:-852*(1-e)/2},{scale:e}]},children:t})})}function f({look:e}){const t=i(void 0,4,e).total,[C,g]=w.useState(0),[j,y]=w.useState(!1);return n.jsxs(r,{style:{padding:16,gap:12,alignItems:"flex-start"},children:[n.jsx(x,{scale:.6,children:n.jsx(p,{look:e,reduceMotion:!1,onDone:()=>y(!0)},C)}),n.jsxs(r,{style:{flexDirection:"row",gap:12,alignItems:"center"},children:[n.jsx(S,{accessibilityRole:"button",onPress:()=>{y(!1),g(A=>A+1)},style:{borderWidth:2,borderColor:h.color.ink,paddingHorizontal:10,paddingVertical:4,backgroundColor:h.color.secondary},children:n.jsx(a,{children:"처음부터 다시"})}),n.jsx(a,{children:j?"끝 → 여기서 첫 화면으로 넘어간다":`재생 중, 약 ${(t/1e3).toFixed(1)}초`})]})]})}const o={name:"재생 (겨울, 지금 앱)",render:()=>n.jsx(f,{look:"winter"})},l={name:"재생 (기본)",render:()=>n.jsx(f,{look:"basic"})},P=i(void 0,4,"basic").events,s=e=>P.find(e).t,B=[[0,"OS 정지 화면과 같은 첫 장면"],[s(e=>e.fill===16),"아래에서 위로 색 채우기"],[s(e=>e.falling===0&&e.dy===4),"첫 판, 왼쪽으로 받으러"],[s(e=>e.falling===1&&e.dy===4),"두 번째 판, 오른쪽으로"],[s(e=>e.falling===2&&e.dy===4),"세 번째 판, 가운데로"],[s(e=>e.text===2),"한 자씩 + 커서"],[i(void 0,4,"basic").total,"마지막 장면"]],d={name:"장면별 (기본)",render:()=>n.jsx(r,{style:{padding:16,flexDirection:"row",flexWrap:"wrap",gap:16},children:B.map(([e,t])=>n.jsxs(r,{style:{gap:6},children:[n.jsx(x,{scale:.36,children:n.jsx(p,{look:"basic",at:e})}),n.jsx(a,{style:{fontSize:13,lineHeight:18},children:`${(e/1e3).toFixed(2)}초, ${t}`})]},e))})},m=i(void 0,4,"winter").events,b=i(void 0,4,"winter").total,D=[[0,"OS 정지 화면과 같은 첫 장면"],[m.find(e=>e.fill===12).t,"아래에서 위로 색 채우기"],[m.find(e=>e.dx===-2).t,"왼쪽으로"],[m.find(e=>e.text===1).t,"오가는 중간부터 한 자씩"],[b,"마지막 장면"]],c={name:"장면별 (겨울)",render:()=>n.jsx(r,{style:{padding:16,flexDirection:"row",flexWrap:"wrap",gap:16},children:D.map(([e,t])=>n.jsxs(r,{style:{gap:6},children:[n.jsx(x,{scale:.36,children:n.jsx(p,{look:"winter",at:e})}),n.jsx(a,{style:{fontSize:13,lineHeight:18},children:`${(e/1e3).toFixed(2)}초, ${t}`})]},e))})},u={name:"모션 줄이기",render:()=>n.jsxs(r,{style:{padding:16,gap:8},children:[n.jsx(x,{scale:.5,children:n.jsx(p,{reduceMotion:!0})}),n.jsx(a,{style:{fontSize:13,lineHeight:18},children:"마지막 장면만 보여 주고 바로 넘어간다"})]})},k=["Play","PlayBasic","Frames","FramesWinter","Reduced"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: '재생 (겨울, 지금 앱)',
  render: () => <Player look="winter" />
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '재생 (기본)',
  render: () => <Player look="basic" />
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};export{d as Frames,c as FramesWinter,o as Play,l as PlayBasic,u as Reduced,k as __namedExportsOrder,V as default};
