document.addEventListener('DOMContentLoaded', () => {

    // Get references to all the interactive elements
    const startBtn = document.getElementById('startBtn');
    const restartBtn = document.getElementById('restartBtn');
    const assessmentForm = document.getElementById('assessmentForm');

    const heroSection = document.getElementById('hero');
    const assessmentSection = document.getElementById('assessment');
    const resultsSection = document.getElementById('results');
    const resultsText = document.getElementById('resultsText');

    // Event listener for the "Get Started" button
    startBtn.addEventListener('click', () => {
        heroSection.classList.add('hidden');
        assessmentSection.classList.remove('hidden');
    });

    // Event listener for the form submission
    assessmentForm.addEventListener('submit', (event) => {
        // Prevent the form from reloading the page
        event.preventDefault();

        // Get the values from the sliders
        const problemSolving = parseInt(document.getElementById('problemSolving').value);
        const creativity = parseInt(document.getElementById('creativity').value);
        const communication = parseInt(document.getElementById('communication').value);

        // Simple recommendation logic
        let recommendation = '';
        if (problemSolving >= 4 && creativity >= 3) {
            recommendation = 'You show strong aptitude for roles like a *Software Developer* or *Data Analyst*. These fields require strong logical thinking and creative problem-solving.';
        } else if (creativity >= 4 && communication >= 3) {
            recommendation = 'Your profile suggests a great fit for *UX/UI Design* or *Marketing*. These roles combine creative vision with strong communication skills.';
        } else if (communication >= 4 && problemSolving >= 3) {
            recommendation = 'You might excel in a career as a *Project Manager* or *Business Consultant*, where clear communication and strategic problem-solving are key.';
        } else {
            recommendation = 'Your balanced skills make you a versatile candidate. Consider exploring roles in *Operations Management* or *Technical Support* to see what you enjoy most.';
        }

        // Display the result
        resultsText.innerHTML = recommendation; // Use innerHTML to render the <strong> tag
        assessmentSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');
    });
    
    // Event listener for the "Start Over" button
    restartBtn.addEventListener('click', () => {
        resultsSection.classList.add('hidden');
        heroSection.classList.remove('hidden');
        
        // Reset the form for the next time
        assessmentForm.reset();
    });

});