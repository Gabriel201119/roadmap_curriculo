document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('resume-form');
    const resumeSection = document.getElementById('resume');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        const experience = document.getElementById('experience').value;
        const skills = document.getElementById('skills').value;
        const education = document.getElementById('education').value;
        const linkedin = document.getElementById('linkedin').value;
        const github = document.getElementById('github').value;

        let linksHTML = '';
        if (linkedin) linksHTML += `<p><strong>LinkedIn:</strong> <a href="${linkedin}" target="_blank">${linkedin}</a></p>`;
        if (github) linksHTML += `<p><strong>GitHub:</strong> <a href="${github}" target="_blank">${github}</a></p>`;

        const resumeHTML = `
            <header>
                <h1>${name}</h1>
                <p>${phone} | ${address}</p>
                ${linksHTML}
            </header>
            <section>
                <h2>Experience</h2>
                <p>${experience}</p>
            </section>
            <section>
                <h2>Skills</h2>
                <p>${skills}</p>
            </section>
            <section>
                <h2>Education</h2>
                <p>${education}</p>
            </section>
        `;

        resumeSection.innerHTML = resumeHTML;
        document.getElementById('resume-output').style.display = 'block';
    });
});