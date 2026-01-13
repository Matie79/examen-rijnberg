const express = require('express');
const pool = require('../db');
const { authenticateToken, requireRole } = require('../auth');

const router = express.Router();

console.log("authenticateToken:", typeof authenticateToken);
console.log("requireRole:", typeof requireRole);
// Alle klanten ophalen
router.get('/', authenticateToken, async (req, res) => {
  try {
    const [klanten] = await pool.execute('SELECT * FROM klanten ORDER BY naam');
    res.json(klanten);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Klant toevoegen (alleen directie)
router.post('/', authenticateToken, requireRole('directie'), async (req, res) => {
  try {
    const { naam, adres, telefoon, email, id_type, id_nummer, 
            aantal_volwassenen, aantal_kinderen, aantal_babys } = req.body;
    
    const [result] = await pool.execute(
      `INSERT INTO klanten (naam, adres, telefoon, email, id_type, id_nummer, 
       aantal_volwassenen, aantal_kinderen, aantal_babys) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [naam, adres, telefoon, email, id_type, id_nummer, 
       aantal_volwassenen, aantal_kinderen, aantal_babys]
    );
    
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Klant wijzigen (alleen directie)
router.put('/:id', authenticateToken, requireRole('directie'), async (req, res) => {
  try {
    const { id } = req.params;
    const { naam, adres, telefoon, email, id_type, id_nummer,
            aantal_volwassenen, aantal_kinderen, aantal_babys } = req.body;
    
    await pool.execute(
      `UPDATE klanten SET naam=?, adres=?, telefoon=?, email=?, id_type=?, 
       id_nummer=?, aantal_volwassenen=?, aantal_kinderen=?, aantal_babys=? 
       WHERE id=?`,
      [naam, adres, telefoon, email, id_type, id_nummer,
       aantal_volwassenen, aantal_kinderen, aantal_babys, id]
    );
    
    res.json({ message: 'Klant bijgewerkt' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
