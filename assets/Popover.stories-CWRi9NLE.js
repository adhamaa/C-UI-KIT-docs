import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{T as i,y as a}from"./icons-PHqgajSt.js";import{n as o,t as s}from"./Popover-BPzXksOY.js";import{n as c,t as l}from"./Button-C91pTWsy.js";import{o as u,t as d}from"./Choice-BTVBZ_Z0.js";import{n as f,r as p}from"./TextInput-Dxe8W2_a.js";var m=t({FilterPanel:()=>b,Placement:()=>x,Playground:()=>y,__namedExportsOrder:()=>S,default:()=>v}),h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{c(),u(),i(),o(),p(),h=n(),g=r(),{fn:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/Overlays/Popover`,component:s,tags:[`!autodocs`],parameters:{layout:`padded`},args:{"aria-label":`Notifications`,trigger:(0,g.jsx)(`span`,{"aria-hidden":!0,children:`🔔`}),title:`Notifications`,width:320,side:`bottom`,align:`start`,onOpenChange:_(),children:(0,g.jsx)(`p`,{style:{margin:0},children:`You're all caught up.`})},argTypes:{side:{control:`inline-radio`,options:[`top`,`right`,`bottom`,`left`]},align:{control:`inline-radio`,options:[`start`,`center`,`end`]},trigger:{control:!1},children:{control:!1}},decorators:[e=>(0,g.jsx)(`div`,{style:{minHeight:280,display:`flex`,justifyContent:`center`},children:(0,g.jsx)(e,{})})]},y={},b={render:()=>{let[e,t]=(0,h.useState)(!1);return(0,g.jsx)(s,{"aria-label":`Filters`,trigger:(0,g.jsx)(a,{}),title:`Filter work orders`,width:300,opened:e,onOpenChange:t,children:(0,g.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,g.jsx)(f,{label:`Contractor`,size:`sm`}),(0,g.jsx)(d,{label:`Overdue only`,size:`sm`}),(0,g.jsx)(d,{label:`Night work`,size:`sm`}),(0,g.jsx)(l,{size:`sm`,onClick:()=>t(!1),children:`Apply`})]})})}},x={render:e=>(0,g.jsx)(`div`,{style:{display:`flex`,gap:12,alignSelf:`center`},children:[`top`,`right`,`bottom`,`left`].map(t=>(0,g.jsx)(s,{...e,side:t,align:`center`,"aria-label":`Opens on the ${t}`,trigger:(0,g.jsx)(`span`,{"aria-hidden":!0,children:t[0].toUpperCase()}),title:`side="${t}"`,width:200,children:(0,g.jsxs)(`p`,{style:{margin:0},children:[`Opens on the `,t,`.`]})},t))})},S=[`Playground`,`FilterPanel`,`Placement`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [opened, setOpened] = useState(false);
    return <Popover aria-label="Filters" trigger={<icons.SearchIcon />} title="Filter work orders" width={300} opened={opened} onOpenChange={setOpened}>\r
        <div style={{
        display: 'grid',
        gap: 12
      }}>\r
          <TextInput label="Contractor" size="sm" />\r
          <Checkbox label="Overdue only" size="sm" />\r
          <Checkbox label="Night work" size="sm" />\r
          <Button size="sm" onClick={() => setOpened(false)}>\r
            Apply\r
          </Button>\r
        </div>\r
      </Popover>;
  }
}`,...b.parameters?.docs?.source},description:{story:`A small form in a popover: a filter panel that closes on Apply.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: 12,
    alignSelf: 'center'
  }}>\r
      {(['top', 'right', 'bottom', 'left'] as const).map(side => <Popover key={side} {...args} side={side} align="center" aria-label={\`Opens on the \${side}\`} trigger={<span aria-hidden>{side[0].toUpperCase()}</span>} title={\`side="\${side}"\`} width={200}>\r
          <p style={{
        margin: 0
      }}>Opens on the {side}.</p>\r
        </Popover>)}\r
    </div>
}`,...x.parameters?.docs?.source}}}})))()}export{C as a,m as i,x as n,y as r,b as t};