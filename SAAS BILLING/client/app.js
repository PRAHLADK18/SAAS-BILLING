function login() {

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    if(email === "admin@gmail.com" &&
       password === "12345") {

        window.location.href =
        "dashboard.html";

    } else {

        alert("Invalid Login");

    }
}

function addBill() {

    let customer =
    document.getElementById("customer").value;

    let amount =
    document.getElementById("amount").value;

    let bills =
    JSON.parse(localStorage.getItem("bills"))
    || [];

    bills.push({
        customer: customer,
        amount: amount
    });

    localStorage.setItem(
        "bills",
        JSON.stringify(bills)
    );

    displayBills();
}

function displayBills() {

    let list =
    document.getElementById("billList");

    if(!list) return;

    let bills =
    JSON.parse(localStorage.getItem("bills"))
    || [];

    list.innerHTML = "";

    bills.forEach((bill) => {

        list.innerHTML += `
        <li>
            ${bill.customer}
            - ₹${bill.amount}
        </li>
        `;
    });
}

displayBills();