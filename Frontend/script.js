/* =============================================================================
   HARSH CHANDAK - DATA ANALYST PORTFOLIO
   JavaScript Functionality
   ============================================================================= */

// =============================================================================
// AUTO-UPDATING EXPERIENCE DURATION
// Edit the START_DATE below to change when the experience duration calculation begins
// Format: YYYY-MM-DD (e.g., '2024-08-15' for August 15, 2024)
// =============================================================================

const EXPERIENCE_START_DATE = '2026-02-14'; // EDIT THIS DATE TO CHANGE YOUR START DATE

function calculateExperienceDuration() {
    const startDate = new Date(EXPERIENCE_START_DATE);
    const currentDate = new Date();

    let years = currentDate.getFullYear() - startDate.getFullYear();
    let months = currentDate.getMonth() - startDate.getMonth();

    // Adjust if current month is before start month
    if (months < 0) {
        years--;
        months += 12;
    }

    let durationText = '';

    if (years > 0) {
        durationText += `${years} year${years !== 1 ? 's' : ''}`;
    }

    if (months > 0) {
        if (years > 0) durationText += ' ';
        durationText += `${months} month${months !== 1 ? 's' : ''}`;
    }

    if (years === 0 && months === 0) {
        durationText = 'Just started';
    }

    return durationText;
}

// Update the experience duration on page load
window.addEventListener('DOMContentLoaded', function () {
    const durationElement = document.getElementById('experienceDuration');
    if (durationElement) {
        durationElement.textContent = calculateExperienceDuration();
    }
});


// =============================================================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// =============================================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return; // Skip if it's just "#"
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// =============================================================================
// NAVBAR BACKGROUND ON SCROLL
// =============================================================================

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(255, 215, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});

// =============================================================================
// MOBILE MENU TOGGLE
// =============================================================================

const burger = document.querySelector('.nav-burger');
const navMenu = document.querySelector('.nav-menu');

if (burger && navMenu) {
    // Toggle menu on burger click
    burger.addEventListener('click', function(e) {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        burger.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            burger.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnBurger = burger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnBurger && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            burger.classList.remove('active');
        }
    });
}

// =============================================================================
// CONTACT FORM HANDLER (UI ONLY - NO BACKEND)
// =============================================================================

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Show success message (since there's no backend)
        alert(`Thank you, ${name}! Your message has been received. I'll get back to you at ${email} soon.`);
        
        // Reset form
        contactForm.reset();
    });
}

// =============================================================================
// DOWNLOAD RESUME BUTTON HANDLER
// =============================================================================

const downloadResumeBtn = document.getElementById('downloadResume');
if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open('Harsh Chandak CV.pdf', '_blank');
        // To enable: Replace the alert with:
        // window.open('/path/to/your/resume.pdf', '_blank');
    });
}


//TO VIEW CERTIFICATES
//Claude
const viewclcertBtn = document.getElementById('viewclcert');
if (viewclcertBtn) {
    viewclcertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open('certificates/Claude certificate.jpeg', '_blank')
    });
}
//Build With Gemini
const viewbwgcertBtn = document.getElementById('viewbwgcert');
if (viewbwgcertBtn) {
    viewbwgcertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open('certificates/BuildWithGemini.jpeg', '_blank')
    });
}
//API Depoloyment Practitioner
const viewadcertBtn = document.getElementById('viewadcert');
if (viewadcertBtn) {
    viewadcertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open('certificates/APIDeployment.jpeg', '_blank')
    });
}
//ADCA
const viewadcacertBtn = document.getElementById('viewadcacert');
if (viewadcacertBtn) {
    viewadcacertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open('certificates/ADCA.pdf', '_blank');
        // To enable: Replace the alert with:
        // window.open('/path/to/your/resume.pdf', '_blank');
    });
}

//ethical hacking
const viewehcertBtn = document.getElementById('viewehcert');
if (viewehcertBtn) {
    viewehcertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open('certificates/ethical hacking.pdf', '_blank')
    });
}

