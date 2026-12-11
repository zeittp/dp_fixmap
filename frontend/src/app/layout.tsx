import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: 'FixMap | Sistema de Gestão de Problemas',
  description: 'Catálogo oficial de problemas, causas e correções da Defensoria',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      {/* O body assume o layout de coluna para comportar Header, Conteúdo e Footer */}
      <body className="flex flex-col min-h-screen m-0">
        
        {/* Cabeçalho Global (Topo) */}
        <header className="bg-[#003834] text-white p-5 text-center">
          <h1>Sistema de Catálogo de Erros</h1>
        </header>

        {/* Container Principal (Sidebar + Main lado a lado) */}
        <div className="flex flex-1">
          
          {/* Menu Lateral */}
          <aside className="sidebar">
            <h2 className="text-center font-bold mb-4">MENU</h2>
            <nav>
              <ul className="list-none p-0">
                <li className="mb-3"><a href="/consulta" className="text-white no-underline">- Erros</a></li>
                <li className="mb-3"><a href="/cadastro" className="text-white no-underline">- Cadastrar</a></li>
                <li className="mb-3"><a href="/relatorio" className="text-white no-underline">- Relatorios</a></li>
                <li className="mb-3"><a href="/chatboot" className="text-white no-underline">? Suporte</a></li>
              </ul>
            </nav>
          </aside>

          {/* Área do Conteúdo Central */}
          <main className="cabecalho-tela">
            <header >
                     
            </header>

            <div className="conteudo-central">
              {children}
            </div>
          </main>
        </div>

        {/* Rodapé */}
        <footer className="bg-[#eee] p-4 text-center text-sm">
          <p>© 2026 - Desenvolvido por Valquíria Rodrigues para o time de suporte</p>
        </footer>

      </body>
    </html>
  );
}