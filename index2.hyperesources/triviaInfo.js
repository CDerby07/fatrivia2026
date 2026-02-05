function getInfo() {
	window.numberOfQuestions = 	10;
	window.currentSlide = 		0;
	window.currentScore = 		0;
	window.title = 				"First Avenue Trivia";
	window.questions = [		"Q: First Avenue building was originally made for what?", 
								"Q: What is the name of the infamous ghost that haunts First Avenue?",
								"Q: Who was the most well known stage manager at First Avenue?", 
								"Q: Who owns First Avenue?", 
								"Q: What movie was filmed at First Avenue in 1984?",
								"Q: Who has bartended the longest at First Avenue?",
								"Q: Which local DJ has also been an employee of First Avenue since 1994?",
								"Q: Which infamous promoter rep has a star on the First Avenue building?",
								"Q: How many venues does First Avenue operate?",
								"Q: What Restaurant does First Avenue own?" ];
	window.correctAnswer = [ 	"D", "C", "A", "B", "E", "D", "C", "A","B", "E" ]; 
	window.answerA = [ 			"<span style='font-size: 20px;''>Disco Club</span>", 
								"<span style='font-size: 20px;''>Casper</span>", 
								"<span style='font-size: 20px;''>Conrad Sverkerson</span>", 
								"<span style='font-size: 20px;''>The Flintstones</span>", 
								"<span style='font-size: 20px;''>Saving Private Ryan</span>",
								"<span style='font-size: 20px;''>Prince</span>",
								"<span style='font-size: 20px;''>DJ Shannon Blowtorch</span>",
								"<span style='font-size: 20px;''>Steve McClellan</span>",
								"<span style='font-size: 20px;''>2</span>",
								"<span style='font-size: 20px;''>Axels</span>"];
	window.answerB = [ 			"<span style='font-size: 20px;''>Taco Restaurant</span>", 
								"<span style='font-size: 20px;''>Monty</span>", 
								"<span style='font-size: 20px;''>Nate Kranz</span>", 
								"<span style='font-size: 20px;''>The Franks</span>",
								"<span style='font-size: 20px;''>Fifth Element</span>",
								"<span style='font-size: 20px;''>Oscar Arrendondo</span>",
								"<span style='font-size: 20px;''>DJ Keezy</span>",
								"<span style='font-size: 20px;''>R.T. Ryback</span>",
								"<span style='font-size: 20px;''>6</span>",
								"<span style='font-size: 20px;''>The Hard Rock Cafe</span>"];
	window.answerC = [ 			"<span style='font-size: 20px;''>UnBank</span>",
								"<span style='font-size: 20px;''>Flippy</span>",
								"<span style='font-size: 20px;''>Damon Barna</span>", 
								"<span style='font-size: 20px;''>The Heelers</span>", 
								"<span style='font-size: 20px;''>Rollerball</span>",
								"<span style='font-size: 20px;''>Nathan Anderson</span>",
								"<span style='font-size: 20px;''>DJ Smitty</span>",
								"<span style='font-size: 20px;''>Darren Pearson</span>",
								"<span style='font-size: 20px;''>5</span>",
								"<span style='font-size: 20px;''>Uncle Sams</span>"];
	window.answerD = [ 			"<span style='font-size: 20px;''>Greyhound Bus Station</span>",  
								"<span style='font-size: 20px;''>Chester</span>",
								"<span style='font-size: 20px;''>Rob Wink</span>", 
								"<span style='font-size: 20px;''>The Derbys</span>",
								"<span style='font-size: 20px;''>My Neighbor Totoro</span>",
								"<span style='font-size: 20px;''>Pete Rasmussen</span>",
								"<span style='font-size: 20px;''>DJ Sophia Eris</span>",
								"<span style='font-size: 20px;''>Ani DiFranco</span>",
								"<span style='font-size: 20px;''>4</span>",
								"<span style='font-size: 20px;''>Wrecktangle Pizza</span>" ];
	window.answerE = [ 			"<span style='font-size: 20px;''>Post Office</span>", 
								"<span style='font-size: 20px;''>Poppy</span>", 
								"<span style='font-size: 20px;''>Ron Anderson</span>", 
								"<span style='font-size: 20px;''>The Fingerhuts</span>", 
								"<span style='font-size: 20px;''>Purple Rain</span>",
								"<span style='font-size: 20px;''>Carolyn Hansen</span>",
								"<span style='font-size: 20px;''>DJ Sweetberry</span>",
								"<span style='font-size: 20px;''>Dave Wink</span>",
								"<span style='font-size: 20px;''>3</span>",
								"<span style='font-size: 20px;''>The Depot Tavern</span>" ];
	window.response = [ 		"A: It was originally the Northland Greyhound Terminal that opened in 1937 and relocated in 1968", 
								"<span style='font-size: 18px;''>A: The most famous ghost story of First Avenue is of a woman waiting at the bus depot for her husband to come back from the second world war. She had learned that he died in combat and distraught with the news, went to the women's restroom and hung herself.</span> ", 
								"A: Conrad Sverkerson, mostly known by his first name, had worked at First Avenue since 1988 and held the title of stage manager since 1990 ", 
								"A: The Franks (Byron) bought First Avenue in the early 2000s", 
								"A: Purple Rain was theatrically released in the United States on July 27, 1984, by Warner Bros. Pictures.",
								"A: Pete Rasmussen, known for his bar tending attire, since 1982",
								"A: John Smith known as DJ Smitty is well known for DJing inhouse at First Avenue",
								"A: Steve McClellan is well known for booking many different genres of music and bands to play at First Avenue and the 7th Street Entry",
								"A: First avenue, 7th Street Entry, Palace Theater, The Fitzgerald, The Fine Line, The Turf Club",
								"A: The Depot Tavern opened in 2010, known for its Diamond Dogs"];
							
}
						