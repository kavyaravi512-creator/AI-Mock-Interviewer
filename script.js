// Page Navigation

function nextPage(current, next) {
  document.getElementById("page" + current).classList.remove("active");
  document.getElementById("page" + next).classList.add("active");
}

function previousPage(current, previous) {
  document.getElementById("page" + current).classList.remove("active");
  document.getElementById("page" + previous).classList.add("active");
}

// Validate Candidate Details

function validateDetails() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let role = document.getElementById("role").value.trim();
  let experience = document.getElementById("experience").value;

  if (name === "" || email === "" || role === "" || experience === "") {
    alert("Please fill all candidate details.");
    return;
  }

  nextPage(2, 3);
}

// Resume Analysis

function analyzeResume() {
  let resume = document.getElementById("resume").files.length;

  let jd = document.getElementById("jd").value.trim();

  if (resume === 0) {
    alert("Please upload your resume.");
    return;
  }

  if (jd === "") {
    alert("Please enter Job Description.");
    return;
  }

  let candidateName = document.getElementById("name").value;

  document.getElementById("welcomeName").innerHTML =
    "Welcome " + candidateName + " 👋";

  document.getElementById("analysis").innerHTML = `
    <div class="score-card">
        Resume Match Score : 78%
    </div>

    <div class="score-card">
        Matching Skills :
        HTML, CSS, JavaScript
    </div>

    <div class="score-card">
        Missing Skills :
        React, Node.js
    </div>

    <div class="score-card">
        Suggestion :
        Learn React and build projects.
    </div>
    `;

  nextPage(3, 4);
}

// Interview Page

document.addEventListener("DOMContentLoaded", function () {
  let nameField = document.getElementById("name");

  if (nameField) {
    nameField.addEventListener("input", function () {
      document.getElementById("interviewTitle").innerHTML =
        "Good Luck " + this.value + " 🚀";

      document.getElementById("finalName").innerHTML =
        "Congratulations " + this.value + " 🎉";
    });
  }
});

// Timer

let timerStarted = false;

function startTimer() {
  if (timerStarted) return;

  timerStarted = true;

  let timeLeft = 60;

  let timer = setInterval(function () {
    document.getElementById("timer").innerHTML =
      "Time Left : " + timeLeft + " sec";

    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timer);

      document.getElementById("timer").innerHTML = "Time Over";
    }
  }, 1000);
}

// Auto Start Timer When Interview Opens

const observer = new MutationObserver(() => {
  let page5 = document.getElementById("page5");

  if (page5.classList.contains("active")) {
    startTimer();
  }
});

observer.observe(document.body, {
  subtree: true,
  attributes: true,
});
