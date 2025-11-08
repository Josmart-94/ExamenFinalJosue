import { Vehiculo15Model } from '../models/vehiculo15.js';

export const Vehiculo15Controller = {
  async index(req, res) {
    try {
      const vehiculos = await Vehiculo15Model.findAll();
      res.render('index15', { vehiculos });
    } catch (err) {
      res.status(500).send('Error al listar: ' + err.message);
    }
  },
  newForm(req, res) {
    res.render('vehiculo15', { vehiculo: null, action: '/vehiculos', method: 'POST', title: 'Nuevo Vehículo' });
  },
  async create(req, res) {
    try {
      const { marca, modelo, precio, cantidad } = req.body;
      await Vehiculo15Model.create({ marca, modelo, precio: Number(precio), cantidad: Number(cantidad) });
      res.redirect('/vehiculos');
    } catch (err) {
      res.status(500).send('Error al crear: ' + err.message);
    }
  },
  async show(req, res) {
    try {
      const vehiculo = await Vehiculo15Model.findById(req.params.id);
      if (!vehiculo) return res.status(404).send('No encontrado');
      res.render('show15', { vehiculo });
    } catch (err) {
      res.status(500).send('Error al mostrar: ' + err.message);
    }
  },
  async editForm(req, res) {
    try {
      const vehiculo = await Vehiculo15Model.findById(req.params.id);
      if (!vehiculo) return res.status(404).send('No encontrado');
      res.render('vehiculo15', { vehiculo, action: `/vehiculos/${vehiculo.ID_VEHICULO_15}?_method=PUT`, method: 'POST', title: 'Editar Vehículo' });
    } catch (err) {
      res.status(500).send('Error al editar: ' + err.message);
    }
  },
  async update(req, res) {
    try {
      const { marca, modelo, precio, cantidad } = req.body;
      const ok = await Vehiculo15Model.update(req.params.id, { marca, modelo, precio: Number(precio), cantidad: Number(cantidad) });
      if (!ok) return res.status(404).send('No encontrado');
      res.redirect('/vehiculos');
    } catch (err) {
      res.status(500).send('Error al actualizar: ' + err.message);
    }
  },
  async remove(req, res) {
    try {
      const ok = await Vehiculo15Model.remove(req.params.id);
      if (!ok) return res.status(404).send('No encontrado');
      res.redirect('/vehiculos');
    } catch (err) {
      res.status(500).send('Error al eliminar: ' + err.message);
    }
  }
};
