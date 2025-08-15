let todoItems = [];
let running = true;

function addItem() {
  let newItem = prompt("Enter a new to-do item:");
  todoItems.push(newItem);
  console.log("'" + newItem + "' was added to the list.");
}

function removeItem() {
  let indexToRemove = prompt("Enter the index of the item to remove:");
  let removedItem = todoItems.splice(indexToRemove, 1);
  console.log("'" + removedItem[0] + "' was removed.");
}

function displayItems() {
  console.log("--- To-Do List ---");
  for (let i = 0; i < todoItems.length; i++) {
    console.log(i + ": " + todoItems[i]);
  }
  console.log("------------------");
}

while (running) {
  let action = prompt("Choose an action: add, remove, display, or quit");

  if (action === "add") {
    addItem();
  } else if (action === "remove") {
    removeItem();
  } else if (action === "display") {
    displayItems();
  } else if (action === "quit") {
    running = false;
    console.log("Exiting the to-do list manager.");
  } else {
    console.log("Invalid action. Please try again.");
  }
}
