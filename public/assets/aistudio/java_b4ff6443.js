// =============================================
// CAMPUSCONNECT - COMPLETE JAVASCRIPT
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // INITIALIZE ICONS
    // =========================================

    if (window.lucide) {
        lucide.createIcons();
    }


    // =========================================
    // TOAST NOTIFICATION
    // =========================================

    const toast = document.getElementById("toast");

    let toastTimer;

    function showToast(message) {

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2600);

    }


    // =========================================
    // CLUB MEMBERS DATABASE (DEMO DATA)
    // =========================================

    const clubMembers = {

        "SIC": [
            {
                name: "Aarav Kumar",
                branch: "Computer Science",
                domain: "Artificial Intelligence"
            },
            {
                name: "Riya Sharma",
                branch: "Electronics",
                domain: "Robotics"
            },
            {
                name: "Aditya Singh",
                branch: "Mechanical",
                domain: "Innovation"
            }
        ],

        "Code Hack": [
            {
                name: "Rahul Verma",
                branch: "Computer Science",
                domain: "Competitive Programming"
            },
            {
                name: "Priya Gupta",
                branch: "Information Technology",
                domain: "Web Development"
            },
            {
                name: "Karan Raj",
                branch: "Computer Science",
                domain: "App Development"
            }
        ],

        "TAP Cell": [
            {
                name: "Ankit Kumar",
                branch: "Computer Science",
                domain: "Technology"
            },
            {
                name: "Sneha Singh",
                branch: "Electronics",
                domain: "Innovation"
            },
            {
                name: "Vishal Kumar",
                branch: "Mechanical",
                domain: "Career Development"
            }
        ],

        "Sports club": [
            {
                name: "Rohit Kumar",
                branch: "Mechanical",
                domain: "Cricket"
            },
            {
                name: "Neha Kumari",
                branch: "Electronics",
                domain: "Badminton"
            },
            {
                name: "Aman Singh",
                branch: "Civil Engineering",
                domain: "Football"
            }
        ],

        "ECO Club": [
            {
                name: "Aman Gupta",
                branch: "Civil Engineering",
                domain: "Environment"
            },
            {
                name: "Pooja Kumari",
                branch: "Computer Science",
                domain: "Sustainability"
            },
            {
                name: "Ravi Kumar",
                branch: "Electrical",
                domain: "Green Energy"
            }
        ],

        "Literary Club": [
            {
                name: "Vivek Singh",
                branch: "Computer Science",
                domain: "Creative Writing"
            },
            {
                name: "Anjali Sharma",
                branch: "Mechanical",
                domain: "Poetry"
            },
            {
                name: "Rahul Raj",
                branch: "Civil Engineering",
                domain: "Public Speaking"
            }
        ],

        "Udaan Bharat": [
            {
                name: "Sahil Kumar",
                branch: "Electrical",
                domain: "Social Service"
            },
            {
                name: "Kavya Singh",
                branch: "Computer Science",
                domain: "Community Development"
            },
            {
                name: "Deepak Kumar",
                branch: "Mechanical",
                domain: "Leadership"
            }
        ],

        "Rangshrijan": [
            {
                name: "Nisha Verma",
                branch: "Electronics",
                domain: "Dance"
            },
            {
                name: "Aman Raj",
                branch: "Civil Engineering",
                domain: "Music"
            },
            {
                name: "Simran Kumari",
                branch: "Computer Science",
                domain: "Drama"
            }
        ],

        "E-Cell": [
            {
                name: "Ananya Singh",
                branch: "Management",
                domain: "Entrepreneurship"
            },
            {
                name: "Vikash Kumar",
                branch: "Computer Science",
                domain: "Startup Innovation"
            },
            {
                name: "Rohan Gupta",
                branch: "Mechanical",
                domain: "Business Development"
            }
        ],

        "AACS": [
            {
                name: "Rohan Kumar",
                branch: "Mechanical",
                domain: "Art and Culture"
            },
            {
                name: "Priya Singh",
                branch: "Electronics",
                domain: "Photography"
            },
            {
                name: "Sakshi Verma",
                branch: "Computer Science",
                domain: "Performing Arts"
            }
        ]

    };


    // =========================================
    // CLUB MEMBERS MODAL ELEMENTS
    // =========================================

    const clubModal = document.getElementById("clubModal");

    const modalClubName = document.getElementById("modalClubName");

    const membersList = document.getElementById("membersList");

    const memberCount = document.getElementById("memberCount");

    const closeModalButton = document.getElementById("closeModal");


    // =========================================
    // OPEN CLUB MEMBERS MODAL
    // =========================================

    function openClubModal(clubName) {

        const members = clubMembers[clubName] || [];

        modalClubName.textContent = clubName;

        memberCount.textContent = members.length;

        membersList.innerHTML = "";


        // If no members exist

        if (members.length === 0) {

            const emptyMessage = document.createElement("div");

            emptyMessage.className = "no-members";

            emptyMessage.textContent = "No member information available.";

            membersList.appendChild(emptyMessage);

        }


        // Display each member

        members.forEach(member => {

            // Generate initials

            const initials = member.name
                .split(" ")
                .map(word => word.charAt(0))
                .slice(0, 2)
                .join("")
                .toUpperCase();


            // Create member card

            const card = document.createElement("div");

            card.className = "member-card";


            // Avatar

            const avatar = document.createElement("div");

            avatar.className = "member-avatar";

            avatar.textContent = initials;


            // Member information

            const details = document.createElement("div");

            details.className = "member-details";


            const name = document.createElement("h4");

            name.textContent = member.name;


            const branch = document.createElement("p");

            branch.textContent = "Branch: " + member.branch;


            details.append(name, branch);


            // Interest domain

            const domain = document.createElement("span");

            domain.className = "member-domain";

            domain.textContent = member.domain;


            // Append everything

            card.append(avatar, details, domain);

            membersList.appendChild(card);

        });


        // Show modal

        clubModal.classList.add("active");

        document.body.style.overflow = "hidden";

        closeModalButton.focus();

    }


    // =========================================
    // CONNECT ALL MORE INFO BUTTONS
    // =========================================

    document.querySelectorAll(".more-info").forEach(button => {

        button.addEventListener("click", () => {

            const clubName = button.dataset.club;

            openClubModal(clubName);

        });

    });


    // =========================================
    // CLOSE CLUB MODAL
    // =========================================

    function closeClubModal() {

        clubModal.classList.remove("active");

        document.body.style.overflow = "";

    }


    closeModalButton.addEventListener("click", closeClubModal);


    // Close by clicking outside

    clubModal.addEventListener("click", event => {

        if (event.target === clubModal) {

            closeClubModal();

        }

    });


    // Close with Escape key

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            clubModal.classList.contains("active")
        ) {

            closeClubModal();

        }

    });


    // =========================================
    // SIDEBAR NAVIGATION
    // =========================================

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

            const page = link.dataset.page;

            if (page && page !== "Dashboard") {

                showToast(page + " section selected.");

            }

            document.getElementById("sidebar").classList.remove("open");

        });

    });


    // =========================================
    // MOBILE SIDEBAR
    // =========================================

    document.getElementById("menuButton").addEventListener("click", () => {

        document.getElementById("sidebar").classList.toggle("open");

    });


    // =========================================
    // SEARCH FUNCTIONALITY
    // =========================================

    const searchInput = document.getElementById("globalSearch");

    searchInput.addEventListener("input", () => {

        const term = searchInput.value.trim().toLowerCase();

        document.querySelectorAll(
            ".club-card, .event-card, .news-card, .application-card"
        ).forEach(card => {

            card.hidden =
                term.length > 0 &&
                !card.textContent.toLowerCase().includes(term);

        });

    });


    // =========================================
    // KEYBOARD SEARCH SHORTCUT
    // =========================================

    document.addEventListener("keydown", event => {

        if (
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k"
        ) {

            event.preventDefault();

            searchInput.focus();

        }

    });


    // =========================================
    // EVENT INFORMATION
    // =========================================

    document.querySelectorAll(".event-info").forEach(button => {

        button.addEventListener("click", () => {

            showToast(
                button.dataset.event + " event details selected."
            );

        });

    });


    // =========================================
    // ADD EVENT TO CALENDAR
    // =========================================

    document.querySelectorAll(".add-calendar").forEach(button => {

        button.addEventListener("click", () => {

            button.textContent = "Added ✓";

            button.disabled = true;

            button.classList.add("added");

            showToast("Event added to your demo calendar.");

        });

    });


    // =========================================
    // LIKE ANNOUNCEMENTS
    // =========================================

    document.querySelectorAll(".like-button").forEach(button => {

        button.addEventListener("click", () => {

            button.classList.toggle("liked");

            showToast(
                button.classList.contains("liked")
                    ? "Announcement liked."
                    : "Like removed."
            );

        });

    });


    // =========================================
    // APPLICATION BUTTONS
    // =========================================

    document.querySelectorAll(".continue-application").forEach(button => {

        button.addEventListener("click", () => {

            showToast("Your application form is ready to continue.");

        });

    });


    // =========================================
    // PROFILE AND UTILITY BUTTONS
    // =========================================

    document.getElementById("profileButton").addEventListener("click", () => {

        showToast("Student profile selected.");

    });


    document.getElementById("editProfileButton").addEventListener("click", () => {

        showToast("Profile editing selected.");

    });


    document.getElementById("notificationButton").addEventListener("click", () => {

        showToast("You're all caught up! No new notifications.");

    });


    document.getElementById("helpButton").addEventListener("click", () => {

        showToast("Support centre selected.");

    });


    document.getElementById("assistantButton").addEventListener("click", () => {

        showToast("Campus AI Assistant will be connected in the next phase.");

    });


    document.getElementById("exploreButton").addEventListener("click", () => {

        document.getElementById("my-clubs").scrollIntoView({
            behavior: "smooth"
        });

        showToast("Explore your campus communities.");

    });


    // =========================================
    // INTEREST SELECTION
    // =========================================

    document.querySelectorAll(".interest-tag").forEach(tag => {

        tag.addEventListener("click", () => {

            tag.classList.toggle("selected");

            showToast(
                tag.textContent +
                (tag.classList.contains("selected")
                    ? " added to your interests."
                    : " removed from your interests.")
            );

        });

    });


    document.getElementById("editInterestsButton").addEventListener("click", () => {

        showToast("Select or deselect your interests below.");

    });


    // =========================================
    // DYNAMIC CALENDAR
    // =========================================

    const calendarGrid = document.getElementById("calendarGrid");

    const monthLabel = document.querySelector(".widget-heading h3");

    const today = new Date();

    let displayedMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
    );


    // Demo event dates

    const eventDates = {

        "2026-12-16": "event",
        "2026-12-18": "event",
        "2026-12-21": "deadline"

    };


    function renderCalendar() {

        const year = displayedMonth.getFullYear();

        const month = displayedMonth.getMonth();


        monthLabel.textContent = displayedMonth.toLocaleDateString(
            "en-US",
            {
                month: "long",
                year: "numeric"
            }
        );


        calendarGrid.innerHTML = "";


        // Weekdays

        const weekdays = [
            "Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"
        ];


        weekdays.forEach(day => {

            const element = document.createElement("span");

            element.className = "calendar-day-name";

            element.textContent = day;

            calendarGrid.appendChild(element);

        });


        // First day of month

        const firstDay = new Date(year, month, 1).getDay();


        // Total days

        const daysInMonth = new Date(year, month + 1, 0).getDate();


        // Empty spaces

        for (let i = 0; i < firstDay; i++) {

            const blank = document.createElement("span");

            calendarGrid.appendChild(blank);

        }


        // Create calendar dates

        for (let day = 1; day <= daysInMonth; day++) {

            const date = new Date(year, month, day);

            const key =
                `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;


            const button = document.createElement("button");

            button.className = "calendar-date";

            button.textContent = day;


            // Highlight today's date

            if (
                year === today.getFullYear() &&
                month === today.getMonth() &&
                day === today.getDate()
            ) {

                button.classList.add("today");

            }


            // Highlight events

            if (eventDates[key]) {

                button.classList.add("has-event");

            }


            button.setAttribute("aria-label", date.toDateString());


            // Date click

            button.addEventListener("click", () => {

                showToast(
                    date.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                    }) + " selected."
                );

            });


            calendarGrid.appendChild(button);

        }

    }


    // Previous month

    document.getElementById("prevMonth").addEventListener("click", () => {

        displayedMonth = new Date(
            displayedMonth.getFullYear(),
            displayedMonth.getMonth() - 1,
            1
        );

        renderCalendar();

    });


    // Next month

    document.getElementById("nextMonth").addEventListener("click", () => {

        displayedMonth = new Date(
            displayedMonth.getFullYear(),
            displayedMonth.getMonth() + 1,
            1
        );

        renderCalendar();

    });


    // Initial calendar

    renderCalendar();


    // =========================================
    // INITIALIZE ICONS AGAIN
    // =========================================

    if (window.lucide) {
        lucide.createIcons();
    }

});