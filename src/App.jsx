import MainPage from './pages/MainPage'
import SearchPage from './pages/SearchPage'
import ResultsPage from './pages/ResultsPage'
import OtherHelpPage from './pages/OtherHelpPage'
import ArticlesPage from './pages/ArticlesPage'
import ArticlePage from './pages/ArticlePage'
import './App.css'
import { Routes, Route } from 'react-router'
import Header from './components/Header'
import Navbar from './components/Navbar'

function App() {
	return (
		<div className='w-full min-h-screen flex flex-col justify-start items-center bg-background font-varela'>
			<Header />
			<Navbar />
			
			<main className='w-full flex flex-col flex-1 justify-center items-center'>
				<Routes>
					<Route
						path='/'
						element={<MainPage />}
					/>
					<Route
						path='/pesquisa'
						element={<SearchPage />}
					/>
					<Route
						path='/resultados'
						element={<ResultsPage />}
					/>
					<Route
						path='/outraajuda'
						element={<OtherHelpPage />}
					/>
					<Route
						path='/artigos'
						element={<ArticlesPage />}
					/>
					<Route
						path='/artigo/:id'
						element={<ArticlePage />}
					/>
				</Routes>
			</main>
		</div>
	)
}

export default App
