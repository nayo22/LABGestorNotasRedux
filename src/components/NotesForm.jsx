import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addNote } from '../store/notesSlice';

export default function NotesForm() {
	const dispatch = useDispatch();
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');

	function onAdd() {
		const t = title.trim();
		const d = description.trim();
		if (!t || !d) return;

		dispatch(
			addNote({
				id: Date.now().toString(),
				title: t,
				description: d,
			}),
		);

		setTitle('');
		setDescription('');
	}

	return (
		<div className='form'>
			<input
				value={title}
				onChange={(e) => setTitle(e.target.value)}
				placeholder='pon el nombre de tu notita aqui:'
				className='input'
			/>
			<textarea
				value={description}
				onChange={(e) => setDescription(e.target.value)}
				placeholder='aqui describe la notita ugu'
				className='textarea'
			/>
			<button type='button' className='btn' onClick={onAdd}>
				Agregar nota
			</button>
		</div>
	);
}
