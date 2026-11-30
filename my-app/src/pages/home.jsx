//junta todos os componentes para formar a main home-page
import "./styles/home.css";
import { ArticleCard } from '../components/art-card';
import { useState, useEffect } from 'react';
import { useSearchParams } from "react-router-dom";

export function Home(){
    const [articles, setArticles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchParams] = useSearchParams();

    const searchTerm = searchParams.get("search") || "";

    useEffect(() => {
        fetch('https://techers-tcc-2026-bbelial-1.onrender.com/articles/home')
            .then((res) => res.json())
            .then((data) => {
                // O controller list devolve o array de artigos direto
                if (Array.isArray(data)) {
                    setArticles(data);
                }
            })
            .catch((err) => console.error("Erro ao carregar artigos na home:", err))
            .finally(() => setIsLoading(false));
    }, []);

    //filtrando os artigos em tempo real
    const filteredArticles = articles.filter((art) => {
        const term = searchTerm.toLowerCase();
        return (
            art.titulo?.toLowerCase().includes(term) ||
            art.autor?.toLowerCase().includes(term)
        );
    });

    return (
        <div className="home-page">
            <div className="feed-container" style={{padding: "20px"}}>
                {isLoading ? (
                    <p>Loading articles...</p>
                ) : filteredArticles.length > 0 ? (
                    filteredArticles.map((art) => (
                        <ArticleCard 
                            key={art.id}
                            id={art.id}
                            title={art.titulo}
                            author={art.autor}
                        />
                    ))
                ) : searchTerm ? (
                    <p>⌯⌲ No articles found matching "{searchTerm}"</p>
                ) : (
                    <p>⌯⌲ No articles published yet.</p>
                )}
            </div>
            <h3>────୨ৎ Upload an Article! ୨ৎ────</h3>
        </div>
    );
}