function updateClock() {
    const now = new Date();
    
    // وقت اپ ڈیٹ کرنے کے لیے
    document.getElementById('hours').innerText = now.getHours().toString().padStart(2, '0');
    document.getElementById('minutes').innerText = now.getMinutes().toString().padStart(2, '0');
    document.getElementById('seconds').innerText = now.getSeconds().toString().padStart(2, '0');

    // تاریخ اپ ڈیٹ کرنے کے لیے
    const options = { month: 'long', day: 'numeric', year: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', options);
    
    // یقینی بنائیں کہ HTML میں id="date" والا ایلیمنٹ موجود ہے
    if(document.getElementById('date')){
        document.getElementById('date').innerText = dateString;
    }
}

// ہر ایک سیکنڈ (1000ms) بعد گھڑی چلانے کے لیے
setInterval(updateClock, 1000);
updateClock(); // پیج لوڈ ہوتے ہی گھڑی چلانے کے لیے


document.getElementById('Palindrome').onclick = function() {
    let str = document.getElementById('input').value.toLowerCase();
    let reverse = str.split('').reverse().join('');
    let isPalin = (str === reverse) ? 'is a  palindrome' : 'is Not a Palindorme'
    document.getElementById('result').innerText = `Result: ${isPalin}` 
}
let targetNumber = 0;
document.getElementById('Randomize').onclick = function() {
    targetNumber= Math.floor(Math.random() * 100) + 1;
    document.getElementById('second-result').innerText = '"Number Generated! Now Guess.";'
} 
document.getElementById ('Guess').onclick = function() {

    let userGuess = Number(document.getElementById ('guess-input') .value);
    if (userGuess === targetNumber){
        document.getElementById('second-result').innerText = 'Congratulations! Your guess is correct.'
    }else {
         document.getElementById('second-result').innerText = 'Wrong guess! Try again.'
    }
}

document.getElementById('add-to-array').onclick = function() {
    let inputField = document.getElementById('array-input')
    let newNumber = Number(inputField.value);
    if (inputField.value !== ''){
        myNumbers.push(newNumber);
        inputField.value  = '';
        alert('Number added to list!')
    } else {
        alert('Please enter a number first')
    }
}


let myNumbers =  [10,55,20,80,5,90]
document.getElementById('Calculate Average').onclick = function () {
    let sum = myNumbers.reduce((a,b) => a+b,0)
    let avg = sum / myNumbers.length;
    document.getElementById('third-result').innerText = `Total: ${sum} | Avg: ${avg.toFixed(2)}`;
};
document.getElementById('Filter').onclick = function() {
    let filtered = myNumbers.filter(num => num > 50);
    document.getElementById('third-result').innerText = `Number > 50: ${filtered.join (', ')}`
};

let count = 0;
const counterDisplay = document.getElementById('result-counter')
document.getElementById('plus').onclick = () => {
    count++;
    counterDisplay.innerText =  count;
};
document.getElementById('miniz').onclick = () => {
    if(count > 0) count--;
    counterDisplay.innerText = count;
};
document.getElementById('Add-task').onclick = function() {
    let taskInput = document.getElementById('todo-input');
    let taskValue = taskInput.value;
    let taskList = document.getElementById('task-list');

    if (taskValue.trim() !== "") {
        let li = document.createElement('li');
        
        // 1. li کو فلیکس بنائیں تاکہ بٹن آخر میں چلا جائے
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        li.style.marginBottom = "5px";

        // 2. ٹاسک کا ٹیکسٹ ایک الگ اسپن میں رکھیں
        let span = document.createElement('span');
        span.innerText = taskValue;

        // 3. ڈیلیٹ بٹن بنائیں اور سائز چھوٹا رکھیں
        let deleteBtn = document.createElement('button');
        deleteBtn.innerText = "Delete";
        
        // چھوٹا سائز اور اسٹائل
        deleteBtn.style.padding = "2px 8px";
        deleteBtn.style.fontSize = "12px";
        deleteBtn.style.backgroundColor = "#ff4d4d";
        deleteBtn.style.color = "white";
        deleteBtn.style.border = "none";
        deleteBtn.style.borderRadius = "4px";
        deleteBtn.style.cursor = "pointer";

        deleteBtn.onclick = function() {
            li.remove();
        };

        // سب چیزوں کو li میں جوڑیں
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);

        taskInput.value = '';
    }
};