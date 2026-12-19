// constructor function.
class Question {
	constructor(question, answers, correctAnswer) {
		this.question = question;
		this.answers = answers;
		this.correctAnswer = correctAnswer;
	}
}

// array of objects created by calling constructor function.
const codingQ = [
	new Question(
		'One of your classmates tells you that one way they remember what methods are is to think of methods like objects inside of functions. Is your classmate correct?',
		[
			'No, methods are more similar to arrays',
			'Yes, methods are very similar to objects',
			'No, methods are only used for loops',
			'No, methods are like functions inside of objects',
		],
		'No, methods are like functions inside of objects'
	),
	new Question(
		'Which function will allow you to turn the string variable x into a number?\nlet x = "1";',
		['parseInt(x)', 'x.toNumber()', 'number(x)', 'int(x)'],
		'parseInt(x)'
	),
	new Question(
		'Which of the following are all keywords in JavaScript?',
		[
			'const, console, computer',
			'let, var, const, method, to',
			'let, function, for, while',
			'string, boolean, number, list',
		],
		'let, function, for, while'
	),
	new Question(
		'Which of the following is the correct way to create a JavaScript Date object representing the current date and time?',
		[
			'let today = new Date(Date())',
			'let today = new Date()',
			'let today = Date.now()',
			'let today = Date()',
		],
		'let today = new Date()'
	),
	new Question(
		'Your classmate wants to code the directions from their house to their favorite ice cream shop. Which data structure would you advise them to use?',
		[
			'a string, because all of the directions will be text',
			'an object, so you can store different types of data',
			'numbers, because you need to know the distance of each step',
			'an array, so that the order of the steps will be maintained',
		],
		'an array, so that the order of the steps will be maintained'
	),
	new Question(
		'What are five primitive data types used in JavaScript?',
		[
			'String, Object, Number, Null, Boolean',
			'String, Number, Boolean, Null, Undefined',
			'Strings, Objects, Number, Array, Boolean',
			'String, Object, Number, Undefined, Boolean',
		],
		'String, Number, Boolean, Null, Undefined'
	),

	new Question(
		'Your classmate is having trouble understanding the difference between an alert() and a console.log(). Which of the following would you tell them to help them understand the difference?',
		[
			'An alert() is a notification, while a console.log() is a database method',
			'They are essentially the same, but a console.log() is much easier to create',
			'An alert() can only be created using HTML',
			'alert() is a popup to interact with users while a console.log() is used by developers to test code',
		],
		'alert() is a popup to interact with users while a console.log() is used by developers to test code'
	),
	new Question(
		'How do you use an event handler to add a click event to a button with an id of "clickMe"?',
		[
			'$(button#clickMe).click(function(){});',
			'$(button#clickMe).onclick()=>{});',
			'$(#clickMe).onClick(function(){})',
			'$("#clickMe").on("click", ()=>{});',
		],
		'$("#clickMe").on("click", ()=>{});'
	),
	new Question(
		'Your classmate wants to create a button on a web page that will populate a div with text describing what element was just clicked on. A good choice for this functionality would be...?',
		[
			'$("div").html("Triggered by a " + (this).Name + " element.");',
			'$("div").html("Triggered by a " + (this).nodeName + " element.");',
			'$("div").html("Triggered by a " + (this) + " element.");',
			'$("div").html("Triggered by a " + event.target.nodeName + " element.");',
		],
		'$("div").html("Triggered by a " + event.target.nodeName + " element.");'
	),
	new Question(
		'Which jQuery line will select all div elements that include the word "John" and add a style attribute of text-decoration: underline to those elements?',
		[
			'$(\'div:with("John")\').css("text-decoration", "underline");',
			'$(\'div:contains("John")\').css("text-decoration", "underline");',
			'$(\'div:contains("John")\').style("text-decoration", "underline");',
			'None of these',
		],
		'$(\'div:contains("John")\').css("text-decoration", "underline");'
	),
	new Question(
		'What type of element will $(":checked") select?',
		[
			'Checkboxes that are checked',
			'Both radio buttons and checkboxes that are checked',
			'None of These Answers are True',
			'Radio buttons that are checked',
		],
		'Both radio buttons and checkboxes that are checked'
	),
	new Question(
		'Which jQuery line will select all images that have an alt attribute?',
		['$("img alt")', '$("img[alt]")', 'All of them will', '$("img.alt")'],
		'$("img[alt]")'
	),

	new Question(
		'You notice that your classmate is always including a copy of some jQuery files in his project folder. This makes his projects larger than they should be, so he should...?',
		[
			'Link to a CDN version of jQuery, then delete his local jQuery files from his project',
			'Move local jQuery files to parent directory of project folder, link them at the new location',
			'Move local jQuery files to computer desktop, then link to them at the new location',
			'Link to a CDN version of jQuery, but keep his local jQuery files in his project just in case',
		],
		'Link to a CDN version of jQuery, then delete his local jQuery files from his project'
	),
	new Question(
		'Which jQuery line would select the li element with an ID of "special" and use the chaining method to add a class of "ordinary", then hide it from view?',
		[
			'$("li>special").hide().addClass("ordinary");',
			'None of These Examples are Correct',
			'$(".special").addClass("ordinary").hide()',
			'$("#special").addClass("ordinary").hide();',
		],
		'$("#special").addClass("ordinary").hide();'
	),
	new Question(
		'Which jQuery line will select all href attributes in a tags ending with .pdf?',
		[
			'$(\'a[href=".pdf"]\')',
			'$(\'a[href*=".pdf"]\')',
			'$(\'a[href^=".pdf"]\')',
			'$(\'a[href$=".pdf"]\')',
		],
		'$(\'a[href$=".pdf"]\')'
	),
	new Question(
		'Which jQuery line would set background-color to green and font-size to 12px?',
		[
			'.style({background-color:"green", font-size:12px});',
			'.css({"background-color":"green", "font-size":"12px"});',
			'.css("background-color":green ,"font-size":12px);',
			'None of these',
		],
		'.css({"background-color":"green", "font-size":"12px"});'
	),
	new Question(
		'Which jQuery code will add class highlight to all even li elements within all ul elements?',
		[
			'$( "ul li" ).even.addClass( "highlight" );',
			'$( "ul li" ).even().addClass( "highlight" );',
			'$( "ul li" ).eachOther("even").addClass( "highlight" );',
			'$( "ul li" ).eachOther(2).addClass( "highlight" );',
		],
		'$( "ul li" ).even().addClass( "highlight" );'
	),
	new Question(
		'Which glossary term is used to describe executing a block of code only if a specified condition is true?',
		['loop', 'if statement', 'logical operators', 'else if statement'],
		'if statement'
	),

	new Question(
		'What is one useful feature of Bootstrap?',
		[
			'It makes adjusting a page for different window widths much easier',
			'It runs a virtual DOM that makes pages update much faster',
			'It makes our server run much more smoothly',
			'It makes JavaScript logic much simpler',
		],
		'It makes adjusting a page for different window widths much easier'
	),
	new Question(
		"Your friend wants to use string interpolation to output a welcome message to their user. They have defined the user's name in a variable called name. Which of the following is the proper way for your friend to do this?",
		[
			'`Hello, welcome to our page $[name].`',
			'`Hello, welcome to our page {name}.`',
			'`Hello, welcome to our page ${name}.`',
			'`Hello, welcome to our page $name.`',
		],
		'`Hello, welcome to our page ${name}.`'
	),
	new Question(
		'What do we call the operation that allows us to execute one block of code among many, based on multiple conditions?',
		['loop', 'logical operators', 'else if statement', 'if statement'],
		'else if statement'
	),
	new Question(
		'Which term describes the syntax used to check both if a user is logged in AND if they have admin rights?',
		[
			'if statement',
			'logical operators',
			'else if statement',
			'None of these',
		],
		'logical operators'
	),
	new Question(
		'What is the term for the coding construct that repeatedly executes a block of code as long as a certain condition is met?',
		['if statement', 'loop', 'else if statement', 'logical operators'],
		'loop'
	),
	new Question(
		'How do you declare an object literal?',
		['myObj = {};', 'const myObj = {};', 'const myObj;', 'myObj {};'],
		'const myObj = {};'
	),

	new Question(
		'If you are not concerned with the index number of an element a good loop to choose would be a ______?',
		['for...of loop', 'forEach', 'do...while', 'for loop'],
		'for...of loop'
	),
	new Question(
		'What are the important benefits/features of loops?',
		['Efficiency', 'Automation', 'All of these', 'Repetition'],
		'All of these'
	),
	new Question(
		'What are the components of a for loop?',
		['Iterator', 'Condition', 'All of these', 'Initializer'],
		'All of these'
	),
	new Question(
		'How do you add a new element to the end of an array?',
		[
			'array.pop(element)',
			'array.push(element)',
			'array.unshift(element)',
			'array.shift(element)',
		],
		'array.push(element)'
	),
	new Question(
		'How do you declare a function?',
		[
			'func myFunc() {}',
			'function myFunc() {}',
			'f myFunc() {}',
			'fun myFunc() {}',
		],
		'function myFunc() {}'
	),
	new Question(
		'When can you omit parentheses for an arrow function?',
		[
			'If the function has no parameters',
			'If function has only one parameter',
			'Always, it’s not needed with arrow functions',
			'Never',
		],
		'If function has only one parameter'
	),
];

