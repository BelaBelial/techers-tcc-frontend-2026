import { useState } from "react";
import { useNavigate , useSearchParams } from "react-router-dom";
import "./styles/search-bar.css"
const icon_path = "../assets/search-icon.png";

export function SearchBar(){

    const [searchParams] = useSearchParams();
    const [termo, setTermo] = useState(searchParams.get("search") || "");
    const navigate = useNavigate();

    //funcao da busca aq
    function handleSearch(e){
        e.preventDefault();
        //coisas que a funcao vai fazer

        if (termo.trim()) {
            navigate(`/?search=${encodeURIComponent(termo.trim())}`);
        } else {
            navigate("/");
        }
    }

    function handleChange(e) {
        const value = e.target.value;
        setTermo(value);

        //filtrando em tempo real durante a digitacao
        if (value.trim()) {
            navigate(`/?search=${encodeURIComponent(value)}`, { replace: true });
        } else {
            navigate("/", { replace: true });
        }
    }

    //retornando o objetoo em si (html)
    return (
        <form onSubmit={handleSearch} method="get" action="" className="search">
            <input
                className="box"
                type="text" 
                placeholder="Search For Topic 𖹭"
                value={termo}
                onChange={handleChange}
            />
            
            <button type="submit">
                {/* <img src="../assets/search-icon2.png" alt="Search" className="search-icon"/> */}
                🔍︎
            </button>
        </form>
    );
}