const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	const pricecell = document.querySelectorAll(".price");
	let total =0;

	pricecell.forEach(cell =>{
		total+=Number(cell.textcontent);
	});

	 const table = document.querySelector("table");
    const newRow = document.createElement("tr");
    const newCell = document.createElement("td");

	  newCell.colSpan = 2;

    // Set total text
    newCell.textContent = "Total Price: " + total;

    // Append to row and table
    newRow.appendChild(newCell);
    table.appendChild(newRow);
  
};

getSumBtn.addEventListener("click", getSum);

