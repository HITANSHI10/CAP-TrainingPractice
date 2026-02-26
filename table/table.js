let table=document.createElement("table")
table.border = "1";

for(let i=0;i<5;i++){
    let row=document.createElement("tr")

    for(let j=0;j<5;j++){
        let cell=document.createElement("td")
        cell.textContent = (i + 1) + "," + (j + 1);
        row.append(cell);
    }
    table.append(row);
}

document.getElementById("table container").appendChild(table)