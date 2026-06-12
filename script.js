// Update profile name
document.getElementById("updateNameBtn").addEventListener("click", function () {
    const newName = prompt("Enter a new name:");
    
    if (newName) {
        document.getElementById("profileName").textContent = newName;
    }
});

// Update profile role
document.getElementById("updateRoleBtn").addEventListener("click", function () {
    const newRole = prompt("Enter a new role:");
    
    if (newRole) {
        document.getElementById("profileRole").textContent = newRole;
    }
});
 
document.getElementById("toggleStatusBtn").addEventListener("click", function () {
    document.getElementById("profileCard").classList.toggle("active-status");
});

  const changeImageBtn = document.getElementById("changeImageBtn");
  const profileImage = document.getElementById("profileImage");

  changeImageBtn.addEventListener("click", () => {
    const newImageUrl = prompt("Enter a new image URL:");

    if (newImageUrl) {
      profileImage.src = newImageUrl;
    }
  });