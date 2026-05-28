import { createContext, useState} from "react";

export const GlobalContext = createContext()

export const GlobalContextProvider = ({children}) => {
// aqui cria as infos salvas no contexto
    const[usuario, setUsuario] = useState("Lúcio Fernando")
    const[jogadorDoDia, setJogadorDoDia] = useState('Endrick')
    const[jogadores, setJogadores]=useState([
        {id:0, nome:'Taffarel', imagem: 'taffarel.webp'},
        {id:1, nome:'Dunga', imagem: 'dunga.jpg'},
    ])
    const anoDaCopa = 2026

    return(
        <GlobalContext.Provider value={{
                usuario, setUsuario, anoDaCopa,
                jogadorDoDia, setJogadorDoDia, jogadores
            }}>
            {children}
        </GlobalContext.Provider>
    )
}
