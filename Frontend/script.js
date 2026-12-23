
/* =============================================================================
   HARSH CHANDAK - DATA ANALYST PORTFOLIO
   Production-Ready JavaScript
   ============================================================================= */


/* =============================================================================
   1. AUTO-UPDATING EXPERIENCE DURATION
   ============================================================================= */

const EXPERIENCE_START_DATE = "2026-02-14";

function calculateExperienceDuration() {
    const startDate = new Date(`${EXPERIENCE_START_DATE}T00:00:00`);
    const currentDate = new Date();

    let years = currentDate.getFullYear() - startDate.getFullYear();
    let months = currentDate.getMonth() - startDate.getMonth();

    if (currentDate.getDate() < startDate.getDate()) {
        months--;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    if (years < 0) return "Just started";

    const parts = [];

    if (years > 0) {
        parts.push(`${years} year${years === 1 ? "" : "s"}`);
    }

    if (months > 0) {
        parts.push(`${months} month${months === 1 ? "" : "s"}`);
    }

    return parts.length ? parts.join(" ") : "Just started";
}

document.addEventListener("DOMContentLoaded", () => {
    const durationElement = document.getElementById("experienceDuration");

    if (durationElement) {
        durationElement.textContent = calculateExperienceDuration();
    }
});


/* =============================================================================
   2. SMOOTH SCROLLING
   ============================================================================= */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
        const targetId = anchor.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetElement = document.querySelector(targetId);

        if (!targetElement) return;

        event.preventDefault();

        const offsetTop =
            targetElement.getBoundingClientRect().top +
            window.scrollY -
            80;

        window.scrollTo({
            top: offsetTop,
            behavior: "smooth"
        });
    });
});


/* =============================================================================
   3. NAVBAR BACKGROUND ON SCROLL
   ============================================================================= */

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.style.background = "rgba(0, 0, 0, 0.95)";
        navbar.style.boxShadow = "0 4px 20px rgba(255, 215, 0, 0.1)";
    } else {
        navbar.style.background = "rgba(0, 0, 0, 0.9)";
        navbar.style.boxShadow = "none";
    }
});


/* =============================================================================
   4. MOBILE MENU TOGGLE
   ============================================================================= */

const burger = document.querySelector(".nav-burger");
const navMenu = document.querySelector(".nav-menu");

if (burger && navMenu) {

    burger.addEventListener("click", (event) => {
        event.stopPropagation();

        navMenu.classList.toggle("active");
        burger.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            burger.classList.remove("active");
        });
    });

    document.addEventListener("click", (event) => {
        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedBurger = burger.contains(event.target);

        if (!clickedInsideMenu && !clickedBurger) {
            navMenu.classList.remove("active");
            burger.classList.remove("active");
        }
    });
}


/* =============================================================================
   5. CONTACT FORM HANDLER
   UI ONLY - NO EMAIL BACKEND
   ============================================================================= */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const message = document.getElementById("message")?.value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all fields.");
            return;
        }

        alert(
            `Thank you, ${name}! Your message has been received. ` +
            `I'll get back to you at ${email} soon.`
        );

        contactForm.reset();
    });
}


/* =============================================================================
   6. RESUME AND CERTIFICATE BUTTONS
   ============================================================================= */

function openDocumentOnClick(elementId, filePath, checkFile = false) {

    const button = document.getElementById(elementId);

    if (!button) return;

    button.addEventListener("click", async (event) => {

        event.preventDefault();

        if (checkFile) {

            try {
                const response = await fetch(filePath, {
                    method: "HEAD"
                });

                if (!response.ok) {
                    alert("This certificate is not available yet.");
                    return;
                }

            } catch (error) {
                console.error("Could not check certificate:", error);
                alert("Could not find this certificate.");
                return;
            }
        }

        window.open(filePath, "_blank", "noopener,noreferrer");
    });
}

openDocumentOnClick("downloadResume", "Harsh Chandak CV.pdf");

openDocumentOnClick(
    "viewclcert",
    "certificates/Claude certificate.jpeg"
);

openDocumentOnClick(
    "viewbwgcert",
    "certificates/BuildWithGemini.jpeg"
);

