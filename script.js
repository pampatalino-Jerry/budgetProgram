// Global variables to store the budget and total spent.
let totalBudget = 0;
let totalSpent = 0;

// Get references to all the HTML elements we need to interact with.
// This makes the code cleaner and more efficient.
const totalBudgetInput = document.getElementById("total-budget");
const itemNameInput = document.getElementById("item-name");
const itemAmountInput = document.getElementById("item-amount");
const itemList = document.getElementById("item-list");
const totalSpentSpan = document.getElementById("total-spent");
const balanceSpan = document.getElementById("balance");

// --- Function to set the initial budget ---
function setBudget() {
  // Get the value from the budget input and convert it to a number.
  const budgetValue = parseFloat(totalBudgetInput.value);
  // Validate the input to ensure it's a positive number.
  if (isNaN(budgetValue) || budgetValue < 0) {
    alert("Please enter a valid positive number for your budget.");
    return; // Stop the function if the input is invalid.
  }
  // Update the global totalBudget variable.
  totalBudget = budgetValue;
  // Call the updateSummary function to display the new balance.
  updateSummary();
}

// --- Function to add a new item to the list ---
function addItem() {
  // Get and clean up the item name and amount from the input fields.
  const itemName = itemNameInput.value.trim();
  const itemAmount = parseFloat(itemAmountInput.value);

  // Validate the inputs to ensure they are not empty and are positive.
  if (itemName === "" || isNaN(itemAmount) || itemAmount <= 0) {
    alert("Please enter a valid item name and amount.");
    return; // Stop the function if the inputs are invalid.
  }

  // Create a new list item (li) HTML element.
  const listItem = document.createElement("li");
  // Use a data attribute to store the item's amount on the element itself.
  // This is a reliable way to access the value later when removing the item.
  listItem.dataset.amount = itemAmount;

  // Create a span element to hold the item's name and amount for display.
  const itemInfo = document.createElement("span");
  // Set the text content of the span, formatted to two decimal places.
  itemInfo.textContent = `${itemName} - $${itemAmount.toFixed(2)}`;

  // Create a button element for removing the item.
  const removeBtn = document.createElement("button");
  // Set the button's text.
  removeBtn.textContent = "Remove";
  // Add a CSS class for styling the button.
  removeBtn.classList.add("remove-btn");
  // Set an event handler for the button's click event.
  // This anonymous function calls removeItem() and passes a reference to the list item.
  removeBtn.onclick = function () {
    removeItem(listItem);
  };

  // Append the item information and the remove button to the list item.
  listItem.appendChild(itemInfo);
  listItem.appendChild(removeBtn);

  // Append the completed list item to the unordered list in the HTML.
  itemList.appendChild(listItem);

  // Add the new item's amount to the total spent.
  totalSpent += itemAmount;
  // Call the updateSummary function to show the new totals.
  updateSummary();

  // Clear the input fields for the next entry.
  itemNameInput.value = "";
  itemAmountInput.value = "";
}

// --- Function to remove an item from the list ---
function removeItem(itemElement) {
  // Retrieve the amount of the item to be removed from its data attribute.
  const amountToRemove = parseFloat(itemElement.dataset.amount);

  // Subtract the amount from the total spent, effectively returning it to the budget.
  totalSpent -= amountToRemove;

  // Remove the entire list item element from the page.
  itemElement.remove();

  // Call the updateSummary function to update the displayed totals.
  updateSummary();
}

// --- Function to update the summary display (total spent and balance) ---
function updateSummary() {
  // Calculate the remaining balance.
  const remainingBalance = totalBudget - totalSpent;

  // Update the text content of the total spent span, formatted to two decimal places.
  totalSpentSpan.textContent = `$${totalSpent.toFixed(2)}`;
  // Update the text content of the remaining balance span.
  balanceSpan.textContent = `$${remainingBalance.toFixed(2)}`;

  // Check if the user is over budget (remaining balance is negative).
  if (remainingBalance < 0) {
    // If so, add the 'over-budget' class for red text and remove the 'within-budget' class.
    balanceSpan.classList.add("over-budget");
    balanceSpan.classList.remove("within-budget");
  } else {
    // Otherwise, add the 'within-budget' class for green text and remove the 'over-budget' class.
    balanceSpan.classList.add("within-budget");
    balanceSpan.classList.remove("over-budget");
  }
}
