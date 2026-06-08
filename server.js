const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));
app.use(cors());

const MONGO_URI = "mongodb+srv://MarianaMendez_db_user:Mirandamimejoramiga1$@happysmileco.o6fph12.mongodb.net/?appName=HappySmileCo";

mongoose.connect(MONGO_URI)
  .then(() => console.log("Conectado exitosamente a MongoDB"))
  .catch(err => console.error("Error al conectar a MongoDB:", err));

const formulariopacientesSchema = new mongoose.Schema({
    id_paciente: Number,
    nombre: String,
    fecha_nac: String,
    género: String,
    tipo_sangre: String,
    telefono: Number,
    email: String,
    Alergias: String,
    peso: String,
    estatura: String,
    contacto_emergencia: Number
});
const formulariopacientes = mongoose.model('formulariopacientes', formulariopacientesSchema);

app.get('/api/formulariopacientes', async (req, res) => {
  try {
    const pacientes = await formulariopacientes.find();
    res.json(pacientes);
  } catch (error) {
    res.status(500).json({ error: "No se pudieron obtener los datos" });
  }
});

app.post('/api/formulariopacientes', async (req, res) => {
  try {
    const ultimoPaciente = await formulariopacientes.findOne().sort({ id_paciente: -1 });
    const siguienteId = ultimoPaciente ? ultimoPaciente.id_paciente + 1 : 1;
    const datosNuevos = { ...req.body, id_paciente: siguienteId };

    const nuevoPaciente = new formulariopacientes(datosNuevos);
    await nuevoPaciente.save();
    res.json({ mensaje: "Paciente guardado correctamente con ID: " + siguienteId });
  } catch (error){
      res.status(500).json({ error: "No se pudo registrar en la base de datos"});
  }
});

app.put('/api/formulariopacientes/:id', async (req, res) => {
  try {
    await formulariopacientes.findByIdAndUpdate(req.params.id, req.body);
    res.json({ mensaje: "Paciente actualizado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "No se pudo actualizar el paciente" });
  }
});

app.delete('/api/formulariopacientes/:id', async (req, res) => {
  try {
    await formulariopacientes.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Paciente eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "No se pudo eliminar el paciente" });
  }
});

const formulariopersonalSchema = new mongoose.Schema({
    id_empleado: Number,
    nombre_com: String,
    puesto: String,
    horario_entrada: String,
    horario_salida: String,
    sueldo: Number,
    comisiones: String,
    rfc: String,
    cedula: Number,
    direccion: String,
    telefono: Number,
    disponibilidad: String
});
const formulariopersonal = mongoose.model('formulariopersonal', formulariopersonalSchema);

app.get('/api/formulariopersonal', async (req, res) => {
  try {
    const personal = await formulariopersonal.find();
    res.json(personal);
  } catch (error) {
    res.status(500).json({ error: "No se pudieron obtener los datos de personal" });
  }
});

app.post('/api/formulariopersonal', async (req, res) => {
  try {
    const ultimoEmpleado = await formulariopersonal.findOne().sort({ id_empleado: -1 });
    const siguienteId = ultimoEmpleado ? ultimoEmpleado.id_empleado + 1 : 1;
    const datosNuevos = { ...req.body, id_empleado: siguienteId };

    const nuevoEmpleado = new formulariopersonal(datosNuevos);
    await nuevoEmpleado.save();
    res.json({ mensaje: "Empleado guardado correctamente con ID: " + siguienteId });
  } catch (error) {
    res.status(500).json({ error: "No se pudo registrar al empleado en la base de datos" });
  }
});

app.put('/api/formulariopersonal/:id', async (req, res) => {
  try {
    await formulariopersonal.findByIdAndUpdate(req.params.id, req.body);
    res.json({ mensaje: "Datos del empleado actualizados correctamente" });
  } catch (error) {
    res.status(500).json({ error: "No se pudo actualizar la información del empleado" });
  }
});

