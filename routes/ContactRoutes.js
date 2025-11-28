const express = require('express');
const router = express.Router();
const { getAllContacts, createContact, getContact, updateContact, deleteContact } = require('../contollers/ContactControllers');
const { validateTokenHandler } = require('../middleware/validateTokenHandler');

router.use(validateTokenHandler);
router.route('/').get(getAllContacts).post(createContact);
router.route('/:id').get(getContact).put(updateContact).delete(deleteContact);

module.exports = router;