openDocumentOnClick(
    "viewadcert",
    "certificates/APIDeployment.jpeg"
);

openDocumentOnClick(
    "viewadcacert",
    "certificates/ADCA.pdf"
);

openDocumentOnClick(
    "viewehcert",
    "certificates/ethical hacking.pdf"
);

openDocumentOnClick(
    "viewdevcert",
    "certificates/devops.pdf"
);

openDocumentOnClick(
    "viewdscert",
    "certificates/ds.pdf",
    true
);


/* =============================================================================
   7. INTERSECTION OBSERVER - FADE-IN ANIMATIONS
   ============================================================================= */

if ("IntersectionObserver" in window) {

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    };

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);
            }
        });

    }, observerOptions);

    document.addEventListener("DOMContentLoaded", () => {

        const elementsToAnimate = document.querySelectorAll(
            ".skill-card, .project-card, .education-card, " +
            ".cert-card, .stat-item, .experience-item"
        );

        elementsToAnimate.forEach((element) => {

            element.style.opacity = "0";
            element.style.transform = "translateY(20px)";

            element.style.transition =
                "opacity 0.6s ease, transform 0.6s ease";

            observer.observe(element);
        });
    });
}


/* =============================================================================
   8. AI CHATBOT - LOCAL + PRODUCTION CONFIGURATION
   ============================================================================= */

// Detect local development environment.
const IS_LOCAL_DEVELOPMENT = [
    "localhost",
    "127.0.0.1"
].includes(window.location.hostname);

// IMPORTANT:
// Replace YOUR-RENDER-SERVICE with your actual Render service hostname.
// Do not put your Groq API key in this JavaScript file.

const API_BASE_URL = window.CHATBOT_API_URL || (
    IS_LOCAL_DEVELOPMENT
        ? "http://127.0.0.1:8000"
        : "https://htc-portfolio-backend.vercel.app/"
);

const API_URL = `${API_BASE_URL}/chat`;


/* =============================================================================
   9. INITIALIZE CHATBOT
   ============================================================================= */