// array of math questions (easy → hard)
const mathQ = [
	// EASY (1–25)
	new Question('What is 2 + 3?', ['4', '5', '6', '7'], '5'),
	new Question('What is 10 - 4?', ['5', '6', '7', '8'], '6'),
	new Question('What is 5 multiplied by 2?', ['7', '8', '9', '10'], '10'),
	new Question('What is 12 ÷ 3?', ['2', '3', '4', '5'], '4'),
	new Question('What is 7 + 6?', ['11', '12', '13', '14'], '13'),
	new Question('What is 9 - 5?', ['3', '4', '5', '6'], '4'),
	new Question('What is 4 multiplied by 3?', ['7', '10', '12', '14'], '12'),
	new Question('What is 16 ÷ 4?', ['2', '3', '4', '5'], '4'),
	new Question('What is 1 + 9?', ['8', '9', '10', '11'], '10'),
	new Question('What is 6 + 8?', ['12', '13', '14', '15'], '14'),
	new Question('What is 15 - 7?', ['6', '7', '8', '9'], '8'),
	new Question('What is 3 multiplied by 5?', ['10', '12', '15', '18'], '15'),
	new Question('What is 18 ÷ 6?', ['2', '3', '4', '5'], '3'),
	new Question('What is 11 + 4?', ['14', '15', '16', '17'], '15'),
	new Question('What is 20 - 9?', ['9', '10', '11', '12'], '11'),
	new Question('What is 2 multiplied by 9?', ['16', '18', '20', '22'], '18'),
	new Question('What is 21 ÷ 3?', ['6', '7', '8', '9'], '7'),
	new Question('What is 8 + 7?', ['13', '14', '15', '16'], '15'),
	new Question('What is 14 - 6?', ['6', '7', '8', '9'], '8'),
	new Question('What is 4 multiplied by 6?', ['20', '22', '24', '26'], '24'),
	new Question('What is 24 ÷ 8?', ['2', '3', '4', '5'], '3'),
	new Question('What is 10 + 15?', ['20', '25', '30', '35'], '25'),
	new Question('What is 17 - 8?', ['7', '8', '9', '10'], '9'),
	new Question('What is 7 multiplied by 3?', ['18', '19', '20', '21'], '21'),
	new Question('What is 25 ÷ 5?', ['3', '4', '5', '6'], '5'),

	// MEDIUM (26–60)
	new Question('What is 3²?', ['6', '9', '12', '15'], '9'),
	new Question('What is 5²?', ['10', '20', '25', '30'], '25'),
	new Question('What is √16?', ['2', '3', '4', '5'], '4'),
	new Question('What is 12 multiplied by 4?', ['36', '44', '48', '52'], '48'),
	new Question('What is 45 ÷ 9?', ['3', '4', '5', '6'], '5'),
	new Question('What is 7²?', ['42', '45', '49', '56'], '49'),
	new Question('What is √81?', ['7', '8', '9', '10'], '9'),
	new Question('What is 30% of 100?', ['20', '25', '30', '35'], '30'),
	new Question('What is 50% of 60?', ['20', '25', '30', '35'], '30'),
	new Question(
		'What is 3 multiplied by (4 + 2)?',
		['12', '15', '18', '20'],
		'18'
	),
	new Question(
		'What is (10 + 5) multiplied by 2?',
		['20', '25', '30', '35'],
		'30'
	),
	new Question('What is 72 ÷ 8?', ['7', '8', '9', '10'], '9'),
	new Question('What is 9 multiplied by 6?', ['48', '50', '52', '54'], '54'),
	new Question('What is 100 - 45?', ['45', '50', '55', '60'], '55'),
	new Question('What is 2³?', ['4', '6', '8', '10'], '8'),
	new Question('What is 4³?', ['16', '32', '48', '64'], '64'),
	new Question('What is √49?', ['6', '7', '8', '9'], '7'),
	new Question('What is 25% of 80?', ['15', '20', '25', '30'], '20'),
	new Question('What is 3/4 of 20?', ['10', '12', '15', '18'], '15'),
	new Question('What is 11 multiplied by 7?', ['70', '72', '75', '77'], '77'),
	new Question('What is 144 ÷ 12?', ['10', '11', '12', '13'], '12'),
	new Question(
		'What is 6 multiplied by (5 + 3)?',
		['42', '45', '48', '50'],
		'48'
	),
	new Question('What is 90 ÷ 6?', ['12', '13', '14', '15'], '15'),
	new Question('What is 8²?', ['48', '56', '64', '72'], '64'),
	new Question('What is √121?', ['9', '10', '11', '12'], '11'),
	new Question('What is 40% of 50?', ['15', '20', '25', '30'], '20'),
	new Question('What is 18 + 27?', ['35', '40', '45', '50'], '45'),
	new Question('What is 6 multiplied by 9?', ['48', '50', '52', '54'], '54'),
	new Question('What is 81 ÷ 9?', ['7', '8', '9', '10'], '9'),
	new Question('What is 15²?', ['200', '210', '225', '240'], '225'),
	new Question('What is √144?', ['10', '11', '12', '13'], '12'),
	new Question('What is 2/5 of 50?', ['10', '15', '20', '25'], '20'),
	new Question('What is 14 multiplied by 3?', ['40', '42', '45', '48'], '42'),
	new Question('What is 96 ÷ 12?', ['6', '7', '8', '9'], '8'),

	// HARD (61–100)
	new Question('Solve: x + 7 = 15', ['6', '7', '8', '9'], '8'),
	new Question('Solve: 2x = 18', ['7', '8', '9', '10'], '9'),
	new Question('Solve: x - 5 = 12', ['15', '16', '17', '18'], '17'),
	new Question('Solve: 3x = 21', ['5', '6', '7', '8'], '7'),
	new Question('Solve: x/4 = 6', ['20', '22', '24', '26'], '24'),
	new Question('Solve: 2x + 3 = 11', ['3', '4', '5', '6'], '4'),
	new Question('Solve: 5x = 45', ['7', '8', '9', '10'], '9'),
	new Question('Solve: x + x = 14', ['6', '7', '8', '9'], '7'),
	new Question('Solve: 4x = 32', ['6', '7', '8', '9'], '8'),
	new Question('Solve: x - 9 = 3', ['10', '11', '12', '13'], '12'),
	new Question('Solve: 3x + 6 = 21', ['4', '5', '6', '7'], '5'),
	new Question('Solve: x/5 = 4', ['15', '18', '20', '25'], '20'),
	new Question('Solve: 7x = 49', ['6', '7', '8', '9'], '7'),
	new Question('Solve: x + 12 = 30', ['16', '17', '18', '19'], '18'),
	new Question('Solve: 9x = 81', ['7', '8', '9', '10'], '9'),
	new Question('Solve: 2(x + 4) = 16', ['4', '6', '8', '10'], '4'),
	new Question('Solve (x > 0): x² = 25', ['3', '4', '5', '6'], '5'),
	new Question('Solve (x > 0): x² = 36', ['4', '5', '6', '7'], '6'),
	new Question('Solve (x > 0): x² = 49', ['5', '6', '7', '8'], '7'),
	new Question('Solve (x > 0): 2x² = 18', ['2', '3', '4', '5'], '3'),
	new Question(
		'Solve: x² - 9 = 0',
		['-3 only', '3 only', '3 and -3', 'No real solution'],
		'3 and -3'
	),
	new Question('Solve: 3x + 9 = 0', ['-1', '-2', '-3', '-4'], '-3'),
	new Question('Solve: x/3 + 5 = 9', ['9', '10', '11', '12'], '12'),
	new Question('Solve: 4x - 8 = 0', ['1', '2', '3', '4'], '2'),
	new Question('Solve (x > 0): x² = 64', ['6', '7', '8', '9'], '8'),
	new Question('Solve: 5(x - 2) = 15', ['4', '5', '6', '7'], '5'),
	new Question(
		'Solve: x² - 16 = 0',
		['4 only', '-4 only', '4 and -4', 'No real solution'],
		'4 and -4'
	),
	new Question('Solve: 6x = 3x + 12', ['3', '4', '5', '6'], '4'),
	new Question('Solve (x > 0): x² + 1 = 10', ['2', '3', '4', '5'], '3'),
	new Question('Solve (x > 0): 2x² = 50', ['4', '5', '6', '7'], '5'),
	new Question(
		'Solve: x² - 1 = 0',
		['1 only', '-1 only', '1 and -1', 'No real solution'],
		'1 and -1'
	),
	new Question('Solve: 10x = 2x + 40', ['4', '5', '6', '7'], '5'),
	new Question('Solve (x > 0): x² = 100', ['9', '10', '11', '12'], '10'),
	new Question('Solve: 3(x + 2) = 21', ['5', '6', '7', '8'], '5'),
	new Question('Solve: x/2 + 7 = 15', ['14', '15', '16', '17'], '16'),
];

