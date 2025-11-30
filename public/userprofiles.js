document.addEventListener('DOMContentLoaded', function() {
    // Fetch user data from Local Storage
    let userData = localStorage.getItem('loggedInUser');
    if (!userData) {
        userData = localStorage.getItem('user');
    }

    if (userData) {
        const user = JSON.parse(userData);
        document.getElementById('user-name').textContent = user.name;
        document.getElementById('user-fullname').textContent = user.name;
        document.getElementById('user-email').textContent = user.email;
        document.getElementById('user-subscription').textContent = user.subscription || 'No active subscription';

        const subscriptionActions = document.getElementById('subscription-actions');
        if (user.subscription) {
            subscriptionActions.innerHTML = `
                <button class="btn btn-secondary" onclick="location.href='subscription.html'">Change Plan</button>
                <button class="btn btn-danger" id="unsubscribe-btn">Unsubscribe</button>
            `;
            document.getElementById('unsubscribe-btn').addEventListener('click', function() {
                delete user.subscription;
                localStorage.setItem('user', JSON.stringify(user));
                if(localStorage.getItem('loggedInUser')) {
                    localStorage.setItem('loggedInUser', JSON.stringify(user));
                }
                location.reload();
            });
        } else {
            subscriptionActions.innerHTML = `
                <button class="btn btn-primary" onclick="location.href='subscription.html'">Subscribe</button>
            `;
        }

        document.getElementById('delete-account-btn').addEventListener('click', function() {
            if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
                localStorage.removeItem('user');
                localStorage.removeItem('loggedInUser');
                window.location.href = 'login-reg.html';
            }
        });

        const editProfileModal = document.getElementById('edit-profile-modal');
        editProfileModal.addEventListener('shown.bs.modal', function () {
            document.getElementById('edit-fullname').value = user.name;
            document.getElementById('edit-email').value = user.email;
        });

        document.getElementById('edit-profile-form').addEventListener('submit', function(event) {
            event.preventDefault();
            user.name = document.getElementById('edit-fullname').value;
            user.email = document.getElementById('edit-email').value;

            localStorage.setItem('user', JSON.stringify(user));
            if (localStorage.getItem('loggedInUser')) {
                localStorage.setItem('loggedInUser', JSON.stringify(user));
            }

            location.reload();
        });
    } else {
        // If no user data is found, redirect to the login page
        window.location.href = 'login-reg.html';
    }
});
