import { useParams } from "react-router";
import Image from '../assets/grupo.png'

const articles = [
    {
        id: 1,
        title: "Como os grupos de apoio ajudam na recuperação",
        text: "Grupos de ajuda são muito importantes devido a sua capacidade de integrar as pessoas...",
        image: Image
    },
    {
        id: 2,
        title: "A importância do apoio familiar",
        text: "O apoio familiar pode contribuir significativamente para o processo de recuperação... O apoio familiar pode contribuir significativamente para o processo de recuperação... O apoio familiar pode contribuir significativamente para o processo de recuperação... O apoio familiar pode contribuir significativamente para o processo de recuperação... O apoio familiar pode contribuir significativamente para o processo de recuperação... O apoio familiar pode contribuir significativamente para o processo de recuperação...",
        image: Image
    },
    {
        id: 3,
        title: "Como buscar ajuda",
        text: "Primeiro parágrafo do artigo.\n\nSegundo parágrafo do artigo.\n\nTerceiro parágrafo do artigo.",
        image: Image
    },
    {
        id: 4,
        title: "Superando desafios na recuperação",
        text: "A recuperação é um processo que envolve diferentes desafios...",
        image: Image
    },
    {
        id: 5,
        title: "A importância da prevenção",
        text: "A prevenção e a informação são fundamentais...",
        image: Image
    }
];


function ArticleBox( {title, text, image} ) {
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

                <div className="text-md flex flex-col gap-2" >
                    {text.split('\n\n').map((paragraph, index) => (
                        <p key={index}>
                            {paragraph}
                        </p>
                    ))}
                </div>
            </div>
    

        </div>
    )

}



export default function ArticlePage() {
    const { id } = useParams();

    const article = articles.find(
        article => article.id === Number(id)
    );

    if (!article) {
        return <p>Artigo não encontrado.</p>;
    }

    return (

        <div className="w-full flex flex-col justify-start items-center py-[50px]">
            <ArticleBox title={article.title} text={article.text} image={article.image} />
        </div>
    );
}