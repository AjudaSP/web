import { useNavigate } from "react-router";

export default function ArticleView({ title, text, image }) {
  const navigate = useNavigate();

    return (
        <div
            className="relative w-[90%] max-w-[800px] min-h-[400px] bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: `url(${image})` }}>

            <div className="relative z-10 flex flex-col min-h-[400px] justify-between items-start p-4 text-white">
                <h1 className="text-3xl font-bold">
                    {title}
                </h1>

                <div className="flex flex-row w-full text-md sm:text-lg sm:justify-between justify-end items-end">
                    <div className="px-3 hidden sm:block">
                        {text}
                    </div>

                    <button
                        onClick={() => navigate("/articles")}
                        className="w-[150px] shrink-0 px-5 py-2 bg-white text-black rounded-lg cursor-pointer hover:bg-gray-200 transition">
                        Ver todos os artigos
                    </button>
                </div>
            </div>

        </div>
    );
}

