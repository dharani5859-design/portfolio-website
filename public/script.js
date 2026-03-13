fetch("/api/profile")
    .then(response => response.json())
    .then(data => {

        document.getElementById("name").textContent = data.name;
        document.getElementById("tagline").textContent = data.tagline;

        document.getElementById("aboutText").textContent = data.about;

        const skillsDiv = document.getElementById("skillsList");
        data.skills.forEach(skill => {
            const span = document.createElement("span");
            span.textContent = skill;
            span.style.display = "inline-block";
            span.style.background = "white";
            span.style.color = "#333";
            span.style.padding = "8px 15px";
            span.style.margin = "5px";
            span.style.borderRadius = "20px";
            skillsDiv.appendChild(span);
        });

        const projectsDiv = document.getElementById("projectsList");
        data.projects.forEach(project => {
            const div = document.createElement("div");
            div.innerHTML = `
                <h4>${project.title}</h4>
                <p>${project.description}</p>
            `;
            div.style.background = "rgba(255,255,255,0.2)";
            div.style.margin = "10px auto";
            div.style.padding = "15px";
            div.style.borderRadius = "10px";
            projectsDiv.appendChild(div);
        });

        document.getElementById("contact").textContent =
            data.contact.email + " | " + data.contact.phone;

        // Show About section by default
        showSection('about', document.querySelector(".tab-btn"));
    });

    function showSection(sectionId, button) {

        // Hide all sections
        const sections = document.querySelectorAll(".content-section");
        sections.forEach(section => {
            section.classList.remove("show");
            section.style.display = "none";
        });
    
        // Show selected section
        const activeSection = document.getElementById(sectionId);
        activeSection.style.display = "block";
        setTimeout(() => {
            activeSection.classList.add("show");
        }, 10);
        
    
        // Remove active from all buttons
        const buttons = document.querySelectorAll(".tab-btn");
        buttons.forEach(btn => btn.classList.remove("active"));
    
        // Add active to clicked button
        if (button) {
            button.classList.add("active");
    
            const underline = document.querySelector(".underline");
            underline.style.width = button.offsetWidth + "px";
            underline.style.left = button.offsetLeft + "px";
        }
    
    }
    function toggleTheme() {
        document.body.classList.toggle("light-mode");
    
        const btn = document.querySelector(".theme-toggle");
       if (document.body.classList.contains("light-mode")) {
            btn.textContent = "☀️";
        } else {
            btn.textContent = "🌙";
        }
    }
    function enterPortfolio() {
        const intro = document.getElementById("intro-slide");
        const main = document.getElementById("main-content");
    
        intro.classList.add("slide-out");
    
        setTimeout(() => {
            intro.style.display = "none";
            main.style.display = "block";
        }, 1000);
    }

    document.getElementById("feedbackForm").addEventListener("submit", function(e){

        e.preventDefault();
        
        const name = document.getElementById("name").value;
        const message = document.getElementById("message").value;
        
        fetch("/submit-feedback",{
        method:"POST",
        headers:{
        "Content-Type":"application/json"
        },
        body:JSON.stringify({name,message})
        })
        .then(res=>res.text())
        .then(data=>{
        document.getElementById("response").innerText=data;
        });
        
        });