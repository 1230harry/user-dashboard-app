export const renderUsers = (users) => {
  const userList = document.getElementById("userList");

  // Create cards for each user
  userList.innerHTML = users
    .map(
      (user) => `
      <div class="user-card">
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
      </div>
    `,
    )
    .join("");
};
