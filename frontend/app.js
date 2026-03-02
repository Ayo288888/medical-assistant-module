document.addEventListener('DOMContentLoaded', () => {
  const chatContainer = document.getElementById('chat-widget-container');

  // Render the initial HTML structure for the chat widget
  chatContainer.innerHTML = `
    <div class="fixed bottom-4 right-4 z-50">
      <button id="chat-open-btn" class="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      <div id="chat-window" class="hidden bg-white rounded-lg shadow-2xl w-96 max-h-[600px] flex flex-col border border-gray-200 overflow-hidden animate-fade-in-up">
        <!-- Header -->
        <div class="bg-blue-600 text-white p-4 flex justify-between items-center">
          <div>
            <h3 class="font-bold text-lg">AI Assistant</h3>
            <p class="text-xs text-blue-100 opacity-90">Educational Purposes Only</p>
          </div>
          <button id="chat-close-btn" class="text-white hover:text-gray-200 focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Messages -->
        <div id="chat-messages" class="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 h-80">
          <!-- Messages will be injected here -->
        </div>

        <!-- Disclaimer -->
        <div class="bg-yellow-50 p-2 text-xs text-center text-yellow-800 border-t border-yellow-100">
           ⚠ Educational AI tool. Not a medical diagnosis.
        </div>

        <!-- Input -->
        <form id="chat-form" class="p-4 border-t border-gray-200 bg-white">
          <div class="flex items-center space-x-2">
            <input
              type="text"
              id="chat-input"
              placeholder="Ask about terms or interface..."
              class="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-black"
            />
            <button
              type="submit"
              id="chat-submit-btn"
              class="bg-blue-600 text-white rounded-full p-2 hover:bg-blue-700 transition-colors opacity-50 cursor-not-allowed"
              disabled
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Element references
  const openBtn = document.getElementById('chat-open-btn');
  const closeBtn = document.getElementById('chat-close-btn');
  const chatWindow = document.getElementById('chat-window');
  const messagesContainer = document.getElementById('chat-messages');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const submitBtn = document.getElementById('chat-submit-btn');

  // State
  let isOpen = false;
  let isLoading = false;
  let messages = [
    { role: 'assistant', content: 'Hello! I am an educational AI assistant. I can help explain the interface and prediction logic. Remember, I cannot provide medical diagnoses.' }
  ];

  // Helper functions
  const renderMessages = () => {
    messagesContainer.innerHTML = '';

    messages.forEach(msg => {
      const msgDiv = document.createElement('div');
      msgDiv.className = `flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`;

      const contentDiv = document.createElement('div');
      contentDiv.className = `max-w-[80%] rounded-lg p-3 ${
        msg.role === 'user'
          ? 'bg-blue-600 text-white rounded-br-none'
          : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm'
      }`;

      const p = document.createElement('p');
      p.className = 'text-sm whitespace-pre-wrap';
      p.textContent = msg.content;

      contentDiv.appendChild(p);
      msgDiv.appendChild(contentDiv);
      messagesContainer.appendChild(msgDiv);
    });

    if (isLoading) {
      const loaderDiv = document.createElement('div');
      loaderDiv.className = 'flex justify-start';
      loaderDiv.innerHTML = `
        <div class="bg-gray-200 rounded-lg p-3 rounded-bl-none animate-pulse">
          <div class="flex space-x-1">
            <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
            <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
            <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
          </div>
        </div>
      `;
      messagesContainer.appendChild(loaderDiv);
    }

    scrollToBottom();
  };

  const scrollToBottom = () => {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  };

  const toggleChat = () => {
    isOpen = !isOpen;
    if (isOpen) {
      openBtn.classList.add('hidden');
      chatWindow.classList.remove('hidden');
      scrollToBottom();
    } else {
      openBtn.classList.remove('hidden');
      chatWindow.classList.add('hidden');
    }
  };

  const updateInputState = () => {
    const val = chatInput.value.trim();
    if (val && !isLoading) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    } else {
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
    }
  };

  // Event Listeners
  openBtn.addEventListener('click', toggleChat);
  closeBtn.addEventListener('click', toggleChat);

  chatInput.addEventListener('input', updateInputState);

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const content = chatInput.value.trim();
    if (!content || isLoading) return;

    // Add user message
    messages.push({ role: 'user', content });
    chatInput.value = '';
    isLoading = true;
    updateInputState();
    chatInput.disabled = true;
    renderMessages();

    try {
      // In a real vanilla JS app we'd typically inject this,
      // but without build tools we'll just try the local endpoint first.
      const apiUrl = window.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/chat';

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: content }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      messages.push({ role: 'assistant', content: data.reply });
    } catch (error) {
      console.error('Error fetching chat response:', error);
      messages.push({ role: 'assistant', content: 'Sorry, I encountered an error connecting to the server. Please try again later.' });
    } finally {
      isLoading = false;
      chatInput.disabled = false;
      updateInputState();
      renderMessages();
      // Focus back on input after response
      chatInput.focus();
    }
  });

  // Initial render
  renderMessages();
});
