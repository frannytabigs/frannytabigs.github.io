// EDITABLE DATA LISTS

// Relevant Experience list
const experienceList = [
  {
    title: "Memoria: Mandaue City Public Cemetery Management System",
    role: "Project Manager & Full-Stack Developer — Mandaue City College",
    date: "2026",
    bullets: [
      "Led a 5-member team in building a full-stack web-based management system using HTML, CSS, JavaScript, PHP, and MySQL to replace a scattered, spreadsheet-based workflow.",
      "Handled end-to-end development and documentation, coordinating and collaborating with the team via GitHub and Google Docs.",
      "Validated the platform through unit, integration, and User Acceptance Testing (UAT), earning well-graded oral defense results and concluding the project by submitting the manuscript and source code to the partner office via letter.",
    ],
  },
  {
    title: "PhilDev–Wells Fargo CORE Cebu Hackathon",
    role: "Team Head & Demo Day Pitcher — University of the Philippines Cebu",
    date: "June 2026",
    bullets: [
      "Represented Mandaue City College during the five-day hackathon, coordinating team tasks, timelines, and preparation under tight deadlines.",
      "Guided the team to earn a Top 12 finalist placement and delivered the final pitch during Demo Day in front of industry judges and stakeholders.",
    ],
  },
  {
    title: "Library Assistant (Senior High School Work Immersion)",
    role: "Records & Inventory Digitization Intern — Benedicto College",
    date: "2023",
    bullets: [
      "Managed library records and digitized 700+ books from scratch into Microsoft Excel to build an organized digital inventory.",
      "Streamlined tracking of book stocks and borrower records, noticeably reducing the librarian's workload during clearance signing.",
      "Awarded Best in Work Immersion upon graduation.",
    ],
  },
];

// Education list
const educationList = [
  {
    date: "2023 – Present (Expected 2027)",
    school: "Mandaue City College",
    degree: "Bachelor of Science in Information Technology (BSIT)",
    address: "Don Andres Soriano Ave., Centro, Mandaue City, Cebu",
  },
  {
    date: "Graduated 2023",
    school: "Benedicto College",
    degree: "Senior High School — TVL-ICT (Computer Programming)",
    address: "A.S. Fortuna St., Bakilid, Mandaue City, Cebu",
  },
];

// Projects Made list (leave image as "" or put an image path/URL)
const projectsList = [
  {
    title: "Memoria: Cemetery Management System",
    description:
      "Web-based management system built with PHP, MySQL, HTML, CSS, and JS, in a RESTish Architecture. Initially designed to replace scattered excel-based workflow, and offers more for the cemetery.",
    image: "",
    link: "https://github.com/frannytabigs/memoria",
  },
  {
    title: "Expense Notes",
    description:
      "Android App for jotting down your expenses. Designed to track my expenses.",
    image: "",
    link: "https://github.com/frannytabigs/expensenotes",
  },
  {
    title: "Countdown",
    description: "Simple Web to create countdowns!",
    image: "",
    link: "https://frannytabigs.github.io/countdown",
  },
  {
    title: "RAG Bot",
    description: "A chatbot for a cemetery made with hope and python",
    image: "",
    link: "https://github.com/frannytabigs/memoria-rag-or-more",
  },
  {
    title: "IRAS: Incident Reporting and Awareness System",
    description:
      "IRAS is a website where people can report crimes and accidents as they happen. It turns a location pin into a real address, sends OTP codes by text, and shows the data in charts to help keep people safe.",
    image: "",
    link: "https://github.com/frannytabigs/iras",
  },
];

// DISPLAY THE LISTS ON THE PAGE

// Show Relevant Experience items
function showExperience() {
  let html = "";

  for (let i = 0; i < experienceList.length; i++) {
    let item = experienceList[i];
    let bulletsHtml = "";

    for (let j = 0; j < item.bullets.length; j++) {
      bulletsHtml += "<li>" + item.bullets[j] + "</li>";
    }

    html += `
      <article class="timeline-item">
        <div class="item-header">
          <div>
            <h3>${item.title}</h3>
            <p class="item-role">${item.role}</p>
          </div>
          <span class="item-date">${item.date}</span>
        </div>
        <ul class="item-list">${bulletsHtml}</ul>
      </article>
    `;
  }

  document.getElementById("experience-list").innerHTML = html;
}

// Show Education cards
function showEducation() {
  let html = "";

  for (let i = 0; i < educationList.length; i++) {
    let edu = educationList[i];

    html += `
      <div class="edu-card">
        <span class="item-date">${edu.date}</span>
        <h3>${edu.school}</h3>
        <p class="edu-degree">${edu.degree}</p>
        <p class="edu-address">${edu.address}</p>
      </div>
    `;
  }

  document.getElementById("education-list").innerHTML = html;
}

