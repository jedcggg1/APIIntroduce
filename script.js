async function fetchMyProfile() {
    try {
        const response = await fetch("http://localhost:3000/profile");
        const data = await response.json();

        document.getElementById("name").innerText = data.name;
        document.getElementById("school").innerText = data.school;
        document.getElementById("profileImg").src = data.imageUrl;

        const skillsList = document.getElementById("skillsList");
        skillsList.innerHTML = ""; 
        data.skills.forEach(skill => {
            const li = document.createElement("li");
            li.innerText = skill;
            skillsList.appendChild(li);
        });

        const interestsList = document.getElementById("interestsList");
        interestsList.innerHTML = "";
        data.interests.forEach(interest => {
            const li = document.createElement("li");
            li.innerText = interest;
            interestsList.appendChild(li);
        });

    } catch (error) {
        console.error("Error fetching profile:", error);
        document.getElementById("name").innerText = "Error loading profile";
    }
}

async function fetchPublicAPI() {
    try {
        const response = await fetch("https://v2.jokeapi.dev/joke/Programming?type=single");
        const data = await response.json();

        if (!data.error) {
            document.getElementById("publicApiData").innerText = `"${data.joke}"`;
        } else {
            document.getElementById("publicApiData").innerText = "Could not load joke.";
        }
    } catch (error) {
        console.error("Error fetching public API:", error);
        document.getElementById("publicApiData").innerText = "Failed to connect to Public API.";
    }
}

fetchMyProfile();
fetchPublicAPI();