// array of trigonometry questions (easy → hard)
const trigQ = [
	// EASY (1–25): basic definitions & values
	new Question('What is sin(0°)?', ['0', '1', '-1', 'undefined'], '0'),
	new Question('What is cos(0°)?', ['0', '1', '-1', 'undefined'], '1'),
	new Question('What is tan(0°)?', ['0', '1', 'undefined', '-1'], '0'),
	new Question('What is sin(90°)?', ['0', '1', '-1', 'undefined'], '1'),
	new Question('What is cos(90°)?', ['0', '1', '-1', 'undefined'], '0'),
	new Question('What is tan(45°)?', ['0', '1', '√3', 'undefined'], '1'),
	new Question('What is sin(30°)?', ['1/2', '√3/2', '1', '0'], '1/2'),
	new Question('What is cos(30°)?', ['1/2', '√3/2', '1', '0'], '√3/2'),
	new Question('What is sin(60°)?', ['1/2', '√3/2', '1', '0'], '√3/2'),
	new Question('What is cos(60°)?', ['1/2', '√3/2', '1', '0'], '1/2'),
	new Question(
		'Which ratio represents sine?',
		[
			'Opposite/Hypotenuse',
			'Adjacent/Hypotenuse',
			'Opposite/Adjacent',
			'Hypotenuse/Opposite',
		],
		'Opposite/Hypotenuse'
	),
	new Question(
		'Which ratio represents cosine?',
		[
			'Opposite/Hypotenuse',
			'Adjacent/Hypotenuse',
			'Opposite/Adjacent',
			'Hypotenuse/Adjacent',
		],
		'Adjacent/Hypotenuse'
	),
	new Question(
		'Which ratio represents tangent?',
		[
			'Opposite/Hypotenuse',
			'Adjacent/Hypotenuse',
			'Opposite/Adjacent',
			'Hypotenuse/Adjacent',
		],
		'Opposite/Adjacent'
	),
	new Question('What is tan(60°)?', ['0', '1', '√3', '√3/3'], '√3'),
	new Question('What is sin(180°)?', ['0', '1', '-1', 'undefined'], '0'),
	new Question('What is cos(180°)?', ['0', '1', '-1', 'undefined'], '-1'),
	new Question('What is tan(90°)?', ['0', '1', '-1', 'undefined'], 'undefined'),
	new Question('What is sin(270°)?', ['0', '1', '-1', 'undefined'], '-1'),
	new Question('What is cos(270°)?', ['0', '1', '-1', 'undefined'], '0'),
	new Question(
		'What is the hypotenuse?',
		['Longest side', 'Shortest side', 'Opposite side', 'Adjacent side'],
		'Longest side'
	),
	new Question(
		'In a right triangle, sine relates which sides?',
		[
			'Opposite & Adjacent',
			'Adjacent & Hypotenuse',
			'Opposite & Hypotenuse',
			'All sides',
		],
		'Opposite & Hypotenuse'
	),
	new Question('What is cos(45°)?', ['1/2', '√2/2', '√3/2', '1'], '√2/2'),
	new Question('What is sin(45°)?', ['1/2', '√2/2', '√3/2', '1'], '√2/2'),
	new Question(
		'Which trig function is undefined at 90°?',
		['sine', 'cosine', 'tangent', 'cotangent'],
		'tangent'
	),
	new Question(
		'Which triangle is used in basic trigonometry?',
		['Acute', 'Obtuse', 'Right', 'Equilateral'],
		'Right'
	),

	// MEDIUM (26–65): identities & equations
	new Question('What is sin²θ + cos²θ?', ['0', '1', '2', 'tanθ'], '1'),
	new Question(
		'Which is a Pythagorean identity?',
		['sin²θ + cos²θ = 1', 'tanθ = sinθ + cosθ', 'sinθ = cosθ', 'tan²θ = 1'],
		'sin²θ + cos²θ = 1'
	),
	new Question(
		'What is tanθ equal to?',
		['sinθ/cosθ', 'cosθ/sinθ', '1/sinθ', '1/cosθ'],
		'sinθ/cosθ'
	),
	new Question(
		'What is secθ?',
		['1/sinθ', '1/cosθ', '1/tanθ', 'cosθ'],
		'1/cosθ'
	),
	new Question(
		'What is cscθ?',
		['1/sinθ', '1/cosθ', '1/tanθ', 'sinθ'],
		'1/sinθ'
	),
	new Question(
		'What is cotθ?',
		['sinθ/cosθ', 'cosθ/sinθ', '1/tanθ', 'Both cosθ/sinθ and 1/tanθ'],
		'Both cosθ/sinθ and 1/tanθ'
	),
	new Question(
		'Solve: sinθ = 0 for 0° ≤ θ < 360°',
		['0°, 180°', '90°, 270°', '45°, 135°', 'All angles'],
		'0°, 180°'
	),
	new Question(
		'Solve: cosθ = 0 for 0° ≤ θ < 360°',
		['0°, 180°', '90°, 270°', '45°, 135°', 'None'],
		'90°, 270°'
	),
	new Question(
		'Solve: tanθ = 1 for 0° ≤ θ < 360°',
		['45°, 225°', '90°, 270°', '30°, 210°', '60°, 240°'],
		'45°, 225°'
	),
	new Question(
		'What quadrant is sin positive and cos negative?',
		['I', 'II', 'III', 'IV'],
		'II'
	),
	new Question(
		'What quadrant is tan negative?',
		['I only', 'II & IV', 'I & III', 'All'],
		'II & IV'
	),
	new Question('What is sin(-θ)?', ['sinθ', '-sinθ', 'cosθ', '-cosθ'], '-sinθ'),
	new Question('What is cos(-θ)?', ['cosθ', '-cosθ', 'sinθ', '-sinθ'], 'cosθ'),
	new Question(
		'What is tan(-θ)?',
		['tanθ', '-tanθ', '1/tanθ', 'undefined'],
		'-tanθ'
	),
	new Question(
		'What is sin(θ + 360°)?',
		['sinθ', '-sinθ', 'cosθ', '0'],
		'sinθ'
	),
	new Question(
		'What is cos(θ + 360°)?',
		['cosθ', '-cosθ', 'sinθ', '0'],
		'cosθ'
	),
	new Question('Convert 180° to radians', ['π', '2π', 'π/2', '3π/2'], 'π'),
	new Question('Convert 90° to radians', ['π', 'π/2', '2π', '3π/2'], 'π/2'),
	new Question(
		'Convert π radians to degrees',
		['90°', '180°', '270°', '360°'],
		'180°'
	),
	new Question(
		'Convert 2π radians to degrees',
		['180°', '270°', '360°', '90°'],
		'360°'
	),
	new Question('What is sin(π/2)?', ['0', '1', '-1', 'undefined'], '1'),
	new Question('What is cos(π)?', ['0', '1', '-1', 'undefined'], '-1'),
	new Question('What is tan(π/4)?', ['0', '1', '√3', 'undefined'], '1'),
	new Question('What is the period of sin(x)?', ['π', '2π', 'π/2', '4π'], '2π'),
	new Question('What is the period of cos(x)?', ['π', '2π', 'π/2', '4π'], '2π'),
	new Question('What is the period of tan(x)?', ['π', '2π', 'π/2', '4π'], 'π'),
	new Question(
		'Which identity equals 1 + tan²θ?',
		['sec²θ', 'csc²θ', 'cot²θ', 'sin²θ'],
		'sec²θ'
	),
	new Question(
		'Which identity equals 1 + cot²θ?',
		['sec²θ', 'csc²θ', 'tan²θ', 'cos²θ'],
		'csc²θ'
	),
	new Question('What is sin(π)?', ['0', '1', '-1', 'undefined'], '0'),
	new Question('What is cos(π/2)?', ['0', '1', '-1', 'undefined'], '0'),
	new Question(
		'Which trig function has vertical asymptotes?',
		['sine', 'cosine', 'tangent', 'none of these'],
		'tangent'
	),

	// HARD (66–100): solving & applications
	new Question(
		'Solve: 2sinθ = 1',
		['sinθ = 1/2', 'sinθ = 2', 'sinθ = -1/2', 'sinθ = 1'],
		'sinθ = 1/2'
	),
	new Question('Solve: cosθ = -1/2', ['60°', '120°', '180°', '30°'], '120°'),
	new Question('Solve: tanθ = √3', ['30°', '45°', '60°', '90°'], '60°'),
	new Question('Solve: sinθ = √3/2', ['30°', '45°', '60°', '90°'], '60°'),
	new Question('Solve: cosθ = √2/2', ['30°', '45°', '60°', '90°'], '45°'),
	new Question('Solve: sinθ = 0.5', ['30°', '45°', '60°', '90°'], '30°'),
	new Question('Solve: tanθ = 0', ['0°', '45°', '90°', '60°'], '0°'),
	new Question(
		'Which angle has sin = 1?',
		['0°', '90°', '180°', '270°'],
		'90°'
	),
	new Question(
		'Which angle has cos = -1?',
		['90°', '180°', '270°', '360°'],
		'180°'
	),
	new Question(
		'Which angle has tan undefined?',
		['0°', '45°', '90°', '60°'],
		'90°'
	),
	new Question(
		'If sinθ > 0 and cosθ < 0, which quadrant?',
		['I', 'II', 'III', 'IV'],
		'II'
	),
	new Question(
		'What is the amplitude of y = 3sin(x)?',
		['1', '2', '3', '4'],
		'3'
	),
	new Question(
		'What is the amplitude of y = -5cos(x)?',
		['1', '3', '5', '10'],
		'5'
	),
	new Question(
		'What is the midline of y = sin(x) + 2?',
		['y = 0', 'y = 1', 'y = 2', 'y = 3'],
		'y = 2'
	),
	new Question(
		'What is the range of y = sin(x)?',
		['[-1,1]', '[0,1]', '[-π,π]', '[0,2π]'],
		'[-1,1]'
	),
	new Question(
		'What is the range of y = 2cos(x)?',
		['[-1,1]', '[-2,2]', '[0,2]', '[-π,π]'],
		'[-2,2]'
	),
	new Question(
		'What is the phase shift of y = sin(x - π)?',
		['π left', 'π right', '2π right', 'none'],
		'π right'
	),
	new Question(
		'What is the domain of tan(x)?',
		['All real numbers', 'x ≠ π/2 + kπ', 'x ≠ 0', 'x ≥ 0'],
		'x ≠ π/2 + kπ'
	),
	new Question(
		'What is the domain of sin(x)?',
		['x ≥ 0', 'x ≤ 0', 'All real numbers', 'x ≠ 0'],
		'All real numbers'
	),
	new Question(
		'What is the domain of sec(x)?',
		['x ≠ π/2 + kπ', 'All real numbers', 'x ≠ kπ', 'x ≥ 0'],
		'x ≠ π/2 + kπ'
	),
	new Question('What is sin(2π)?', ['0', '1', '-1', 'undefined'], '0'),
	new Question('What is cos(2π)?', ['0', '1', '-1', 'undefined'], '1'),
	new Question(
		'Which function is odd?',
		['sin', 'cos', 'sec', 'cos²'],
		'sin'
	),
	new Question('Which function is even?', ['sin', 'cos', 'tan', 'csc'], 'cos'),
	new Question('What is tan(π)?', ['0', '1', '-1', 'undefined'], '0'),
	new Question('What is sin(3π/2)?', ['0', '1', '-1', 'undefined'], '-1'),
	new Question('What is cos(3π/2)?', ['0', '1', '-1', 'undefined'], '0'),
	new Question(
		'Which trig function models periodic motion?',
		['Linear', 'Quadratic', 'Sine', 'Exponential'],
		'Sine'
	),
	new Question(
		'What is the period of y = sin(2x)?',
		['π', '2π', 'π/2', '4π'],
		'π'
	),
	new Question(
		'What is the period of y = cos(x/2)?',
		['π', '2π', '4π', 'π/2'],
		'4π'
	),
	new Question(
		'Which trig function has a range of all real numbers?',
		['sin', 'cos', 'tan', 'sec'],
		'tan'
	),
];

