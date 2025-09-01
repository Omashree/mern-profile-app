const express = require('express');
const Profile = require('../models/Profile');
const router = express.Router();

// Liveness check
router.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', message: 'API is running' });
});

// GET profile
router.get('/', async (req, res) => {
    try {
        const profile = await Profile.findOne({});
        if (!profile) return res.status(404).json({ message: 'Profile not found' });
        res.json(profile);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// CREATE or UPDATE profile
router.post('/', async (req, res) => {
    const { name, email, education, skills, projects, work, links } = req.body;
    try {
        let profile = await Profile.findOne({});
        if (profile) {
            //Update
            profile.name = name;
            profile.email = email;
            profile.education = education;
            profile.skills = skills;
            profile.projects = projects;
            profile.work = work;
            profile.links = links;
            await profile.save();
            return res.json({ message: 'Profile updated!', profile });
        } else {
            // Create
            profile = new Profile({ name, email, education, skills, projects, work, links });
            await profile.save();
            return res.status(201).json({ message: 'Profile created!', profile });
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE profile
router.delete('/', async (req, res) => {
    try {
        const profile = await Profile.findOneAndDelete({});
        if (!profile) return res.status(404).json({ message: 'Profile not found' });
        res.json({ message: 'Profile deleted!' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Query endpoints

// GET /projects?skill=python
router.get('/projects', async (req, res) => {
    try {
        const skill = req.query.skill;
        const profile = await Profile.findOne({});
        if (!profile) return res.status(404).json({ message: 'Profile not found' });  
        if (!skill) {
            return res.json(profile.projects);
        }
        const filteredProjects = profile.projects.filter(project => 
            project.skills.some(s => s.toLowerCase() === skill.toLowerCase())
        );
        res.json(filteredProjects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /skills/top
router.get('/skills/top', async (req, res) => {
    try {
        const profile = await Profile.findOne({});
        if (!profile || !profile.skills || profile.skills.length === 0) {
            return res.status(404).json({ message: 'No skills found' });
        }
        const topSkills = profile.skills.slice(0, 3);
        res.json(topSkills);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /search?q=...
router.get('/search', async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) return res.status(400).json({ message: 'Search query parameter is required' });

        const searchRegex = new RegExp(query, 'i');
        const results = await Profile.findOne({
            $or: [
                { name: searchRegex },
                { education: searchRegex },
                { skills: searchRegex },
                { 'projects.title': searchRegex },
                { 'projects.description': searchRegex },
                { 'work.company': searchRegex },
                { 'work.position': searchRegex },
            ],
        });
        if (!results) return res.status(404).json({ message: 'No results found' });
        res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;