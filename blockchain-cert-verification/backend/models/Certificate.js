const mongoose = require('mongoose');

const CertificateSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  regNo: { type: String, required: true, unique: true },
  department: String,
  issuedBy: String,
  issueDate: Date,
  certHash: String,
});

module.exports = mongoose.model('Certificate', CertificateSchema);
