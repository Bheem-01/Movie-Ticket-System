// 2D ticket = Rs. 350
// 3D ticket = Rs. 500
// IMAX ticket = Rs. 700

// If student = yes, give 15% discount
// If age is below 12, give 50% discount
// If age is above 60, give 30% discount
// // If day is Saturday or Sunday, add Rs. 100 weekend charge

let form = document.querySelector(".Form");
let summaryPannel = document.querySelector(".right-pannel");

form.addEventListener("submit", function(event){
    event.preventDefault();

    const customerName = document.getElementById("name").value;
    const ticketType = document.getElementById("ticket-type").value;
    const student = document.getElementById("student").value;
    const age = Number(document.getElementById("age").value);
    const day = document.getElementById("day").value;
    const pop = document.getElementById("popcorn").value;

    let basePrice = 0;
    let ageDiscount = 0;
    let studentDiscount = 0;
    let weekendCharge = 0;
    
    if(ticketType === "2D"){
        basePrice = 350;
    }
    else if(ticketType === "3D"){
        basePrice = 500;
    }
    else if(ticketType === 'imax'){
        basePrice = 700;
    }

    if (age < 12) {
        ageDiscount = basePrice * 0.5;
    } else if (age >= 60) {
        ageDiscount = basePrice * 0.3;
    }

    if (student === "yes") {
        studentDiscount = basePrice * 0.15;
    }

    if (day === "Saturday" || day === "sunday") {
        weekendCharge = 100;
    }

    let popcornCharge = 0;
    if(pop === 'small'){
        popcornCharge = 150;
    }
    else if(pop === 'medium'){
        popcornCharge = 200;
    }
    else if(pop === 'large'){
        popcornCharge = 250;
    }
    else if(pop === 'no'){
        popcornCharge = 0;
    }

    const finalPrice = basePrice - ageDiscount - studentDiscount + weekendCharge + popcornCharge;

document.getElementById("summaryName").textContent = customerName;
document.getElementById("summaryTicket").textContent = ticketType;
document.getElementById("summaryBase").textContent = "Rs." + basePrice;
document.getElementById("summaryAge").textContent = "Rs." + ageDiscount;
document.getElementById("summaryStudent").textContent = "Rs." + studentDiscount;
document.getElementById("summaryWeekend").textContent = "Rs." + weekendCharge;
document.getElementById("summaryPopcorn").textContent = "Rs." + popcornCharge;
document.getElementById("summaryTotal").textContent = "Rs." + finalPrice;
});

//---------------------------------------------------------------------------
// let ticketType = '2D';
// switch (ticketType){
//     case "2D";
//     basePrice = 350;
//     break;

//     case "3D";
//     basePrice = 500;
//     break;

//     case "IMAX";
//     basePrice = 700;
//     break;

    //    default:
    //     basePrice = 350;
    // }



//-------------------------------------------------------------------------------
// // Your thinking after the user enters all details should be like this:
// Stop form refresh
// When the form submits, use the event object:
// form.addEventListener("submit", function(event) {
//     event.preventDefault();
// });

// Read user inputs
// Get:
// customer name
// ticket type
// student yes/no
// age
// day

// Decide base ticket price
// if (ticketType === "2D") basePrice = 350;
// else if (ticketType === "3D") basePrice = 500;
// else if (ticketType === "imax") basePrice = 700;

// Calculate age discount
// Keep this separate so you can show it in summary:
// let ageDiscount = 0;

// if (age < 12) {
//     ageDiscount = basePrice * 0.5;
// } else if (age >= 60) {
//     ageDiscount = basePrice * 0.3;
// }

// Calculate student discount
// let studentDiscount = 0;

// if (student === "yes") {
//     studentDiscount = basePrice * 0.15;
// }

// Calculate weekend charge
// let weekendCharge = 0;

// if (day === "Saturday" || day === "sunday") {
//     weekendCharge = 100;
// }

// Calculate final price
// Formula:
// finalPrice = basePrice - ageDiscount - studentDiscount + weekendCharge;

// So your full price logic is:
// const totalDiscount = ageDiscount + studentDiscount;
// const finalPrice = basePrice - totalDiscount + weekendCharge;
// Important bugs in your current code:
// let form = document.querySelector(".form");
// But in HTML your form class is:
// <form class="Form">
// So use:
// let form = document.querySelector(".Form");
// Also this:
// const ticketType = document.getElementById("ticket").value;
// should be:
// const ticketType = document.getElementById("ticket-type").value;
// And this:
// preventDefalut();
// should be:
// event.preventDefault();
// Think of the calculation as a pipeline:
// User Details
//    ↓
// Find Base Price
//    ↓
// Find Discounts
//    ↓
// Find Extra Charges
//    ↓
// Final Price
//    ↓
// Show Summary
// That is the correct mental model. Keep every amount separate first, then combine them at the end.
//-----------------------------------------------------------------------------------------------------------
