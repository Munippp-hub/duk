const btn = document.getElementById("followBtn");
const followers = document.getElementById("followers");

let followed = false;

btn.addEventListener("click", () => {
  followed = !followed;

  if (followed) {
    btn.textContent = "Following";
    btn.classList.add("following");
    followers.textContent = Number(followers.textContent) + 1;
  } else {
    btn.textContent = "Follow";
    btn.classList.remove("following");
    followers.textContent = Number(followers.textContent) - 1;
  }
});
