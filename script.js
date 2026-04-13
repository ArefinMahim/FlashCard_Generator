let flashcards= [];

const questionInput= document.getElementById('questionInput');
const answerInput= document.getElementById('answerInput');
const addButton= document.getElementById('addCardBtn');
const flashcardGrid= document.getElementById('flashcardGrid');


function displayFlashcards()
{
    flashcardGrid.innerHTML='';

    for(let i=0; i<flashcards.length; i++)
    {
        const card= flashcards[i];

        const cardDiv= document.createElement('div');
        cardDiv.className='flashcard';

        cardDiv.innerHTML= `
        <div class="question">❓ ${card.question}</div>
        <div class="answer"> ${card.answer}</div> `;

        cardDiv.onclick= function()
        {
            cardDiv.classList.toggle('showing-answer');
        };

        flashcardGrid.appendChild(cardDiv);
    }
}

function addNewCard()
{
    const question= questionInput.value;
    const answer= answerInput.value;

    if(question==='' || answer=== '')
    {
        alert('Please enter both a question and an answer');
        return;
    }

    const newCard={
        question: question,
        answer: answer
    };

    flashcards.push(newCard);

    questionInput.value= '';
    answerInput.value= '';

    displayFlashcards();

    console.log('Added card. Total: ', flashcards.length);

}

flashcards.push(
    { question: 'What does HTML stand for?', answer: 'Hypertext Markup Language' },
    { question: 'What does CSS stand for?', answer: 'Cascading Style Sheets' },
    { question: 'What does JS stand for?', answer: 'JavaScript' }
);

addButton.onclick= addNewCard;

displayFlashcards();