// array of algebra questions (easy → hard)
const algebraQ = [
	// EASY (1–30): basic algebra & simplification
	new Question('Solve: x + 5 = 10', ['3', '4', '5', '6'], '5'),
	new Question('Solve: x - 7 = 2', ['7', '8', '9', '10'], '9'),
	new Question('Solve: 2x = 8', ['2', '3', '4', '5'], '4'),
	new Question('Solve: x/3 = 4', ['10', '11', '12', '13'], '12'),
	new Question('Simplify: 3 + 4x when x = 2', ['9', '10', '11', '12'], '11'),
	new Question('Solve: 5x = 25', ['4', '5', '6', '7'], '5'),
	new Question('Solve: x + 9 = 15', ['5', '6', '7', '8'], '6'),
	new Question('Solve: 10 - x = 3', ['6', '7', '8', '9'], '7'),
	new Question('Solve: 4x = 20', ['4', '5', '6', '7'], '5'),
	new Question('Simplify: 2x + 3x', ['3x', '4x', '5x', '6x'], '5x'),
	new Question('Simplify: 7x - 2x', ['3x', '4x', '5x', '6x'], '5x'),
	new Question('Solve: x/5 = 3', ['10', '12', '15', '20'], '15'),
	new Question('Solve: 3x + 2 = 11', ['2', '3', '4', '5'], '3'),
	new Question('Simplify: 6 + 2x when x = 4', ['12', '14', '16', '18'], '14'),
	new Question('Solve: x - 4 = 10', ['12', '13', '14', '15'], '14'),
	new Question('Solve: 8x = 64', ['6', '7', '8', '9'], '8'),
	new Question('Simplify: 9x + x', ['9x', '10x', '11x', '12x'], '10x'),
	new Question('Solve: 15 = 3x', ['3', '4', '5', '6'], '5'),
	new Question('Solve: x + x = 14', ['6', '7', '8', '9'], '7'),
	new Question('Solve: 20 ÷ x = 4', ['4', '5', '6', '7'], '5'),
	new Question(
		'Simplify: 2(x + 3)',
		['2x + 3', '2x + 6', 'x + 6', '2x + 9'],
		'2x + 6'
	),
	new Question('Solve: x - 9 = 1', ['8', '9', '10', '11'], '10'),
	new Question('Solve: 6x = 36', ['4', '5', '6', '7'], '6'),
	new Question('Simplify: x + x + x', ['2x', '3x', '4x', 'x³'], '3x'),
	new Question('Solve: x/2 = 7', ['12', '13', '14', '15'], '14'),
	new Question('Solve: 3x = 18', ['4', '5', '6', '7'], '6'),
	new Question(
		'Simplify: 5(x - 2)',
		['5x - 2', '5x - 10', 'x - 10', '5x + 10'],
		'5x - 10'
	),
	new Question('Solve: x + 12 = 20', ['6', '7', '8', '9'], '8'),
	new Question('Solve: 9x = 81', ['7', '8', '9', '10'], '9'),
	new Question('Simplify: 4x - x', ['x', '2x', '3x', '4x'], '3x'),

	// MEDIUM (31–70): inequalities, exponents, factoring
	new Question('Solve: 2x + 5 = 13', ['3', '4', '5', '6'], '4'),
	new Question('Solve: 4x - 3 = 13', ['3', '4', '5', '6'], '4'),
	new Question(
		'Solve: x² = 16',
		['2', '4', '-4', 'Both 4 and -4'],
		'Both 4 and -4'
	),
	new Question('Simplify: x² × x³', ['x⁵', 'x⁶', 'x⁹', 'x⁸'], 'x⁵'),
	new Question('Simplify: x⁵ ÷ x²', ['x³', 'x⁷', 'x²', 'x¹⁰'], 'x³'),
	new Question(
		'Factor: x² + 5x',
		['x(x + 5)', '(x + 1)(x + 5)', 'x(x - 5)', '(x - 1)(x + 5)'],
		'x(x + 5)'
	),
	new Question(
		'Factor: x² - 9',
		['(x - 3)(x + 3)', '(x - 9)(x + 1)', 'x(x - 9)', 'Prime'],
		'(x - 3)(x + 3)'
	),
	new Question(
		'Solve: x² - 4 = 0',
		['2 only', '-2 only', '2 and -2', 'No real solution'],
		'2 and -2'
	),
	new Question('Solve: 3x + 6 = 21', ['4', '5', '6', '7'], '5'),
	new Question(
		'Solve: x² = 25',
		['5 only', '-5 only', '5 and -5', 'No real solution'],
		'5 and -5'
	),
	new Question('Simplify: (2x)(3x)', ['5x', '6x', '6x²', 'x²'], '6x²'),
	new Question('Solve: 2(x + 4) = 16', ['2', '4', '6', '8'], '4'),
	new Question('Solve (x > 0): x² + 7 = 16', ['2', '3', '4', '5'], '3'),
	new Question(
		'Factor: x² + 6x + 9',
		['(x + 3)²', '(x - 3)²', 'x(x + 9)', 'Prime'],
		'(x + 3)²'
	),
	new Question('Solve: 5x - 10 = 0', ['1', '2', '3', '4'], '2'),
	new Question(
		'Simplify: (x + 3)(x + 2)',
		['x² + 5x + 6', 'x² + 6x + 6', 'x² + 5x', 'x² + 6'],
		'x² + 5x + 6'
	),
	new Question(
		'Solve: x² - 1 = 0',
		['1 only', '-1 only', '1 and -1', 'No real solution'],
		'1 and -1'
	),
	new Question('Solve: 4x + 8 = 0', ['-1', '-2', '-3', '-4'], '-2'),
	new Question('Simplify: (x²)³', ['x⁵', 'x⁶', 'x⁸', 'x⁹'], 'x⁶'),
	new Question('Solve: 3(x - 2) = 12', ['4', '5', '6', '7'], '6'),
	new Question('Solve (x > 0): x² + 1 = 10', ['2', '3', '4', '5'], '3'),
	new Question(
		'Factor: x² - 16',
		['(x - 4)(x + 4)', '(x - 8)(x + 2)', 'x(x - 16)', 'Prime'],
		'(x - 4)(x + 4)'
	),
	new Question('Solve: 6x = 3x + 9', ['2', '3', '4', '5'], '3'),
	new Question('Simplify: (3x²)(2x)', ['5x³', '6x³', '6x²', 'x³'], '6x³'),
	new Question(
		'Solve: x² - 7x = 0',
		['7 only', '0 only', '0 and 7', 'No real solution'],
		'0 and 7'
	),
	new Question('Solve: 10 - 2x = 4', ['2', '3', '4', '5'], '3'),
	new Question(
		'Factor: x² - 5x',
		['x(x - 5)', '(x - 1)(x - 5)', 'x(x + 5)', 'Prime'],
		'x(x - 5)'
	),
	new Question(
		'Solve: x² = 49',
		['7 only', '-7 only', '7 and -7', 'No real solution'],
		'7 and -7'
	),
	new Question('Solve (x > 0): 2x² = 18', ['2', '3', '4', '5'], '3'),
	new Question(
		'Simplify: (x - 4)²',
		['x² - 16', 'x² - 8x + 16', 'x² + 8x + 16', 'x² - 4'],
		'x² - 8x + 16'
	),
	new Question(
		'Solve: x² - 25 = 0',
		['5 only', '-5 only', '5 and -5', 'No real solution'],
		'5 and -5'
	),

	// HARD (71–100): quadratics, systems, word problems
	new Question(
		'Solve: x² + 3x - 10 = 0',
		['2 and -5', '5 and -2', '10 and -1', '-10 and 1'],
		'2 and -5'
	),
	new Question(
		'Solve: x² - 4x - 12 = 0',
		['6 and -2', '4 and -3', '3 and -4', '12 and -1'],
		'6 and -2'
	),
	new Question(
		'Solve: x² + x - 6 = 0',
		['2 and -3', '3 and -2', '6 and -1', '-6 and 1'],
		'2 and -3'
	),
	new Question('Solve (x > 0): 2x² = 50', ['4', '5', '6', '7'], '5'),
	new Question(
		'Solve: x² + 9 = 0',
		['3', '-3', '3 and -3', 'No real solution'],
		'No real solution'
	),
	new Question(
		'Solve: x² - 2x = 0',
		['2 only', '0 only', '0 and 2', 'No real solution'],
		'0 and 2'
	),
	new Question(
		'Solve system: x + y = 10, y = 4',
		['x = 4', 'x = 6', 'x = 10', 'x = 14'],
		'x = 6'
	),
	new Question(
		'Solve system: x - y = 2, y = 3',
		['x = 1', 'x = 3', 'x = 5', 'x = 7'],
		'x = 5'
	),
	new Question('Solve (x > 0): 3x² = 27', ['2', '3', '4', '5'], '3'),
	new Question(
		'Solve: (x - 1)(x - 5) = 0',
		['1 and 5', '-1 and 5', '1 and -5', '0 and 5'],
		'1 and 5'
	),
	new Question(
		'Solve: x² + 4x + 4 = 0',
		['-2', '2', '2 and -2', 'No real solution'],
		'-2'
	),
	new Question(
		'Solve: 4x² = 64',
		['2', '4', '-4', 'Both 4 and -4'],
		'Both 4 and -4'
	),
	new Question(
		'Solve: x² - x - 12 = 0',
		['4 and -3', '3 and -4', '6 and -2', '-6 and 2'],
		'4 and -3'
	),
	new Question('Solve (x > 0): 5x² = 45', ['2', '3', '4', '5'], '3'),
	new Question(
		'Solve system: x + y = 7, x = 2',
		['y = 3', 'y = 4', 'y = 5', 'y = 6'],
		'y = 5'
	),
	new Question(
		'Solve: x² = -9',
		['3', '-3', '3 and -3', 'No real solution'],
		'No real solution'
	),
	new Question(
		'Solve: (x + 2)(x - 3) = 0',
		['-2 and 3', '2 and -3', '-2 and -3', '2 and 3'],
		'-2 and 3'
	),
	new Question(
		'Solve: 2x + 3y = 12 when y = 2',
		['x = 2', 'x = 3', 'x = 4', 'x = 5'],
		'x = 3'
	),
	new Question(
		'Solve: x² + 2x = 15',
		['3 and -5', '5 and -3', '15 and 1', '-15 and 1'],
		'3 and -5'
	),
	new Question(
		'Solve: x² - 10x + 25 = 0',
		['5', '-5', '5 and -5', 'No real solution'],
		'5'
	),
	new Question('Solve (x > 0): 6x² = 54', ['2', '3', '4', '5'], '3'),
	new Question(
		'Solve system: x + y = 9, y = 6',
		['x = 2', 'x = 3', 'x = 4', 'x = 5'],
		'x = 3'
	),
	new Question(
		'Solve: x² + 16 = 0',
		['4', '-4', '4 and -4', 'No real solution'],
		'No real solution'
	),
	new Question(
		'Solve: (x - 4)² = 0',
		['4', '-4', '4 and -4', 'No real solution'],
		'4'
	),
	new Question(
		'Solve: 3x² - 12 = 0',
		['2 only', '-2 only', '2 and -2', 'No real solution'],
		'2 and -2'
	),
	new Question(
		'Solve: x² - 6x = 0',
		['6 only', '0 only', '0 and 6', 'No real solution'],
		'0 and 6'
	),
	new Question('Solve (x > 0): 7x² = 63', ['2', '3', '4', '5'], '3'),
	new Question(
		'Solve system: x = 5, x + y = 12',
		['y = 5', 'y = 6', 'y = 7', 'y = 8'],
		'y = 7'
	),
	new Question(
		'Solve: x² - 49 = 0',
		['7 only', '-7 only', '7 and -7', 'No real solution'],
		'7 and -7'
	),
	new Question(
		'Solve: (x + 5)(x - 5) = 0',
		['5 and -5', '0 and 5', '-5 only', '5 only'],
		'5 and -5'
	),
];

