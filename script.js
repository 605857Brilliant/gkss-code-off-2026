// ======================================
// CODE OFF 2026
// Operation Access
// script.js (FIXED & OPTIMIZED)
// ======================================

const progressBar = document.getElementById("progressBar");
const terminalText = document.getElementById("terminalText");
const gameArea = document.getElementById("gameArea");
const startButton = document.getElementById("startButton");

startButton.addEventListener("click", startChallenge);

// ======================================
// START
// ======================================
function startChallenge() {
    terminalText.classList.add("hidden");
    gameArea.classList.remove("hidden");
    bootSequence();
}

// ======================================
// BOOT ANIMATION
// ======================================
function bootSequence() {
    progressBar.style.width = "5%";

    gameArea.innerHTML = `
        <h2>Authenticating...</h2>
        <br>
        <p>> Connecting to GKSS Secure Network...</p>
        <p>> Loading Security Protocols...</p>
        <p>> Verifying Candidate...</p>
        <p>> Accessing Encryption Layer...</p>
    `;

    setTimeout(loadLayer1, 2500);
}

// ======================================
// LAYER 1 (Fixed Duplicate)
// ======================================
function loadLayer1() {
    progressBar.style.width = "33%";

    gameArea.innerHTML = `
        <h2>Security Layer 1</h2>
        <h3>Pattern Cipher</h3>
        <br>
        <p>Every <strong>prime-positioned</strong> letter has been shifted <strong>forward</strong> through the alphabet.</p>
        <br>
        <p>Every <strong>non-prime-positioned</strong> letter has been shifted <strong>backward</strong>.</p>
        <br>
        <p>Decode the encrypted message below to reveal the instructions for the next security layer.</p>
        <br>
        <h3>Encrypted Message</h3>
        <br>
        <div style="
            padding:20px;
            border:1px solid #00ff88;
            border-radius:8px;
            margin-bottom:20px;
            font-size:1.2rem;
            letter-spacing:2px;
            text-align:center;
        ">
            GJOF UIF DJUJFT
        </div>

        <input id="layer1Answer" placeholder="Enter the decoded message...">
        <br><br>
        <button onclick="checkLayer1()">VERIFY</button>
        <br><br>
        <div id="layer1Feedback"></div>
    `;
}

// ======================================
// CHECK LAYER 1
// ======================================
function checkLayer1() {
    const answer = document.getElementById("layer1Answer").value.trim().toUpperCase();
    const feedback = document.getElementById("layer1Feedback");

    if (answer === "FIND THE CITIES") {
        feedback.innerHTML = `
            <p class="success">✔ ACCESS GRANTED</p>
            <br>
            <p>Decryption successful.</p>
            <p>Loading Security Layer 2...</p>
        `;
        setTimeout(loadLayer2, 2000);
    } else {
        feedback.innerHTML = `
            <p class="error">✖ ACCESS DENIED</p>
            <br>
            <p>Incorrect decryption. Check the prime and non-prime letter shifts and try again.</p>
        `;
    }
}

// ======================================
// LAYER 2
// ======================================
function loadLayer2() {
    progressBar.style.width = "66%";

    gameArea.innerHTML = `
        <h2>Security Layer 2</h2>
        <h3>Belgian City Encryption</h3>
        <br>
        <p>Decode the clues below and identify the three Belgian cities.</p>
        <br>
        <label>City 1</label>
        <input id="city1">
        <br><br>
        <label>City 2</label>
        <input id="city2">
        <br><br>
        <label>City 3</label>
        <input id="city3">
        <br><br>
        <button onclick="checkLayer2()">VERIFY CITIES</button>
        <br><br>
        <div id="layer2Feedback"></div>
    `;
}

