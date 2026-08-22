import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, FileText, Settings, BookOpen, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  type: 'text' | 'options' | 'resolution' | 'ticket' | 'card';
  content: string;
  options?: string[];
  footer?: string;
  button?: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      type: 'text',
      content: 'Hi，我是 e-TELer 👋\n有什么可以帮你？你可以直接输入问题，\n或点击下方快捷入口。'
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    const handleOpenChatbot = (e: Event) => {
      setIsOpen(true);
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.message) {
        // slight delay to let the window open animation start
        setTimeout(() => {
          handleSend(customEvent.detail.message);
        }, 300);
      }
    };

    window.addEventListener('open-chatbot', handleOpenChatbot);
    return () => window.removeEventListener('open-chatbot', handleOpenChatbot);
  }, []);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const newUserMsg: Message = { id: Date.now().toString(), sender: 'user', type: 'text', content: text };
    setMessages(prev => [...prev, newUserMsg]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      if (text.includes('无法关闭WO') || text.includes('无法关闭') || text.includes('WO')) {
        setMessages(prev => [
          ...prev, 
          {
            id: Date.now().toString(),
            sender: 'bot',
            type: 'text',
            content: 'WO无法关闭通常有以下原因：\n1. 必填字段未填写 (如：故障原因、解决方案)\n2. 工时或备件信息未录入\n3. 客户未进行验收签字\n4. 存在未完成的审批流\n\n建议你按以上顺序逐项检查。为你推荐：'
          },
          {
            id: (Date.now() + 1).toString(),
            sender: 'bot',
            type: 'options',
            content: '',
            options: ['📄 《WO关闭SOP V2.1》', '📏 《服务工单关闭规则》', '▶ 《2分钟学会关闭WO》']
          },
          {
            id: (Date.now() + 2).toString(),
            sender: 'bot',
            type: 'resolution',
            content: '问题解决了吗？'
          }
        ]);
      } else if (text === '查SOP') {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'bot',
            type: 'card',
            content: '好的，你可以在 **SOP中心** 查找标准业务流程。当前热门 SOP：',
            options: ['📋 WO处理SOP V2.1', '📋 新设备建档SOP', '📋 服务工单升级SOP V1.8'],
            footer: '也可以直接告诉我你要办的业务，我帮你定位对应 SOP。'
          }
        ]);
      } else if (text === '业务规则') {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'bot',
            type: 'card',
            content: '公司的业务规则都在 **知识中心 -> 业务规则** 中维护。最近更新：',
            options: ['📏 服务工单管理规则 V2.0 (8月15日生效)', '📏 备件领用归属规则', '📏 派工审批权限规则']
          }
        ]);
      } else if (text === '系统问题') {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'bot',
            type: 'card',
            content: '遇到系统问题请先尝试：① 刷新页面重新登录；② 清除浏览器缓存；③ 切换网络或VPN。\n若仍未解决，我可以直接帮你提交系统问题工单。',
            button: '提交系统问题'
          }
        ]);
      } else if (text === '找工具') {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'bot',
            type: 'card',
            content: '常用工具都在首页「常用工具」区，包括CRM、BI Dashboard、IT报修、培训平台、数据质量平台等。告诉我你要做什么，我也可以直接帮你推荐入口。'
          }
        ]);
      } else if (text === '新功能') {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'bot',
            type: 'card',
            content: 'CRM V3.2 已于本周上线，主要新功能：\n1. 新版工单看板 (状态可视化)\n2. 设备360°视图\n3. 派单智能提醒\n4. 移动端工程师APP上线\n详情可到「CRM动态」查看发布说明。'
          }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'bot',
            type: 'text',
            content: `我已经收到您的问题：“${text}”。\n作为一个演示助手，我目前只能回答特定问题，您可以尝试询问“为什么无法关闭WO？”`
          },
          {
            id: (Date.now() + 1).toString(),
            sender: 'bot',
            type: 'options',
            content: '',
            options: ['为什么无法关闭WO？']
          }
        ]);
      }
    }, 600);
  };

  const handleResolution = (resolved: boolean) => {
    setMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'user',
        type: 'text',
        content: resolved ? '已解决' : '未解决'
      }
    ]);

    setTimeout(() => {
      if (!resolved) {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'bot',
            type: 'ticket',
            content: '已为您提交系统问题工单。IT专员将尽快与您联系。'
          }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'bot',
            type: 'text',
            content: '太好了！如果还有其他问题，随时找我。'
          }
        ]);
      }
    }, 500);
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        id="chatbot-launcher"
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 w-14 h-14 bg-blue-600 text-white rounded-full shadow-xl hover:shadow-2xl hover:bg-blue-700 transition-all flex items-center justify-center group z-50 ${isOpen ? 'scale-0' : 'scale-100'}`}
      >
        <Bot className="w-6 h-6 group-hover:animate-bounce" />
      </button>

      {/* Chat Window */}
      <div id="chatbot-window" className={`fixed bottom-6 right-6 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col z-50 transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0 pointer-events-none'}`} style={{ height: '550px', maxHeight: 'calc(100vh - 48px)' }}>
        
        {/* Header */}
        <div className="h-20 bg-[#2563EB] rounded-t-2xl flex items-center justify-between px-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm shadow-inner">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base tracking-wide leading-tight mb-1">e-TELer</h3>
              <div className="flex items-center gap-1.5 opacity-90">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shrink-0"></span>
                <p className="text-xs text-blue-50">CRM智能服务助手 · 在线</p>
              </div>
            </div>
          </div>
          <button 
            id="chatbot-close"
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div id="chatbot-messages" className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              
              {msg.sender === 'bot' && (
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center mr-2 flex-shrink-0 shadow-sm mt-0.5">
                  <Bot className="w-5 h-5" />
                </div>
              )}
              
              <div className={`max-w-[80%] ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm' : ''}`}>
                
                {msg.type === 'text' && (
                  <div className={`px-4 py-2.5 text-sm whitespace-pre-line leading-relaxed shadow-sm ${msg.sender === 'bot' ? 'bg-white text-gray-800 rounded-2xl rounded-tl-sm border border-gray-100' : ''}`}>
                    {msg.content}
                  </div>
                )}
                
                {msg.type === 'card' && (
                  <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm shadow-sm p-4 text-sm leading-relaxed text-gray-800">
                    <div 
                      className="whitespace-pre-line mb-3" 
                      dangerouslySetInnerHTML={{__html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}} 
                    />
                    
                    {msg.options && msg.options.length > 0 && (
                      <div className="flex flex-col gap-2 mb-3">
                        {msg.options.map((opt, idx) => (
                          <div key={idx} className="px-3 py-2 bg-[#F0F4FF] text-[#2563EB] rounded-lg font-medium text-sm flex items-center">
                            {opt}
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {msg.footer && (
                      <div className="text-gray-800 whitespace-pre-line">{msg.footer}</div>
                    )}
                    
                    {msg.button && (
                      <button className="mt-3 px-5 py-2 bg-[#2563EB] text-white font-medium text-sm rounded-lg hover:bg-blue-700 transition-colors shadow-sm inline-flex">
                        {msg.button}
                      </button>
                    )}
                  </div>
                )}
                
                {msg.type === 'options' && (
                  <div className={`flex gap-2 mt-1 ${msg.options?.some(o => o.includes('《')) ? 'flex-col' : 'flex-wrap'}`}>
                    {msg.options?.map(opt => (
                      <button 
                        key={opt}
                        onClick={() => handleSend(opt)}
                        className={`px-3 py-2 bg-white border border-blue-50 text-blue-600 text-xs font-medium rounded-lg shadow-sm hover:bg-blue-50 transition-colors text-left ${msg.options?.some(o => o.includes('《')) ? 'bg-blue-50/50 border-blue-100' : 'rounded-full border-blue-100'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {msg.type === 'resolution' && (
                  <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm shadow-sm p-3 mt-1">
                    <p className="text-sm text-gray-800 font-medium mb-3">{msg.content}</p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleResolution(true)}
                        className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-green-50 text-green-700 text-xs font-bold rounded-lg hover:bg-green-100 transition-colors"
                      >
                        <CheckCircle className="w-3.5 h-3.5" /> 已解决
                      </button>
                      <button 
                        onClick={() => handleResolution(false)}
                        className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-gray-50 text-gray-600 text-xs font-bold rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5" /> 未解决
                      </button>
                    </div>
                  </div>
                )}

                {msg.type === 'ticket' && (
                  <div className="bg-white border border-orange-100 rounded-2xl rounded-tl-sm shadow-sm p-4 mt-1 border-l-4 border-l-orange-400">
                    <p className="text-sm text-gray-800 mb-2">{msg.content}</p>
                    <div className="bg-orange-50 px-3 py-2 rounded text-xs font-mono text-orange-800 font-bold border border-orange-100">
                      工单编号: TKT-{Math.floor(100000 + Math.random() * 900000)}
                    </div>
                  </div>
                )}
                
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="bg-white border-t border-gray-100 rounded-b-2xl flex flex-col">
          <div className="px-4 py-3 flex items-center gap-2 overflow-x-auto border-b border-gray-100 custom-scrollbar">
            {['查SOP', '操作指导', '业务规则', '系统问题'].map(opt => (
              <button
                key={opt}
                onClick={() => handleSend(opt)}
                className="whitespace-nowrap px-4 py-1.5 bg-white border border-blue-200 text-blue-600 text-sm rounded-full hover:bg-blue-50 transition-colors"
              >
                {opt}
              </button>
            ))}
          </div>
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
            className="p-3 flex items-center gap-3"
          >
            <input
              id="chatbot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="输入你的问题..."
              className="flex-1 bg-white border border-blue-600 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors"
            />
            <button 
              id="chatbot-send"
              type="submit"
              disabled={!input.trim()}
              className="px-6 py-2.5 flex-shrink-0 bg-blue-600 text-white font-medium text-sm rounded-xl flex items-center justify-center disabled:opacity-50 transition-colors shadow-sm"
            >
              发送
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
