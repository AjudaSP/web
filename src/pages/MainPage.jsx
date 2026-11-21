import ArticleView from "../components/ArticleView"
import Image from '../assets/grupo.png'

export default function MainPage() {

    return(
        <div className='w-full flex flex-col justify-center items-center py-[50px]'>
            <ArticleView
                title="Como os grupos de apoio ajudam na recuperação"
                text="Grupos de ajuda são muito importantes devido a sua capacidade de integrar as pessoas..."
                image={Image}
            />
        </div>
    )

}