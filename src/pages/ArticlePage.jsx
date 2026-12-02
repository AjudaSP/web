import { useParams } from "react-router";
import { useArtigo } from "../hooks/useArtigo";
import { getArticleImage } from "../utils/articleUtils";


function ArticleBox( {title, paragraphs, image, author} ) {
    return (
        <div className="flex flex-col gap-5 justify-center items-center
            w-[90%] max-w-[900px] bg-lightgreen rounded-3xl overflow-hidden
            p-8 shadow-md shadow-gray-500">
            
            <div className="flex flex-col gap-5 justify-center items-center">
                <div className="text-3xl" >
                    {title}
                </div>

                {/* Image */}
                <img src={image} className="w-[90%]"/>

                <div className="text-md flex flex-col gap-2">
                    {paragraphs.map((paragraph, index) => (
                        <p key={index}>
                            {paragraph}
                        </p>
                    ))}
                </div>

                <p className="text-sm italic self-end">
                    Por {author}
                </p>

            </div>
    

        </div>
    )

}



export default function ArticlePage() {
    const { id } = useParams();

    const { article, loading, error } = useArtigo(id);

    if (loading) {
        return <p>Carregando artigo...</p>;
    }

    if (error) {
        return <p>Erro ao carregar artigo: {error}</p>;
    }

    if (!article) {
        return <p>Artigo não encontrado.</p>;
    }

    return (
        <div className="w-full flex flex-col justify-start items-center py-[50px]">
            <ArticleBox
                title={article.title}
                paragraphs={article.paragraphs}
                image={getArticleImage(article.image)}
                author={article.author}
            />
        </div>
    );
}