// Add event listener to the logout button
document.getElementById('logoutButton').addEventListener('click', function() {
    // Call backend to log out (clear session or JWT token)
    fetch('/logout', { method: 'POST' })
      .then(response => {
        if (response.ok) {
          // Clear the client-side session or token
          localStorage.removeItem('authToken');
          sessionStorage.removeItem('authToken');
          
          // Redirect to login page
          window.location.href = '/login';
        } else {
          alert('Logout failed');
        }
      })
      .catch(error => {
        console.error('Error during logout:', error);
      });
  });
  