// ======================================
// LAYER 2 - WITH ACTIVE CLUES
// ======================================
function loadLayer2() {
    progressBar.style.width = "66%";

    gameArea.innerHTML = `
        <h2>Security Layer 2</h2>
        <h3>Belgian City Encryption</h3>
        <br>
        <p>
            The mainframe database has been locked. Decode the three encrypted 
            intelligence markers below to identify the targeted Belgian cities.
        </p>
        <br>

        <div style="
            text-align: left; 
            background: rgba(0, 30, 15, 0.6); 
            padding: 15px; 
            border-left: 3px solid #00ff88; 
            margin-bottom: 25px;
            font-size: 0.95rem;
            line-height: 1.6;
        ">
            <strong>[CLUE 01 // RIDDLE]:</strong><br>
            "I am the administrative heart of Europe, where the comic strip trails meet the grand architecture of the Grand Place."
            <br><br>
            
            <strong>[CLUE 02 // GEOLOCATION PATH]:</strong><br>
            "Intercepted Satellite Ping: 51°13'N, 4°24'E. Known historically for its massive global diamond trade hub."
            <br><br>
            
            <strong>[CLUE 03 // CRYPTO HASH]:</strong><br>
            "MD5 Hash Signature: <code style='color: #7effc4;'>7360212001ee6610fb237e2210b3bc55</code><br>
            De-hash hint: Capital of West Flanders, famous for its winding canals and medieval streets."
        </div>

        <label>City 1 Signature</label>
        <input id="city1" placeholder="Enter decoded city name...">
        <br><br>

        <label>City 2 Signature</label>
        <input id="city2" placeholder="Enter decoded city name...">
        <br><br>

        <label>City 3 Signature</label>
        <input id="city3" placeholder="Enter decoded city name...">
        <br><br>

        <button onclick="checkLayer2()">VERIFY CITIES</button>
        <br><br>
        <div id="layer2Feedback"></div>
    `;
}

function checkLayer2() {
    const city1 = document.getElementById("city1").value.trim().toUpperCase();
    const city2 = document.getElementById("city2").value.trim().toUpperCase();
    const city3 = document.getElementById("city3").value.trim().toUpperCase();
    
    // CHANGED: Fixed selector to target layer2Feedback
    const feedback = document.getElementById("layer2Feedback");

    if (city1 === "BRUSSELS" && city2 === "ANTWERP" && city3 === "BRUGES") {
        feedback.innerHTML = `
            <p class="success">
                ✔ ACCESS GRANTED
            </p>
            <br>
            <p>
                Belgian city database successfully decrypted.
            </p>
            <p>
                Proceeding to the final security layer...
            </p>
        `;

        setTimeout(loadLayer3, 2000);
    }
    else {
        feedback.innerHTML = `
            <p class="error">
                ✖ ACCESS DENIED
            </p>
            <br>
            <p>
                One or more city names are incorrect.
            </p>
            <p>
                Review your answers and try again.
            </p>
        `;
    }
}
// ======================================
// LAYER 3
// ======================================
function loadLayer3() {
    progressBar.style.width = "100%";

    gameArea.innerHTML = `
        <h2>Security Layer 3</h2>
        <h3>ASCII Encryption</h3>
        <br>
        <p>Excellent work! You have successfully identified the three Belgian cities.</p>
        <br>
        <p>Your final task is to convert each city name into its <strong>ASCII values</strong>.</p>
        <br>
        <div style="border:1px solid #00ff88; border-radius:8px; padding:15px; text-align:left; margin-bottom:20px;">
            <strong>Example Conversion:</strong><br>
            CAT → 67 65 84
        </div>
        <p><strong>Password Rule:</strong> Convert the <strong>first letter</strong> of each city into its ASCII value, then concatenate them together.</p>
        <br>
        <input id="password" placeholder="Enter the final password...">
        <br><br>
        <button onclick="checkLayer3()">VERIFY PASSWORD</button>
        <br><br>
        <div id="layer3Feedback"></div>
    `;
}

function checkLayer3() {
    const password = document.getElementById("password").value.trim();
    const feedback = document.getElementById("layer3Feedback");

    if (password === "666566") {
        feedback.innerHTML = `
            <p class="success">✔ ACCESS GRANTED</p>
            <br>
            <p>Password verified successfully. Redirecting...</p>
        `;
        setTimeout(showSuccessScreen, 2000);
    } else {
        feedback.innerHTML = `
            <p class="error">✖ ACCESS DENIED (PLEASE REMOVE ALL SPACES)</p>
            <br>
            <p>Incorrect password. Check your ASCII conversion rules.</p>
        `;
    }
}