(function initializeChatbot() {

    const chatToggle = document.getElementById("chat-toggle");
    const chatWindow = document.getElementById("chat-window");
    const closeBtn = document.getElementById("close-btn");
    const expandBtn = document.getElementById("expand-btn");
    const expandIcon = document.getElementById("expand-icon");
    const chatForm = document.getElementById("chat-form");
    const userInput = document.getElementById("user-input");
    const messagesDiv = document.getElementById("chat-messages");
    const sendBtn = document.getElementById("send-btn");

    // Check required chatbot HTML elements.
    if (
        !chatToggle ||
        !chatWindow ||
        !chatForm ||
        !userInput ||
        !messagesDiv
    ) {
        console.warn(
            "Chatbot not initialized: required HTML elements are missing."
        );
        return;
    }

    let isExpanded = false;


    /* -------------------------------------------------------------------------
       OPEN / CLOSE CHAT WINDOW
       ------------------------------------------------------------------------- */

    chatToggle.addEventListener("click", () => {

        chatWindow.classList.toggle("hidden");

        if (!chatWindow.classList.contains("hidden")) {
            userInput.focus();
        }
    });


    /* -------------------------------------------------------------------------
       CLOSE BUTTON
       ------------------------------------------------------------------------- */

    if (closeBtn) {

        closeBtn.addEventListener("click", () => {
            chatWindow.classList.add("hidden");
        });
    }


    /* -------------------------------------------------------------------------
       EXPAND / SHRINK CHAT WINDOW
       ------------------------------------------------------------------------- */

    if (expandBtn) {

        expandBtn.addEventListener("click", () => {

            isExpanded = !isExpanded;

            chatWindow.classList.toggle("expanded", isExpanded);

            if (expandIcon) {

                expandIcon.className = isExpanded
                    ? "fa-solid fa-down-left-and-up-right-to-center"
                    : "fa-solid fa-up-right-and-down-left-from-center";
            }

            expandBtn.setAttribute(
                "title",
                isExpanded ? "Shrink to corner" : "Expand"
            );
        });
    }


    /* -------------------------------------------------------------------------
       ESCAPE KEY CLOSES CHAT
       ------------------------------------------------------------------------- */

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            !chatWindow.classList.contains("hidden")
        ) {
            chatWindow.classList.add("hidden");
        }
    });


    /* -------------------------------------------------------------------------
       FORMAT MESSAGE TIME
       ------------------------------------------------------------------------- */

    function formatTime() {

        return new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
    }


    /* -------------------------------------------------------------------------
       DISPLAY CHAT MESSAGES
       ------------------------------------------------------------------------- */

    function appendMessage(role, text) {

        const row = document.createElement("div");

        row.className =
            `msg-row ${role === "user" ? "user-row" : "bot-row"}`;

        const bubble = document.createElement("div");

        bubble.className =
            `msg-bubble ${role === "user" ? "user-bubble" : "bot-bubble"}`;

        const textDiv = document.createElement("div");

        textDiv.className = "msg-text";

        // Use textContent to avoid injecting untrusted HTML.
        textDiv.textContent = String(text ?? "");
        textDiv.style.whiteSpace = "pre-wrap";

        const timeSpan = document.createElement("span");

        timeSpan.className = "msg-time";
        timeSpan.textContent = formatTime();

        bubble.appendChild(textDiv);
        row.appendChild(bubble);
        row.appendChild(timeSpan);

        messagesDiv.appendChild(row);

        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }


    /* -------------------------------------------------------------------------
       TYPING INDICATOR
       ------------------------------------------------------------------------- */

    function showTypingIndicator() {

        hideTypingIndicator();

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


    function hideTypingIndicator() {

        document.getElementById("typing-indicator")?.remove();
    }


    /* -------------------------------------------------------------------------
       SEND MESSAGE TO FASTAPI BACKEND
       ------------------------------------------------------------------------- */

    async function handleSendMessage(message) {

        userInput.value = "";

        appendMessage("user", message);

        showTypingIndicator();

        if (sendBtn) {
            sendBtn.disabled = true;
        }

        try {

            console.log("Sending chatbot request to:", API_URL);

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                // Must match FastAPI ChatRequest model.
                body: JSON.stringify({
                    question: message
                })
            });


            // Read response as text first.
            // This prevents JSON parsing errors when a server
            // returns an HTML error page instead of JSON.

            const responseText = await response.text();

            let data;

            try {

                data = responseText
                    ? JSON.parse(responseText)
                    : {};

            } catch (parseError) {

                throw new Error(
                    `Backend returned a non-JSON response (HTTP ${response.status}). ` +
                    "Check your Render URL and /chat endpoint."
                );
            }


            // Handle HTTP errors.

            if (!response.ok) {

                throw new Error(
                    data.detail || `Backend error: HTTP ${response.status}`
                );
            }


            // Validate response.

            if (
                typeof data.answer !== "string" ||
                !data.answer.trim()
            ) {

                throw new Error(
                    "Backend response does not contain a valid answer."
                );
            }


            hideTypingIndicator();

            appendMessage("assistant", data.answer);


        } catch (error) {

            hideTypingIndicator();

            console.error("Chatbot connection error:", error);

            appendMessage(
                "assistant",
                "Sorry, I couldn't connect to my AI backend. " +
                "Please try again later."
            );

        } finally {

            if (sendBtn) {
                sendBtn.disabled = false;
            }

            userInput.focus();
        }
    }


    /* -------------------------------------------------------------------------
       CHAT FORM SUBMISSION
       ------------------------------------------------------------------------- */

    chatForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const message = userInput.value.trim();

        if (!message) return;

        handleSendMessage(message);
    });


    console.log("Harsh Chandak chatbot initialized.");
    console.log("Chatbot API endpoint:", API_URL);

})();


/* =============================================================================
   10. CONSOLE MESSAGE
   ============================================================================= */

console.log(
    "%cHarsh Chandak - Data Analyst Portfolio",
    "color: #FFD700; font-size: 20px; font-weight: bold;"
);

console.log(
    "%cBuilt with HTML, CSS, vanilla JavaScript, FastAPI and Groq",
    "color: #B0B0B0; font-size: 14px;"
);

console.log(
    "%cLooking to hire? Let's talk!",
    "color: #00D9FF; font-size: 16px;"
);
