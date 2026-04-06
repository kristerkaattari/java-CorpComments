// -- GLOBAL --
const MAX_CHARS = 150;

const textareaEl = document.querySelector(".form__textarea");
const counterEl = document.querySelector(".counter");
const formEl = document.querySelector(".form");
const feedbacklListEl = document.querySelector(".feedbacks");
const submitBtnEl = document.querySelector(".submit-btn");
const spinnerEl = document.querySelector(".spinner");

// -- COUNTER COMPONENT --
const inputHandler = () => {
  //determine maximum number of characters
  const maxNrChars = MAX_CHARS;

  //determine the number of characters the user has currently typed
  const nrCharTyped = textareaEl.value.length;

  //calculate number of characters left
  const charsLeft = maxNrChars - nrCharTyped;

  //show number of characters left
  counterEl.textContent = charsLeft;
};

textareaEl.addEventListener("input", inputHandler);
// -- COUNTER COMPONENT END --

// -- FORM COMPONENT --
const submitHandler = (event) => {
  //prevent the default browser action (refresh) when submitted
  event.preventDefault();

  //get text from textarea
  const text = textareaEl.value;

  //validate text (for example is # present)
  if (text.includes("#") && text.length >= 5) {
    //show valid indicator
    formEl.classList.add("form--valid");
    //remove valid indicator after 2000ms
    setTimeout(() => {
      formEl.classList.remove("form--valid");
    }, 2000);
  } else {
    //show invalid indicator
    formEl.classList.add("form--invalid");
    //remove invalid indicator after 2000ms
    setTimeout(() => {
      formEl.classList.remove("form--invalid");
    }, 2000);
    //focus the textarea again
    textareaEl.focus();

    //stop this function if there is no hashtag (why?)
    return;
  }

  //we have text, now extract other info from the text
  const hastag = text.split(" ").find((word) => word.includes("#"));
  const company = hastag.substring(1);
  const badgeLetter = company.substring(0, 1).toUpperCase();
  const upvoteCount = 0;
  const daysAgo = 0;

  //new feedback in HTML
  const feedbackItemHtml = `
    <li class="feedback">
      <button class="upvote">
          <i class="fa-solid fa-caret-up upvote__icon"></i>
          <span class="upvote__count">${upvoteCount}</span>
      </button>
      <section class="feedback__badge">
          <p class="feedback__letter">${badgeLetter}</p>
      </section>
      <div class="feedback__content">
          <p class="feedback__company">${company}</p>
          <p class="feedback__text">${text}</p>
      </div>
      <p class="feedback__date">${daysAgo === 0 ? "NEW" : `${daysAgo}d`}</p>
    </li>
  `;

  //insert new feedback item in list
  feedbacklListEl.insertAdjacentHTML("beforeend", feedbackItemHtml);

  //clear textarea
  textareaEl.value = "";

  //blur submit button
  submitBtnEl.blur();

  //reset counter
  counterEl.textContent = MAX_CHARS;
};

formEl.addEventListener("submit", submitHandler);

// -- FEEDBACK LIST COMPONENT --
fetch("https://bytegrad.com/course-assets/js/1/api/feedbacks")
  .then((response) => response.json())
  .then((data) => {
    //remove spinner
    spinnerEl.remove();

    //iterate over each element in feedbacks array and render it in list
    data.feedbacks.forEach((feedbackItem) => {
      //new feedback in HTML
      const feedbackItemHtml = `
      <li class="feedback">
        <button class="upvote">
            <i class="fa-solid fa-caret-up upvote__icon"></i>
            <span class="upvote__count">${feedbackItem.upvoteCount}</span>
        </button>
        <section class="feedback__badge">
            <p class="feedback__letter">${feedbackItem.badgeLetter}</p>
        </section>
        <div class="feedback__content">
            <p class="feedback__company">${feedbackItem.company}</p>
            <p class="feedback__text">${feedbackItem.text}</p>
        </div>
        <p class="feedback__date">${feedbackItem.daysAgo === 0 ? "NEW" : `${feedbackItem.daysAgo}d`}</p>
      </li>
    `;

      //insert new feedback item in list
      feedbacklListEl.insertAdjacentHTML("beforeend", feedbackItemHtml);
    });
  })
  .catch((error) => {
    feedbacklListEl.textContent = `Failed to fetch fedback items. Error message: ${error.message}`;
  });