// ======================================
// SUCCESS SCREEN (WITH ASCII EXPLANATION)
// ======================================
function showSuccessScreen() {
    // Safely retrieve the inputs from Layer 2 and Layer 3 before rewriting the DOM
    const c1 = document.getElementById("city1") ? document.getElementById("city1").value.trim().toUpperCase() : "BRUSSELS";
    const c2 = document.getElementById("city2") ? document.getElementById("city2").value.trim().toUpperCase() : "ANTWERP";
    const c3 = document.getElementById("city3") ? document.getElementById("city3").value.trim().toUpperCase() : "BRUGES";
    const finalPassword = document.getElementById("password") ? document.getElementById("password").value.trim() : "666566";

    // Calculate ASCII values dynamically for the verification display
    const ascii1 = c1.charCodeAt(0) || 66;
    const ascii2 = c2.charCodeAt(0) || 65;
    const ascii3 = c3.charCodeAt(0) || 66;

    gameArea.innerHTML = `
        <h2>Authentication Complete</h2>
        <br>
        <p class="success">
            ✔ ACCESS GRANTED
        </p>
        <br>
        <p>
            Congratulations! You have successfully completed the <strong>Code Off 2026 Closing Challenge.</strong>
        </p>
        <br>

        <!-- Dynamic Cryptographic Walkthrough Explanation -->
        <div style="
            text-align: left; 
            background: rgba(0, 30, 15, 0.6); 
            padding: 20px; 
            border: 1px dashed #00ff88; 
            border-radius: 8px;
            margin-bottom: 25px;
            font-size: 0.95rem;
            line-height: 1.6;
        ">
            <strong style="color: #7effc4;">[DECODING METHOD VERIFICATION]</strong><br>
            Below is the systemic translation map used to construct your unique entry signature:<br><br>
            
            <ul>
                <li><strong>City 01:</strong> ${c1} → First Letter: <code>'${c1.charAt(0)}'</code> → ASCII Value: <code>${ascii1}</code></li>
                <li><strong>City 02:</strong> ${c2} → First Letter: <code>'${c2.charAt(0)}'</code> → ASCII Value: <code>${ascii2}</code></li>
                <li><strong>City 03:</strong> ${c3} → First Letter: <code>'${c3.charAt(0)}'</code> → ASCII Value: <code>${ascii3}</code></li>
            </ul>
            <br>
            <strong>Concatenated Key Result:</strong> <code>${ascii1}${ascii2}${ascii3}</code>
        </div>

        <hr style="border: 0; border-top: 1px solid #00ff88; margin: 20px 0;">

        <h3>Submission Details</h3>
        <br>
        <p>
            Please fill in your authentic student parameters below before capturing your confirmation snapshot.
        </p>
        <br>

        <label>First Name</label>
        <input type="text" id="submissionFirstName" placeholder="Enter your first name">
        <br><br>

        <label>Surname</label>
        <input type="text" id="submissionSurname" placeholder="Enter your surname">
        <br><br>

        <label>Student Number</label>
        <input type="text" id="submissionStudentId" placeholder="Enter your student number">
        <br><br>

        <label>Final Password</label>
        <input type="text" value="${finalPassword}" readonly style="color: #7effc4; font-weight: bold;">
        <br><br>

        <hr style="border: 0; border-top: 1px solid #00ff88; margin: 20px 0;">
        <br>

        <div style="background: rgba(255, 98, 98, 0.1); padding: 15px; border-radius: 6px; border: 1px solid #ff6262; margin-bottom: 20px;">
            <p>📸 <strong>CRITICAL ACTION REQUIRED:</strong> Take a clear screenshot of this completed page view.</p>
        </div>

        <p>Then email your verification file directly to the organizers at:</p>
        <p style="color: #7effc4; font-size: 1.1rem; margin: 10px 0; font-weight: bold;">geekulchaBCi@gmail.com</p>
        
        <p>Ensure your submission bundle strictly contains:</p>
        <ul style="margin-left: 30px; line-height: 2; margin-top: 10px; text-align: left;">
            <li>Your First Name</li>
            <li>Your Surname</li>
            <li>Your Student Number / ID</li>
            <li>Your Final Decrypted Password (${finalPassword})</li>
            <li>The absolute, visible screenshot of this layout view</li>
        </ul>

        <br>
        <p style="font-style: italic; color: #7effc4;">
            Once verified by the administrative panel, your credentials will be whitelisted, while the judges make the final review. A massive congratulations to the winners, and from the GKSS Team,<strong>Thank You</strong> for participating in the 2026 Code Off Challenge. Until we meet again...
        </p>
        <br><br>

        <button onclick="restartGame()">Restart Challenge</button>
    `;
}
function restartGame() {
    location.reload();
}
