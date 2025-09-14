const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Customer = require('../models/Customer');
const Lead = require('../models/Lead');
const { leadSchema } = require('../validation/schemas');

async function checkCustomerPermission(customerId, user) {
  const cust = await Customer.findById(customerId);
  if (!cust) throw { status: 404, message: 'Customer not found' };
  if (user.role !== 'admin' && cust.ownerId.toString() !== user.id) throw { status: 403, message: 'Forbidden' };
  return cust;
}

router.post('/:customerId/leads', auth, async (req, res) => {
  try {
    const { error, value } = leadSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    await checkCustomerPermission(req.params.customerId, req.user);
    const lead = new Lead({ ...value, customerId: req.params.customerId });
    await lead.save();
    res.status(201).json(lead);
  } catch (err) {
    console.error(err);
    res.status(err.status || 500).json({ message: err.message || 'Server error' });
  }
});

router.get('/:customerId/leads', auth, async (req, res) => {
  try {
    await checkCustomerPermission(req.params.customerId, req.user);
    const leads = await Lead.find({ customerId: req.params.customerId }).sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    console.error(err);
    res.status(err.status || 500).json({ message: err.message || 'Server error' });
  }
});

router.get('/lead/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    await checkCustomerPermission(lead.customerId.toString(), req.user);
    res.json(lead);
  } catch (err) {
    console.error(err);
    res.status(err.status || 500).json({ message: err.message || 'Server error' });
  }
});

router.put('/lead/:id', auth, async (req, res) => {
  try {
    const { error, value } = leadSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    await checkCustomerPermission(lead.customerId.toString(), req.user);

    Object.assign(lead, value);
    await lead.save();
    res.json(lead);
  } catch (err) {
    console.error(err);
    res.status(err.status || 500).json({ message: err.message || 'Server error' });
  }
});

router.delete('/lead/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    await checkCustomerPermission(lead.customerId.toString(), req.user);

    await lead.remove();
    res.json({ message: 'Lead deleted' });
  } catch (err) {
    console.error(err);
    res.status(err.status || 500).json({ message: err.message || 'Server error' });
  }
});

module.exports = router;
