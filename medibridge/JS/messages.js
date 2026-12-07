
// =========================================
// MEDIBRIDGE
// PATIENT MESSAGES JAVASCRIPT
// =========================================


// 1. SELECT HTML ELEMENTS

const conversationItems = document.querySelectorAll(
    ".conversation-item"
);

const conversationSearch = document.getElementById(
    "conversation-search"
);

const chatName = document.getElementById("chat-name");
const chatSpecialty = document.getElementById("chat-specialty");
const chatAvatar = document.getElementById("chat-avatar");

const chatMessages = document.getElementById("chat-messages");

const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");


// 2. STORE DEMO CONVERSATIONS

const conversations = {

    daniel: {
        name: "Dr Daniel Okafor",
        specialty: "General Practitioner",
        avatar: "D",
        avatarClass: "doctor-avatar",

        messages: [
            {
                text: "Good morning. How can I assist you today?",
                type: "received",
                time: "10:15 AM"
            },
            {
                text: "Good morning, Doctor. I wanted to ask about a recent headache I've been experiencing.",
                type: "sent",
                time: "10:20 AM"
            },
            {
                text: "I'm sorry to hear that. Can you tell me how long you have been experiencing it?",
                type: "received",
                time: "10:25 AM"
            },
            {
                text: "It started yesterday evening.",
                type: "sent",
                time: "10:28 AM"
            },
            {
                text: "Please let me know how you feel.",
                type: "received",
                time: "10:30 AM"
            }
        ]
    },

    amaka: {
        name: "Amaka Nwosu",
        specialty: "Registered Nurse",
        avatar: "A",
        avatarClass: "nurse-avatar",

        messages: [
            {
                text: "Hello. Thank you for contacting me.",
                type: "received",
                time: "Yesterday"
            },
            {
                text: "I wanted to ask about arranging a home healthcare visit.",
                type: "sent",
                time: "Yesterday"
            },
            {
                text: "Thank you for reaching out. We can discuss your requirements.",
                type: "received",
                time: "Yesterday"
            }
        ]
    },

    esther: {
        name: "Dr Esther Obi",
        specialty: "Paediatrician",
        avatar: "E",
        avatarClass: "specialist-avatar",

        messages: [
            {
                text: "Good afternoon. How may I help you?",
                type: "received",
                time: "Monday"
            },
            {
                text: "I would like to ask about your paediatric services.",
                type: "sent",
                time: "Monday"
            },
            {
                text: "I will be happy to assist.",
                type: "received",
                time: "Monday"
            }
        ]
    }

};


// 3. DISPLAY MESSAGES

function displayMessages(conversation) {

    chatMessages.innerHTML = "";

    const dateLabel = document.createElement("div");

    dateLabel.className = "message-date";
    dateLabel.textContent = "Conversation History";

    chatMessages.appendChild(dateLabel);


    conversation.messages.forEach(function (message) {

        const messageBox = document.createElement("div");

        messageBox.className = "message " + message.type;


        const messageText = document.createElement("p");

        messageText.textContent = message.text;


        const messageTime = document.createElement("span");

        messageTime.textContent = message.time;


        messageBox.appendChild(messageText);
        messageBox.appendChild(messageTime);

        chatMessages.appendChild(messageBox);

    });


    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// 4. SWITCH CONVERSATIONS

conversationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        const conversationId = item.dataset.conversation;

        const selectedConversation = conversations[conversationId];


        if (!selectedConversation) {
            return;
        }


        // Update active conversation

        conversationItems.forEach(function (conversationItem) {
            conversationItem.classList.remove("active");
        });

        item.classList.add("active");


        // Update professional details

        chatName.textContent = selectedConversation.name;

        chatSpecialty.textContent = selectedConversation.specialty;

        chatAvatar.textContent = selectedConversation.avatar;

        chatAvatar.className =
            "conversation-avatar " + selectedConversation.avatarClass;


        // Display selected conversation

        displayMessages(selectedConversation);

    });

});


// 5. SEARCH CONVERSATIONS

conversationSearch.addEventListener("input", function () {

    const searchText = conversationSearch.value.toLowerCase();


    conversationItems.forEach(function (item) {

        const conversationText = item.textContent.toLowerCase();

        if (conversationText.includes(searchText)) {

            item.style.display = "flex";

        } else {

            item.style.display = "none";

        }

    });

});


// 6. SEND A MESSAGE

messageForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const messageText = messageInput.value.trim();


    if (messageText === "") {
        return;
    }


    // Get the currently selected conversation

    const activeConversation = document.querySelector(
        ".conversation-item.active"
    );


    if (!activeConversation) {
        return;
    }


    const conversationId = activeConversation.dataset.conversation;

    const selectedConversation = conversations[conversationId];


    // Get the current time

    const currentTime = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });


    // Create the new message

    const newMessage = {
        text: messageText,
        type: "sent",
        time: currentTime
    };


    // Add the message to the selected conversation

    selectedConversation.messages.push(newMessage);


    // Display the updated conversation

    displayMessages(selectedConversation);


    // Clear the input field

    messageInput.value = "";

    messageInput.focus();

});
