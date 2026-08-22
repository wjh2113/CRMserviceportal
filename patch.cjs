const fs = require('fs');
let code = fs.readFileSync('src/components/ThemeControls.tsx', 'utf-8');
const oldFn = `  const handleDownload = () => {
    const htmlContent = document.documentElement.cloneNode(true) as HTMLElement;
    
    // Remove scripts to prevent errors in static file
    const scripts = htmlContent.querySelectorAll('script');
    scripts.forEach(s => s.remove());
    
    // Remove the theme controls from the downloaded snapshot to prevent confusion,
    // since the static HTML cannot execute React state logic to switch themes.
    const controls = htmlContent.querySelector('#theme-controls');
    if (controls) controls.remove();
    
    // Inject demo interactivity script
    const demoScript = document.createElement('script');
    demoScript.innerHTML = \`
      document.addEventListener('DOMContentLoaded', () => {
        // Toggle Chatbot
        const launcher = document.getElementById('chatbot-launcher');
        const chatWindow = document.getElementById('chatbot-window');
        const closeBtn = document.getElementById('chatbot-close');
        const heroLinks = document.querySelectorAll('.hero-quick-link');
        
        const openChat = () => {
          if(launcher) {
            launcher.classList.remove('scale-100');
            launcher.classList.add('scale-0');
          }
          if(chatWindow) {
            chatWindow.classList.remove('scale-90', 'opacity-0', 'pointer-events-none');
            chatWindow.classList.add('scale-100', 'opacity-100');
          }
        };

        const closeChat = () => {
          if(chatWindow) {
            chatWindow.classList.remove('scale-100', 'opacity-100');
            chatWindow.classList.add('scale-90', 'opacity-0', 'pointer-events-none');
          }
          if(launcher) {
            launcher.classList.remove('scale-0');
            launcher.classList.add('scale-100');
          }
        };

        if(launcher) launcher.addEventListener('click', openChat);
        if(closeBtn) closeBtn.addEventListener('click', closeChat);
        heroLinks.forEach(link => link.addEventListener('click', openChat));
        
        // Simple chat interaction
        const chatInput = document.getElementById('chatbot-input');
        const chatSend = document.getElementById('chatbot-send');
        const chatMessages = document.getElementById('chatbot-messages');
        
        const sendMessage = () => {
          if(!chatInput || !chatInput.value.trim() || !chatMessages) return;
          
          // User Message
          const userText = chatInput.value;
          chatInput.value = '';
          
          const userMsg = document.createElement('div');
          userMsg.className = 'flex justify-end';
          userMsg.innerHTML = '<div class="bg-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm shadow-sm">' + userText + '</div>';
          chatMessages.appendChild(userMsg);
          
          // Scroll
          chatMessages.scrollTop = chatMessages.scrollHeight;
          
          // Bot Response
          setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'flex justify-start';
            botMsg.innerHTML = '<div class="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center mr-2 flex-shrink-0 shadow-sm mt-0.5"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></div>' + 
                               '<div class="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm shadow-sm whitespace-pre-wrap text-gray-800 leading-relaxed max-w-[85%]">这是一个演示页面。我已经收到您的消息：' + userText + '</div>';
            chatMessages.appendChild(botMsg);
            chatMessages.scrollTop = chatMessages.scrollHeight;
          }, 600);
        };
    \`;
    
    htmlContent.querySelector('body')?.appendChild(demoScript);

    const htmlString = "<!DOCTYPE html>\\n" + htmlContent.outerHTML;
    const blob = new Blob([htmlString], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'crm-knowledge-center.html';
    a.click();
    
    URL.revokeObjectURL(url);
  };`;

const newFn = `  const handleDownload = async () => {
    try {
      const response = await fetch('/dist/index.html');
      if (response.ok) {
        const text = await response.text();
        const blob = new Blob([text], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'crm-service-portal-full.html';
        a.click();
        URL.revokeObjectURL(url);
        return;
      }
    } catch (e) {
      console.warn("Failed to fetch full build, falling back to static snapshot", e);
    }
` + oldFn.replace('const handleDownload = () => {', '');

if(code.includes(oldFn)) {
  fs.writeFileSync('src/components/ThemeControls.tsx', code.replace(oldFn, newFn));
  console.log("Patched successfully");
} else {
  console.log("Could not find target content");
}
