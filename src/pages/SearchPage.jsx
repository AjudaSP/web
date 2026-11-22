import { useState } from "react";

export const questions = [
    {
        id: 1,
        question: "Quem precisa de ajuda?",
        options: [
            { id: 1, label: "Eu mesmo(a)" },
            { id: 2, label: "Alguém próximo de mim" },
            { id: 3, label: "Uma pessoa desconhecida" },
            { id: 4, label: "Prefiro não informar" }
        ]
    },
    {
        id: 2,
        question: "Que tipo de ajuda você procura?",
        options: [
            { id: 1, label: "Emergencial" },
            { id: 2, label: "Não emergencial" }
        ]
    },
    {
        id: 3,
        question: "Onde você precisa encontrar ajuda?",
        options: [
            { id: 1, label: "Usar minha localização atual" },
            { id: 2, label: "Informar CEP" },
            { id: 3, label: "Informar endereço" },
            { id: 4, label: "Informar cidade" }
        ]
    },
    {
        id: 4,
        question: "Onde você aceita encontrar estabelecimentos?",
        options: [
            { id: 1, label: "Somente na cidade informada" },
            { id: 2, label: "Também aceito estabelecimentos de outras cidades" }
        ]
    },
    {
        id: 5,
        question: "Deseja aplicar algum filtro à busca?",
        options: [
            { id: 1, label: "Atendimento 24 horas" },
            { id: 2, label: "Atendimento pelo SUS" },
            { id: 3, label: "Atendimento gratuito" },
            { id: 4, label: "Estabelecimentos próximos" },
            { id: 5, label: "Estabelecimento possui centro cirúrgico" },
            { id: 6, label: "Estabelecimento possui centro obstétrico" }
        ]
    }
];


function QuestionBox( {condition, multiple, question, options, selected, setSelected} ) {

    return (
        <div className={`flex flex-col gap-5 justify-center items-center
            w-[90%] max-w-[900px] bg-lightgreen rounded-3xl overflow-hidden
            p-8 shadow-md shadow-gray-500
            ${condition? 'max-h-[1000px] opacity-100' : 'max-h-[0px] pointer-events-none opacity-0' }
            `}>
            
            {/* Question 1 */}
            <div className="flex flex-col gap-4 w-full justify-center items-center">

                <div className="text-lg font-bold">
                    {question}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-[80%] min-h-[150px]">
                    {options.map((opt, index) => (
                        <button className={`w-full rounded-xl shadow-sm shadow-gray-500
                            p-4 cursor-pointer hover:bg-darkblue hover:text-white transition-all duration-400
                            ${(multiple ? selected.includes(opt.id) : selected === opt.id)
                                ? "bg-darkblue text-white"
                                : "bg-lightblue"}
                            `}
                            id={opt.id}
                            key={opt.id}
                            onClick={() => {
                                multiple
                                    ? setSelected(
                                        selected.includes(opt.id)
                                            ? selected.filter(id => id !== opt.id)
                                            : [...selected, opt.id]
                                      )
                                    : setSelected(opt.id)
                            }}
                            >
                            {opt.label}
                        </button>
                    ))}

                </div>


            </div>
            

        </div>
    )

}



export default function SearchPage() {

    // respostas das perguntas
    const [whoNeedsHelp, setWhoNeedsHelp] = useState("");
    const [helpType, setHelpType] = useState("");
    const [locationType, setLocationType] = useState("");
    const [searchArea, setSearchArea] = useState("");
    const [filters, setFilters] = useState([]);

    return(
        <div className='w-full py-[50px] flex flex-col gap-10 justify-center items-center'>
            <QuestionBox
                condition={true}
                multiple={false}
                question={questions[0].question}
                options={questions[0].options}
                selected={whoNeedsHelp}
                setSelected={setWhoNeedsHelp}
            />

            <QuestionBox
                condition={whoNeedsHelp !== ""}
                multiple={false}
                question={questions[1].question}
                options={questions[1].options}
                selected={helpType}
                setSelected={setHelpType}
            />

            <QuestionBox
                condition={helpType !== ""}
                multiple={false}
                question={questions[2].question}
                options={questions[2].options}
                selected={locationType}
                setSelected={setLocationType}
            />

            <QuestionBox
                condition={locationType !== ""}
                multiple={false}
                question={questions[3].question}
                options={questions[3].options}
                selected={searchArea}
                setSelected={setSearchArea}
            />

            <QuestionBox
                condition={searchArea !== ""}
                multiple={true}
                question={questions[4].question}
                options={questions[4].options}
                selected={filters}
                setSelected={setFilters}
            />
            
        </div>
    )

}