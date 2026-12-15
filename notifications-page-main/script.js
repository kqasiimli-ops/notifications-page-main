
const notifications = document.querySelectorAll('.notification');
const unreadCountEl = document.getElementById('unread-count');
const markAllBtn = document.getElementById('mark-all');


function updateUnreadCount() {

  const unread = document.querySelectorAll('.notification--unread').length;

  unreadCountEl.textContent = unread;


  markAllBtn.disabled = unread === 0;
}


markAllBtn.addEventListener('click', () => {
  notifications.forEach((item) => {
    item.classList.remove('notification--unread');
  });
  updateUnreadCount();
});


notifications.forEach((item) => {
  const markAsRead = () => {
    item.classList.remove('notification--unread');
    updateUnreadCount();
  };

  item.addEventListener('click', markAsRead);

  item.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); 
      markAsRead();
    }
  });
});


updateUnreadCount();
