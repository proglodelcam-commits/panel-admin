
  tailwind.config = { theme: { extend: {
    colors: { pg: {
      green:'#1b382b', green2:'#28523f', leaf:'#8eb057', gold:'#c8963e',
      gold2:'#a9781f', cream:'#f4f4f0', warm:'#fdfbf7', ink:'#2c2c2c', muted:'#6b7c68' } },
    fontFamily: { head:['Poppins','sans-serif'], body:['\"Plus Jakarta Sans\"','sans-serif'] },
    boxShadow: { soft:'0 2px 10px rgba(27,56,43,0.08)', card:'0 6px 22px rgba(27,56,43,0.10)' }
  } } }

document.addEventListener("click",function(event){const node=event.target.closest?.("[data-pg-click=\"panel-1\"]");if(!node)return;const result=(function(event){doLogin()}).call(node,event);if(result===false){event.preventDefault();event.stopPropagation();}},true);
document.addEventListener("click",function(event){const node=event.target.closest?.("[data-pg-click=\"panel-2\"]");if(!node)return;const result=(function(event){doLogout()}).call(node,event);if(result===false){event.preventDefault();event.stopPropagation();}},true);
document.addEventListener("click",function(event){const node=event.target.closest?.("[data-pg-click=\"panel-3\"]");if(!node)return;const result=(function(event){toggleSidebar()}).call(node,event);if(result===false){event.preventDefault();event.stopPropagation();}},true);
document.addEventListener("click",function(event){const node=event.target.closest?.("[data-pg-click=\"panel-4\"]");if(!node)return;const result=(function(event){toggleSidebar()}).call(node,event);if(result===false){event.preventDefault();event.stopPropagation();}},true);
