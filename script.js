function getUsers() {


    fetch("https://randomuser.me/api/?results=3")        // multiple random users API
    .then((rawdata) => rawdata.json())
    .then((data) => {

        document.querySelector(".root").innerHTML = "";     //  before adding new, remove older

        data.results.forEach(function (user) {
            //  console.log(user.name);

            // Create card container
            const card = document.createElement("div");
            card.classList.add("card");

            // Create avatar image
            const avatar = document.createElement("img");
            avatar.src = user.picture.large;
            avatar.alt = "User Image";
            avatar.classList.add("avatar");

            // Create info container
            const info = document.createElement("div");
            info.classList.add("info");

            // Create name
            const name = document.createElement("h3");
            name.textContent = user.name.first+ " " + user.name.last;

            // Create email
            const email = document.createElement("p");
            email.textContent = user.email;

            // Create status
            const status = document.createElement("span");
            status.classList.add("status", "active");
            status.textContent = "Active";

            // Append all into info
            info.appendChild(name);
            info.appendChild(email);
            info.appendChild(status);

            // Append avatar and info into card
            card.appendChild(avatar);
            card.appendChild(info);

            // Finally, append card into root div
            document.querySelector(".root").appendChild(card);


        })
    }) 
}

getUsers();

document.querySelector(".refresh-btn")
.addEventListener("click", function() {
    getUsers();
}); 