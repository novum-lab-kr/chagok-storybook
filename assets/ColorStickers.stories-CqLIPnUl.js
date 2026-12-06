import{j as e,V as n,r as s,a3 as u,P as l,a7 as C,a8 as a}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const m={title:"Stickers/Color Assets",args:{pack:"basic"},argTypes:{pack:{name:"묶음",control:"select",options:u.map(r=>r.id)}}},k=s.color.ink,x={fontSize:12,lineHeight:16},h=r=>{const t=u.find(c=>c.id===r);return`${t.label}, ${t.free?"무료":"유료"}, ${C(r).length}종`};function w({id:r,label:t}){return e.jsxs(n,{style:{width:136,gap:6,alignItems:"center",padding:8,borderWidth:s.shape.cellBorder,borderColor:k},children:[e.jsx(a,{id:r,size:96}),e.jsxs(n,{style:{flexDirection:"row",alignItems:"flex-end",gap:12},children:[e.jsx(a,{id:r,size:48}),e.jsx(a,{id:r,size:24})]}),e.jsx(l,{children:t}),e.jsx(l,{style:x,children:r})]})}const d={name:"전체 묶음, 96, 48, 24px",render:()=>e.jsx(n,{style:{gap:32,padding:16,backgroundColor:s.color.lcd},children:u.map(r=>e.jsxs(n,{style:{gap:12},children:[e.jsx(l,{variant:"title",children:h(r.id)}),e.jsx(n,{style:{flexDirection:"row",flexWrap:"wrap",gap:12},children:C(r.id).map(t=>e.jsx(w,{id:t.id,label:t.label},t.id))})]},r.id))})},o={name:"판에 붙인 모습 (적립판 48, 달력 24)",render:({pack:r})=>{const t=C(r),c=p=>t[p%t.length].id,g={borderWidth:s.shape.cellBorder,borderColor:k,alignItems:"center",justifyContent:"center"};return e.jsxs(n,{style:{gap:24,padding:16,alignSelf:"flex-start",backgroundColor:s.color.screen},children:[e.jsx(l,{variant:"title",children:h(r)}),e.jsxs(n,{style:{gap:8},children:[e.jsx(l,{children:"적립판, 스티커 48px"}),e.jsx(n,{style:{flexDirection:"row",flexWrap:"wrap",width:300,backgroundColor:s.color.lcd},children:Array.from({length:20},(p,i)=>e.jsx(n,{style:[g,{width:60,height:60}],children:i<14?e.jsx(a,{id:c(i),size:48}):e.jsx(l,{style:x,children:i+1})},i))})]}),e.jsxs(n,{style:{gap:8},children:[e.jsx(l,{children:"달력, 스티커 24px"}),e.jsx(n,{style:{flexDirection:"row",flexWrap:"wrap",width:308,backgroundColor:s.color.lcd},children:Array.from({length:28},(p,i)=>e.jsxs(n,{style:[g,{width:44,height:48,justifyContent:"flex-start",paddingTop:2,gap:2}],children:[e.jsx(l,{style:x,children:i+1}),i%3!==2&&e.jsx(a,{id:c(i),size:24})]},i))})]})]})}},j=["AllPacks","OnBoards"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '전체 묶음, 96, 48, 24px',
  render: () => <View style={{
    gap: 32,
    padding: 16,
    backgroundColor: retro.color.lcd
  }}>
  {colorStickerPacks.map(pack => <View key={pack.id} style={{
      gap: 12
    }}>
    <PixelText variant="title">{packTitle(pack.id)}</PixelText>
    <View style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12
      }}>
      {colorStickersInPack(pack.id).map(s => <StickerCard key={s.id} id={s.id as ColorStickerId} label={s.label} />)}
    </View>
  </View>)}
</View>
}`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: '판에 붙인 모습 (적립판 48, 달력 24)',
  render: ({
    pack
  }) => {
    const stickers = colorStickersInPack(pack);
    const at = (n: number) => stickers[n % stickers.length].id as ColorStickerId;
    const cell = {
      borderWidth: retro.shape.cellBorder,
      borderColor: ink,
      alignItems: 'center',
      justifyContent: 'center'
    } as const;
    return <View style={{
      gap: 24,
      padding: 16,
      alignSelf: 'flex-start',
      backgroundColor: retro.color.screen
    }}>
    <PixelText variant="title">{packTitle(pack)}</PixelText>
    <View style={{
        gap: 8
      }}>
      <PixelText>적립판, 스티커 48px</PixelText>
      <View style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          width: 5 * 60,
          backgroundColor: retro.color.lcd
        }}>
        {Array.from({
            length: 20
          }, (_, n) => <View key={n} style={[cell, {
            width: 60,
            height: 60
          }]}>
          {n < 14 ? <ColorStickerArtwork id={at(n)} size={48} /> : <PixelText style={caption}>{n + 1}</PixelText>}
        </View>)}
      </View>
    </View>
    <View style={{
        gap: 8
      }}>
      <PixelText>달력, 스티커 24px</PixelText>
      <View style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          width: 7 * 44,
          backgroundColor: retro.color.lcd
        }}>
        {Array.from({
            length: 28
          }, (_, n) => <View key={n} style={[cell, {
            width: 44,
            height: 48,
            justifyContent: 'flex-start',
            paddingTop: 2,
            gap: 2
          }]}>
          <PixelText style={caption}>{n + 1}</PixelText>
          {n % 3 !== 2 && <ColorStickerArtwork id={at(n)} size={24} />}
        </View>)}
      </View>
    </View>
  </View>;
  }
}`,...o.parameters?.docs?.source},description:{story:"판 컴포넌트를 고치지 않고, 스토리 안에서만 칸 모양을 흉내 낸다.",...o.parameters?.docs?.description}}};export{d as AllPacks,o as OnBoards,j as __namedExportsOrder,m as default};
