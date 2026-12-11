'use client';
import { useState, useRef, useEffect } from 'react';

// Importante: Usamos o componente Image do Next.js para otimização
import Image from 'next/image'; 

// Definimos um tipo simples para as mensagens
type Message = {
  sender: 'user' | 'bot';
  text: string;
};

export default function ChatbotMascote() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: 'Olá! Sou o suporte técnico. Qual erro você está enfrentando hoje?' }
  ]);



// 1. Crie a referência para a div de mensagens
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 2. Função para rolar para baixo
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // 3. Sempre que o estado 'messages' mudar, rolar para baixo
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

//-----------------------------------------------------------------------
  const handleSend = async () => {
    if (!input.trim()) return;

    // 1. Guardamos o valor atual do input em uma constante
    const currentInput = input;

    // 2. Limpamos o input imediatamente da tela
    setInput('');

    // 3. Adicionamos a mensagem do usuário usando a constante
    const userMessage: Message = { sender: 'user', text: currentInput };
    setMessages((prev) => [...prev, userMessage]);

    console.log("--- DEBUG FRONTEND ---");
    console.log("Conteúdo de input:", currentInput);
    console.log("Objeto sendo enviado:", JSON.stringify({ query: currentInput }));
    console.log("Chamando a api chat");
       
    try {
      // 4. Chamada para a nossa API usando a constante correta
      const response = await fetch('/api/chat/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: currentInput }),
      });

      const data = await response.json();
      console.log("RESPOSTA 2:", data);

      if (data && data.reply) {
        setMessages((prev) => [...prev, { sender: 'bot', text: data.reply }]);
      } else {
        setMessages((prev) => [...prev, { sender: 'bot', text: "Erro: Resposta vazia do servidor." }]);
      }
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      setMessages((prev) => [...prev, { sender: 'bot', text: "Erro de conexão com o servidor." }]);
    }
  };

   
/*---------------------------------*/
  // retorno da resposta vinculada ao django - base de dados . 
  
     const data = await response.json();

     console.log("RESPOSTA 2:",data);

     if (data && data.reply) {
            setMessages((prev) => [...prev, { sender: 'bot', text: data.reply }]);
        } else {
            // Caso algo saia muito errado
            setMessages((prev) => [...prev, { sender: 'bot', text: "Erro: Resposta vazia do servidor." }]);
        }

   
     };
      

  return (
    // Layout principal da página ocupando a tela toda
    <div className="flex flex-col bg-gray-50">
      
      {/* Cabeçalho do Chat */}
      <header className="bg-[var(--cor-verde-principal)] text-white p-4 shadow-md">
        <h1 className="text-xl font-bold">Assistente Virtual - Suporte Técnico</h1>
      </header>

      {/* Área de Mensagens (Scrollable sem barra) */}
      <div className="max-h-[63vh] overflow-y-auto p-6 space-y-4 no-scrollbar">
        {messages.map((msg, index) => (
          <div key={index} className={` ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-gray-200 text-gray-800 rounded-bl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} >
        </div>
      </div>
  

      {/* Área de Input e Mascote (Fixa na parte inferior) */}
      <footer className="bg-white p-4 border-t border-gray-200 shadow-inner">
        <div className="flex items-center gap-4">
          
          {/* --- AQUI ENTRA O MASCOTE --- */}
          <div className="flex-shrink-0 w-16 h-16 relative">
            {/* Usamos a imagem que você salvou em public/mascote.png */}
            <Image 
              src="/mascote.jpg" 
              alt="Mascote do Suporte" 
              fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-contain" // Ajusta a imagem sem distorcer
              priority // Carrega a imagem com prioridade
            />
          </div>
          
          {/* Campo de Texto */}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Descreva seu erro aqui..."
            className="flex-1 border border-gray-300 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--cor-verde-principal)]"
          />
          
          {/* Botão Enviar (Reutilizando sua classe btn-salvar como exemplo) */}
          <button 
            onClick={handleSend}
            className="btn-base btn-salvar rounded-full px-6 py-3 ml-2"
          >
            Enviar
          </button>
        </div>
      </footer>
    </div>
  );
}