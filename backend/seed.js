require('dotenv').config();
const mongoose = require('mongoose');
const Profile = require('./models/Profile');

const profileData = {
    name: 'Omashree Mhatre',
    email: 'omashreemhatre07@gmail.com',
    education: 'Bachelor of Engineering',
    skills: ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'NoSQL (MongoDB)', 'SQL (MySQL)', 'RESTful API', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'EJS', 'Git & GitHub', 'Analytical Skills', 'Problem Solving Skills', 'Attention to Detail', 'Creative Thinking', 'Communication Skills', 'Teamwork'],
    projects: [
        {
            title: 'WanderLust - Airbnb Clone',
            description: 'Tech Stack: Node.js, Express, MongoDB, EJS, Passport.js, Cloudinary, Leaflet. Built a full-stack Airbnb clone with user and owner roles, secure auth using Passport.js, and image uploads via Cloudinary. Integrated Leaflet and OpenCage API for map-based listings. Followed MVC architecture and used MongoDB Atlas for data storage.',
            links: ['https://wanderlust-y2it.onrender.com', 'https://github.com/Omashree/wanderlust.git'],
            skills: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'EJS', 'REST API']
        },
        {
            title: 'Job Management Admin Interface',
            description: 'Developed a full-stack job management platform enabling admins to create, view, and filter job postings. Implemented dynamic server-rendered pages with EJS and Express for job listing and creation. Built job filters (title, location, type, salary range) and integrated MySQL for persistent storage.',
            links: ['https://jobs-auoq.onrender.com', 'https://github.com/Omashree/jobs.git'],
            skills: ['JavaScript', 'Node.js', 'Express.js', 'MySQL', 'EJS', 'REST API']
        },
        {
            title: 'Store Rating System',
            description: 'Built a full-stack application with React.js, Node.js, and MySQL that allows users to rate and review stores with role-based access control (admin, store owner, user). Implemented JWT authentication, user dashboards, and dynamic store rating updates.',
            links: ['https://storeratingsystem.netlify.app', 'https://github.com/Omashree/store_rating_system.git'],
            skills: ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MySQL', 'REST API']
        },
        {
            title: 'Full Stack Dashboard with API Integration',
            description: 'Developed a mobile-responsive dashboard that dynamically fetches and displays data from a JSON file, ensuring real-time updates. Implemented a "Download" button that sends a POST request to an external API with a secret key from the JSON file, retrieves a Base64 image, and initiates it for download. Utilized Node.js and Express.js for backend development, EJS for templating, and CSS for responsive frontend design.',
            links: ['https://tesla-omashrees-projects.vercel.app', 'https://github.com/Omashree/Tesla.git'],
            skills: ['JavaScript', 'Node.js', 'Express.js', 'EJS', 'REST API']
        }
    ],
    work: [
        {
            company: 'Piinaacle International',
            position: 'E-commerce Website Management and Promotions',
            years: '2024 - 2025'
        },
        {
            company: 'Sahu Technologies',
            position: 'Web Developer Internship'
        }
    ],
    links: {
        github: 'https://github.com/Omashree',
        linkedIn: 'https://www.linkedin.com/in/omashree',
        portfolio: 'https://github.com/Omashree'
    }
};

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected for seeding.');

        await Profile.deleteMany({});
        await Profile.create(profileData);
        console.log('Database seeded successfully with your profile!');

        mongoose.connection.close();
    } catch (err) {
        console.error('Error seeding the database:', err.message);
        process.exit(1);
    }
};

seedDB();