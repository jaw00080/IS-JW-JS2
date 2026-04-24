
console.log("File begin")

function processSentence() {

    console.log("processSentence begin")
    
    let input = document.getElementById("sent").value; // needs .value to take the text input.

    input = input.trim(); // Trims whitespace

    let words = input.split(" "); // Splits it into separate words.

    const numbers = []; // numbers are put in an array.
    const nonNumbers = []; // non-numbers put in an array.

    console.log("forEach begin")

    words.forEach(function(word) { // For each word in the sentence checks if it is not a number the push it to the right array.

        if (!isNaN(word)) {
            numbers.push(word);
        } else {
            nonNumbers.push(word);
        }
        
    });

    console.log("forEach end")
    
    console.log("number sort begin")

    numbers.sort(function(a, b) { // Sorts the numbers by checking if a number is bigger than the other.
        return Number(a) - Number(b);
    });

    console.log("number sort end")

    nonNumbers.sort(); // Sorts words

    displayList("numbersList", numbers); // Calls the functions and passing in the data.
    displayList("wordsList", nonNumbers);

    console.log("processSentence end")

}

function displayList(listId, array) { // Passes in the lists and arrays.

    console.log("displayList begin")

    const list = document.getElementById(listId); // Puts a variable to the lists.

    list.innerHTML = ""; // Clears the list.

    array.forEach(function(item) {
        let li = document.createElement("li"); // Makes a new li element.
        li.innerText = item; // Puts "item" as the inner text on the li.
        list.appendChild(li); // Puts the li into the ul element.
    });

    console.log("displayList end")
}

console.log("File end")