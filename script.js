document.addEventListener('DOMContentLoaded', function() {
    const animatedSections = document.querySelectorAll('.animated-section');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2 // Trigger when 20% of the section is visible
    });

    animatedSections.forEach(section => {
        observer.observe(section);
    });

    // Animate poem lines individually on load (after a small delay)
    const poemLines = document.querySelectorAll('.poem p');
    poemLines.forEach((line, index) => {
        line.style.animationDelay = `${0.3 + index * 0.2}s`;
        line.style.opacity = 1;
        line.style.transform = 'translateY(0)';
    });

    // Animate feelings paragraph on load (after a delay)
    const feelingsParagraph = document.querySelector('.feelings.animated-text');
    if (feelingsParagraph) {
        setTimeout(() => {
            feelingsParagraph.style.opacity = 1;
            feelingsParagraph.style.transform = 'translateY(0)';
        }, 1000); // Adjust delay as needed
    }
});

function submitFeedback() {
    const feedbackText = document.getElementById('feedback-text').value.trim();
    const feedbackMessageDiv = document.getElementById('feedback-message');

    if (feedbackText) {
        // Simple client-side "algorithm" (you'd typically send this to a server)
        const positivityScore = calculatePositivity(feedbackText);
        let message = "Thank you for your kind wishes!";
        if (positivityScore < 0) {
            message = "Your wishes have been sent!"; // Even if negative, still acknowledge
        } else if (positivityScore > 5) {
            message = "Such lovely wishes for Maa! Thank you!";
        }

        feedbackMessageDiv.textContent = message;
        feedbackMessageDiv.className = 'feedback-message feedback-success show';
        document.getElementById('feedback-text').value = ''; // Clear the textarea
        setTimeout(() => {
            feedbackMessageDiv.classList.remove('show');
        }, 3000); // Hide message after 3 seconds
    } else {
        feedbackMessageDiv.textContent = "Please write a message before sending.";
        feedbackMessageDiv.className = 'feedback-message feedback-error show';
        setTimeout(() => {
            feedbackMessageDiv.classList.remove('show');
        }, 3000);
    }
}

// Very basic positivity calculation (can be improved significantly)
function calculatePositivity(text) {
    const positiveKeywords = ['happy', 'love', 'best', 'wonderful', 'amazing', 'joy', 'blessings'];
    const negativeKeywords = ['sad', 'bad', 'terrible'];
    let score = 0;
    const words = text.toLowerCase().split(/\s+/);
    words.forEach(word => {
        if (positiveKeywords.includes(word)) {
            score++;
        } else if (negativeKeywords.includes(word)) {
            score--;
        }
    });
    return score;
}