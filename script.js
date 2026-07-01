let api = "https://api.github.com/users/Niharika-123-Vashisht";

async function getData()
 {
    let response = await fetch(api);
    let data = await response.json();
    document.getElementById("image").src = data.avatar_url;
 document.getElementById("name").innerText = data.name;
   document.getElementById("username").innerText = "Username : " + data.login;
   document.getElementById("bio").innerText = "Bio : " + data.bio;
  document.getElementById("location").innerText = "Location : " + data.location;
 document.getElementById("repos").innerText = "Public Repositories : " + data.public_repos;

}
getData();