import{c as o,j as s,V as u}from"./iframe-CNdEAGd2.js";import"./preload-helper-PPVm8Dsz.js";const{expect:c,userEvent:r,within:p}=__STORYBOOK_MODULE_TEST__,m={title:"Components/Input",component:o,args:{label:"목표 이름",defaultValue:"책 읽기"},decorators:[t=>s.jsx(u,{style:{maxWidth:360},children:s.jsx(t,{})})]},e={play:async({canvasElement:t})=>{const n=p(t).getByRole("textbox",{name:"목표 이름"});await r.clear(n),await r.type(n,"Reading"),await c(n).toHaveValue("Reading")}},a={args:{defaultValue:"",placeholder:"목표 이름"}},d=["GoalName","Empty"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const input = within(canvasElement).getByRole('textbox', {
      name: '목표 이름'
    });
    await userEvent.clear(input);
    await userEvent.type(input, 'Reading');
    await expect(input).toHaveValue('Reading');
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '',
    placeholder: '목표 이름'
  }
}`,...a.parameters?.docs?.source}}};export{a as Empty,e as GoalName,d as __namedExportsOrder,m as default};
