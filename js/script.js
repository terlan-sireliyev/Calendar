const monthYear = document.getElementById("month-year");
const daysContainer = document.getElementById("days");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

let start = null;
let end = null;

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function renderCalendar(month, year) {
  monthYear.textContent = `${months[month]} ${year}`;
  daysContainer.innerHTML = "";

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // const arr = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const arr = [];
  for (let i = 1; i <= daysInMonth; i++) {
    arr.push(i);
  }
  arr.forEach((num) => {
    const span = document.createElement("span");
    span.className = "daysAll";
    span.innerText = num;

    span.addEventListener("click", () => handleSpan(num, span));

    daysContainer.appendChild(span);
  });
}

function handleSpan(num, span) {
  if (start && end) {
    resetSpan();
  }
  if (!start) {
    start = num;
    span.classList.add("selected");
  } else if (!end) {
    end = num;
    span.classList.add("selected");
    betweenSpan();
  }
}

function betweenSpan() {
  const spans = document.querySelectorAll(".daysAll");

  const arr = Array.from(spans).map((el) => Number(el.innerText));
  const startIndex = arr.indexOf(start);
  const endIndex = arr.indexOf(end);

  const max = Math.max(startIndex, endIndex);
  const min = Math.min(startIndex, endIndex);

  spans.forEach((el, i) => {
    if (i > min && i < max) {
      el.classList.add("selected");
    }
  });
}

function resetSpan() {
  start = null;
  end = null;
  const spans = daysContainer.querySelectorAll(".daysAll");
  spans.forEach((el) => el.classList.remove("selected"));
}

prevBtn.addEventListener("click", () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  start = null;
  end = null;
  renderCalendar(currentMonth, currentYear);
});

nextBtn.addEventListener("click", () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  start = null;
  end = null;
  renderCalendar(currentMonth, currentYear);
});

renderCalendar(currentMonth, currentYear);
