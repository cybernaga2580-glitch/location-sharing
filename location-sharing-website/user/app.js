let timerInterval;

function requestAccess(){
    const name = document.getElementById('name').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const status = document.getElementById('status');

    if(!name || !mobile){
        alert("Enter name and mobile!");
        return;
    }

    const userId = mobile;

    // Store user in "DB" with approved false
    usersDB[userId] = { name, mobile, approved:false, location:null };
    status.textContent = "Request sent. Waiting for admin approval.";

    // Check approval every 2 seconds
    const checkInterval = setInterval(()=>{
        if(usersDB[userId].approved){
            clearInterval(checkInterval);
            document.getElementById('login-form').style.display='none';
            document.getElementById('share-section').style.display='block';
            document.getElementById('userName').textContent = name;
            status.textContent = "Approved! You can now share location.";
        }
    },2000);
}

function startSharingLocation(){
    const mobile = document.getElementById('mobile').value.trim();
    const userId = mobile;
    let timeLeft = 5*60;
    const timerDisplay = document.getElementById('timer');

    timerInterval = setInterval(()=>{
        if(timeLeft<=0){
            clearInterval(timerInterval);
            timerDisplay.textContent = "Sharing stopped.";
            return;
        }
        const minutes = Math.floor(timeLeft/60);
        const seconds = timeLeft%60;
        timerDisplay.textContent = `Time remaining: ${minutes}:${seconds<10?'0'+seconds:seconds}`;
        timeLeft--;

        // update location (simulated for now)
        if(navigator.geolocation){
            navigator.geolocation.getCurrentPosition(pos=>{
                usersDB[userId].location = { lat: pos.coords.latitude, lon: pos.coords.longitude, timestamp: Date.now()};
            });
        }
    },1000);
}