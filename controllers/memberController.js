const Member = require('../models/Member');

// الحصول على جميع الأعضاء
exports.getAllMembers = async (req, res, next) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (error) {
    next(error);
  }
};



//createMember
exports.createMember = async (req, res, next) => {
  const newMember = new Member(req.body);
  try {
    const savedMember = await newMember.save();
    res.status(201).json(savedMember);
  } catch (error) {
    next(error);
  }
};



// تحديث عضو
exports.updateMember = async (req, res, next) => {
  try {
    const updatedMember = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedMember);
  } catch (error) {
    next(error);
  }
};


// Delete a member by ID 

exports.deleteMember = async (req, res, next) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
}

