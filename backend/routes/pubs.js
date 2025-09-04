const express = require('express');
const { Pub } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');
const router = express.Router();

// List (public)
router.get('/', async (_req, res) => {
  try {
    const pubs = await Pub.findAll({ order: [['name', 'ASC']] });
    res.json(pubs);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Create (admin)
router.post('/', authenticate, authorize('admin'), async (req, res) => {
  try {
    const { name, location, capacity, description } = req.body;
    if (!name || !location || !capacity) return res.status(400).json({ error: 'name, location, capacity required' });
    const pub = await Pub.create({ name, location, capacity, description });
    res.status(201).json(pub);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Update (admin)
router.put('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    const pub = await Pub.findByPk(req.params.id);
    if (!pub) return res.status(404).json({ error: 'Pub not found' });
    const { name, location, capacity, description } = req.body;
    pub.name = name ?? pub.name;
    pub.location = location ?? pub.location;
    pub.capacity = capacity ?? pub.capacity;
    pub.description = description ?? pub.description;
    await pub.save();
    res.json(pub);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Delete (admin)
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    const pub = await Pub.findByPk(req.params.id);
    if (!pub) return res.status(404).json({ error: 'Pub not found' });
    await pub.destroy();
    res.json({ message: 'Pub deleted successfully' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
