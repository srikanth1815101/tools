---
id: "password-generator"
title: "Password Generator - Free Online Tool | CSRGO Tools"
name: "Password Generator"
description: "Generate secure passwords"
url: "/tools/password-generator/"
category: "security-tools"
icon: "lock"
color: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
keywords:
  - "password generator"
  - "password generator online"
  - "free password generator"
hero:
  icon: "lock"
  iconBg: "gradient-bg"
  title: "Password Generator"
  subtitle: "Create strong, secure passwords with customizable options and strength analysis"
  features:
    - icon: "shield"
      color: "text-green-500"
      label: "Secure Generation"
    - icon: "zap"
      color: "text-yellow-500"
      label: "Instant Creation"
    - icon: "globe"
      color: "text-blue-500"
      label: "Browser-based"
whatIs:
  title: "What is Password Generator?"
  content: "The Password Generator is a powerful online tool that creates strong, secure passwords tailored to your specific requirements. It offers multiple password types including random passwords, memorable passwords, PIN codes, and pronounceable passwords.<br><br><strong>Key features:</strong> The tool provides extensive customization options such as password length (8-64 characters), character types (uppercase, lowercase, numbers, symbols), and advanced options like excluding similar or ambiguous characters. It also includes real-time password strength analysis with visual feedback and maintains a history of recently generated passwords for easy access. All password generation is done locally in your browser for maximum security and privacy."
whyUse:
  title: "Why Use Password Generator?"
  items:
    - icon: "shield"
      title: "Enhanced Security"
      desc: "Generate cryptographically strong passwords that are resistant to brute force attacks and password cracking attempts."
    - icon: "settings"
      title: "Customizable Options"
      desc: "Tailor passwords to meet specific requirements including length, character types, and exclusion rules for different platforms."
    - icon: "bar-chart"
      title: "Strength Analysis"
      desc: "Get real-time feedback on password strength with visual indicators and detailed analysis of security factors."
    - icon: "history"
      title: "Password History"
      desc: "Keep track of recently generated passwords with one-click copy functionality for easy access and management."
howToUse:
  title: "How to Use Password Generator"
  steps:
    - icon: "settings"
      title: "Configure Options"
      desc: "Set your desired password length, character types, and additional security options."
    - icon: "key"
      title: "Generate Password"
      desc: "Click the generate button to create a secure password based on your specifications."
    - icon: "copy"
      title: "Copy & Use"
      desc: "Copy the generated password and use it for your accounts with confidence."
features:
  - "Generate multiple password types: Random, Memorable, PIN, and Pronounceable"
  - "Customizable password length from 8 to 64 characters"
  - "Select character types: Uppercase, Lowercase, Numbers, and Special Symbols"
  - "Advanced options: Exclude similar/ambiguous characters, avoid repeating characters"
  - "Real-time password strength analysis with visual feedback"
  - "Password history with timestamp and copy functionality"
  - "One-click copy and refresh functionality"
  - "Responsive design that works on all devices"
  - "All processing done locally in your browser for security"
  - "No data transmission to external servers"
faq:
  - q: "What makes a password strong?"
    a: "A strong password should be at least 12 characters long, include a mix of uppercase and lowercase letters, numbers, and special characters, and avoid common patterns or personal information."
  - q: "How secure are the generated passwords?"
    a: "The tool uses cryptographically secure random number generation to create passwords that are highly resistant to brute force attacks and password cracking attempts."
  - q: "What are the different password types?"
    a: "Random: Completely random characters; Memorable: Word-based with numbers/symbols; PIN: Numeric only; Pronounceable: Alternating consonants and vowels."
  - q: "Should I use the same password for multiple accounts?"
    a: "No, you should use unique passwords for each account. This prevents a security breach on one account from compromising others."
  - q: "How do I know if my password is strong enough?"
    a: "The tool provides real-time strength analysis with visual indicators. Look for \"Strong\" or \"Very Strong\" ratings for maximum security."
  - q: "Are my passwords stored or transmitted?"
    a: "No, all password generation is done locally in your browser. Passwords are only stored in your browser's local storage for history purposes."
  - q: "What should I do with the generated passwords?"
    a: "Copy the password immediately and use it to update your account. Consider using a password manager to securely store and manage your passwords."
  - q: "How often should I change my passwords?"
    a: "It's recommended to change passwords every 3-6 months, especially for important accounts like banking, email, and work-related services."
