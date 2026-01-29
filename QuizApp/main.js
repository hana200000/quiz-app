let questions = document.getElementById("questions");
let answersDiv =document.getElementById("answers");
let nextbtn =document.getElementById("nxtbtn");
let scoreDisplay =document.getElementById("score");

let Question=[];
let currentIndex=0;
let score=0;

fetch("https://opentdb.com/api.php?amount=5&type=multiple")

.then(function(response){

    return response.json();
})

.then(function(data){
    Question= data.results;
    display();
    //console.log(data.results)
});

function checkAnswer(answerSelected, correctAnswer){
    if (answerSelected===correctAnswer){
        score++;
    }

}

function display(){
    answersDiv.innerHTML="";
    
    const q=Question[currentIndex];
    questions.innerHTML=q.question;

    let allAnswers=q.incorrect_answers.slice();
    allAnswers.push(q.correct_answer);
    allAnswers.sort();

    allAnswers.forEach(function(answer){
        const btn= document.createElement("button");
        btn.textContent=answer;
        btn.addEventListener("click", function(){
        checkAnswer(answer, q.correct_answer) ;
        Array.from(answersDiv.children).forEach(b => b.classList.remove("selected"));

        
            btn.classList.add("selected");
        });
         answersDiv.appendChild(btn);
    })
}
 nextbtn.addEventListener("click", function(){
    currentIndex++;

    if (currentIndex<Question.length){
        display();
    }
    else{
        questions.innerHTML= "Quiz Finished";
        answersDiv.innerHTML = "";
        nextbtn.style.display="none"
        scoreDisplay.innerHTML = `Score: ${score} / ${Question.length}`;
    }
 })
