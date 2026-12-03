const rovars = [
    {
        id:"R 01", ZONE:"Library", status:"Online", battery: 92, temperature: 32, sonar: 150, speed: 1.2
    },
    {
        id:"R 02", ZONE:"R Block", status:"Online", battery: 85, temperature: 31, sonar: 120, speed: 1.3
    },
    {
        id:"R 03", ZONE:"F Block", status:"Online", battery: 88, temperature: 37, sonar: 140, speed: 1.1
    },
    {
        id:"R 04", ZONE:"C Block", status:"Online", battery: 86, temperature: 30, sonar: 160, speed: 1.4
    },
    {
        id:"R 05", ZONE:"S Block", status:"Online", battery: 76, temperature: 29, sonar: 110, speed: 1.2
    },
    {
        id:"R 06", ZONE:"M Block", status:"Online", battery: 91, temperature: 34, sonar: 170, speed: 1.7
    },
    {
        id:"R 07", ZONE:"C Block", status:"Online", battery: 89, temperature: 35, sonar: 180, speed: 1.4
    }
]
let selectedRovar = rovars[0];
let historyData = [];

function updateClock() {
    
    const clock = document.getElementById("clock");

    if(clock) clock .textContent = new Date().toLocaleTimeString();
    
}
updateClock();

setInterval(updateClock, 1000);

function renderFleet()
{
    const body = document.getElementById("fleet-body");

    const search = document.getElementById("search");

    const row = document.getElementById();
}
row.innerHTML = `
<td>${rovar.id}<td>
<td>${rovar.zone}<td>
<td>${rovar.status}<td>
<td>${rovar.battery}<td>
<td>${rovar.temperature}<td>
<td>${rovar.sonar}<td>
<td>${rovar.speed}<td>`;
row.addEventListener("click", () => {
    selectedRovar = rovar;
    renderHistory();
})

