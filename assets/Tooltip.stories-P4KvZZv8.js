import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{_ as r,c as i,g as a,w as o}from"./icons-DZfwz3fs.js";import{i as s,n as c,r as l,t as u}from"./Button-DgE24e3S.js";import{n as d,t as f}from"./Tooltip-COupMsZT.js";var p=t({IconButtons:()=>_,LongText:()=>y,Playground:()=>g,Sides:()=>b,WithArrow:()=>v,__namedExportsOrder:()=>x,default:()=>h}),m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{c(),s(),o(),d(),m=n(),h={title:`Components/Overlays/Tooltip`,component:f,tags:[`!autodocs`],parameters:{layout:`padded`},args:{label:`Export to PDF`,side:`top`,align:`center`,delay:300,children:(0,m.jsx)(u,{variant:`default`,children:`Export`})},argTypes:{side:{control:`inline-radio`,options:[`top`,`right`,`bottom`,`left`]},align:{control:`inline-radio`,options:[`start`,`center`,`end`]},type:{control:`inline-radio`,options:[`description`,`label`]},children:{control:!1}},decorators:[e=>(0,m.jsx)(`div`,{style:{padding:`48px 0`,display:`flex`,justifyContent:`center`},children:(0,m.jsx)(e,{})})]},g={},_={render:()=>(0,m.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,m.jsx)(f,{label:`Refresh`,children:(0,m.jsx)(l,{"aria-label":`Refresh`,children:(0,m.jsx)(r,{})})}),(0,m.jsx)(f,{label:`Add package`,children:(0,m.jsx)(l,{"aria-label":`Add package`,children:(0,m.jsx)(a,{})})}),(0,m.jsx)(f,{label:`More actions`,children:(0,m.jsx)(l,{"aria-label":`More actions`,children:(0,m.jsx)(i,{})})})]})},v={args:{withArrow:!0}},y={args:{label:`Exports every visible column for the current filter. Large tables can take a minute.`,maxWidth:240,withArrow:!0}},b={render:e=>(0,m.jsx)(`div`,{style:{display:`flex`,gap:12},children:[`top`,`right`,`bottom`,`left`].map(t=>(0,m.jsx)(f,{...e,side:t,label:`side="${t}"`,children:(0,m.jsx)(u,{variant:`default`,children:t})},t))})},x=[`Playground`,`IconButtons`,`WithArrow`,`LongText`,`Sides`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 8
  }}>\r
      <Tooltip label="Refresh">\r
        <IconButton aria-label="Refresh">\r
          <icons.RefreshIcon />\r
        </IconButton>\r
      </Tooltip>\r
      <Tooltip label="Add package">\r
        <IconButton aria-label="Add package">\r
          <icons.PlusIcon />\r
        </IconButton>\r
      </Tooltip>\r
      <Tooltip label="More actions">\r
        <IconButton aria-label="More actions">\r
          <icons.DotsVerticalIcon />\r
        </IconButton>\r
      </Tooltip>\r
    </div>
}`,..._.parameters?.docs?.source},description:{story:"On an icon-only button, the tooltip shows the same text as its `aria-label`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    withArrow: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Exports every visible column for the current filter. Large tables can take a minute.',
    maxWidth: 240,
    withArrow: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: 12
  }}>\r
      {(['top', 'right', 'bottom', 'left'] as const).map(side => <Tooltip key={side} {...args} side={side} label={\`side="\${side}"\`}>\r
          <Button variant="default">{side}</Button>\r
        </Tooltip>)}\r
    </div>
}`,...b.parameters?.docs?.source}}}})))()}export{p as a,b as i,y as n,v as o,g as r,S as s,_ as t};