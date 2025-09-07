const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');
const chatHistory = document.getElementById('chatHistory');

// Function to append messages
function appendMessage(text, className) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('chat-message', className);
  msgDiv.textContent = text;
  chatHistory.appendChild(msgDiv);
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Send button click and Enter key functionality
function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  appendMessage(text, 'user-message');
  userInput.value = '';

  // Simulated bot response
  setTimeout(() => {
    appendMessage(`Bot: You said "${text}"`, 'bot-message');
  }, 1000);
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendMessage();
});
