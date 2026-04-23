import { useDispatch, useSelector } from 'react-redux';
import { deleteNote } from '../store/notesSlice';

export default function NotesList() {
	const dispatch = useDispatch();
	const notes = useSelector((state) => state.notes.notes);

	if (!notes.length) {
		return <div className='empty'>nada x aqui yet</div>;
	}

	return (
		<div className='list'>
			{notes.map((n) => (
				<div key={n.id} className='card'>
					<div className='cardTitle'>{n.title}</div>
					<div className='cardDesc'>{n.description}</div>
					<button type='button' className='btnDanger' onClick={() => dispatch(deleteNote(n.id))}>
						Eliminar
					</button>
				</div>
			))}
		</div>
	);
}
