const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema({
    github: String,
    linkedIn: String,
    portfolio: String,
});

const projectSchema = new mongoose.Schema({
    title: String,
    description: String,
    links: [String],
    skills: [String],
});

const workSchema = new mongoose.Schema({
    company: String,
    position: String,
    years: String,
});

const profileSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    education: String,
    skills: [String],
    projects: [projectSchema],
    work: [workSchema],
    links: linkSchema,
});

const Profile = mongoose.model('Profile', profileSchema);

module.exports = Profile;