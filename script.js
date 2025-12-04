const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {

    // Use Element.querySelectorAll() → get all prices
    const priceList = document.querySelectorAll(".prices");

    let total = 0;

    // Add all prices
    priceList.forEach(price => {
        total += Number(price.textContent);
    });

    // Create a new row
    const row = document.createElement("tr");

    // Create a single cell
    const cell = document.createElement("td");

    // Make the cell span across 2 columns
    cell.colSpan = 2;

    // Add text
    cell.textContent = "Total Price: " + total;

    // Append cell into row
    row.appendChild(cell);

    // Append row to table
    const table = document.querySelector("table");
    table.appendChild(row);
};

getSumBtn.addEventListener("click", getSum);
