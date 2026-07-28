let tests = [
	// ['контекст', 'верный вариант', 'неверный вариант', 'примечание'],
	['', 'варЕники', 'вАреники', ''],
	['На ветку села ()', 'кАсатка', 'кОсатка', 'кАсатка - птица, кОсатка - млекопитающее'],
];

let correct_btn = 0;

function shuffle(array) {
	let out = array.slice();
	for (let i = out.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i+1));
		[out[j], out[i]] = [out[i], out[j]];
	}
	return out;
}

function end() {
	$('.context').hide();
	$('.btn1').hide();
	$('.btn2').hide();
	$('.note').hide();
	$('.btnNext').hide();

	$('.result').html('Конец!');
}

function displayQuestion() {
	if (tests.length <=0) {
		end();
		return;
	}
	
	let question = tests.pop();
	let context = question[0];
	let correct = question[1];
	let wrong = question[2];
	let note = question[3];
	
	$('.context').html(context);
	$('.result').html('');
	$('.note').html(note).hide();
	$('.btnNext').hide();

	if (Math.random() > 0.5) {
		$('.btn1').html(correct);
		$('.btn2').html(wrong);
		correct_btn = 1;
	} else {
		$('.btn1').html(wrong);
		$('.btn2').html(correct);
		correct_btn = 2;
	}
}

function btnPressed(btn_num) {
	//TODO сделать защиту от повторного нажатия кнопки
	if (btn_num == correct_btn) {
		$('.result').html('Верно!');
	} else {
		$('.result').html('Неверно!');
	}
	$('.note').show();
	$('.btnNext').show();
}

function start() {
	tests = shuffle(tests);
	displayQuestion();
}

$('.btn1').click(function() {
	btnPressed(1);
});

$('.btn2').click(function() {
	btnPressed(2);
});

$('.btnNext').click(function() {
	displayQuestion();
})

start();
