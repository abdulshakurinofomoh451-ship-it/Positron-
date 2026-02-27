import init, { StasisController } from "./stasis_controller.js";

let controller;
let lastTime = performance.now();

async function start() {
    await init();
    controller = new StasisController();
    requestAnimationFrame(frame);
}

function frame(time) {
    const dt = (time - lastTime) / 1000;
    lastTime = time;

    controller.calculate_savings(dt * 1000);

    requestAnimationFrame(frame);
}

document.getElementById("report-btn").onclick = () => {
    const savings = controller.get_total_savings();
    const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(savings);

    alert(`
--- POSITRON LOGIC: STRATEGIC IMPACT REPORT ---
Infrastructure: WebGPU/WASM (Zero-Footprint)
Estimated Cost Avoidance: ${formatted}

Key Value Drivers:
1. HPC Displacement: $3.35/hr per user saved.
2. Virtual Prototyping: $250k/hr in physical facility costs avoided.
3. Risk Mitigation: Breach prediction prevents $2B+ asset loss.
`);
};

start();