//Devops
const viewdevcertBtn = document.getElementById('viewdevcert');
if (viewdevcertBtn) {
    viewdevcertBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open('certificates/devops.pdf', '_blank');
        // To enable: Replace the alert with:
        // window.open('/path/to/your/resume.pdf', '_blank');
    });
}
//DATA SCIENCE
// const viewdscertBtn = document.getElementById('viewdscert');
// if (viewdscertBtn) {
//     viewdscertBtn.addEventListener('click', function(e) {
//         e.preventDefault();
//         window.open('certificates/ds.pdf', '_blank');
//         // To enable: Replace the alert with:
//         // window.open('/path/to/your/resume.pdf', '_blank');
//     });
// }

const viewdscertBtn = document.getElementById('viewdscert');

if (viewdscertBtn) {
    viewdscertBtn.addEventListener('click', function(e) {
        e.preventDefault();

        const certPath = 'certificates/ds.pdf';

        fetch(certPath, { method: 'HEAD' })
            .then(response => {
                if (response.ok) {
                    window.open(certPath, '_blank');
                } else {
                    alert('Certificate not yet generated.');
                }
            })
            .catch(() => {
                alert('Certificate not yet generated.');
            });
    });
}


// =============================================================================
// INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
// =============================================================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll(
        '.skill-card, .project-card, .education-card, .cert-card, .stat-item, .experience-item'
    );
    
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// =============================================================================
// CONSOLE MESSAGE
// =============================================================================

console.log('%cHarsh Chandak - Data Analyst Portfolio', 'color: #FFD700; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, and vanilla JavaScript', 'color: #B0B0B0; font-size: 14px;');
console.log('%cLooking to hire? Let\'s talk!', 'color: #00D9FF; font-size: 16px;');

// =============================================================================
// AI CHATBOT FUNCTIONALITY WITH MARKDOWN RENDERING
// =============================================================================

// (function () {
//     const API_URL = "http://127.0.0.1:8000/chat";

//     const chatToggle = document.getElementById("chat-toggle");
//     const chatWindow = document.getElementById("chat-window");
//     const closeBtn = document.getElementById("close-btn");
//     const expandBtn = document.getElementById("expand-btn");
//     const expandIcon = document.getElementById("expand-icon");
//     const chatForm = document.getElementById("chat-form");
//     const userInput = document.getElementById("user-input");
//     const messagesDiv = document.getElementById("chat-messages");
//     const sendBtn = document.getElementById("send-btn");

//     if (!chatToggle || !chatWindow) return;

//     let conversationHistory = [];
//     let isExpanded = false;

//     // Toggle window visibility
//     chatToggle.addEventListener("click", () => {
//         const isHidden = chatWindow.classList.contains("hidden");
//         if (isHidden) {
//             chatWindow.classList.remove("hidden");
//             userInput.focus();
//         } else {
//             chatWindow.classList.add("hidden");
//         }
//     });

//     // Close window
//     closeBtn.addEventListener("click", () => {
//         chatWindow.classList.add("hidden");
//     });

//     // Expand / Shrink to center
//     expandBtn.addEventListener("click", () => {
//         isExpanded = !isExpanded;
//         chatWindow.classList.toggle("expanded", isExpanded);

//         if (isExpanded) {
//             expandIcon.className = "fa-solid fa-down-left-and-up-right-to-center";
//             expandBtn.setAttribute("title", "Shrink to corner");
//         } else {
//             expandIcon.className = "fa-solid fa-up-right-and-down-left-from-center";
//             expandBtn.setAttribute("title", "Expand");
//         }
//     });

//     // Escape key to close
//     document.addEventListener("keydown", (e) => {
//         if (e.key === "Escape" && !chatWindow.classList.contains("hidden")) {
//             chatWindow.classList.add("hidden");
//         }
//     });

//     // Form submission
//     chatForm.addEventListener("submit", (e) => {
//         e.preventDefault();
//         const msg = userInput.value.trim();
//         if (!msg) return;
//         handleSendMessage(msg);
//     });

//     function formatTime() {
//         const d = new Date();
//         return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
//     }

//     // Append message using marked.js to render Markdown properly
//     function appendMessage(role, text) {
//         const row = document.createElement("div");
//         row.className = `msg-row ${role === "user" ? "user-row" : "bot-row"}`;

//         const bubble = document.createElement("div");
//         bubble.className = `msg-bubble ${role === "user" ? "user-bubble" : "bot-bubble"}`;

