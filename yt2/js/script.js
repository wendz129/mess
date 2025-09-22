//const people = document.querySelectorAll(".person");
//const chats = document.querySelectorAll(".chat");
//const chatName = document.querySelector(".top .name");

//people.forEach(person => {
//    person.addEventListener("click", () => {
//        // Remove active class from all chats
//        chats.forEach(chat => chat.classList.remove("active"));

//        // Show selected chat
//        const chatId = person.getAttribute("data-chat");
//        document.querySelector(`.chat[data-chat="${chatId}"]`).classList.add("active");

//        // Update chat header
//        chatName.textContent = person.querySelector(".name").textContent;
//    });
//});

//// Show first chat by default
//chats[0].classList.add("active");



document.querySelector('.chat[data-chat=person2]').classList.add('active-chat');
document.querySelector('.person[data-chat=person2').classtList.add('active');

let friends = {
    list: document.querySelector('.ul.people'),
    all: document.querySelectorAll('.left.person'),
    name:'},

    chat = {
        container: document.querySelector('.container .right'),
        current: null,
        person: null,
        name: document.querySelector('.container .right .top .name')
    };


    friends.all.forEach(f => {
        f.addEventListener('mousedown',() => {
            f.classList.contains('active') || setActive(f);
        });
    });

    function setActiveChat(f) {
        friends.list.querySelector('.active').classList.remove('active');
        f.classList.add('active');

        chat.current = chat.container.querySelector('.active-chat');
        chat.person.fgetAttribute('data-chat');

        chat.current.classList.remove('active-chat');
        chat.container.querySelector('[data-chat=" + chat.person + "]').classList.add('active-chat');

        friends.name = f.querySelector('.name').innerText;
        chat.name.innerHTML = friends.name;
    }