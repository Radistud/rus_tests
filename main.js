let tests = [
	//id: ['контекст', 'верный вариант', 'неверный вариант', 'примечание'],
	['', 'варЕники', 'вАреники', ''],
	['На ветку села ()', 'кАсатка', 'кОсатка', 'кАсатка - птица, кОсатка - млекопитающее'],
];

function shuffle(array) {
	//TODO
	return array;
}

function displayQuestion(context, correct, wrong) {
	let mainHTML = `
	<p id='context'></p>
	<button onclick='submit(${correct})'>${correct}</button>
	<button onclick='submit(${wrong})'>${wrong}</button>
	<p id='note'></p>
	`;
	document.body.innerHTML = mainHTML;
}

function start() {
	//TODO
	displayQuestion()
}