// Algebra 2 questions (easy → hard)
const algebra2Q = [
	// EASY (1–25): polynomials & basic functions
	new Question('Simplify: (x²)(x³)', ['x⁵', 'x⁶', 'x⁹', 'x⁸'], 'x⁵'),
	new Question('Simplify: x⁷ ÷ x³', ['x⁴', 'x¹⁰', 'x³', 'x²'], 'x⁴'),
	new Question(
		'Factor: x² - 4',
		['(x - 2)(x + 2)', '(x - 4)(x + 1)', 'x(x - 4)', 'Prime'],
		'(x - 2)(x + 2)'
	),
	new Question('Simplify: (2x²)(3x)', ['5x³', '6x³', '6x²', 'x³'], '6x³'),
	new Question(
		'Simplify: (x - 5)²',
		['x² - 25', 'x² - 10x + 25', 'x² + 10x + 25', 'x² - 5'],
		'x² - 10x + 25'
	),
	new Question(
		'Evaluate f(x) = 2x + 3 when x = 4',
		['9', '10', '11', '12'],
		'11'
	),
	new Question('Find f(0) for f(x) = x² + 5', ['0', '5', '10', '25'], '5'),
	new Question('Simplify: √49', ['6', '7', '8', '9'], '7'),
	new Question('Simplify: √(x²)', ['x', '|x|', 'x²', '2x'], '|x|'),
	new Question('Simplify: (x³)²', ['x⁵', 'x⁶', 'x⁹', 'x⁸'], 'x⁶'),
	new Question(
		'What is the degree of 5x³ - 2x + 1?',
		['1', '2', '3', '5'],
		'3'
	),
	new Question(
		'Simplify: (x + 2)(x - 2)',
		['x² - 4', 'x² + 4', '2x²', 'x² - 2'],
		'x² - 4'
	),
	new Question(
		'Factor: x² + 7x',
		['x(x + 7)', '(x + 1)(x + 7)', 'x(x - 7)', 'Prime'],
		'x(x + 7)'
	),
	new Question('Simplify: 3√16', ['4', '8', '12', '16'], '12'),
	new Question(
		'Find the y-intercept of y = 3x + 2',
		['(0,3)', '(2,0)', '(0,2)', '(1,2)'],
		'(0,2)'
	),
	new Question('Simplify: (4x⁰)', ['0', '1', '4', 'x'], '4'),
	new Question('Simplify: 2³ × 2²', ['2⁵', '2⁶', '2⁴', '2³'], '2⁵'),
	new Question('Simplify: √81', ['7', '8', '9', '10'], '9'),
	new Question(
		'Factor: x² + 10x + 25',
		['(x + 5)²', '(x - 5)²', 'x(x + 25)', 'Prime'],
		'(x + 5)²'
	),
	new Question('Evaluate: f(2) if f(x) = x² - 1', ['2', '3', '4', '5'], '3'),
	new Question('Simplify: (x²y³)(xy)', ['x³y⁴', 'x²y⁶', 'x³y³', 'xy⁴'], 'x³y⁴'),
	new Question('Simplify: (x⁴)³', ['x⁷', 'x¹²', 'x⁹', 'x⁸'], 'x¹²'),
	new Question(
		'Factor: x² - 9',
		['(x - 3)(x + 3)', '(x - 9)(x + 1)', 'Prime', 'x(x - 9)'],
		'(x - 3)(x + 3)'
	),
	new Question('Simplify: 5⁰', ['0', '1', '5', 'Undefined'], '1'),
	new Question('Find f(-1) if f(x) = x² + 2x', ['-1', '0', '1', '2'], '-1'),

	// MEDIUM (26–65): rational, exponential, logarithmic
	new Question(
		'Simplify: (x² - 4)/(x - 2)',
		['x - 2', 'x + 2', 'x² - 2', 'Undefined'],
		'x + 2'
	),
	new Question(
		'Simplify: (x² - 9)/(x + 3)',
		['x - 3', 'x + 3', 'x² - 3', 'Undefined'],
		'x - 3'
	),
	new Question('Solve: 2ˣ = 8', ['2', '3', '4', '5'], '3'),
	new Question('Solve: 3ˣ = 27', ['2', '3', '4', '5'], '3'),
	new Question('Solve: log₁₀(100)', ['1', '2', '10', '100'], '2'),
	new Question('Solve: log₂(8)', ['2', '3', '4', '8'], '3'),
	new Question(
		'Rewrite: log₅(25) = x',
		['5ˣ = 25', '25ˣ = 5', 'x⁵ = 25', '5 = 25ˣ'],
		'5ˣ = 25'
	),
	new Question('Solve: eˣ = e⁴', ['2', '3', '4', '5'], '4'),
	new Question('Solve: ln(e²)', ['1', '2', 'e', '0'], '2'),
	new Question(
		'Simplify: (x² - 1)/(x - 1)',
		['x + 1', 'x - 1', 'x²', 'Undefined'],
		'x + 1'
	),
	new Question('Solve: 5ˣ = 125', ['2', '3', '4', '5'], '3'),
	new Question('Solve: log₃(9)', ['1', '2', '3', '4'], '2'),
	new Question('Simplify: (2x)/(4)', ['x/2', '2x', 'x', '4x'], 'x/2'),
	new Question('Solve: 10ˣ = 1000', ['2', '3', '4', '5'], '3'),
	new Question('Simplify: ln(1)', ['0', '1', 'e', 'Undefined'], '0'),
	new Question('Solve: log₁₀(x) = 3', ['30', '300', '1000', '3'], '1000'),
	new Question(
		'Simplify: (x³ - x)/(x)',
		['x² - 1', 'x³', 'x²', 'x - 1'],
		'x² - 1'
	),
	new Question('Solve: 4ˣ = 16', ['2', '3', '4', '5'], '2'),
	new Question('Solve: log₂(32)', ['4', '5', '6', '8'], '5'),
	new Question('Simplify: (3x²y)/(xy)', ['3xy', '3x', '3y', 'x²'], '3x'),
	new Question('Solve: ln(e⁵)', ['4', '5', 'e', '1'], '5'),
	new Question('Simplify: (x²y⁴)/(xy²)', ['xy²', 'x²y²', 'y²', 'x'], 'xy²'),
	new Question('Solve: 7ˣ = 49', ['1', '2', '3', '4'], '2'),
	new Question('Solve: log₄(16)', ['2', '3', '4', '8'], '2'),
	new Question('Simplify: (x⁵)/(x²)', ['x³', 'x⁷', 'x²', 'x'], 'x³'),
	new Question('Solve: 9ˣ = 3', ['1/2', '1', '2', '3'], '1/2'),
	new Question('Simplify: ln(e)', ['0', '1', 'e', 'Undefined'], '1'),
	new Question('Solve: log₅(1)', ['0', '1', '5', 'Undefined'], '0'),
	new Question('Solve: 2ˣ = 1/4', ['-2', '-1', '1', '2'], '-2'),
	new Question(
		'Simplify: (x² - 16)/(x + 4)',
		['x - 4', 'x + 4', 'x² - 4', 'Undefined'],
		'x - 4'
	),
	new Question('Solve: log₁₀(0.01)', ['-1', '-2', '1', '2'], '-2'),
	new Question('Solve: 16ˣ = 4', ['1/2', '1', '2', '4'], '1/2'),
	new Question(
		'Simplify: (x⁶y³)/(x²y)',
		['x⁴y²', 'x³y²', 'x⁴y', 'x²y²'],
		'x⁴y²'
	),

	// HARD (66–100): complex numbers, sequences, conics
	new Question('Simplify: i²', ['-1', '1', 'i', '-i'], '-1'),
	new Question('Simplify: i³', ['-1', 'i', '-i', '1'], '-i'),
	new Question('Simplify: i⁴', ['-1', '1', 'i', '-i'], '1'),
	new Question(
		'Solve over complex numbers: x² + 4 = 0',
		['2', '-2', '2 and -2', '2i and -2i'],
		'2i and -2i'
	),
	new Question(
		'Simplify: (3 + 2i) + (1 - i)',
		['4 + i', '2 + i', '4 - i', '3 + i'],
		'4 + i'
	),
	new Question('Simplify: (2 + i)(2 - i)', ['3', '4', '5', '6'], '5'),
	new Question('Simplify: (1 + i)²', ['2i', '1 + i', '2', '1 + 2i'], '2i'),
	new Question(
		'Find the next term: 2, 6, 18, ?',
		['36', '48', '54', '72'],
		'54'
	),
	new Question(
		'Find the next term: 5, 10, 20, ?',
		['30', '35', '40', '45'],
		'40'
	),
	new Question('Find the common ratio: 3, 6, 12', ['2', '3', '4', '6'], '2'),
	new Question('Find the slope of y = -2x + 5', ['-2', '2', '5', '-5'], '-2'),
	new Question(
		'What is the vertex of y = (x - 3)² + 2?',
		['(3,2)', '(-3,2)', '(2,3)', '(3,-2)'],
		'(3,2)'
	),
	new Question(
		'Find the axis of symmetry of y = x² - 4x',
		['x = 2', 'x = -2', 'x = 4', 'x = 0'],
		'x = 2'
	),
	new Question(
		'Solve: x² - 2x + 5 = 0',
		['Real solutions', 'No real solutions', 'x = 1', 'x = -1'],
		'No real solutions'
	),
	new Question(
		'Find the discriminant of x² + 4x + 1',
		['12', '16', '20', '4'],
		'12'
	),
	new Question(
		'How many solutions does x² - 1 = 0 have?',
		['0', '1', '2', '3'],
		'2'
	),
	new Question('Simplify: √(-9)', ['3', '-3', '3i', '-3i'], '3i'),
	new Question(
		'Find the focus of y² = 8x',
		['(0,1)', '(1,0)', '(2,0)', '(0,2)'],
		'(2,0)'
	),
	new Question(
		'Find the sum of roots of x² - 5x + 6',
		['3', '5', '6', '11'],
		'5'
	),
	new Question(
		'Find the product of roots of x² - 5x + 6',
		['5', '6', '-6', '-5'],
		'6'
	),
	new Question('Simplify: (3 - i)(3 + i)', ['8', '9', '10', '12'], '10'),
	new Question(
		'Find the midpoint of (2,4) and (6,8)',
		['(4,6)', '(5,6)', '(4,5)', '(6,4)'],
		'(4,6)'
	),
	new Question(
		'Find the distance between (0,0) and (3,4)',
		['5', '6', '7', '4'],
		'5'
	),
	new Question(
		'Solve: x² + 2x + 10 = 0',
		['Real roots', 'No real roots', 'x = -1', 'x = 1'],
		'No real roots'
	),
	new Question(
		'Find the vertical asymptote of f(x) = 1/x',
		['x = 0', 'y = 0', 'x = 1', 'y = 1'],
		'x = 0'
	),
	new Question(
		'Find the inverse of f(x) = 2x + 1',
		['(x - 1)/2', '2x - 1', '1/(2x)', 'x/2 + 1'],
		'(x - 1)/2'
	),
	new Question(
		'What is the range of f(x) = x²?',
		['All real numbers', 'y ≥ 0', 'y ≤ 0', 'y > 0'],
		'y ≥ 0'
	),
	new Question(
		'Solve: |x - 3| = 5',
		['8 and -2', '5 and -5', '3 and -3', '8 and 2'],
		'8 and -2'
	),
	new Question(
		'Find the zeros of x² - 9',
		['3 only', '-3 only', '3 and -3', 'No real zeros'],
		'3 and -3'
	),
	new Question(
		'Solve: (x + 1)/(x - 1) = 0',
		['x = -1', 'x = 1', 'x = 0', 'No solution'],
		'x = -1'
	),
	new Question(
		'Find the equation of a line with slope 2 and y-intercept 3',
		['y = 2x + 3', 'y = 3x + 2', 'y = 2x - 3', 'y = x + 2'],
		'y = 2x + 3'
	),
	new Question(
		'Find the sum of the first 5 terms of 2, 4, 6, ...',
		['20', '30', '40', '50'],
		'30'
	),
	new Question(
		'Which conic has one focus?',
		['Circle', 'Ellipse', 'Parabola', 'Hyperbola'],
		'Parabola'
	),
	new Question(
		'Which conic has two foci?',
		['Circle', 'Ellipse', 'Parabola', 'Line'],
		'Ellipse'
	),
	new Question(
		'Find the center of (x - 2)² + (y + 3)² = 25',
		['(2,-3)', '(-2,3)', '(5,5)', '(0,0)'],
		'(2,-3)'
	),
];

