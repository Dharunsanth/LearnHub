// Sample course information displayed on the home page.
const courses = [
    {id:1,name:"HTML Fundamentals",icon:"🌐",duration:"4 Weeks",description:"Learn HTML tags, elements and website structure."},
    {id:2,name:"CSS for Beginners",icon:"🎨",duration:"3 Weeks",description:"Learn styling, colours, layouts and responsive design."},
    {id:3,name:"JavaScript Basics",icon:"⚡",duration:"6 Weeks",description:"Learn JavaScript programming and website interactions."},
    {id:4,name:"Python Programming",icon:"🐍",duration:"8 Weeks",description:"Learn Python programming from the beginning."},
    {id:5,name:"Java Programming",icon:"☕",duration:"8 Weeks",description:"Learn Java fundamentals and object-oriented programming."},
    {id:6,name:"SQL Database",icon:"🗄️",duration:"5 Weeks",description:"Learn SQL queries and database management."}
];

// Display course cards.
function displayCourses(courseData) {
    const courseList = document.getElementById("courseList");
    const noResults = document.getElementById("noResults");

    if (!courseList || !noResults) return;

    courseList.innerHTML = "";

    if (courseData.length === 0) {
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";

    courseData.forEach(course => {
        courseList.innerHTML += `
            <article class="course-card">
                <div class="course-icon">${course.icon}</div>
                <div class="course-info">
                    <h3>${course.name}</h3>
                    <p>${course.description}</p>
                    <p><strong>Duration:</strong> ${course.duration}</p>
                    <button type="button" onclick="enrollCourse(${course.id})">Enroll Now</button>
                </div>
            </article>
        `;
    });
}

// Search by course name.
function searchCourses() {
    const searchInput = document.getElementById("searchInput");
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredCourses = courses.filter(course =>
        course.name.toLowerCase().includes(searchText) ||
        course.description.toLowerCase().includes(searchText)
    );

    displayCourses(filteredCourses);
}

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

if (searchBtn) searchBtn.addEventListener("click", searchCourses);
if (searchInput) searchInput.addEventListener("input", searchCourses);

// This is a placeholder until registration and login pages are added.
function enrollCourse(courseId) {
    const selectedCourse = courses.find(course => course.id === courseId);
    alert(`You selected ${selectedCourse.name}. Please register or log in to enroll.`);
    window.location.href = "register.html";
}

// Mobile navigation menu.
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// Load all courses when the page opens.
displayCourses(courses);