---

{{< rawhtml >}}
<!-- Tool Interface Card -->
        <div class="bg-white dark:bg-[#141B3D] border border-gray-100 dark:border-gray-700/50 rounded-2xl md:rounded-3xl shadow-sm p-4 md:p-8 card-hover">
          <div class="space-y-6">
            <!-- Password Output -->
            <div class="space-y-4">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h3 class="text-lg font-semibold flex items-center gap-2">
                  <i data-lucide="lock" class="w-5 h-5 text-blue-600"></i>
                  Generated Password
                </h3>
                <div class="flex gap-2">
                  <button id="copyPassword" class="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1 px-3 py-1 rounded hover:bg-gray-100">
                    <i data-lucide="copy" class="w-4 h-4"></i>
                    Copy
                  </button>
                  <button id="refreshPassword" class="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1 px-3 py-1 rounded hover:bg-gray-100">
                    <i data-lucide="refresh-cw" class="w-4 h-4"></i>
                    Refresh
                  </button>
                </div>
              </div>
              
              <div class="relative">
                <div id="passwordOutput" class="w-full p-4 border rounded-xl font-mono text-base md:text-lg bg-gray-50 min-h-[60px] flex items-center justify-center text-gray-400 password-output text-center">
                  Click "Generate Password" to create a secure password
                </div>
                <div id="passwordStrength" class="hidden mt-3">
                  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm mb-2 gap-1">
                    <span class="text-gray-600">Password Strength:</span>
                    <span id="strengthText" class="font-medium"></span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div id="strengthBar" class="strength-bar h-2 rounded-full transition-all duration-300"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Customization Options -->
            <div class="space-y-6">
              <h3 class="text-lg font-semibold flex items-center gap-2">
                <i data-lucide="settings" class="w-5 h-5 text-indigo-600"></i>
                Customization Options
              </h3>
              
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <!-- Left Column -->
                <div class="space-y-6">
                  <!-- Password Length -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Password Length</label>
                    <div class="flex items-center gap-3">
                      <input type="range" id="passwordLength" min="8" max="64" value="16" class="flex-1">
                      <span id="lengthValue" class="text-sm font-mono text-gray-600 min-w-[2rem]">16</span>
                    </div>
                  </div>

                  <!-- Character Types -->
                  <div class="space-y-3">
                    <label class="block text-sm font-medium text-gray-700">Character Types</label>
                    <div class="space-y-3">
                      <label class="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" id="includeUppercase" checked class="form-checkbox">
                        <span class="text-sm text-gray-700">Uppercase Letters (A-Z)</span>
                      </label>
                      <label class="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" id="includeLowercase" checked class="form-checkbox">
                        <span class="text-sm text-gray-700">Lowercase Letters (a-z)</span>
                      </label>
                      <label class="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" id="includeNumbers" checked class="form-checkbox">
                        <span class="text-sm text-gray-700">Numbers (0-9)</span>
                      </label>
                      <label class="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" id="includeSymbols" class="form-checkbox">
                        <span class="text-sm text-gray-700">Special Characters (!@#$%^&*)</span>
                      </label>
                    </div>
                  </div>
                </div>

                <!-- Right Column -->
                <div class="space-y-6">
                  <!-- Password Type -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Password Type</label>
                    <select id="passwordType" class="w-full border rounded-lg px-3 py-2 bg-white">
                      <option value="random">Random Password</option>
                      <option value="memorable">Memorable Password</option>
                      <option value="pin">PIN Code</option>
                      <option value="pronounceable">Pronounceable</option>
                    </select>
                  </div>

                  <!-- Additional Options -->
                  <div class="space-y-3">
                    <label class="block text-sm font-medium text-gray-700">Additional Options</label>
                    <div class="space-y-3">
                      <label class="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" id="excludeSimilar" class="form-checkbox">
                        <span class="text-sm text-gray-700">Exclude similar characters (l, 1, I, 0, O)</span>
                      </label>
                      <label class="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" id="excludeAmbiguous" class="form-checkbox">
                        <span class="text-sm text-gray-700">Exclude ambiguous characters ({}, [], (), /, \, |, `, ~)</span>
                      </label>
                      <label class="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" id="avoidRepeating" class="form-checkbox">
                        <span class="text-sm text-gray-700">Avoid repeating characters</span>
                      </label>
                    </div>
                  </div>

                  <!-- Password History -->
                  <div class="space-y-2">
                    <label class="block text-sm font-medium text-gray-700">Recent Passwords</label>
                    <div id="passwordHistory" class="space-y-2 max-h-[120px] overflow-y-auto">
                      <!-- Password history items will be added here -->
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4">
              <button id="generatePasswordBtn" class="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2">
                <i data-lucide="key" class="w-4 h-4"></i>
                Generate Password
              </button>
              <button id="clearHistoryBtn" class="px-6 py-3 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors flex items-center justify-center gap-2">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
                Clear History
              </button>
            </div>
          </div>
        </div>
      <script>
        // Cryptographically secure random integer in [0, max), using the browser's
        // crypto.getRandomValues with rejection sampling so every value is equally likely.
        function secureRandomInt(max) {
          if (!(max > 0)) return 0;
          const limit = Math.floor(0x100000000 / max) * max;
          const buf = new Uint32Array(1);
          let x;
          do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= limit);
          return x % max;
        }
    // Initialize Lucide icons
    lucide.createIcons();

    // Initialize tool sections
    document.addEventListener('DOMContentLoaded', () => {
      renderToolSections('PASSWORD_GENERATOR_DATA');
    });

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', () => {
      // Elements
      const passwordOutput = document.getElementById('passwordOutput');
      const passwordStrength = document.getElementById('passwordStrength');
      const strengthText = document.getElementById('strengthText');
      const strengthBar = document.getElementById('strengthBar');
      const copyPassword = document.getElementById('copyPassword');
      const refreshPassword = document.getElementById('refreshPassword');
      const generatePasswordBtn = document.getElementById('generatePasswordBtn');
      const clearHistoryBtn = document.getElementById('clearHistoryBtn');
      const passwordLength = document.getElementById('passwordLength');
      const lengthValue = document.getElementById('lengthValue');
      const includeUppercase = document.getElementById('includeUppercase');
      const includeLowercase = document.getElementById('includeLowercase');
      const includeNumbers = document.getElementById('includeNumbers');
      const includeSymbols = document.getElementById('includeSymbols');
      const passwordType = document.getElementById('passwordType');
      const excludeSimilar = document.getElementById('excludeSimilar');
      const excludeAmbiguous = document.getElementById('excludeAmbiguous');
      const avoidRepeating = document.getElementById('avoidRepeating');
      const passwordHistory = document.getElementById('passwordHistory');

      // Password history storage
      let passwordHistoryData = JSON.parse(localStorage.getItem('passwordHistory') || '[]');

      // Character sets
      const charSets = {
        uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        lowercase: 'abcdefghijklmnopqrstuvwxyz',
        numbers: '0123456789',
        symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
        similar: 'l1I0O',
        ambiguous: '{}[]()/\\|`~'
      };

      // Update length display
      passwordLength.addEventListener('input', () => {
        lengthValue.textContent = passwordLength.value;
      });

      // Generate random password
      function generateRandomPassword(length, options) {
        let chars = '';
        
        if (options.uppercase) chars += charSets.uppercase;
        if (options.lowercase) chars += charSets.lowercase;
        if (options.numbers) chars += charSets.numbers;
        if (options.symbols) chars += charSets.symbols;
        
        if (options.excludeSimilar) {
          chars = chars.split('').filter(char => !charSets.similar.includes(char)).join('');
        }
        
        if (options.excludeAmbiguous) {
          chars = chars.split('').filter(char => !charSets.ambiguous.includes(char)).join('');
        }
        
        if (chars === '') {
          return 'Please select at least one character type';
        }
        
        let password = '';
        for (let i = 0; i < length; i++) {
          if (options.avoidRepeating && password.length > 0) {
            const lastChar = password[password.length - 1];
            const availableChars = chars.split('').filter(char => char !== lastChar);
            if (availableChars.length === 0) break;
            password += availableChars[secureRandomInt(availableChars.length)];
          } else {
            password += chars[secureRandomInt(chars.length)];
          }
        }
        
        return password;
      }

      // Generate memorable password
      function generateMemorablePassword(length) {
        const words = [
          'apple', 'banana', 'cherry', 'dragon', 'eagle', 'forest', 'garden', 'house',
          'island', 'jungle', 'knight', 'lemon', 'mountain', 'ocean', 'planet', 'queen',
          'river', 'sunset', 'tiger', 'umbrella', 'village', 'window', 'yellow', 'zebra'
        ];
        
        let password = '';
        while (password.length < length) {
          const word = words[secureRandomInt(words.length)];
          const number = secureRandomInt(1000);
          const symbol = '!@#$%^&*'[secureRandomInt(8)];
          
          password = word + number + symbol;
        }
        
        return password.substring(0, length);
      }

      // Generate PIN
      function generatePIN(length) {
        let pin = '';
        for (let i = 0; i < length; i++) {
          pin += secureRandomInt(10);
        }
        return pin;
      }

      // Generate pronounceable password
      function generatePronounceablePassword(length) {
        const vowels = 'aeiou';
        const consonants = 'bcdfghjklmnpqrstvwxyz';
        
        let password = '';
        for (let i = 0; i < length; i++) {
          if (i % 2 === 0) {
            password += consonants[secureRandomInt(consonants.length)];
          } else {
            password += vowels[secureRandomInt(vowels.length)];
          }
        }
        
        return password;
      }

      // Calculate password strength
      function calculateStrength(password) {
        let score = 0;
        
        // Length bonus
        if (password.length >= 8) score += 1;
        if (password.length >= 12) score += 1;
        if (password.length >= 16) score += 1;
        
        // Character variety bonus
        if (/[a-z]/.test(password)) score += 1;
        if (/[A-Z]/.test(password)) score += 1;
        if (/[0-9]/.test(password)) score += 1;
        if (/[^A-Za-z0-9]/.test(password)) score += 1;
        
        // Deduct for patterns
        if (/(.)\1{2,}/.test(password)) score -= 1; // Repeating characters
        if (/123|abc|qwe/i.test(password)) score -= 1; // Common patterns
        
        return Math.max(0, Math.min(5, score));
      }

      // Get strength info
      function getStrengthInfo(score) {
        const levels = [
          { text: 'Very Weak', color: 'bg-red-500', class: 'text-red-600' },
          { text: 'Weak', color: 'bg-orange-500', class: 'text-orange-600' },
          { text: 'Fair', color: 'bg-yellow-500', class: 'text-yellow-600' },
          { text: 'Good', color: 'bg-blue-500', class: 'text-blue-600' },
          { text: 'Strong', color: 'bg-green-500', class: 'text-green-600' },
          { text: 'Very Strong', color: 'bg-emerald-500', class: 'text-emerald-600' }
        ];
        
        return levels[score];
      }

      // Add to password history
      function addToHistory(password) {
        const historyItem = {
          id: Date.now(),
          password: password,
          timestamp: new Date().toLocaleString()
        };

        passwordHistoryData.unshift(historyItem);
        
        // Keep only last 10 items
        if (passwordHistoryData.length > 10) {
          passwordHistoryData = passwordHistoryData.slice(0, 10);
        }

        localStorage.setItem('passwordHistory', JSON.stringify(passwordHistoryData));
        renderPasswordHistory();
      }

      // Render password history
      function renderPasswordHistory() {
        passwordHistory.innerHTML = '';
        
        if (passwordHistoryData.length === 0) {
          passwordHistory.innerHTML = '<p class="text-xs text-gray-400 text-center py-2">No recent passwords</p>';
          return;
        }

        passwordHistoryData.forEach(item => {
          const historyItem = document.createElement('div');
          historyItem.className = 'p-2 bg-gray-50 border rounded text-xs hover:bg-gray-100 transition-colors cursor-pointer';
          historyItem.innerHTML = `
            <div class="flex items-center justify-between">
              <span class="font-mono text-gray-700">${item.password}</span>
              <button class="text-blue-600 hover:text-blue-800" onclick="copyToClipboard('${item.password}')">
                <i data-lucide="copy" class="w-3 h-3"></i>
              </button>
            </div>
          `;
          passwordHistory.appendChild(historyItem);
        });
        
        lucide.createIcons();
      }

      // Copy to clipboard
      function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
          // Show feedback
          const originalText = copyPassword.innerHTML;
          copyPassword.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i> Copied!';
          lucide.createIcons();
          setTimeout(() => {
            copyPassword.innerHTML = originalText;
            lucide.createIcons();
          }, 2000);
        });
      }

      // Generate password
      function generatePassword() {
        const length = parseInt(passwordLength.value);
        const type = passwordType.value;
        const options = {
          uppercase: includeUppercase.checked,
          lowercase: includeLowercase.checked,
          numbers: includeNumbers.checked,
          symbols: includeSymbols.checked,
          excludeSimilar: excludeSimilar.checked,
          excludeAmbiguous: excludeAmbiguous.checked,
          avoidRepeating: avoidRepeating.checked
        };

        let password = '';
        
        switch (type) {
          case 'random':
            password = generateRandomPassword(length, options);
            break;
          case 'memorable':
            password = generateMemorablePassword(length);
            break;
          case 'pin':
            password = generatePIN(length);
            break;
          case 'pronounceable':
            password = generatePronounceablePassword(length);
            break;
        }

        if (password === 'Please select at least one character type') {
          passwordOutput.textContent = password;
          passwordOutput.className = 'w-full p-4 border rounded-xl font-mono text-lg bg-red-50 text-red-600 min-h-[60px] flex items-center justify-center password-output';
          passwordStrength.classList.add('hidden');
          return;
        }

        passwordOutput.textContent = password;
        passwordOutput.className = 'w-full p-4 border rounded-xl font-mono text-lg bg-green-50 text-green-800 min-h-[60px] flex items-center justify-center password-output';
        
        // Calculate and display strength
        const strength = calculateStrength(password);
        const strengthInfo = getStrengthInfo(strength);
        
        strengthText.textContent = strengthInfo.text;
        strengthText.className = `font-medium ${strengthInfo.class}`;
        strengthBar.className = `strength-bar h-2 rounded-full transition-all duration-300 ${strengthInfo.color}`;
        strengthBar.style.width = `${(strength / 5) * 100}%`;
        passwordStrength.classList.remove('hidden');
        
        // Add to history
        addToHistory(password);
      }

      // Event listeners
      generatePasswordBtn.addEventListener('click', generatePassword);
      refreshPassword.addEventListener('click', generatePassword);
      
      copyPassword.addEventListener('click', () => {
        const password = passwordOutput.textContent;
        if (password && password !== 'Click "Generate Password" to create a secure password' && !password.startsWith('Please')) {
          copyToClipboard(password);
        }
      });

      clearHistoryBtn.addEventListener('click', () => {
        passwordHistoryData = [];
        localStorage.setItem('passwordHistory', JSON.stringify(passwordHistoryData));
        renderPasswordHistory();
      });

      // Initialize
      renderPasswordHistory();

      // Make copyToClipboard globally available for history items
      window.copyToClipboard = copyToClipboard;
    });
  </script>
{{< /rawhtml >}}
