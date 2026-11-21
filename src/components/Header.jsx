import Logo from '../assets/Logo.svg'

function EmergencyButton() {
    return(
        <div className='flex flex-col sm:flex-row justify-center items-center sm:flex-1 sm:h-[65%] w-full'>
            <button className='bg-[#FF7F7F] rounded-full px-0 w-[80%] sm:w-auto sm:px-[80px] h-[60px] sm:h-full
                    shadow-md shadow-gray-500 font-semibold text-lg
                    cursor-pointer hover:scale-105 transition-all duration-400'>
                Emergência? Clique aqui
            </button>
        </div>
    )
}

export default function Header() {

    return(
        <div className='w-full sm:h-[120px] bg-darkgreen
            flex flex-col sm:flex-row gap-4 justify-start items-center 
            py-5 sm:py-0 px-0 sm:px-10'>
            <img src={Logo} className='h-[65px] sm:h-[60%]' />
            <EmergencyButton />
        </div>
    )

}