// Replace a broken image with the project title and remove the duplicate title below
function fixBrokenImage(img, index) {
  let title = projectsList[index].title;
  let imgBox = img.parentElement;
  let card = imgBox.parentElement;

  imgBox.innerHTML = `<h3 class="card-fallback-title">${title}</h3>`;

  let bodyTitle = card.querySelector(".card-title");
  if (bodyTitle) {
    bodyTitle.remove();
  }
}

// Show Projects Made carousel cards
function showProjects() {
  let html = "";

  for (let i = 0; i < projectsList.length; i++) {
    let proj = projectsList[i];
    let topContent = "";
    let bodyTitle = "";

    // Show the image if provided, otherwise show the styled title on top
    if (proj.image && proj.image.trim() !== "") {
      topContent = `<img src="${proj.image}" alt="${proj.title}" onerror="fixBrokenImage(this, ${i})" />`;
      bodyTitle = `<h3 class="card-title">${proj.title}</h3>`;
    } else {
      topContent = `<h3 class="card-fallback-title">${proj.title}</h3>`;
    }

    html += `
      <a href="${proj.link}" target="_blank" rel="noopener" class="project-card">
        <div class="card-img-wrap">${topContent}</div>
        <div class="card-body">
          ${bodyTitle}
          <p>${proj.description}</p>
        </div>
      </a>
    `;
  }

  document.getElementById("carousel-track").innerHTML = html;
}

// 5-COLOR THEME SWITCHER

// Change the body class to match the chosen theme and save it
function changeTheme(themeName) {
  document.body.className = themeName;

  // Remove the active ring from all theme circles first
  let buttons = document.querySelectorAll(".theme-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  // Highlight the clicked theme circle
  let activeBtn = document.getElementById("btn-" + themeName);
  if (activeBtn) {
    activeBtn.classList.add("active");
  }

  // Remember the chosen theme even after refreshing
  localStorage.setItem("portfolio-theme", themeName);
}

// INTERACTIONS and ANIMATIONS

// Store the original hero name once so we can replay the drop animation
const nameEl = document.getElementById("falling-name");
const originalName = nameEl.textContent.trim();

// Split the name into words and falling letters
function runFallingLetters() {
  nameEl.innerHTML = "";
  let words = originalName.split(" ");
  let letterCount = 0;

  for (let i = 0; i < words.length; i++) {
    let wordSpan = document.createElement("span");
    wordSpan.className = "word";

    for (let j = 0; j < words[i].length; j++) {
      let letterSpan = document.createElement("span");
      letterSpan.className = "letter";
      letterSpan.textContent = words[i][j];
      // Delay each letter slightly so they fall one after another
      letterSpan.style.animationDelay = letterCount * 0.045 + "s";
      wordSpan.appendChild(letterSpan);
      letterCount++;
    }

    nameEl.appendChild(wordSpan);

    // Put a space back between words
    if (i < words.length - 1) {
      nameEl.appendChild(document.createTextNode(" "));
    }
  }
}

// Update the top reading progress bar
function updateProgressBar() {
  let scrollTop = window.scrollY;
  let totalHeight = document.documentElement.scrollHeight - window.innerHeight;

  if (totalHeight > 0) {
    let percent = (scrollTop / totalHeight) * 100;
    document.getElementById("progress-bar").style.width = percent + "%";
  }
}

// Fade sections in when they scroll into view
function revealSections() {
  let sections = document.querySelectorAll(".reveal");

  for (let i = 0; i < sections.length; i++) {
    let topPosition = sections[i].getBoundingClientRect().top;
    if (topPosition < window.innerHeight - 60) {
      sections[i].classList.add("show");
    }
  }
}

// Move the project carousel left (-1) or right (1)
function slideCards(direction) {
  let track = document.getElementById("carousel-track");
  let card = track.querySelector(".project-card");
  let step = card.offsetWidth + 20;

  // Loop back to the start if already at the last card
  if (
    direction === 1 &&
    track.scrollLeft + track.clientWidth >= track.scrollWidth - 5
  ) {
    track.scrollTo({ left: 0, behavior: "smooth" });
  }
  // Loop to the end if already at the first card
  else if (direction === -1 && track.scrollLeft <= 5) {
    track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
  }
  // Otherwise slide by one card width plus the 20px gap
  else {
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  }
}

// Run scroll functions whenever the user scrolls
window.onscroll = function () {
  updateProgressBar();
  revealSections();
};

// RUN EVERYTHING ON PAGE LOAD

showExperience();
showEducation();
showProjects();
changeTheme(localStorage.getItem("portfolio-theme") || "cream");
runFallingLetters();
revealSections();
