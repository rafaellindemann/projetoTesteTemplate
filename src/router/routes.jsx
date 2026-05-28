import { createBrowserRouter } from "react-router-dom"; 
import Home from "../pages/Home";
import Estadios from "../pages/Estadios";
import Jogadores from "../pages/Jogadores";
import Jogos from "../pages/Jogos";
import Selecoes from "../pages/Selecoes";

const router = createBrowserRouter([
    {path: "/", element: <Home />},
    {path: "/estadios", element: <Estadios />},
    {path: "/jogadores", element: <Jogadores />},
    {path: "/jogos", element: <Jogos />},
    {path: "/selecoes", element: <Selecoes />},

])

export default router;
