import { useState, useEffect } from "react";
import { useNavigate } from 'react-router'
import { getArticleImage, truncateText } from "../utils/articleUtils";
import { useArtigos } from "../hooks/useArtigos";

function ArticleFilter({ tag, setTag, order, setOrder }) {

    const tag_values = [
        { value: "", text: "Escolha uma tag" },
        { value: "ajuda_familiar", text: "Ajuda Familiar" },
        { value: "dependencia", text: "Dependência" },
        { value: "depressao", text: "Depressão" },
    ];

    const order_values = [
        { value: "recentes", text: "Mais recentes" },
        { value: "antigos", text: "Mais antigos" },
    ];

    return (
        <div className="flex flex-col gap-5 justify-center items-center
            w-[90%] max-w-[700px] bg-lightblue rounded-3xl overflow-hidden
            p-8 shadow-md shadow-gray-400">

            <div className="text-lg font-bold">
                Filtrar artigos
            </div>

            <div className="w-full flex flex-col sm:flex-row gap-5 justify-around items-center">

                {/* Filter by tag */}
                <div className="flex flex-col gap-5 justify-center items-center text-md">
                    <label htmlFor="tags" className="font-bold">Filtrar por tag</label>

                    <select
                        name="tags"
                        id="tags"
                        value={tag}
                        onChange={(e) => setTag(e.target.value)}
                        className="bg-lightgreen rounded-xl p-2 shadow-sm shadow-gray-500 cursor-pointer"
                    >
                        {tag_values.map((item) => (
                            <option key={item.value} value={item.value} >
                                {item.text}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Filter by ordering type */}
                <div className="flex flex-col gap-5 justify-center items-center text-md">
                    <label htmlFor="order" className="font-bold">Ordenar por</label>

                    <select
                        name="order"
                        id="order"
                        value={order}
                        onChange={(e) => setOrder(e.target.value)}
                        className="bg-lightgreen rounded-xl p-2 shadow-sm shadow-gray-500 cursor-pointer"
                    >
                        {order_values.map((item) => (
                            <option key={item.value} value={item.value}>
                                {item.text}
                            </option>
                        ))}
                    </select>
                </div>

            </div>
        </div>
    );
}

function ArticlePreviewBox( {title, text, image, id} ) {

    const navigate = useNavigate()

    return (
        <div className="flex flex-col gap-5 justify-center items-center
            w-[90%] max-w-[800px] bg-lightgreen rounded-3xl overflow-hidden
            p-8 shadow-md shadow-gray-400">
            
            <div className="flex flex-row gap-5 justify-center items-center">
                {/* Title and text*/}
                <div className="flex flex-col gap-5 justify-center items-center">
                    <div className="text-lg" >
                        {title}
                    </div>

                    {/* Image */}
                    <img src={image} className="w-[90%] block sm:hidden"/>

                    <div className="text-md" >
                        {text}
                    </div>
                </div>

                {/* Image */}
                <img src={image} className="w-[200px] hidden sm:block"/>
            </div>

            <div className="w-full flex flex-row gap-5 justify-end items-center">
                <button
                    onClick={() => navigate(`/artigo/${id}`)}
                    className="w-[150px] shrink-0 px-5 py-2 bg-darkgreen text-black shadow-sm shadow-gray-500
                    rounded-lg cursor-pointer hover:bg-gray-200 transition">
                    Acessar artigo
                </button>
            </div>            



        </div>
    )

}


export default function ArticlesPage() {

    const [tag, setTag] = useState("");
    const [order, setOrder] = useState("recentes");
    const [currentPage, setCurrentPage] = useState(1);

    const { articles, loading, error } = useArtigos(
        tag ? [tag] : []
    );


    useEffect(() => {
        setCurrentPage(1);
    }, [tag, order]);

    const ARTICLES_PER_PAGE = 2;

    const orderedArticles = order === "recentes"
        ? [...articles].reverse()
        : articles;

    const totalPages = Math.ceil(
        orderedArticles.length / ARTICLES_PER_PAGE
    );

    const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;

    const currentArticles = orderedArticles.slice(
        startIndex,
        startIndex + ARTICLES_PER_PAGE
    );

    return(


        <div className='py-[50px] w-full flex flex-col gap-10 justify-center items-center'>

            <ArticleFilter tag={tag} setTag={setTag} order={order} setOrder={setOrder} />

            <div className='py-[50px] w-full flex flex-col gap-8 justify-center items-center'>

                <div className="text-2xl font-bold">
                    Resultados
                </div>

                <div className="w-[90%] flex flex-col justify-center items-center gap-5">

                    {loading && (
                        <p>Carregando artigos...</p>
                    )}

                    {error && (
                        <p>Erro ao carregar artigos: {error}</p>
                    )}

                    {!loading && !error && articles.length === 0 && (
                        <p>Nenhum artigo encontrado.</p>
                    )}

                    {!loading && !error && currentArticles.map((article) => (
                        <ArticlePreviewBox
                            key={article.id}
                            title={article.title}
                            text={truncateText(article.paragraphs[0], 200)}
                            image={getArticleImage(article.image)}
                            id={article.id}
                        />
                    ))}

                </div>

                {!loading && !error && totalPages > 1 && (
                    <div className="flex justify-center items-center gap-5">

                        <button
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-4 py-2 rounded-lg bg-lightblue disabled:opacity-40 enabled:cursor-pointer disabled:cursor-default"
                        >
                            Anterior
                        </button>

                        <span>
                            Página {currentPage} de {totalPages}
                        </span>

                        <button
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="px-4 py-2 rounded-lg bg-lightblue disabled:opacity-40 enabled:cursor-pointer disabled:cursor-default"
                        >
                            Próxima
                        </button>

                    </div>
                )}


            </div>

        </div>
    )

}