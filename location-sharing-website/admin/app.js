// login page logic
function login(){
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    if(u==='venom' && p==='vaishu'){
        sessionStorage.setItem('adminLoggedIn','true');
        window.location.href='dashboard.html';
    } else alert('Invalid credentials');
}

// check login for dashboard
if(window.location.pathname.includes('dashboard.html')){
    if(sessionStorage.getItem('adminLoggedIn')!=='true'){
        alert('Please login first');
        window.location.href='login.html';
    }

    // show user list and map
    const userListDiv = document.getElementById('userList');
    const map = L.map('map').setView([20,78],5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    const markers = {};

    setInterval(()=>{
        userListDiv.innerHTML = '';
        Object.keys(usersDB).forEach(uid=>{
            const user = usersDB[uid];
            const div = document.createElement('div');
            div.className='user-item';
            div.innerHTML=`${user.name} (${user.mobile}) - ${user.approved?'Approved':'Pending'} <button onclick="approve('${uid}')">Approve</button>`;
            userListDiv.appendChild(div);

            if(user.location){
                if(markers[uid]) markers[uid].setLatLng([user.location.lat,user.location.lon]);
                else markers[uid] = L.marker([user.location.lat,user.location.lon]).addTo(map).bindPopup(`${user.name}`);
            }
        });
    },1000);
}

function approve(uid){
    usersDB[uid].approved = true;
}