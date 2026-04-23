import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	notes: [
		{
			id: 'n1',
			title: 'AEAEA reminder',
			description: 'comprar prote pa ser una muscle mommy',
		},
		{
			id: 'n2',
			title: 'Best receta ninja creami',
			description:
				' -65gr leche en polvo descremada - 330ml Leche descremada deslactosada, 30gr bipro classic, 6gr cafe instantaneo, endulzante',
		},
		{
			id: 'n3',
			title: 'South park best episodios:',
			description: ' especial de thanks giving granjas tegridad. make love not war.',
		},
	],
	lastAddedTitle: 'South park best episodios:',
};

const notesSlice = createSlice({
	name: 'notes',
	initialState,
	reducers: {
		addNote: (state, action) => {
			state.notes.push(action.payload);
			state.lastAddedTitle = action.payload.title;
		},
		deleteNote: (state, action) => {
			state.notes = state.notes.filter((n) => n.id !== action.payload);
		},
	},
});

export const { addNote, deleteNote } = notesSlice.actions;
export default notesSlice.reducer;