//         const textDiv = document.createElement("div");
//         textDiv.className = "msg-text";

//         if (role === "user") {
//             textDiv.textContent = text;
//         } else {
//             // If marked.js is loaded, render formatted markdown
//             if (typeof marked !== "undefined" && marked.parse) {
//                 textDiv.innerHTML = marked.parse(text);
//             } else {
//                 // Fallback basic newline to <br>
//                 textDiv.innerHTML = text.replace(/\n/g, "<br>");
//             }
//         }

//         const timeSpan = document.createElement("span");
//         timeSpan.className = "msg-time";
//         timeSpan.textContent = formatTime();

//         bubble.appendChild(textDiv);
//         row.appendChild(bubble);
//         row.appendChild(timeSpan);
//         messagesDiv.appendChild(row);

//         messagesDiv.scrollTop = messagesDiv.scrollHeight;
//     }

//     function showTypingIndicator() {
//         const indicator = document.createElement("div");
//         indicator.id = "typing-indicator";
//         indicator.className = "msg-row bot-row";
//         indicator.innerHTML = `
//             <div class="msg-bubble bot-bubble">
//                 <div class="typing-dots">
//                     <span class="typing-dot"></span>
//                     <span class="typing-dot"></span>
//                     <span class="typing-dot"></span>
//                 </div>
//             </div>
//         `;
//         messagesDiv.appendChild(indicator);
//         messagesDiv.scrollTop = messagesDiv.scrollHeight;
//     }

//     function hideTypingIndicator() {
//         const el = document.getElementById("typing-indicator");
//         if (el) el.remove();
//     }

//     async function handleSendMessage(msg) {
//         userInput.value = "";
//         appendMessage("user", msg);
//         conversationHistory.push({ role: "user", content: msg });

//         showTypingIndicator();
//         sendBtn.disabled = true;

//         try {
//             const res = await fetch(API_URL, {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({
//                     message: msg,
//                     history: conversationHistory,
//                 }),
//             });

//             if (!res.ok) {
//                 throw new Error(`Server returned HTTP ${res.status}`);
//             }

//             const data = await res.json();
//             hideTypingIndicator();
//             appendMessage("assistant", data.reply);
//             conversationHistory.push({ role: "assistant", content: data.reply });
//         } catch (err) {
//             hideTypingIndicator();
//             console.error(err);
//             appendMessage(
//                 "assistant",
//                 "⚠️ Could not reach the backend. Please check that your FastAPI server is running at `http://127.0.0.1:8000`."
//             );
//         } finally {
//             sendBtn.disabled = false;
//             userInput.focus();
//         }
//     }
// })();

