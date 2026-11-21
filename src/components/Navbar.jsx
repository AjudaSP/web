import { useNavigate } from 'react-router'

function NavButton( {text, link, left, right} ) {

    const navigate = useNavigate()

    return(
        <button onClick={() => navigate(link)}
            className={`
                w-full sm:max-w-[200px] sm:flex-1 px-[20px] py-2 sm:py-0
                text-md text-white text-center
                ${left ? ' border-t border-l-0 sm:border-t-0 sm:border-l border-white ' : ''}
                ${right ? ' border-b border-r-0 sm:border-b-0 sm:border-r border-white ' : ''}
        `} >

            <div className='cursor-pointer hover:scale-105 transition-all duration-400'>
                {text}
            </div>
        </button>
    )
}

export default function Navbar() {

    return(
        <div className='w-full py-4 sm:min-h-[100px] flex flex-col sm:flex-row justify-center items-center sm:items-stretch bg-darkblue px-10'>
            <NavButton text="Página inicial" link="/" left={false} right={true} />
            <NavButton text="Buscar unidades de saúde" link="/pesquisa" left={true} right={true} />
            <NavButton text="Buscar outras formas de ajuda" link="/outraajuda" left={true} right={true} />
            <NavButton text="Artigos" link="/artigos" left={true} right={false} />
        </div>
    )

}