async function displayUser(){
    const response = await fetch(`https://randomuser.me/api/`,{method:"GET"})
    const serverResponse = await response.json()
    let allUsers = serverResponse.results[0]
    console.log(allUsers);
    result.innerHTML = `
            <div class="card" style="width: 300px; height: 500px;">
                <img src="${allUsers.picture.thumbnail}" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">Name : ${allUsers.name.title} ${allUsers.name.first} ${allUsers.name.last}</h5>
                    <p class="card-text">Email : ${allUsers.email}</p>
                    <p class="card-text">Location : ${allUsers.location.country}</p>
                    <p class="card-text">Phone number : ${allUsers.phone}</p>
                </div>
            </div>
    `
}

nextBtn.addEventListener("click",()=>{
    displayUser()
})

displayUser()