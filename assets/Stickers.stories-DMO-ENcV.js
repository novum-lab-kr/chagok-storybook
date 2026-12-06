import{j as e,V as s,b as n,P as o,l as u}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const{expect:m,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,x={title:"Components/Stickers",parameters:{docs:{description:{component:"판의 칸: 빈칸, 붙일 칸, 붙인 칸과 기록 표식."}}}},i={width:84,height:64},a={render:()=>e.jsxs(s,{style:{flexDirection:"row",gap:16},children:[e.jsx(s,{style:i,children:e.jsx(n,{number:1,sticker:"basic.clover",state:"filled",onPress:()=>{}})}),e.jsx(s,{style:i,children:e.jsx(n,{number:2,sticker:"basic.clover",state:"available",onPress:()=>{}})}),e.jsx(s,{style:i,children:e.jsx(n,{number:3,sticker:"basic.clover",state:"empty",onPress:()=>{}})})]})},l={name:"기록 표식, 모서리 사각형",render:()=>e.jsx(s,{style:{flexDirection:"row",flexWrap:"wrap",gap:16,maxWidth:380},children:[{label:"메모만",number:1,state:"filled",hasRecord:!0},{label:"사진만",number:2,state:"filled",hasRecord:!0},{label:"둘 다",number:3,state:"filled",hasRecord:!0},{label:"기록 없음",number:4,state:"filled",hasRecord:!1},{label:"빈칸",number:5,state:"empty",hasRecord:!0}].map(t=>e.jsxs(s,{style:{width:84,gap:8,alignItems:"center"},children:[e.jsx(s,{style:{width:84,height:64},children:e.jsx(n,{number:t.number,sticker:"basic.clover",state:t.state,hasRecord:t.hasRecord,onPress:()=>{}})}),e.jsx(o,{style:{fontSize:14,lineHeight:20},children:t.label})]},t.number))})};function h(){const[t,r]=u.useState(!1);return e.jsxs(s,{style:{gap:20,alignItems:"flex-start"},children:[e.jsx(s,{style:i,children:e.jsx(n,{number:7,sticker:"basic.clover",state:t?"filled":"available",onPress:()=>r(!t)})}),e.jsx(o,{children:t?"붙인 칸을 누르면 되돌립니다.":"빈칸을 눌러 붙이기를 확인하세요."})]})}const c={render:()=>e.jsx(h,{}),play:async({canvasElement:t})=>{const r=b(t);await d.click(r.getByRole("button",{name:"7번 칸, 붙일 수 있음"})),await m(r.getByRole("button",{name:"7번 칸, 네잎클로버 스티커"})).toBeInTheDocument()}},w=["Slots","RecordedSlots","PlaceSticker"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    flexDirection: 'row',
    gap: 16
  }}><View style={cell}><GoalStickerCell number={1} sticker="basic.clover" state="filled" onPress={() => {}} /></View><View style={cell}><GoalStickerCell number={2} sticker="basic.clover" state="available" onPress={() => {}} /></View><View style={cell}><GoalStickerCell number={3} sticker="basic.clover" state="empty" onPress={() => {}} /></View></View>
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '기록 표식, 모서리 사각형',
  render: () => <View style={{
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    maxWidth: 380
  }}>{[{
      label: '메모만',
      number: 1,
      state: 'filled' as const,
      hasRecord: true
    }, {
      label: '사진만',
      number: 2,
      state: 'filled' as const,
      hasRecord: true
    }, {
      label: '둘 다',
      number: 3,
      state: 'filled' as const,
      hasRecord: true
    }, {
      label: '기록 없음',
      number: 4,
      state: 'filled' as const,
      hasRecord: false
    }, {
      label: '빈칸',
      number: 5,
      state: 'empty' as const,
      hasRecord: true
    }].map(item => <View key={item.number} style={{
      width: 84,
      gap: 8,
      alignItems: 'center'
    }}><View style={{
        width: 84,
        height: 64
      }}><GoalStickerCell number={item.number} sticker="basic.clover" state={item.state} hasRecord={item.hasRecord} onPress={() => {}} /></View><PixelText style={{
        fontSize: 14,
        lineHeight: 20
      }}>{item.label}</PixelText></View>)}</View>
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <PlaceDemo />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', {
      name: '7번 칸, 붙일 수 있음'
    }));
    await expect(c.getByRole('button', {
      name: '7번 칸, 네잎클로버 스티커'
    })).toBeInTheDocument();
  }
}`,...c.parameters?.docs?.source}}};export{c as PlaceSticker,l as RecordedSlots,a as Slots,w as __namedExportsOrder,x as default};
