'use client';
import { useState } from 'react';

export default function Cadastro() {
  const [formData, setFormData] = useState({ erro: '', causa: '', correcao: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch('http://localhost:8000/api/catalogo/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });



    
    if (response.ok) {
        alert('Cadastro realizado com sucesso!');
        
        // LIMPA OS CAMPOS DO FORMULÁRIO APÓS O SUCESSO
        setFormData({ erro: '', causa: '', correcao: '' });
      } else {
        alert('Erro ao realizar o cadastro.');
      }
   


  };

  return (
    <form onSubmit={handleSubmit} className=
    "p-0 flex flex-col gap-12 max-w-1x1 mx-auto">
      <h2>CADASTRAR ERRO</h2>

      {/* ERRO */}
      <div>
        <label>ERRO</label>
        <textarea 
          className='textarea-cadastro' 
          value={formData.erro} // 2. CONTROLE: Valor ligado ao estado
          onChange={(e) => setFormData({...formData, erro: e.target.value})}
        />
      </div>

      {/* CAUSA */}
      <div>
        <label>CAUSA</label>
        <textarea 
          className='textarea-cadastro' 
          value={formData.causa} // 2. CONTROLE: Valor ligado ao estado
          onChange={(e) => setFormData({...formData, causa: e.target.value})}
        />
      </div>

      {/* CORREÇÃO */}
      <div>
        <label>CORREÇÃO</label>
        <textarea 
          className='textarea-cadastro' 
          value={formData.correcao} // 2. CONTROLE: Valor ligado ao estado
          onChange={(e) => setFormData({...formData, correcao: e.target.value})}
        />
      </div>

      <div className='btn-centralizar'>
        <button className='btn-base btn-salvar' type="submit">Salvar</button>
      </div>
      <div className='linha-divisor'></div>
    </form>
    
      );

      
}