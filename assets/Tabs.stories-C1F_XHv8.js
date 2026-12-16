import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{T as i,_ as a,n as o,u as s}from"./icons-PHqgajSt.js";import{n as c,t as l}from"./Button-C91pTWsy.js";import{a as u,t as d}from"./Display-C3Ufz2Ok.js";import{n as f,t as p}from"./Tabs-B8gtnwjT.js";var m=t({Grow:()=>E,Pills:()=>S,Playground:()=>x,StateOnly:()=>T,Vertical:()=>C,WithIconsAndAction:()=>w,__namedExportsOrder:()=>D,default:()=>b}),h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{u(),c(),i(),f(),h=n(),g=r(),{fn:_}=__STORYBOOK_MODULE_TEST__,v=e=>(0,g.jsx)(`p`,{style:{margin:`12px 0 0`},children:e}),y=[{value:`summary`,label:`Summary`,content:v(`Package summary, dates and value.`)},{value:`routes`,label:`Routes`,rightSection:(0,g.jsx)(d,{size:`xs`,children:`12`}),content:v(`The 12 routes in this package.`)},{value:`documents`,label:`Documents`,content:v(`Contract, drawings and BQ.`)},{value:`audit`,label:`Audit log`,disabled:!0,content:v(`Audit log`)}],b={title:`Components/Navigation/Tabs`,component:p,tags:[`!autodocs`],parameters:{layout:`padded`},args:{"aria-label":`Package`,tabs:y,defaultValue:`summary`,variant:`line`,orientation:`horizontal`,onChange:_()},argTypes:{variant:{control:`inline-radio`,options:[`line`,`pills`]},orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]},tabs:{control:!1},listRightSection:{control:!1},classNames:{control:!1}}},x={},S={args:{variant:`pills`}},C={args:{orientation:`vertical`}},w={args:{tabs:[{value:`list`,label:`List`,icon:(0,g.jsx)(s,{}),content:v(`List view`)},{value:`calendar`,label:`Calendar`,icon:(0,g.jsx)(o,{}),content:v(`Calendar view`)}],defaultValue:`list`,listRightSection:(0,g.jsx)(l,{size:`xs`,leftSection:(0,g.jsx)(a,{}),children:`New`})}},T={render:e=>{let[t,n]=(0,h.useState)(`open`);return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,g.jsx)(p,{...e,"aria-label":`Work orders`,variant:`pills`,value:t,onChange:n,tabs:[{value:`open`,label:`Open`},{value:`closed`,label:`Closed`},{value:`all`,label:`All`}]}),(0,g.jsxs)(`p`,{style:{margin:0},children:[`Showing `,t,` work orders.`]})]})}},E={args:{grow:!0}},D=[`Playground`,`Pills`,`Vertical`,`WithIconsAndAction`,`StateOnly`,`Grow`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'pills'
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      value: 'list',
      label: 'List',
      icon: <icons.FileTextIcon />,
      content: panel('List view')
    }, {
      value: 'calendar',
      label: 'Calendar',
      icon: <icons.CalendarIcon />,
      content: panel('Calendar view')
    }],
    defaultValue: 'list',
    listRightSection: <Button size="xs" leftSection={<icons.PlusIcon />}>\r
        New\r
      </Button>
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [view, setView] = useState('open');
    return <div style={{
      display: 'grid',
      gap: 12
    }}>\r
        <Tabs {...args} aria-label="Work orders" variant="pills" value={view} onChange={setView} tabs={[{
        value: 'open',
        label: 'Open'
      }, {
        value: 'closed',
        label: 'Closed'
      }, {
        value: 'all',
        label: 'All'
      }]} />\r
        <p style={{
        margin: 0
      }}>Showing {view} work orders.</p>\r
      </div>;
  }
}`,...T.parameters?.docs?.source},description:{story:"Tabs without `content` only switch state; render what they control yourself.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    grow: true
  }
}`,...E.parameters?.docs?.source}}}})))()}export{m as a,O as c,T as i,S as n,C as o,x as r,w as s,E as t};