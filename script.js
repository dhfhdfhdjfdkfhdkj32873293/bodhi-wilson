// This file sends the user's question to Python and shows the AI response. 
async function askAI() { 
 const userInput = document.getElementById("userInput").value;  const responseBox = document.getElementById("responseBox"); 
 if (userInput.trim() === "") { 
 responseBox.innerText = "Please type a question first.";  return; 
 } 
 responseBox.innerText = "Thinking..."; 
 try { 
 const response = await fetch("/ask", { 
 method: "POST", 
 headers: { 
 "Content-Type": "application/json" 
 }, 
 body: JSON.stringify({ 
 message: userInput 
 }) 
 }); 
 const data = await response.json(); 
 responseBox.innerText = data.reply; 
 } catch (error) { 
 responseBox.innerText = "Something went wrong. Check that app.py is running."; 
 console.error(error); 
 } 
}
