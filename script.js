function addEmployee() {

    let name = document.getElementById("empName").value;

    if(name===""){
        alert("Enter employee name");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML =
        name +
        ' <button onclick="this.parentElement.remove()">Delete</button>';

    document.getElementById("employeeList").appendChild(li);

    document.getElementById("empName").value="";
}