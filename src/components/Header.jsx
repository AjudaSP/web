import Logo from '../assets/Logo.svg'
import { useState } from 'react'
import { useNavigate } from 'react-router'

function WarningPopUp({ active, setActive }) {

    const navigate = useNavigate()
    const buttonClass = "bg-gray-300 hover:bg-gray-100 transition-all duration-400 rounded-xl px-4 py-2 cursor-pointer font-carl-sans"

	return (
		<div
			className={
				active
					? 'fixed inset-0 flex flex-col items-center justify-center bg-black/20 dark:bg-white/20 z-50'
					: 'hidden'
			}>
			<div
				className='rounded-4xl w-[90%] sm:h-fit min-w-[280px] min-h-[200px] max-w-[500px]
				border-3 border-red-600 bg-red-300 text-center p-5
				flex flex-col items-center justify-center gap-3'>
                <p className="font-bold text-lg">Atenção: situação de emergência</p>
                <p>Se você ou outra pessoa estiver em uma situação de emergência médica, <span className="font-bold">ligue imediatamente para o SAMU pelo número 192.</span></p>
                <p>Se possível, informe também pessoas próximas.</p>

                <div className='grid grid-cols-1 sm:grid-cols-2 w-[90%] gap-3'>
                    <button type='button' onClick={() => setActive(false)}
                            className={buttonClass} >
                        Fechar
                    </button>
                    <button type='button' onClick={() => {
                        setActive(false)
                        navigate("/pesquisa")
                    }}
                            className={buttonClass} >
                        Buscar unidades de saúde
                    </button>
                </div>

			</div>
		</div>
	)
}

function EmergencyButton() {
    const [active, setActive] = useState(false)

    return(
        <div className='flex flex-col sm:flex-row justify-center items-center sm:flex-1 sm:h-[65%] w-full'>
            <button onClick={() => setActive(true)}
                className='bg-[#FF7F7F] rounded-full px-0 w-[80%] sm:w-auto sm:px-[80px] h-[60px] sm:h-full
                    shadow-md shadow-gray-500 font-semibold text-lg
                    cursor-pointer hover:scale-105 transition-all duration-400'>
                Emergência? Clique aqui
            </button>

            <WarningPopUp active={active} setActive={setActive} />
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