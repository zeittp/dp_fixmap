import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '40px' }}>
      <h1>FixMap - DPE-MG</h1>
      <nav style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <Link href="/consulta">🔍 Consultar Erros</Link>
        <Link href="/cadastro">➕ Cadastrar Novo</Link>
        <Link href="/relatorio">📊 Relatório</Link>
        <Link href="/chatboot">📊 Suporte</Link>
      </nav>
    </main>
  );
}