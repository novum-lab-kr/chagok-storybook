import{i as o,j as e,P as s,d as r,u as i,V as a,r as u}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const m={title:"Components/BottomSheet",component:o,args:{visible:!0,title:"처음 오셨네요",onRequestClose:()=>{},children:null},parameters:{layout:"fullscreen",edgeToEdge:!0,docs:{description:{component:"화면 아래에 붙는 시트. 다이얼로그 틀과 여백(dialogPadding)을 그대로 쓰고 자리만 아래다. 끌어 닫기는 없고, 배경을 누르거나 Android 뒤로가기면 onRequestClose를 부른다."}}}};function l(){const{width:n}=i();return e.jsx(a,{style:{width:Math.min(n,390),height:844,marginHorizontal:"auto",backgroundColor:u.color.screen,padding:20},children:e.jsx(s,{variant:"title",children:"뒤 화면"})})}const t={name:"기본",render:n=>e.jsxs(e.Fragment,{children:[e.jsx(l,{}),e.jsxs(o,{...n,children:[e.jsx(s,{children:"시트 안 내용이 들어가는 자리예요."}),e.jsx(r,{label:"확인",onPress:()=>{}})]})]})},x=["Basic"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: '기본',
  render: args => <>
    <Behind />
    <PixelBottomSheet {...args}>
      <PixelText>시트 안 내용이 들어가는 자리예요.</PixelText>
      <PixelButton label="확인" onPress={() => {}} />
    </PixelBottomSheet>
  </>
}`,...t.parameters?.docs?.source}}};export{t as Basic,x as __namedExportsOrder,m as default};
