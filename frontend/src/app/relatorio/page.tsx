async function getDados() {
  const res = await fetch('http://localhost:8000/api/catalogo/', { cache: 'no-store' });
  return res.json();
}

export default async function Relatorio() {
  const dados = await getDados();
  return (
    <div style={{ padding: '20px' }}>
      <h2>Relatório de Erros</h2>
      <table border={1} width="100%">
        <thead>
          <tr><th>Erro</th><th>Causa</th><th>Correção</th></tr>
        </thead>
        <tbody>
          {dados.map((item: any) => (
            <tr key={item.id_catalogo}>
              <td>{item.erro}</td>
              <td>{item.causa}</td>
              <td>{item.correcao}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}