let allQuestions = document.querySelectorAll(".items h3");
allQuestions.forEach((questions, index) => {
  questions.addEventListener("click", () => {

    allQuestions.forEach((q, i) => {
      if (i != index) {
        if (q.lastElementChild) q.lastElementChild.innerHTML = "+";
        // q.nextElementSibling.classList.remove("showAns");
        if (q.nextElementSibling) q.nextElementSibling.classList.remove("showAns");
      }
    });

    if (questions.lastElementChild.innerHTML === "+")
    {
      questions.lastElementChild.innerHTML = "-";
    } 
    else{
      questions.lastElementChild.innerHTML = "+";
    }

    if (questions.nextElementSibling) questions.nextElementSibling.classList.toggle("showAns");
  });
});