import{u as y,a as h,r as v,j as e}from"./index-BOMyZJwJ.js";import{m as f}from"./proxy-Crr9shRd.js";const j=({onClose:l})=>{const d=y(),{createEvent:c,eventsLoading:o}=h(),[a,i]=v.useState({eventName:"",eventDate:"",location:"",isPublic:!1}),r=`
    w-full px-3 py-2 sm:px-4 sm:py-2 
    rounded-xl border border-gray-300 dark:border-gray-700 
    dark:bg-gray-800 dark:text-white shadow-sm 
    text-sm sm:text-base
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    transition-all duration-200
  `,m=t=>{i({...a,eventDate:t})},s=t=>{const{name:n,value:b,type:g,checked:p}=t.target;i({...a,[n]:g==="checkbox"?p:b})},x=async t=>{t.preventDefault(),await c(a)&&(d("/dashboard"),l())},u=t=>t?new Date(t).toLocaleDateString("en-IN",{weekday:"long",day:"2-digit",month:"long",year:"numeric"}):"";return e.jsx("div",{className:"fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 px-4",children:e.jsxs(f.div,{initial:{opacity:0,scale:.9,y:30},animate:{opacity:1,scale:1,y:0},transition:{duration:.25},className:`\r
          w-full \r
          max-w-sm sm:max-w-md md:max-w-lg \r
          bg-white dark:bg-gray-900 \r
          rounded-2xl \r
          shadow-2xl \r
          border-2 border-gray-700 \r
          px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6\r
        `,children:[e.jsx("h2",{className:"text-base sm:text-lg md:text-xl font-bold mb-4 text-center dark:text-white",children:"Create New Event"}),e.jsxs("form",{onSubmit:x,className:"space-y-4 text-sm sm:text-base",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-gray-600 dark:text-gray-300 mb-1 font-medium",children:"Event Name *"}),e.jsx("input",{type:"text",name:"eventName",value:a.eventName,placeholder:"Enter event name",onChange:s,required:!0,className:r})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-gray-600 dark:text-gray-300 mb-1 font-medium",children:"Event Date *"}),e.jsxs("div",{className:"relative",children:[e.jsx("input",{type:"date",value:a.eventDate,onChange:t=>m(t.target.value),min:new Date().toISOString().split("T")[0],required:!0,className:r.replace("dark:bg-gray-800","dark:bg-white/5")}),a.eventDate&&e.jsx("p",{className:"mt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-300",children:u(a.eventDate)})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-gray-600 dark:text-gray-300 mb-1 font-medium",children:"Location *"}),e.jsx("input",{type:"text",name:"location",value:a.location,placeholder:"Enter event location",onChange:s,required:!0,className:r})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("input",{type:"checkbox",name:"isPublic",checked:a.isPublic,onChange:s,className:"w-5 h-5 rounded-md border-gray-300 dark:border-gray-600 focus:ring-blue-500"}),e.jsx("label",{className:"text-gray-700 dark:text-gray-300 cursor-pointer select-none",children:"Make event public"})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2",children:[e.jsx("button",{type:"submit",disabled:o,className:`\r
                flex-1 py-2.5 sm:py-3 px-4 rounded-xl font-semibold shadow-lg \r
                bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 \r
                text-white transition-all duration-200 text-sm sm:text-base\r
                disabled:opacity-50 disabled:cursor-not-allowed\r
              `,children:o?"Creating...":"Create Event"}),e.jsx("button",{type:"button",onClick:l,className:`\r
                flex-1 py-2.5 sm:py-3 px-4 rounded-xl font-semibold shadow-lg \r
                bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 \r
                text-gray-800 dark:text-gray-200 transition-all duration-200 text-sm sm:text-base\r
              `,children:"Cancel"})]})]})]})})};export{j as C};
