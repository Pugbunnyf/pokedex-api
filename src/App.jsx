import { useState, useEffect } from 'react'

function App() {
  const [busca, setBusca] = useState('')
  const [termo, setTermo] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  function iniciarBusca() {
    setTermo(busca.trim().toLowerCase())
  }

  useEffect(() => {
    if (!termo) return

    setCarregando(true)
    setErro('')
    setPokemon(null)

    fetch(`https://pokeapi.co/api/v2/pokemon/${termo}`)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error('Pokémon não encontrado.')
        }
        return resposta.json()
      })
      .then((dados) => {
        setPokemon(dados)
      })
      .catch((e) => {
        setErro(e.message)
        setPokemon(null)
      })
      .finally(() => {
        setCarregando(false)
      })
  }, [termo])

  const estilos = {
    pagina: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      padding: '40px 16px',
      boxSizing: 'border-box',
    },
    caixa: {
      width: '100%',
      maxWidth: '380px',
      background: '#e63946',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 6px 16px rgba(0, 0, 0, 0.3)',
      textAlign: 'center',
      color: '#ffffff',
    },
    titulo: {
      margin: '0 0 16px',
      fontSize: '28px',
    },
    linhaBusca: {
      display: 'flex',
      gap: '8px',
    },
    input: {
      flex: 1,
      padding: '10px',
      fontSize: '16px',
      border: 'none',
      borderRadius: '8px',
    },
    botao: {
      backgroundColor: '#ffcb05',
      color: '#3b4cca',
      fontWeight: 'bold',
      border: 'none',
      borderRadius: '8px',
      padding: '10px 16px',
      fontSize: '16px',
      cursor: 'pointer',
    },
    aviso: {
      marginTop: '16px',
      fontWeight: 'bold',
    },
    erro: {
      marginTop: '16px',
      background: '#ffffff',
      color: '#b00020',
      padding: '10px',
      borderRadius: '8px',
      fontWeight: 'bold',
    },
    card: {
      marginTop: '16px',
      background: '#ffffff',
      color: '#222222',
      borderRadius: '12px',
      padding: '16px',
    },
    nome: {
      margin: '0',
      textTransform: 'capitalize',
      color: '#3b4cca',
    },
    imagem: {
      width: '140px',
      height: '140px',
    },
    tipos: {
      display: 'flex',
      justifyContent: 'center',
      gap: '8px',
      margin: '8px 0',
    },
    tipo: {
      background: '#3b4cca',
      color: '#ffffff',
      borderRadius: '20px',
      padding: '4px 12px',
      fontSize: '14px',
      textTransform: 'capitalize',
    },
  }

  return (
    <div style={estilos.pagina}>
      <div style={estilos.caixa}>
        <h1 style={estilos.titulo}>Minha Pokédex</h1>

        <div style={estilos.linhaBusca}>
          <input
            style={estilos.input}
            type="text"
            placeholder="Digite o nome do Pokémon"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <button style={estilos.botao} onClick={iniciarBusca}>
            Buscar
          </button>
        </div>

        {carregando && <p style={estilos.aviso}>Carregando...</p>}
        {erro && <p style={estilos.erro}>{erro}</p>}

        {pokemon && !carregando && (
          <div style={estilos.card}>
            <h2 style={estilos.nome}>
              {pokemon.name} #{pokemon.id}
            </h2>
            <img
              style={estilos.imagem}
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
            />
            <div style={estilos.tipos}>
              {pokemon.types.map((item) => (
                <span key={item.type.name} style={estilos.tipo}>
                  {item.type.name}
                </span>
              ))}
            </div>
            <p>Altura: {pokemon.height / 10} m</p>
            <p>Peso: {pokemon.weight / 10} kg</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
