import './App.css';
import Sidebar from './components/Sidebar';
import NotesForm from './components/NotesForm';
import NotesList from './components/NotesList';

function App() {
	return (
		<div className='app'>
			<Sidebar />
			<main className='main'>
				<h1 className='title'>Gestor de Notas</h1>
				<NotesForm />
				<NotesList />
			</main>
		</div>
	);
}

export default App;
