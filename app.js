  import { initializeApp } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-app.js";
  import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-auth.js";
  import { getDatabase, ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-database.js";

  const firebaseConfig = {
  apiKey: "AIzaSyAUsLZzePYnNgkDMOWYtcgZLIeWFtWjge0",
  authDomain: "letstalk-dfef3.firebaseapp.com",
  databaseURL: "https://letstalk-dfef3-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "letstalk-dfef3",
  storageBucket: "letstalk-dfef3.firebasestorage.app",
  messagingSenderId: "590300696158",
  appId: "1:590300696158:web:95e8ef297e5c798d736ecf"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);
let currentRoom = "general";




window.register = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(userCredential => {
      alert("Registered Successfully!");
        window.location.href = "chat.html";
    })
    .catch(error => alert(error.message));
};

window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "chat.html";
    })
    .catch(error => alert(error.message));
};

window.logout = function () {
  signOut(auth).then(() => {
    window.location.href = "index.html";
  });
};

// Chat functionality
onAuthStateChanged(auth, user => {
    if(window.location.pathname.includes("chat.html")) {
        document.getElementById("user").innerHTML = "Logged in as " + user.email;
        //Listen for new messages
        listenMessages()
    }
});

function listenMessages() {
    const messageDiv = document.getElementById("messages");
    messageDiv.innerHTML = "";

    //Chatrooms/currentRoom/messages
    const messageRef = ref(database,"ChatRoom/" + currentRoom+ "/messages");
onChildAdded(messageRef,(snapshot)=>{
    const message = snapshot.val();
    const user = auth.currentUser;

    const p = document.createElement("p");

    if(user && message.user === user.email){
        p.classList.add("my-message");
    }
    p.innerHTML = `<strong>${message.user}</strong>: ${message.text}`;
    messageDiv.appendChild(p);
    messageDiv.scrollTop = messageDiv.scrollHeight;


});

}

window.sendMessage = function() {
  const messageInput = document.getElementById("messageInput");
  const text = messageInput.value.trim();
  if (text === "") return;


  //Get current user
  const user = auth.currentUser;
  const  messageRef  = ref(database,"ChatRoom/" + currentRoom+ "/messages");
  push(messageRef,{
    user: user.email,
    text: text,
    timestamp: Date.now()

  });
  messageInput.value = "";
}

// Room management
window.switchRoom = function(room) {
currentRoom = document.getElementById("roomSelect").value;
listenMessages();
}