// Pre-Calculus questions (easy → hard)
const preCalcQ = [
	// EASY (1–25): functions & basics
	new Question(
		'What is the domain of f(x) = x²?',
		['All real numbers', 'x ≥ 0', 'x ≤ 0', 'x ≠ 0'],
		'All real numbers'
	),
	new Question(
		'What is the range of f(x) = x²?',
		['All real numbers', 'y ≥ 0', 'y ≤ 0', 'y > 0'],
		'y ≥ 0'
	),
	new Question('Evaluate f(3) if f(x) = 2x - 1', ['3', '4', '5', '6'], '5'),
	new Question(
		'Is f(x) = x² even, odd, or neither?',
		['Even', 'Odd', 'Both', 'Neither'],
		'Even'
	),
	new Question(
		'Is f(x) = x³ odd, even, or neither?',
		['Even', 'Odd', 'Both', 'Neither'],
		'Odd'
	),
	new Question(
		'What is the inverse of f(x) = x + 4?',
		['x - 4', 'x + 4', '4x', 'x/4'],
		'x - 4'
	),
	new Question(
		'Which represents a function?',
		['x = y²', 'y = ±x', 'Each x has one y', 'Circle'],
		'Each x has one y'
	),
	new Question(
		'What is f⁻¹(x) of f(x) = 2x?',
		['x/2', '2x', 'x - 2', '2/x'],
		'x/2'
	),
	new Question(
		'What is the vertex of y = x²?',
		['(0,0)', '(1,1)', '(-1,1)', '(0,1)'],
		'(0,0)'
	),
	new Question('What is the slope of y = 3x - 5?', ['3', '-3', '5', '-5'], '3'),
	new Question('Find f(0) if f(x) = 5x² + 1', ['0', '1', '5', '25'], '1'),
	new Question(
		'Which is a quadratic function?',
		['y = x', 'y = x²', 'y = √x', 'y = 1/x'],
		'y = x²'
	),
	new Question(
		'What is the y-intercept of y = -2x + 6?',
		['(0,-2)', '(0,6)', '(6,0)', '(-2,0)'],
		'(0,6)'
	),
	new Question(
		'Which function grows the fastest?',
		['Linear', 'Quadratic', 'Exponential', 'Constant'],
		'Exponential'
	),
	new Question('Evaluate: √25', ['4', '5', '6', '7'], '5'),
	new Question(
		'What is the absolute value of -7?',
		['-7', '0', '7', '14'],
		'7'
	),
	new Question('Simplify: |x| when x = -3', ['-3', '0', '3', '6'], '3'),
	new Question(
		'Which graph is symmetric about the y-axis?',
		['Odd function', 'Even function', 'Linear', 'Exponential'],
		'Even function'
	),
	new Question(
		'Which graph passes the vertical line test?',
		['Circle', 'Sideways parabola', 'Function', 'Ellipse'],
		'Function'
	),
	new Question('What is f(-1) for f(x) = x²?', ['-1', '0', '1', '2'], '1'),
	new Question(
		'What transformation is y = x² + 3?',
		['Up 3', 'Down 3', 'Right 3', 'Left 3'],
		'Up 3'
	),
	new Question(
		'What transformation is y = (x - 2)²?',
		['Left 2', 'Right 2', 'Up 2', 'Down 2'],
		'Right 2'
	),
	new Question(
		'What is the parent function of y = √x?',
		['x²', 'x', '√x', '1/x'],
		'√x'
	),
	new Question(
		'Which function has asymptotes?',
		['Linear', 'Quadratic', 'Rational', 'Constant'],
		'Rational'
	),
	new Question(
		'What is the domain of f(x) = √x?',
		['All real numbers', 'x ≥ 0', 'x ≤ 0', 'x ≠ 0'],
		'x ≥ 0'
	),

	// MEDIUM (26–65): polynomials, trig review, exponentials
	new Question('What is the degree of 4x³ - x + 2?', ['1', '2', '3', '4'], '3'),
	new Question(
		'Factor: x² - 16',
		['(x - 4)(x + 4)', '(x - 8)(x + 2)', 'Prime', 'x(x - 16)'],
		'(x - 4)(x + 4)'
	),
	new Question(
		'Solve: x² = 9',
		['3 only', '-3 only', '3 and -3', 'No real solution'],
		'3 and -3'
	),
	new Question('What is sin(30°)?', ['1/2', '√2/2', '√3/2', '1'], '1/2'),
	new Question('What is cos(60°)?', ['1/2', '√2/2', '√3/2', '1'], '1/2'),
	new Question('What is tan(45°)?', ['0', '1', '√3', 'Undefined'], '1'),
	new Question(
		'Convert π radians to degrees',
		['90°', '180°', '270°', '360°'],
		'180°'
	),
	new Question('Convert 90° to radians', ['π', 'π/2', '2π', '3π/2'], 'π/2'),
	new Question('What is the period of sin(x)?', ['π', '2π', 'π/2', '4π'], '2π'),
	new Question('Solve: 2ˣ = 16', ['2', '3', '4', '5'], '4'),
	new Question('Solve: log₁₀(1000)', ['2', '3', '10', '100'], '3'),
	new Question('Solve: ln(e³)', ['1', '2', '3', 'e'], '3'),
	new Question(
		'Which is an exponential function?',
		['y = x²', 'y = 2ˣ', 'y = x', 'y = √x'],
		'y = 2ˣ'
	),
	new Question(
		'Find the zeros of x² - 4x',
		['0 and 4', '-4 and 1', '2 only', 'None'],
		'0 and 4'
	),
	new Question(
		'What is the discriminant of x² + 2x + 5?',
		['-16', '0', '16', '4'],
		'-16'
	),
	new Question(
		'How many real solutions does x² + 2x + 5 = 0 have?',
		['0', '1', '2', '3'],
		'0'
	),
	new Question(
		'What is the inverse of f(x) = x³?',
		['∛x', 'x³', '1/x', 'x²'],
		'∛x'
	),
	new Question(
		'What is the range of y = 2ˣ?',
		['All real numbers', 'y > 0', 'y ≥ 0', 'y ≤ 0'],
		'y > 0'
	),
	new Question('Simplify: (x²y³)(xy)', ['x³y⁴', 'x²y⁶', 'x³y³', 'xy⁴'], 'x³y⁴'),
	new Question(
		'Solve: |x - 4| = 3',
		['1 and 7', '-1 and 7', '4 only', 'No solution'],
		'1 and 7'
	),
	new Question(
		'What is the amplitude of y = 3sin(x)?',
		['1', '2', '3', '6'],
		'3'
	),
	new Question(
		'What is the midline of y = cos(x) + 5?',
		['y = 0', 'y = 1', 'y = 5', 'y = -5'],
		'y = 5'
	),
	new Question(
		'What is the domain of tan(x)?',
		['All real numbers', 'x ≠ π/2 + kπ', 'x ≠ kπ', 'x ≥ 0'],
		'x ≠ π/2 + kπ'
	),
	new Question('What is sin(π)?', ['0', '1', '-1', 'Undefined'], '0'),
	new Question(
		'Which trig function is odd?',
		['sin', 'cos', 'sec', 'cos²'],
		'sin'
	),
	new Question(
		'Which trig function is even?',
		['sin', 'tan', 'cos', 'csc'],
		'cos'
	),
	new Question(
		'What is the common ratio of 2, 6, 18?',
		['2', '3', '4', '6'],
		'3'
	),
	new Question(
		'Find the next term: 5, 10, 20, ?',
		['25', '30', '35', '40'],
		'40'
	),
	new Question(
		'What is the sum of the first 5 natural numbers?',
		['10', '15', '20', '25'],
		'15'
	),
	new Question(
		'Which graph represents a one-to-one function?',
		['Parabola', 'Horizontal line', 'Cubic (y = x³)', 'Circle'],
		'Cubic (y = x³)'
	),
	new Question(
		'What is the end behavior of y = x³?',
		[
			'Up both sides',
			'Down both sides',
			'Left down, right up',
			'Left up, right down',
		],
		'Left down, right up'
	),
	new Question(
		'What is the end behavior of y = -x²?',
		['Up both', 'Down both', 'Left down, right up', 'Left up, right down'],
		'Down both'
	),
	new Question('Solve (x > 0): 3x² = 27', ['2', '3', '4', '5'], '3'),
	new Question('Solve: log₄(16)', ['2', '3', '4', '8'], '2'),

	// HARD (66–100): limits intuition, vectors, conics, advanced
	new Question('What is lim(x→2) (x²)?', ['2', '4', '6', 'Undefined'], '4'),
	new Question(
		'Evaluate: lim(x→0) (sin x)/x',
		['0', '1', 'Undefined', '∞'],
		'1'
	),
	new Question(
		'Which function has a vertical asymptote?',
		['x²', '√x', '1/x', '2x'],
		'1/x'
	),
	new Question(
		'Find the equation of a circle with center (0,0) and radius 5',
		['x² + y² = 25', 'x² + y² = 5', 'x² + y² = 10', 'x² + y² = 50'],
		'x² + y² = 25'
	),
	new Question(
		'Find the center of (x - 2)² + (y + 3)² = 9',
		['(2,-3)', '(-2,3)', '(3,2)', '(0,0)'],
		'(2,-3)'
	),
	new Question(
		'Which conic has two foci?',
		['Circle', 'Ellipse', 'Parabola', 'Line'],
		'Ellipse'
	),
	new Question(
		'Which conic has one focus?',
		['Circle', 'Ellipse', 'Parabola', 'Hyperbola'],
		'Parabola'
	),
	new Question(
		'What is the magnitude of vector ⟨3,4⟩?',
		['5', '6', '7', '4'],
		'5'
	),
	new Question(
		'Find the dot product of ⟨1,2⟩ and ⟨3,4⟩',
		['11', '10', '14', '7'],
		'11'
	),
	new Question(
		'Which vectors are perpendicular?',
		[
			'⟨1,0⟩ and ⟨0,1⟩',
			'⟨1,1⟩ and ⟨2,2⟩',
			'⟨2,3⟩ and ⟨4,6⟩',
			'⟨1,2⟩ and ⟨2,3⟩',
		],
		'⟨1,0⟩ and ⟨0,1⟩'
	),
	new Question(
		'What is the inverse of f(x) = x² (x ≥ 0)?',
		['√x', '±√x', 'x²', '1/x'],
		'√x'
	),
	new Question('Solve: eˣ = 1', ['0', '1', '-1', 'e'], '0'),
	new Question('Solve: ln(x) = 0', ['0', '1', 'e', 'Undefined'], '1'),
	new Question(
		'What is the asymptote of y = 2ˣ?',
		['y = 2', 'y = 0', 'x = 0', 'x = 2'],
		'y = 0'
	),
	new Question(
		'Find the sum of roots of x² - 6x + 5 = 0',
		['5', '6', '11', '-6'],
		'6'
	),
	new Question(
		'Find the product of roots of x² - 6x + 5 = 0',
		['5', '6', '11', '-5'],
		'5'
	),
	new Question('Solve: |2x| = 6', ['3', '-3', '±3', '6'], '±3'),
	new Question(
		'What is the period of y = sin(2x)?',
		['π', '2π', 'π/2', '4π'],
		'π'
	),
	new Question(
		'Which function models periodic motion?',
		['Linear', 'Quadratic', 'Sine', 'Exponential'],
		'Sine'
	),
	new Question(
		'Find the focus of y² = 8x',
		['(2,0)', '(4,0)', '(0,2)', '(0,4)'],
		'(2,0)'
	),
	new Question(
		'What is the axis of symmetry of y = x² - 4x?',
		['x = 2', 'x = -2', 'x = 4', 'x = 0'],
		'x = 2'
	),
	new Question(
		'Solve over complex numbers: x² + 4 = 0',
		['±2', '±2i', '0', 'No solution'],
		'±2i'
	),
	new Question(
		'Which sequence is arithmetic?',
		['2,4,8,16', '1,3,5,7', '1,2,4,8', '3,6,12,24'],
		'1,3,5,7'
	),
	new Question(
		'Which sequence is geometric?',
		['2,4,6,8', '1,3,5,7', '2,6,18,54', '5,10,15,20'],
		'2,6,18,54'
	),
	new Question(
		'What is the sum of an infinite geometric series with r = 1/2?',
		['Infinite', '1', 'Finite', 'Undefined'],
		'Finite'
	),
	new Question(
		'What condition must r satisfy for convergence?',
		['|r| < 1', '|r| > 1', 'r = 1', 'r = 0'],
		'|r| < 1'
	),
	new Question(
		'Find the inverse of f(x) = 3x - 2',
		['(x + 2)/3', '3x + 2', '(x - 2)/3', '1/(3x)'],
		'(x + 2)/3'
	),
	new Question('What is lim(x→∞) 1/x?', ['∞', '1', '0', 'Undefined'], '0'),
	new Question(
		'Which topic is most essential for calculus?',
		['Matrices', 'Limits', 'Vectors', 'Statistics'],
		'Limits'
	),
	new Question(
		'What does pre-calculus primarily prepare you for?',
		['Statistics', 'Geometry', 'Calculus', 'Physics'],
		'Calculus'
	),
];

