const express = require('express');
const router = express.Router();

let usuario = [
  { id: 1, nombre_completo: 'usuario Nelson', correo: 'nelson@gmail.com', tipo_usuario: 'Usuario', fecha_registro: '23/05/2025', estado_cuenta: 'Activo' },
]; // Simulación de base de datos en memoria

router.post('/', (req, res) => {
  const { nombre_completo, correo, tipo_usuario, fecha_registro, estado_cuenta } = req.body;

  if (!nombre_completo || !correo || !tipo_usuario || !fecha_registro || !estado_cuenta) {
    return res.status(400).json({ ok: false, mensaje: 'Todos los campos son requeridos' });
  }

  const nuevoestudiante = {
    id: usuario.length + 1,
    nombre_completo,
    correo,
    tipo_usuario,
    fecha_registro,
    estado_cuenta,
    
  };

  usuario.push(nuevoestudiante);
  //res.status(201).json({ ok: true, mensaje: 'Usuario guardado correctamente' });
  res.status(201).json(nuevoestudiante);
});

router.get('/', (req, res) => {
  res.json(usuario);
});

// Actualizar usuario por ID
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre_completo, correo, tipo_usuario, fecha_registro, estado_cuenta } = req.body;

  const index = usuario.findIndex(m => m.id === id);
  if (index === -1) return res.status(404).json({ error: "notificacion no encontrado" });

  usuario[index].nombre_completo = nombre_completo;
  usuario[index].correo = correo;
  usuario[index].tipo_usuario = tipo_usuario;
  usuario[index].fecha_registro = fecha_registro;
  usuario[index].estado_cuenta = estado_cuenta;
  res.json(usuario[index]);
});

// Eliminar usuario por ID
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = usuario.findIndex(m => m.id === id);
  if (index === -1) return res.status(404).json({ error: "usuario no encontrado" });

  const estudianteEliminado = usuario.splice(index, 1);
  res.json(estudianteEliminado[0]);
});

module.exports = router;
