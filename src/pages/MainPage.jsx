import ArticleView from "../components/ArticleView"
import { getArticleImage, truncateText } from "../utils/articleUtils";
import { useArtigos } from "../hooks/useArtigos";

function Card( {title, text, color} ) {
    return(
        <div className={`
            min-h-[250px] w-full max-w-[300px] text-md p-4 flex flex-col items-center justify-center gap-3 rounded-3xl
            text-center shadow-sm shadow-gray-400
            ${color == "green" ? ' bg-lightgreen ' : ' bg-lightblue '}
        `}>
            <div className="font-bold">
                {title}
            </div>
            <div>
                {text}
            </div>

        </div>
    )
}

const cards_site = [
    {
        title: "Atendimento emergencial",
        text: "Encontre números de emergência e unidades de pronto socorro."
    },
    {
        title: "Atendimento psicológico",
        text: "Você pode pesquisar por unidades com atendimento psicológico público e gratuito para dependentes químicos, como unidades CAPES."
    },
    {
        title: "Redes de apoio",
        text: "Encontre redes de apoio individual e familiar."
    },
    {
        title: "Artigos",
        text: "Encontre artigos sobre como superar a dependência química."
    },
];

const cards_data = [
    {
        title: "Unidades de Saúde",
        text: "Retiradas da API do Cadastro Nacional de Estabelecimentos de Saúde."
    },
    {
        title: "Artigos",
        text: "Sei lá"
    },
];

export default function MainPage() {

    const { articles, loading, error } = useArtigos();
    const latestArticle = articles[articles.length - 1];

    return(
        <div className='w-full flex flex-col gap-[50px] justify-center items-center py-[50px]'>
            {loading && (
                <p>Carregando artigo...</p>
            )}

            {error && (
                <p>Não foi possível carregar o artigo.</p>
            )}

            {!loading && !error && latestArticle && (
                <ArticleView
                    title={latestArticle.title}
                    text={truncateText(latestArticle.paragraphs[0], 200)}
                    image={getArticleImage(latestArticle.image)}
                />
            )}
            <div className='w-full flex flex-col gap-5 justify-center items-center p-10'>

                <div className="text-3xl text-center font-bold">
                    O que você vai encontrar nesse site?
                </div>
                <div className='w-[90%] mx-auto grid grid-cols-1 min-[600px]:grid-cols-2 min-[800px]:grid-cols-4 gap-3 justify-items-center'>
                    {cards_site.map((card, index) => (
                        <Card key={index} title={card.title} text={card.text} color={index % 2 === 0 ? "green" : "blue"} />
                    ))}
                </div>

                <div className="text-3xl text-center font-bold">
                    De onde vem os dados apresentados neste site?
                </div>
                <div className='w-[90%] flex flex-col sm:flex-row gap-3 justify-center items-center sm:items-stretch'>
                    {cards_data.map((card, index) => (
                        <Card key={index} title={card.title} text={card.text} color={index % 2 === 0 ? "green" : "blue"} />
                    ))}
                </div>

            </div>
        </div>
    )

}