// Calculus questions (easy → hard)
const calculusQ = [
	// EASY (1–25): limits & derivative basics
	new Question('What is lim(x→2) x²?', ['2', '4', '6', 'Undefined'], '4'),
	new Question('What is lim(x→0) 5x?', ['0', '5', '1', 'Undefined'], '0'),
	new Question('Evaluate: lim(x→3) (x + 2)', ['3', '5', '6', 'Undefined'], '5'),
	new Question('What is lim(x→∞) 1/x?', ['∞', '1', '0', 'Undefined'], '0'),
	new Question(
		'What does a limit describe?',
		['Slope', 'Instantaneous change', 'Behavior near a point', 'Area'],
		'Behavior near a point'
	),
	new Question(
		'What is the derivative of a constant?',
		['0', '1', 'The constant', 'Undefined'],
		'0'
	),
	new Question('What is d/dx (x)?', ['0', '1', 'x', '2x'], '1'),
	new Question('What is d/dx (x²)?', ['x', '2x', 'x²', '2'], '2x'),
	new Question(
		'What rule is used for d/dx (xⁿ)?',
		['Chain Rule', 'Product Rule', 'Power Rule', 'Quotient Rule'],
		'Power Rule'
	),
	new Question('What is the derivative of 5x?', ['5', 'x', '0', '5x'], '5'),
	new Question('What is d/dx (3x²)?', ['3x', '6x', 'x²', '6'], '6x'),
	new Question(
		'What is the derivative of x³?',
		['2x', '3x²', 'x²', '3x'],
		'3x²'
	),
	new Question(
		'What does the derivative represent?',
		['Area', 'Slope', 'Limit', 'Distance'],
		'Slope'
	),
	new Question(
		'What is the derivative of f(x) = x² + 3?',
		['2x', '2x + 3', 'x²', '3'],
		'2x'
	),
	new Question('What is d/dx (7)?', ['7', '1', '0', 'Undefined'], '0'),
	new Question(
		'What is the derivative of x⁻¹?',
		['-x⁻²', 'x⁻²', '-1/x', '1/x²'],
		'-x⁻²'
	),
	new Question(
		'What is d/dx (√x)?',
		['1/(2√x)', '√x', '2√x', '1/√x'],
		'1/(2√x)'
	),
	new Question(
		'What is the slope of y = 4x?',
		['4', 'x', '0', 'Undefined'],
		'4'
	),
	new Question('What is d/dx (x + 5)?', ['1', 'x', '5', '0'], '1'),
	new Question(
		'What is the derivative of x⁰?',
		['0', '1', 'x', 'Undefined'],
		'0'
	),
	new Question('What is lim(x→0) sin(x)/x?', ['0', '1', 'Undefined', '∞'], '1'),
	new Question(
		'Which function is not differentiable at x = 0?',
		['x²', '|x|', 'x³', 'sin(x)'],
		'|x|'
	),
	new Question(
		'What does continuity require?',
		['Limit exists', 'Function defined', 'Limit equals value', 'All of these'],
		'All of these'
	),
	new Question('What is d/dx (2x + 1)?', ['2', '1', '2x', '0'], '2'),
	new Question('What is d/dx (x² + x)?', ['2x + 1', 'x²', '2x', '1'], '2x + 1'),

	// MEDIUM (26–65): rules & applications
	new Question(
		'What is the derivative of sin(x)?',
		['cos(x)', '-cos(x)', 'sin(x)', '-sin(x)'],
		'cos(x)'
	),
	new Question(
		'What is the derivative of cos(x)?',
		['sin(x)', '-sin(x)', 'cos(x)', '-cos(x)'],
		'-sin(x)'
	),
	new Question(
		'What is the derivative of eˣ?',
		['eˣ', 'xeˣ', 'ln(x)', '1/x'],
		'eˣ'
	),
	new Question(
		'What is the derivative of ln(x)?',
		['x', '1/x', 'ln(x)', 'eˣ'],
		'1/x'
	),
	new Question(
		'What rule is used for f(g(x))?',
		['Product Rule', 'Chain Rule', 'Power Rule', 'Quotient Rule'],
		'Chain Rule'
	),
	new Question(
		'Find d/dx (x² sin(x))',
		['2x sin(x)', 'x² cos(x)', '2x sin(x) + x² cos(x)', 'sin(x)'],
		'2x sin(x) + x² cos(x)'
	),
	new Question(
		'Which rule is used for (x²)(x³)?',
		['Chain', 'Product', 'Power', 'Quotient'],
		'Product'
	),
	new Question('What is d/dx (x² / x)?', ['x', '1', '2x', '0'], '1'),
	new Question(
		'What is the second derivative of x³?',
		['3x²', '6x', '6', '0'],
		'6x'
	),
	new Question(
		'What does the second derivative describe?',
		['Slope', 'Area', 'Concavity', 'Velocity'],
		'Concavity'
	),
	new Question(
		"If f''(x) > 0, the graph is?",
		['Concave down', 'Linear', 'Concave up', 'Constant'],
		'Concave up'
	),
	new Question(
		'What is a critical point?',
		[
			'Where f = 0',
			"Where f' = 0 or undefined",
			"Where f'' = 0",
			'Where f is max',
		],
		"Where f' = 0 or undefined"
	),
	new Question(
		'What does the Mean Value Theorem require?',
		[
			'Continuity & differentiability',
			'Only continuity',
			'Only derivative',
			'Limits only',
		],
		'Continuity & differentiability'
	),
	new Question(
		'What is an absolute maximum?',
		[
			'Largest local value',
			'Largest overall value',
			'Slope = 0',
			'Endpoint only',
		],
		'Largest overall value'
	),
	new Question(
		'Find d/dx (√(x² + 1))',
		['x/√(x²+1)', '1/√x', '2x', '√(x²+1)'],
		'x/√(x²+1)'
	),
	new Question(
		'What is related rates?',
		['Finding limits', 'Rates changing over time', 'Integration', 'Graphing'],
		'Rates changing over time'
	),
	new Question(
		'The derivative of which quantity gives velocity?',
		['Position', 'Acceleration', 'Distance', 'Integral'],
		'Position'
	),
	new Question(
		'What is d/dx (1/x)?',
		['-1/x²', '1/x²', '-x', 'ln(x)'],
		'-1/x²'
	),
	new Question(
		'What is d/dx (tan(x))?',
		['sec²(x)', 'sec(x)', 'cos(x)', '1'],
		'sec²(x)'
	),
	new Question(
		'What is the slope at a point?',
		['Average rate', 'Instantaneous rate', 'Area', 'Distance'],
		'Instantaneous rate'
	),
	new Question(
		'What does optimization find?',
		['Min/max values', 'Limits', 'Slopes', 'Integrals'],
		'Min/max values'
	),
	new Question(
		'Which test identifies increasing/decreasing?',
		[
			'First Derivative Test',
			'Second Derivative Test',
			'Limit Test',
			'Integral Test',
		],
		'First Derivative Test'
	),
	new Question(
		'What does the second derivative test determine?',
		['Extrema type', 'Continuity', 'Limits', 'Slope'],
		'Extrema type'
	),
	new Question(
		'What is the tangent line slope at x=a?',
		['f(a)', "f'(a)", "f''(a)", 'lim(x→a)'],
		"f'(a)"
	),
	new Question(
		'What is d/dx (e^(3x))?',
		['e^(3x)', '3e^(3x)', '3xe^(3x)', 'ln(3x)'],
		'3e^(3x)'
	),
	new Question('What is d/dx (ln(3x))?', ['1/x', '3/x', 'ln(x)', '3'], '1/x'),
	new Question(
		'What does linear approximation estimate?',
		['Area', 'Function values', 'Slopes', 'Integrals'],
		'Function values'
	),
	new Question(
		'What does implicit differentiation handle?',
		['Explicit y', 'Multiple variables', 'Inverse functions', 'Integrals'],
		'Multiple variables'
	),
	new Question(
		'Find dy/dx if x² + y² = 1',
		['-x/y', 'x/y', '-y/x', '1'],
		'-x/y'
	),
	new Question(
		'What is a related rate unit example?',
		['m', 'm/s', 'm²', 'kg'],
		'm/s'
	),
	new Question(
		'What does concave down mean?',
		["f'' > 0", "f'' < 0", "f' = 0", "f' > 0"],
		"f'' < 0"
	),
	new Question('What is d/dx (ln|x|)?', ['1/x', 'x', '|x|', 'ln(x)'], '1/x'),
	new Question(
		'What is d/dx (sec(x))?',
		['sec(x)tan(x)', 'tan(x)', 'sec²(x)', 'cos(x)'],
		'sec(x)tan(x)'
	),
	new Question(
		'Which indicates a local maximum?',
		["f' changes + to -", "f' changes - to +", "f'' > 0", "f' = 0 only"],
		"f' changes + to -"
	),

	// HARD (66–100): integrals & applications
	new Question('What is ∫ x dx?', ['x²', 'x²/2', '2x', 'ln(x)'], 'x²/2'),
	new Question(
		'What is ∫ 3x² dx?',
		['x³', 'x³ + C', '3x³ + C', '6x + C'],
		'x³ + C'
	),
	new Question(
		'What is the constant of integration?',
		['Slope', 'C', 'Limit', 'Area'],
		'C'
	),
	new Question('What is ∫ eˣ dx?', ['eˣ', 'xeˣ', 'ln(x)', '1/x'], 'eˣ'),
	new Question('What is ∫ 1/x dx?', ['ln|x|', '-1/x²', 'x', 'eˣ'], 'ln|x|'),
	new Question(
		'What is ∫ cos(x) dx?',
		['sin(x)', '-sin(x)', 'cos(x)', '-cos(x)'],
		'sin(x)'
	),
	new Question(
		'What is ∫ sin(x) dx?',
		['-cos(x)', 'cos(x)', 'tan(x)', 'sec(x)'],
		'-cos(x)'
	),
	new Question(
		'What does the definite integral represent?',
		['Slope', 'Rate', 'Area', 'Limit'],
		'Area'
	),
	new Question(
		'What theorem connects derivatives and integrals?',
		['Chain Rule', 'FTC', 'Product Rule', 'Limit Law'],
		'FTC'
	),
	new Question('What is ∫₀¹ x dx?', ['1/2', '1', '0', '2'], '1/2'),
	new Question('What is ∫ x² dx?', ['x³/3', '2x', 'x²', 'x³'], 'x³/3'),
	new Question(
		'What is average value of f(x) on [a,b]?',
		['(b-a)f(x)', '(1/(b-a)) ∫ₐᵇ f(x) dx', 'f(b)-f(a)', "f'(x)"],
		'(1/(b-a)) ∫ₐᵇ f(x) dx'
	),
	new Question(
		'What is u-substitution used for?',
		['Products', 'Chains', 'Quotients', 'Limits'],
		'Chains'
	),
	new Question('What is ∫ 2x dx?', ['x²', '2x²', 'x', 'ln(x)'], 'x²'),
	new Question(
		'What is the derivative of ∫ f(x) dx?',
		['f(x)', '0', '1', 'Undefined'],
		'f(x)'
	),
	new Question('What is ∫₁² 1 dx?', ['1', '2', '0', '-1'], '1'),
	new Question(
		'What is the integral of velocity?',
		['Acceleration', 'Position', 'Slope', 'Rate'],
		'Position'
	),
	new Question(
		'What does area between curves require?',
		['Addition', 'Subtraction', 'Multiplication', 'Division'],
		'Subtraction'
	),
	new Question('What is ∫₀^π sin(x) dx?', ['0', '1', '2', 'π'], '2'),
	new Question(
		'What does improper integral involve?',
		['Discontinuity', 'Negative area', 'Slope', 'Max'],
		'Discontinuity'
	),
	new Question('What is ∫ x⁻² dx?', ['-x⁻¹', 'x⁻¹', 'ln(x)', '2x'], '-x⁻¹'),
	new Question(
		'What is ∫ tan(x) dx?',
		['ln|sec(x)|', 'sec(x)', 'ln|cos(x)|', 'sin(x)'],
		'ln|sec(x)|'
	),
	new Question(
		'What is volume by disk method?',
		['πr²h', 'π∫r²dx', '2πr', 'πr'],
		'π∫r²dx'
	),
	new Question(
		'What is volume by washer method?',
		['π∫(R² - r²)dx', '2π∫r dx', 'π∫r² dx', '∫(R - r)dx'],
		'π∫(R² - r²)dx'
	),
	new Question(
		'What does accumulation mean?',
		['Slope', 'Total change', 'Rate', 'Limit'],
		'Total change'
	),
	new Question('What is ∫₀² 2x dx?', ['4', '2', '8', '0'], '4'),
	new Question(
		'What does a differential equation involve?',
		['Limits', 'Derivatives', 'Integrals only', 'Graphs'],
		'Derivatives'
	),
	new Question(
		'What is separable differential equation?',
		['Can separate variables', 'Linear only', 'Quadratic', 'Undefined'],
		'Can separate variables'
	),
	new Question(
		'What is the fundamental goal of calculus?',
		['Compute numbers', 'Study change', 'Draw graphs', 'Solve equations'],
		'Study change'
	),
	new Question(
		'What comes after Calculus I?',
		['Algebra', 'Precalculus', 'Calculus II', 'Statistics'],
		'Calculus II'
	),
];

const SuperQuizData = Object.freeze({
	Question,
	subjects: Object.freeze([
		Object.freeze({ id: 'coding', label: 'Coding', questions: codingQ }),
		Object.freeze({ id: 'math', label: 'Math', questions: mathQ }),
		Object.freeze({ id: 'trigonometry', label: 'Trigonometry', questions: trigQ }),
		Object.freeze({ id: 'algebra', label: 'Algebra', questions: algebraQ }),
		Object.freeze({ id: 'algebra2', label: 'Algebra 2', questions: algebra2Q }),
		Object.freeze({ id: 'preCalculus', label: 'PreCalculus', questions: preCalcQ }),
		Object.freeze({ id: 'calculus', label: 'Calculus', questions: calculusQ }),
	]),
	getSubject(subjectId) {
		return this.subjects.find((subject) => subject.id === subjectId) || null;
	},
	getQuestions(subjectId) {
		const subject = this.getSubject(subjectId);
		return subject ? subject.questions : [];
	},
});

if (typeof window !== 'undefined') {
	window.SuperQuizData = SuperQuizData;
}

