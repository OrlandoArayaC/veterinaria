const fs = require("fs");

const registrar = (nombre, edad, tipo, color, enfermedad) => {
  const citas = JSON.parse(fs.readFileSync("citas.json", "utf8"));
  citas.push({ nombre, edad, tipo, color, enfermedad });
  fs.writeFileSync("citas.json", JSON.stringify(citas, null, 2));
  console.log("✅ Cita registrada con éxito");
};

const leer = () => {
  const citas = JSON.parse(fs.readFileSync("citas.json", "utf8"));
  console.log("📋 Citas registradas:");
  console.log(citas);
};

module.exports = { registrar, leer };
