'use strict';

const createBtnElement = document.getElementById('create-btn');
const inputElement = document.getElementById('input');
const notesListElement = document.getElementById('notes-list');
const doneNotesListElement = document.getElementById('done-notes-list');
const titleNotesListElement = document.getElementById('list-notes__title');
const titleDoneNotesListElement = document.getElementById(
	'list-done-notes__title'
);

const notes = [{ text: 'do' }, { text: 'do 2' }];

const doneNotes = [{ text: 'done' }, { text: 'done 2' }];

updateTitles();
renderNotes();
renderDoneNotes();

function updateTitles(param) {
	if (param === 'notes') {
		titleNotesListElement.textContent = `Tasks to do - ${notes.length}`;
	} else if (param === 'done') {
		titleDoneNotesListElement.textContent = `Done - ${doneNotes.length}`;
	}
}

createBtnElement.addEventListener('click', function () {
	if (inputElement.value) {
		notesListElement.innerHTML = '';
		notes.push({ text: inputElement.value, completed: false });
		renderNotes();
		inputElement.value = '';
	}
});

notesListElement.addEventListener('click', function (event) {
	if (event.target.closest('button').dataset.noteindex) {
		const index = Number(event.target.closest('button').dataset.noteindex);
		const type = event.target.closest('button').dataset.type;
		if (type === 'done') {
			const [removed] = notes.splice(index, 1);
			doneNotes.push(removed);
			renderNotes();
			renderDoneNotes();
		} else if (type === 'trash') {
			notes.splice(index, 1);
			renderNotes();
			renderDoneNotes();
		}
	}
});

function renderNotes() {
	updateTitles('notes');
	notesListElement.innerHTML = '';
	for (let i = 0; i < notes.length; i++) {
		notesListElement.insertAdjacentHTML(
			'beforeend',
			getNoteTemplate(notes[i], i)
		);
	}
}
function renderDoneNotes() {
	updateTitles('done');
	doneNotesListElement.innerHTML = '';
	for (let i = 0; i < doneNotes.length; i++) {
		doneNotesListElement.insertAdjacentHTML(
			'beforeend',
			getDoneNoteTemplate(doneNotes[i])
		);
	}
}

function getNoteTemplate(item, index) {
	return `<li class="list-notes__item">
				<span class="list-note__text">${item.text}</span>
				<div class="list-note__buttons">
					<button type="button" class="list-note__button" data-noteindex="${index}" data-type="done" >
						<img src="./img/done.svg" alt="done" />
					</button>
					<button type="button" class="list-note__button" data-noteindex="${index}" data-type="trash">
						<img src="./img/trash.svg" alt="trash" />
					</button>
				</div>
			</li>`;
}

function getDoneNoteTemplate(item) {
	return `<li class="list-done-notes__item">
				<span class="list-done-notes__text">${item.text}</span>
			</li>`;
}
