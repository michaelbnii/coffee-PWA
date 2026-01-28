document.getElementById('loadMenu').addEventListener('click', async () => {
    const menuList = document.getElementById('menuList');
    menuList.innerHTML = '<li>Loading...</li>';

    try {
        const response = await fetch('https://api.sampleapis.com/coffee/hot');
        const data = await response.json();

        menuList.innerHTML = '';
        data.slice(0, 5).forEach(item => {
            const li = document.createElement('li');
            li.textContent = item.title;
            menuList.appendChild(li);
        });
    } catch (err) {
        menuList.innerHTML = '<li>Unable to load menu (offline)</li>';
    }
});

// Register service worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js');
}