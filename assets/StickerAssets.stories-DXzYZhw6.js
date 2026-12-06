import{j as e,V as i,r as l,P as s,ay as a,h as o,az as c}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const p={title:"Stickers/Asset Library"},r={name:"24, 48, 72px",render:()=>e.jsxs(i,{style:{gap:24,alignSelf:"flex-start",backgroundColor:l.color.lcd,padding:16},children:[e.jsxs(i,{style:{flexDirection:"row",gap:16},children:[e.jsx(i,{style:{width:64}}),[24,48,72].map(t=>e.jsxs(s,{style:{width:72},children:[t,"px"]},t))]}),a.map(t=>e.jsxs(i,{style:{flexDirection:"row",alignItems:"center",gap:16},children:[e.jsx(s,{style:{width:64},children:t.label}),[24,48,72].map(n=>e.jsx(i,{style:{width:72,height:72,alignItems:"center",justifyContent:"center"},children:e.jsx(o,{id:c(t.id),size:n})},n))]},t.id))]})},m=["SizeMatrix"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: '24, 48, 72px',
  render: () => <View style={{
    gap: 24,
    alignSelf: 'flex-start',
    backgroundColor: retro.color.lcd,
    padding: 16
  }}>
  <View style={{
      flexDirection: 'row',
      gap: 16
    }}><View style={{
        width: 64
      }} />{[24, 48, 72].map(size => <PixelText key={size} style={{
        width: 72
      }}>{size}px</PixelText>)}</View>
  {pocketStickers.map(item => <View key={item.id} style={{
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16
    }}><PixelText style={{
        width: 64
      }}>{item.label}</PixelText>{[24, 48, 72].map(size => <View key={size} style={{
        width: 72,
        height: 72,
        alignItems: 'center',
        justifyContent: 'center'
      }}><StickerGlyph id={toColorStickerId(item.id)} size={size} /></View>)}</View>)}
</View>
}`,...r.parameters?.docs?.source}}};export{r as SizeMatrix,m as __namedExportsOrder,p as default};
