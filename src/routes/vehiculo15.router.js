import { Router } from 'express';
import { Vehiculo15Controller as C } from '../controllers/vehiculo15.controller.js';

const router = Router();

router.get('/', C.index);
router.get('/nuevo', C.newForm);
router.post('/', C.create);
router.get('/:id', C.show);
router.get('/:id/editar', C.editForm);
router.put('/:id', C.update);
router.delete('/:id', C.remove);

export default router;
