import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./NotificationList-DkkYN5B2.js";function a({initial:e}){let[t,n]=(0,o.useState)(e),[r,a]=(0,o.useState)(`unread`),c=e=>n(t=>t.map(t=>e===void 0||t.id===e?{...t,unread:!1}:t));return(0,s.jsx)(`div`,{style:{width:520},children:(0,s.jsx)(i,{tab:r,onTabChange:a,items:t.filter(e=>e.unread===(r===`unread`)),onMarkRead:e=>c(e.id),onMarkAllRead:()=>c(),onOpen:e=>c(e.id)})})}var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),o=t(),s=n(),c=`Lorem ipsum dolor sit amet consectetur. Mauris ultricies magna vivamus.`,l=`Lorem ipsum dolor sit amet consectetur. Ante massa tincidunt laoreet senectus eget sapien ornare nisi. Nibh amet morbi massa lobortis fringilla etiam odio.`,u=new Date,d=e=>new Date(u.getTime()-e*36e5).toISOString(),f=[{id:`1`,title:c,body:l,createdAt:d(0),unread:!0},{id:`2`,title:c,body:l,createdAt:d(.5),unread:!0},{id:`3`,title:c,body:l,createdAt:new Date(u.getFullYear(),2,3).toISOString(),unread:!0},{id:`4`,title:c,body:l,createdAt:new Date(u.getFullYear()-1,2,3).toISOString(),unread:!1}],p={title:`Components/Notifications/NotificationList`,component:i,tags:[`!autodocs`],parameters:{layout:`padded`}},m={args:{tab:`unread`,onTabChange:()=>{},items:[]},render:()=>(0,s.jsx)(a,{initial:f})},h={args:{tab:`unread`,onTabChange:()=>{},items:[]},render:()=>(0,s.jsx)(a,{initial:[]})},g=[`Default`,`Empty`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    tab: 'unread',
    onTabChange: () => {},
    items: []
  },
  render: () => <Demo initial={sample} />
}`,...m.parameters?.docs?.source},description:{story:`The list inside every app's notification bell, and later InfraCivic's\r
notifications page. Mark rows as read to move them to the Read tab.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    tab: 'unread',
    onTabChange: () => {},
    items: []
  },
  render: () => <Demo initial={[]} />
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as Default,h as Empty,g as __namedExportsOrder,p as default};