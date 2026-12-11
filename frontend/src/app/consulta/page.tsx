
'use client';
import Link from 'next/link'
import { useState, useEffect } from 'react';


export default function Consulta() {
  const [dados, setDados] = useState([]);
  const [busca, setBusca] = useState('');
  const [itemEditando, setItemEditando] = useState<any>(null);
  // Estados para o Modal de Edição
  

  const carregarDados = () => {
    fetch('http://localhost:8000/api/catalogo/')
      .then(res => res.json())
      .then(data => setDados(data))
      .catch(err => console.error("Erro ao carregar:", err));
    };

    useEffect(() => {
    carregarDados();
  }, []);


  // Função para deletar
  const deletarRegistro = async (id: number) => {
    if (confirm('Tem certeza que deseja excluir este registro?')) {
      await fetch(`http://localhost:8000/api/catalogo/${id}/`, {
        method: 'DELETE',
      });
      carregarDados(); // Recarrega a lista após excluir
    }
  };


  const salvarEdicao = async (e: any) => {
    e.preventDefault();
    await fetch(`http://localhost:8000/api/catalogo/${itemEditando.id_catalogo}/`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemEditando),
    });
    setItemEditando(null); // Fecha o modal
    carregarDados(); // Atualiza a lista
  };

  const dadosFiltrados = dados.filter((item: any) => 
    item.erro.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <main>
       <header className="cabecalho">
              ERROS CATALOGADOS       
       </header>

--
      {/* Container da Pesquisa e Botão Novo */}  
      
      <div style={{     display: 'flex',
                            gap: '10px',
                   marginBottom: '1px', 
                     alignItems: 'center'
                  }}>
         
          < input 
            type="text" 
            placeholder="Pesquisar..." 
              value= {busca}
            onChange={(e) => setBusca(e.target.value)}
               
             style={{ 
                         padding: '08px', 
                           width: '50%', 
                    borderRadius: '4px', // Adicionei borda arredondada para combinar
                          border: '1px solid #616263' 
                    }} />

           <Link href="/cadastro"  >
             
              <button className = "btn-base btn-novo" >
              + Novo
              </button>
           
           </Link>
      
      </div>

--

      <div style={{ display: 'grid', gap: '15px' }}>
        {dadosFiltrados.map((item: any) => (
          <div key={item.id_catalogo} className="consulta-campo-grid" >
            <h3></h3>
            <p ><strong>NÚMERO DO ERRO:</strong> {item.id_catalogo}</p>

            <p><strong>Erro:</strong> {item.erro}</p>
            <p className='linha-divisor'></p>
            <p><strong>Causa:</strong> {item.causa}</p>
            <p className='linha-divisor'></p>
            <p><strong>Correção:</strong> {item.correcao}</p>
            <p className='linha-divisor'></p>
            
            
            <div className='btn-centralizar'>

                    <button className="btn-base btn-editar" onClick={() => setItemEditando(item)}>Editar</button>
                    <button className="btn-base btn-excluir"onClick={() => deletarRegistro(item.id_catalogo)}> Excluir </button>

            </div>  
          </div>
        ))}

      </div> {/* AQUI: Fechamos a div do grid */}

        {itemEditando && (
        <div className="overlay">
        <div style={{ 
                        position:'fixed',
                             top: '10%',
                            left: '9%',
                           width: '80%',
                      background: 'white',
                         padding: '40px',
                          border: '1px solid black',
                    borderRadius: "12px", 
                       boxShadow:'0 4px 20px gba(0,0,0,0.2)',
                          zIndex: 1000
                     
                    }
                  }>

          <h2 style={{    marginTop: '0',
                       marginBottom: '25px', 
                          textAlign: 'center',
                         fontWeight: 'bold',
                           fontSize: '18px'
                    }}>EDITAR REGISTRO
          </h2>


          <form onSubmit={salvarEdicao}>

            <label style={{ fontWeight: 'bold' }}>Erro:</label>

            <textarea
             value={itemEditando.erro}
             onChange={e => setItemEditando({...itemEditando, erro: e.target.value})}
             rows={5}
             style={
                     {          width:'100%',
                             padding: '1px',
                           marginTop: '3px',
                        marginBottom: '15px',
                        borderRadius: '4px',
                              border: '2px solid #ccc'
                     }
                    }
                          
             /><br/>


             <label style={{ fontWeight: 'bold' }}>Causa:</label>

            <textarea value={itemEditando.causa} 
             onChange={e => setItemEditando({...itemEditando, causa: e.target.value})}
             rows={5}
             style={
                     {          width:'100%',
                             padding: '1px',
                           marginTop: '3px',
                        marginBottom: '15px',
                        borderRadius: '4px',
                              border: '2px solid #ccc'
                     }
                    }
                    
            /><br/>

            <label style={{ fontWeight: 'bold' }}>Correção:</label>

            <textarea value={itemEditando.correcao}
             onChange={e => setItemEditando({...itemEditando, correcao: e.target.value})} 
            
             style={{ width: '100%', padding: '10px', marginTop: '5px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ccc' }}
             rows={5}
             style={
                     {          width:'100%',
                             padding: '1px',
                           marginTop: '3px',
                        marginBottom: '15px',
                        borderRadius: '4px',
                              border: '2px solid #ccc'
                     }
                    }
            
            /><br/>
            
            <div style={{ 
                      display: 'flex', 
                      justifyContent: 'center', 
                      gap: '15px', 
                      marginTop: '20px' 
                    }}>
                    
                    <button  className="btn-base  btn-salvar" type="submit"  
                      >  Salvar
                    </button>
                
                    <button  className="btn-base  btn-cancelar"
                        type="button" 
                        onClick={() => setItemEditando(null)} 
                        
                      > Cancelar
                    </button>
              </div>


          </form>
        </div> 
    </div> 
    
        )
      }
      </main>
  );
}