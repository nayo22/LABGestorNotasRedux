import { useSelector } from 'react-redux';

export default function Sidebar() {
	const total = useSelector((state) => state.notes.notes.length);
	const lastTitle = useSelector((state) => state.notes.lastAddedTitle);

	return (
		<aside className='sidebar'>
			<div className='sideBox'>
				<div className='sideTitle'>info</div>
				<div className='sideRow'>total notas: {total}</div>
				<div className='sideRow'>ultima agregada: {lastTitle ? lastTitle : '-'}</div>
			</div>
		</aside>
	);
}
