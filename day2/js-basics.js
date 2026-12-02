console.log("js-basics js");
const formatAUD = (amount) => {
  return "$" + amount.toLocaleString("en-AU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

console.log(formatAUD(1234.5));
// 2. Available slots
const slots = [
  { time: "9:00 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "11:00 AM", available: true },
  { time: "1:00 PM", available: false },
];

const availableSlots = slots.filter((slot) => slot.available);

console.log(availableSlots);
// 3. Clinic hours + isOpen
const clinicHours = {
  Monday: { open: 9, close: 18 },
  Tuesday: { open: 9, close: 18 },
  Wednesday: { open: 9, close: 18 },
  Thursday: { open: 9, close: 18 },
  Friday: { open: 9, close: 18 },
  Saturday: { open: 10, close: 16 },
  Sunday: null,
};

const isOpen = (day, hour) => {
  const hours = clinicHours[day];
  if (!hours) {
    return false;
  }
  return hour >= hours.open && hour < hours.close;
};

console.log(isOpen("Monday", 10));   
console.log(isOpen("Saturday", 17)); 
console.log(isOpen("Sunday", 11));   

const services = [
  { name: "General Checkup", price: 90 },
  { name: "Teeth Cleaning", price: 120 },
  { name: "Teeth Whitening", price: 350.5 },
  { name: "Filling", price: 180 },
];

for (const service of services) {
  console.log(`${service.name}: ${formatAUD(service.price)}`);
}
// 5. Total value of bookings
const bookings = [
  { patient: "Sam", service: "General Checkup", price: 90 },
  { patient: "Priya", service: "Teeth Cleaning", price: 120 },
  { patient: "Lee", service: "Filling", price: 180 },
];

const total = bookings.reduce((sum, booking) => sum + booking.price, 0);

console.log(`Total bookings: ${formatAUD(total)}`);
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});