(function () {

    // =====================================
    // 1. API CONFIGURATION
    // =====================================

    // Local development:
    const API_URL = "https://htc-portfolio-six.vercel.app/";

    // After Render deployment, replace with:
    // const API_URL = "https://YOUR-BACKEND.onrender.com/chat";


    // =====================================
    // 2. GET HTML ELEMENTS
    // =====================================

    const chatToggle = document.getElementById("chat-toggle");
    const chatWindow = document.getElementById("chat-window");
    const closeBtn = document.getElementById("close-btn");
    const expandBtn = document.getElementById("expand-btn");
    const expandIcon = document.getElementById("expand-icon");
    const chatForm = document.getElementById("chat-form");
    const userInput = document.getElementById("user-input");
    const messagesDiv = document.getElementById("chat-messages");
    const sendBtn = document.getElementById("send-btn");

    if (!chatToggle || !chatWindow) return;

    let isExpanded = false;


    // =====================================
    // 3. TOGGLE CHAT WINDOW
    // =====================================

    chatToggle.addEventListener("click", () => {

        const isHidden = chatWindow.classList.contains("hidden");

        if (isHidden) {

            chatWindow.classList.remove("hidden");
            userInput.focus();

        } else {

            chatWindow.classList.add("hidden");

        }

    });


    // =====================================
    // 4. CLOSE CHAT WINDOW
    // =====================================

    closeBtn.addEventListener("click", () => {

        chatWindow.classList.add("hidden");

    });


    // =====================================
    // 5. EXPAND / SHRINK CHAT WINDOW
    // =====================================

    expandBtn.addEventListener("click", () => {

        isExpanded = !isExpanded;

        chatWindow.classList.toggle("expanded", isExpanded);

        if (isExpanded) {

            expandIcon.className =
                "fa-solid fa-down-left-and-up-right-to-center";

            expandBtn.setAttribute("title", "Shrink to corner");

        } else {

            expandIcon.className =
                "fa-solid fa-up-right-and-down-left-from-center";

            expandBtn.setAttribute("title", "Expand");

        }

    });


    // =====================================
    // 6. CLOSE USING ESCAPE KEY
    // =====================================

    document.addEventListener("keydown", (e) => {

        if (
            e.key === "Escape" &&
            !chatWindow.classList.contains("hidden")
        ) {

            chatWindow.classList.add("hidden");

        }

    });


    // =====================================
    // 7. HANDLE FORM SUBMISSION
    // =====================================

    chatForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const msg = userInput.value.trim();

        if (!msg) return;

        handleSendMessage(msg);

    });


    // =====================================
    // 8. GET CURRENT TIME
    // =====================================

    function formatTime() {

        const d = new Date();

        return d.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

    }


    // =====================================
    // 9. DISPLAY CHAT MESSAGES
    // =====================================

    function appendMessage(role, text) {

        const row = document.createElement("div");

        row.className =
            `msg-row ${role === "user" ? "user-row" : "bot-row"}`;


        const bubble = document.createElement("div");

        bubble.className =
            `msg-bubble ${role === "user" ? "user-bubble" : "bot-bubble"}`;


        const textDiv = document.createElement("div");

        textDiv.className = "msg-text";


        if (role === "user") {

            textDiv.textContent = text;

        } else {

            if (typeof marked !== "undefined" && marked.parse) {

                textDiv.innerHTML = marked.parse(text);

            } else {

                textDiv.textContent = text;

            }

        }


        const timeSpan = document.createElement("span");

        timeSpan.className = "msg-time";

        timeSpan.textContent = formatTime();


        bubble.appendChild(textDiv);

        row.appendChild(bubble);

        row.appendChild(timeSpan);

        messagesDiv.appendChild(row);


        messagesDiv.scrollTop = messagesDiv.scrollHeight;

    }


    // =====================================
    // 10. SHOW TYPING INDICATOR
    // =====================================

    function showTypingIndicator() {

        const indicator = document.createElement("div");

        indicator.id = "typing-indicator";

        indicator.className = "msg-row bot-row";

        indicator.innerHTML = `
            <div class="msg-bubble bot-bubble">
                <div class="typing-dots">
                    <span class="typing-dot"></span>
                    <span class="typing-dot"></span>
                    <span class="typing-dot"></span>
                </div>
            </div>
        `;

        messagesDiv.appendChild(indicator);

        messagesDiv.scrollTop = messagesDiv.scrollHeight;

    }


    // =====================================
    // 11. REMOVE TYPING INDICATOR
    // =====================================

    function hideTypingIndicator() {

        const el = document.getElementById("typing-indicator");

        if (el) el.remove();

    }


    // =====================================
    // 12. SEND MESSAGE TO FASTAPI
    // =====================================

    async function handleSendMessage(msg) {

        userInput.value = "";

        appendMessage("user", msg);

        showTypingIndicator();

        sendBtn.disabled = true;


        try {

            // Send request to FastAPI
            const res = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                // IMPORTANT:
                // FastAPI expects "question", not "message"
                body: JSON.stringify({
                    question: msg
                })

            });


            // Check HTTP response
            if (!res.ok) {

                const errorData = await res.json();

                throw new Error(
                    errorData.detail || `HTTP Error: ${res.status}`
                );

            }


            // Convert JSON response into JavaScript object
            const data = await res.json();


            // Remove typing animation
            hideTypingIndicator();


            // IMPORTANT:
            // FastAPI returns "answer", not "reply"
            appendMessage("assistant", data.answer);


        } catch (err) {

            hideTypingIndicator();

            console.error("Chatbot Error:", err);

            appendMessage(
                "assistant",
                "⚠️ Sorry, I couldn't connect to my AI backend. Please try again later."
            );

        } finally {

            sendBtn.disabled = false;

            userInput.focus();

        }

    }

})();

