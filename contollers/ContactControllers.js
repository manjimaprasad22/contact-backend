const asyncHandler = require('express-async-handler');
const Contact = require('../model/contactModel');
// desc getall
// route GET /api/contacts
// access private

const getAllContacts = asyncHandler(async(req, res) => {    
    const contact = await Contact.find({user_id: req.user.userId});
    console.log("contact",contact);
    res.status(200).json(contact);
})   

//desc createcontact
//route POST /api/contacts
//access private
const createContact = asyncHandler(async (req, res) => {
  console.log("Request body:", req.body);

  const { name, email, phone } = req.body;

  // Validate required fields
  if (!name || !email || !phone) {
    return res.status(400).json({
      message: "All fields are mandatory",
    });
  }

  // Create contact
  const contact = await Contact.create({
    name,
    email,
    phone,
    user_id: req.user.userId, // ensure req.user is set by auth middleware
  });

  return res.status(201).json(contact);
});


//desc getcontact
//route GET /api/contacts/:id
//access private

const getContact =asyncHandler(async(req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
})

//desc updatecontact
//route PUT /api/contacts/:id
//access private
const updateContact = asyncHandler(async(req, res) => {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {new:true});
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    if(contact.user_id.toString() !== req.user.userId){
      res.status(403);
      throw new Error("User don't have permission to update other user contacts");
    }
    res.status(200).json(contact);
}
)

//desc deletecontact
//route DELETE /api/contacts/:id
//access private
const deleteContact = asyncHandler(async(req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    if(contact.user_id.toString() !== req.user.userId){
      res.status(403);
      throw new Error("User don't have permission to delete other user contacts");
    }
    await contact.remove();
    res.status(200).json({message:`delete contact with id ${req.params.id}`});
})

module.exports = { getAllContacts,createContact, getContact, updateContact, deleteContact };