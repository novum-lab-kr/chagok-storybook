import{d as a,j as e,V as m}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const{fn:b,expect:c,userEvent:d,within:p}=__STORYBOOK_MODULE_TEST__,v={title:"Components/Button",component:a,args:{label:"저장하기",variant:"primary",onPress:b()},argTypes:{variant:{control:"inline-radio",options:["primary","secondary"]},icon:{control:!1},style:{control:!1}},parameters:{docs:{description:{component:"48px 이상 터치 영역. Primary #FD855F / Secondary #FEF1D1 / 글씨 #01241C. 눌림, 키보드 포커스, 비활성, 저장 중 상태를 확인합니다."}}}},n={play:async({canvasElement:l,args:i})=>{await d.click(p(l).getByRole("button",{name:"저장하기"})),await c(i.onPress).toHaveBeenCalled()}},r={args:{variant:"secondary",label:"건너뛰기"}},t={args:{disabled:!0},play:async({canvasElement:l,args:i})=>{const u=p(l).getByRole("button");await c(u).toHaveAttribute("aria-disabled","true"),await d.click(u,{pointerEventsCheck:0}),await c(i.onPress).not.toHaveBeenCalled()}},s={args:{loading:!0}},o={render:()=>e.jsxs(m,{style:{gap:20,maxWidth:320},children:[e.jsx(a,{label:"저장하기"}),e.jsx(a,{label:"건너뛰기",variant:"secondary"}),e.jsx(a,{label:"저장하기",disabled:!0}),e.jsx(a,{label:"저장하기",loading:!0})]})},x=["Primary","Secondary","Disabled","Loading","AllStates"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(within(canvasElement).getByRole('button', {
      name: '저장하기'
    }));
    await expect(args.onPress).toHaveBeenCalled();
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    label: '건너뛰기'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const b = within(canvasElement).getByRole('button');
    await expect(b).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(b, {
      pointerEventsCheck: 0
    });
    await expect(args.onPress).not.toHaveBeenCalled();
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    gap: 20,
    maxWidth: 320
  }}><PixelButton label="저장하기" /><PixelButton label="건너뛰기" variant="secondary" /><PixelButton label="저장하기" disabled /><PixelButton label="저장하기" loading /></View>
}`,...o.parameters?.docs?.source}}};export{o as AllStates,t as Disabled,s as Loading,n as Primary,r as Secondary,x as __namedExportsOrder,v as default};