app.delete('/api/formulariopersonal/:id', async (req, res) => {
  try {
    await formulariopersonal.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Empleado eliminado correctamente de los registros" });
  } catch (error) {
    res.status(500).json({ error: "No se pudo eliminar al empleado" });
  }
});

const formulariofacturacionSchema = new mongoose.Schema({
    rfc_emisor: String,
    direccion_emisor: String,
    telefono: String,
    email: String,
    nombre_receptor: String,
    rfc_receptor: String,
    uso_cfdi: String,
    direccion_receptor: String,
    folio_fiscal: String,
    no_serie: String,
    lugar: String,
    fecha: String,
    hora: String,
    efecto: String,
    folio: Number,
    serie: String,
    regimen_fiscal: Number
});
const formulariofacturacion = mongoose.model('formulariofacturacion', formulariofacturacionSchema);

app.get('/api/formulariofacturacion', async (req, res) => {
  try {
    const facturas = await formulariofacturacion.find();
    res.json(facturas);
  } catch (error) {
    res.status(500).json({ error: "No se pudieron obtener las facturas" });
  }
});

app.post('/api/formulariofacturacion', async (req, res) => {
  try {
    const ultimaFactura = await formulariofacturacion.findOne().sort({ folio: -1 });
    const siguienteFolio = ultimaFactura ? ultimaFactura.folio + 1 : 1;
    const datosNuevos = { ...req.body, folio: siguienteFolio };

    const nuevaFactura = new formulariofacturacion(datosNuevos);
    await nuevaFactura.save();
    res.json({ mensaje: "Factura registrada con éxito. Folio autogenerado: " + siguienteFolio });
  } catch (error) {
    res.status(500).json({ error: "No se pudo registrar la factura" });
  }
});

app.put('/api/formulariofacturacion/:id', async (req, res) => {
  try {
    await formulariofacturacion.findByIdAndUpdate(req.params.id, req.body);
    res.json({ mensaje: "Factura modificada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "No se pudo actualizar la factura" });
  }
});

app.delete('/api/formulariofacturacion/:id', async (req, res) => {
  try {
    await formulariofacturacion.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Factura eliminada de los registros" });
  } catch (error) {
    res.status(500).json({ error: "No se pudo eliminar la factura" });
  }
});

const formulariocitasSchema = new mongoose.Schema({
    id_cita: Number,
    fecha_hora: String,
    paciente: String,
    dentista: String,
    motivo: String,
    sala: Number
});
const formulariocitas = mongoose.model('formulariocitas', formulariocitasSchema);

app.get('/api/formulariocitas', async (req, res) => {
  try {
    const citas = await formulariocitas.find();
    res.json(citas);
  } catch (error) {
    res.status(500).json({ error: "No se pudieron obtener las citas" });
  }
});

app.post('/api/formulariocitas', async (req, res) => {
  try {
    const ultimaCita = await formulariocitas.findOne().sort({ id_cita: -1 });
    const siguienteId = ultimaCita ? ultimaCita.id_cita + 1 : 1;
    const datosNuevos = { ...req.body, id_cita: siguienteId };

    const nuevaCita = new formulariocitas(datosNuevos);
    await nuevaCita.save();
    res.json({ mensaje: "Cita registrada con éxito. ID autogenerado: " + siguienteId });
  } catch (error) {
    res.status(500).json({ error: "No se pudo registrar la cita" });
  }
});

app.put('/api/formulariocitas/:id', async (req, res) => {
  try {
    await formulariocitas.findByIdAndUpdate(req.params.id, req.body);
    res.json({ mensaje: "Cita modificada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "No se pudo actualizar la cita" });
  }
});

app.delete('/api/formulariocitas/:id', async (req, res) => {
  try {
    await formulariocitas.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Cita eliminada de los registros" });
  } catch (error) {
    res.status(500).json({ error: "No se pudo eliminar la cita" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Servidor Backend corriendo en http://localhost:${PORT}`));