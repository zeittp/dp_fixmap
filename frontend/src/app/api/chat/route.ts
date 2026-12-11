    
    // esta tela funciona como uma ponte entre os dados do django, e nao 
    // O Next.js pergunta ao Django - integração entre o django e a tela. 
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const query = body.query;

    if (!query) {
      return NextResponse.json({ reply: "Por favor, informe um termo para busca." }, { status: 400 });
    }

    // Faz a chamada para o backend do Django
    const djangoResponse = await fetch('http://localhost:8000/api/buscar-resposta/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: query }),
    });

    const data = await djangoResponse.json();

    // Retorna a resposta do Django de volta para o frontend (page.tsx)
    return NextResponse.json(data, { status: djangoResponse.status });

  } catch (error) {
    console.error("Erro na API Route do Next.js:", error);
    return NextResponse.json(
      { reply: "Erro de comunicação com o servidor de busca." },
      { status: 500 }
    );
  }
}