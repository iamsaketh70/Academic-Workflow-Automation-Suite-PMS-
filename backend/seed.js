require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Project = require('./models/Project');
const Group = require('./models/Group');
const Phase = require('./models/Phase');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...\n');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Project.deleteMany({}),
      Group.deleteMany({}),
      Phase.deleteMany({}),
    ]);
    console.log('Cleared existing data.');

    // Create Admin
    const admin = await User.create({
      name: 'Saketh Ram Reddy',
      email: 'admin@pms.com',
      password: 'admin123',
      role: 'admin',
      department: 'Computer Science',
      phone: '9876543210',
    });
    console.log('Admin created: admin@pms.com / admin123');

    // Create Faculty
    const facultyData = [
      { name: 'Dr. Priya Sharma', email: 'priya@pms.com', password: 'faculty123', role: 'faculty', department: 'Computer Science', phone: '9876543211' },
      { name: 'Prof. Amit Patel', email: 'amit@pms.com', password: 'faculty123', role: 'faculty', department: 'Information Technology', phone: '9876543212' },
      { name: 'Dr. Sneha Reddy', email: 'sneha@pms.com', password: 'faculty123', role: 'faculty', department: 'Electronics', phone: '9876543213' },
      { name: 'Prof. Vikram Singh', email: 'vikram@pms.com', password: 'faculty123', role: 'faculty', department: 'Computer Science', phone: '9876543214' },
    ];
    const faculty = await User.create(facultyData);
    console.log(`${faculty.length} faculty members created.`);

    // Create Students
    const studentData = [
      { name: 'Aarav Mehta', email: 'aarav@pms.com', password: 'student123', role: 'student', department: 'Computer Science', rollNumber: 'CS2021001', phone: '9800000001' },
      { name: 'Diya Iyer', email: 'diya@pms.com', password: 'student123', role: 'student', department: 'Computer Science', rollNumber: 'CS2021002', phone: '9800000002' },
      { name: 'Rohan Gupta', email: 'rohan@pms.com', password: 'student123', role: 'student', department: 'Computer Science', rollNumber: 'CS2021003', phone: '9800000003' },
      { name: 'Ananya Desai', email: 'ananya@pms.com', password: 'student123', role: 'student', department: 'Computer Science', rollNumber: 'CS2021004', phone: '9800000004' },
      { name: 'Karan Joshi', email: 'karan@pms.com', password: 'student123', role: 'student', department: 'Information Technology', rollNumber: 'IT2021001', phone: '9800000005' },
      { name: 'Meera Nair', email: 'meera@pms.com', password: 'student123', role: 'student', department: 'Information Technology', rollNumber: 'IT2021002', phone: '9800000006' },
      { name: 'Arjun Rao', email: 'arjun@pms.com', password: 'student123', role: 'student', department: 'Information Technology', rollNumber: 'IT2021003', phone: '9800000007' },
      { name: 'Ishita Kapoor', email: 'ishita@pms.com', password: 'student123', role: 'student', department: 'Information Technology', rollNumber: 'IT2021004', phone: '9800000008' },
      { name: 'Sahil Verma', email: 'sahil@pms.com', password: 'student123', role: 'student', department: 'Electronics', rollNumber: 'EC2021001', phone: '9800000009' },
      { name: 'Pooja Mishra', email: 'pooja@pms.com', password: 'student123', role: 'student', department: 'Electronics', rollNumber: 'EC2021002', phone: '9800000010' },
      { name: 'Nikhil Tiwari', email: 'nikhil@pms.com', password: 'student123', role: 'student', department: 'Electronics', rollNumber: 'EC2021003', phone: '9800000011' },
      { name: 'Ritu Agarwal', email: 'ritu@pms.com', password: 'student123', role: 'student', department: 'Electronics', rollNumber: 'EC2021004', phone: '9800000012' },
      { name: 'Vivek Chauhan', email: 'vivek@pms.com', password: 'student123', role: 'student', department: 'Computer Science', rollNumber: 'CS2021005', phone: '9800000013' },
      { name: 'Neha Saxena', email: 'neha@pms.com', password: 'student123', role: 'student', department: 'Computer Science', rollNumber: 'CS2021006', phone: '9800000014' },
      { name: 'Tanmay Bhatt', email: 'tanmay@pms.com', password: 'student123', role: 'student', department: 'Information Technology', rollNumber: 'IT2021005', phone: '9800000015' },
      { name: 'Kavya Menon', email: 'kavya@pms.com', password: 'student123', role: 'student', department: 'Information Technology', rollNumber: 'IT2021006', phone: '9800000016' },
    ];
    const students = await User.create(studentData);
    console.log(`${students.length} students created.`);

    // Create Projects
    const projectData = [
      { title: 'AI-Powered Student Performance Analyzer', description: 'Machine learning system to predict student academic performance and provide personalized recommendations.', category: 'AI / Machine Learning', status: 'in-progress', createdBy: admin._id },
      { title: 'Smart Campus IoT Dashboard', description: 'IoT-based real-time monitoring system for campus energy, attendance, and security.', category: 'IoT / Embedded Systems', status: 'in-progress', createdBy: admin._id },
      { title: 'Blockchain-Based Certificate Verification', description: 'Decentralized platform for issuing and verifying academic certificates using blockchain.', category: 'Blockchain', status: 'pending', createdBy: admin._id },
      { title: 'E-Commerce Recommendation Engine', description: 'Collaborative filtering recommendation system for an online shopping platform.', category: 'Web Development', status: 'in-progress', createdBy: admin._id },
      { title: 'Healthcare Chatbot with NLP', description: 'Natural language processing chatbot for preliminary health diagnosis and appointment scheduling.', category: 'NLP / Healthcare', status: 'pending', createdBy: admin._id },
    ];
    const projects = await Project.create(projectData);
    console.log(`${projects.length} projects created.`);

    // Create Groups
    const groupData = [
      { batchName: 'Batch A - 2026', project: projects[0]._id, students: [students[0]._id, students[1]._id, students[2]._id, students[3]._id], faculty: faculty[0]._id, year: 2026, password: 'batchA' },
      { batchName: 'Batch B - 2026', project: projects[1]._id, students: [students[4]._id, students[5]._id, students[6]._id, students[7]._id], faculty: faculty[1]._id, year: 2026, password: 'batchB' },
      { batchName: 'Batch C - 2026', project: projects[2]._id, students: [students[8]._id, students[9]._id, students[10]._id, students[11]._id], faculty: faculty[2]._id, year: 2026, password: 'batchC' },
      { batchName: 'Batch D - 2026', project: projects[3]._id, students: [students[12]._id, students[13]._id, students[14]._id, students[15]._id], faculty: faculty[3]._id, year: 2026, password: 'batchD' },
    ];
    const groups = await Group.create(groupData);
    console.log(`${groups.length} groups created.`);

    // Create Phases for each project
    const phaseTemplates = [
      { name: 'Project Proposal', description: 'Submit initial project proposal with objectives, scope, and methodology.', order: 1, maxMarks: 20 },
      { name: 'Literature Survey', description: 'Comprehensive review of existing research and related work.', order: 2, maxMarks: 15 },
      { name: 'System Design', description: 'Detailed system architecture, ER diagrams, and UI wireframes.', order: 3, maxMarks: 25 },
      { name: 'Implementation', description: 'Core development and coding of the project modules.', order: 4, maxMarks: 25 },
      { name: 'Final Report & Presentation', description: 'Complete documentation and final project demonstration.', order: 5, maxMarks: 15 },
    ];

    const now = new Date();
    let phaseCount = 0;
    for (const project of projects) {
      for (const tmpl of phaseTemplates) {
        const deadline = new Date(now);
        deadline.setDate(deadline.getDate() + tmpl.order * 21);
        await Phase.create({
          ...tmpl,
          deadline,
          project: project._id,
          createdBy: admin._id,
        });
        phaseCount++;
      }
    }
    console.log(`${phaseCount} phases created.\n`);

    console.log('=== SEED COMPLETE ===');
    console.log('Login Credentials:');
    console.log('  Admin:   admin@pms.com / admin123');
    console.log('  Faculty: priya@pms.com / faculty123');
    console.log('  Student: aarav@pms.com / student123');
    console.log('=====================\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seed();
