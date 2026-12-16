import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./NotificationList-DkkYN5B2.js";var o=t({Default:()=>g,Empty:()=>_,__namedExportsOrder:()=>v,default:()=>h});function s({initial:e}){let[t,n]=(0,c.useState)(e),[r,i]=(0,c.useState)(`unread`),o=e=>n(t=>t.map(t=>e===void 0||t.id===e?{...t,unread:!1}:t));return(0,l.jsx)(`div`,{style:{width:520},children:(0,l.jsx)(a,{tab:r,onTabChange:i,items:t.filter(e=>e.unread===(r===`unread`)),onMarkRead:e=>o(e.id),onMarkAllRead:()=>o(),onOpen:e=>o(e.id)})})}var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),c=n(),l=r(),u=`Lorem ipsum dolor sit amet consectetur. Mauris ultricies magna vivamus.`,d=`Lorem ipsum dolor sit amet consectetur. Ante massa tincidunt laoreet senectus eget sapien ornare nisi. Nibh amet morbi massa lobortis fringilla etiam odio.`,f=new Date,p=e=>new Date(f.getTime()-e*36e5).toISOString(),m=[{id:`1`,title:u,body:d,createdAt:p(0),unread:!0},{id:`2`,title:u,body:d,createdAt:p(.5),unread:!0},{id:`3`,title:u,body:d,createdAt:new Date(f.getFullYear(),2,3).toISOString(),unread:!0},{id:`4`,title:u,body:d,createdAt:new Date(f.getFullYear()-1,2,3).toISOString(),unread:!1}],h={title:`Components/Notifications/NotificationList`,component:a,tags:[`!autodocs`],parameters:{layout:`padded`}},g={args:{tab:`unread`,onTabChange:()=>{},items:[]},render:()=>(0,l.jsx)(s,{initial:m})},_={args:{tab:`unread`,onTabChange:()=>{},items:[]},render:()=>(0,l.jsx)(s,{initial:[]})},v=[`Default`,`Empty`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    tab: 'unread',
    onTabChange: () => {},
    items: []
  },
  render: () => <Demo initial={sample} />
}`,...g.parameters?.docs?.source},description:{story:`The list inside every app's notification bell, and later InfraCivic's\r
notifications page. Mark rows as read to move them to the Read tab.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    tab: 'unread',
    onTabChange: () => {},
    items: []
  },
  render: () => <Demo initial={[]} />
}`,..._.parameters?.docs?.source}}}})))()}export{y as i,_ as n,o as r,g as t};