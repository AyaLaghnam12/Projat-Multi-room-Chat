
document.getElementById('logoutButton').addEventListener('click', function() {
    
    fetch('/logout', { method: 'POST' })
      .then(response => {
        if (response.ok) {
          
          localStorage.removeItem('authToken');
          sessionStorage.removeItem('authToken');
          
          
          window.location.href = '/login';
        } else {
          alert('Logout failed');
        }
      })
      .catch(error => {
        console.error('Error during logout:', error);
      });
  });
  