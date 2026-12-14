const feedbackForm = document.getElementById("feedbackForm");
const feedbackMessage = document.getElementById("feedbackMessage");

if(feedbackForm){
    feedbackForm.addEventListener("submit" ,function (ex) {
        ex.preventDefault()

        feedbackMessage.textContent = `Thank you! Your feedback has been submitted successfully.`

        feedbackForm.reset()
    })
}
