// const Project = require('../models/Project');
// const aiService = require('../services/ai.service');

// // @desc    Create new project
// // @route   POST /projects
// // @access  Private
// const createProject = async (req, res, next) => {
//   try {
//     const { name, description } = req.body;

//     if (!name) {
//       return res.status(400).json({ error: 'Project name is required' });
//     }

//     const project = await Project.create({
//       userId: req.user._id,
//       name,
//       description: description || ''
//     });

//     // Format response to match frontend expectations
//     res.status(201).json({
//       id: project._id,
//       name: project.name,
//       description: project.description,
//       video_url: project.video_url,
//       transcript: project.transcript,
//       summary: project.summary,
//       steps: project.steps,
//       status: project.status,
//       created_at: project.created_at
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // @desc    Get all projects for logged-in user
// // @route   GET /projects
// // @access  Private
// const getProjects = async (req, res, next) => {
//   try {
//     const projects = await Project.find({ userId: req.user._id })
//       .sort({ created_at: -1 });

//     // Format response
//     const formattedProjects = projects.map(project => ({
//       id: project._id,
//       name: project.name,
//       description: project.description,
//       video_url: project.video_url,
//       transcript: project.transcript,
//       summary: project.summary,
//       steps: project.steps,
//       status: project.status,
//       created_at: project.created_at
//     }));

//     res.json(formattedProjects);
//   } catch (error) {
//     next(error);
//   }
// };

// // @desc    Get single project by ID
// // @route   GET /projects/:id
// // @access  Private
// const getProjectById = async (req, res, next) => {
//   try {
//     const project = await Project.findById(req.params.id);

//     if (!project) {
//       return res.status(404).json({ error: 'Project not found' });
//     }

//     // Check if project belongs to user
//     if (project.userId.toString() !== req.user._id.toString()) {
//       return res.status(403).json({ error: 'Not authorized to access this project' });
//     }

//     // Format response
//     res.json({
//       id: project._id,
//       name: project.name,
//       description: project.description,
//       video_url: project.video_url,
//       transcript: project.transcript,
//       summary: project.summary,
//       steps: project.steps,
//       status: project.status,
//       created_at: project.created_at
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // @desc    Upload video to project
// // @route   POST /projects/:id/upload
// // @access  Private
// const uploadVideo = async (req, res, next) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ error: 'No video file uploaded' });
//     }

//     const project = await Project.findById(req.params.id);

//     if (!project) {
//       return res.status(404).json({ error: 'Project not found' });
//     }

//     // Check if project belongs to user
//     if (project.userId.toString() !== req.user._id.toString()) {
//       return res.status(403).json({ error: 'Not authorized to access this project' });
//     }

//     // Get the host URL for full video URL
//     const protocol = req.protocol;
//     const host = req.get('host');
//     const videoUrl = `${protocol}://${host}/uploads/${req.file.filename}`;

//     // Update project with video info
//     project.video_url = videoUrl;
//     project.video_filename = req.file.filename;
//     project.status = 'processing';
//     await project.save();

//     // Simulate AI processing
//     setTimeout(async () => {
//       try {
//         const aiResults = await aiService.processVideo(req.file.filename);
        
//         project.transcript = aiResults.transcript;
//         project.summary = aiResults.summary;
//         project.steps = aiResults.steps;
//         project.status = 'completed';
//         await project.save();
        
//         console.log(`✅ AI processing completed for project ${project._id}`);
//       } catch (error) {
//         console.error(`❌ AI processing failed for project ${project._id}:`, error);
//         project.status = 'failed';
//         await project.save();
//       }
//     }, 3000);

//     // Format response
//     res.json({
//       id: project._id,
//       name: project.name,
//       description: project.description,
//       video_url: project.video_url,
//       transcript: project.transcript,
//       summary: project.summary,
//       steps: project.steps,
//       status: project.status,
//       created_at: project.created_at
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// module.exports = {
//   createProject,
//   getProjects,
//   getProjectById,
//   uploadVideo
// };



const Project = require('../models/Project');
const aiService = require('../services/ai.service');

// @desc    Create new project
// @route   POST /projects
// @access  Private
const createProject = async (req, res) => {
  try {
    console.log('📝 Create project request:', req.body);
    console.log('👤 User:', req.user._id);
    
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Project name is required' });
    }

    const project = await Project.create({
      userId: req.user._id,
      name,
      description: description || ''
    });

    console.log('✅ Project created:', project._id);

    // Format response to match frontend expectations
    res.status(201).json({
      id: project._id,
      name: project.name,
      description: project.description,
      video_url: project.video_url,
      transcript: project.transcript,
      summary: project.summary,
      steps: project.steps,
      status: project.status,
      created_at: project.created_at
    });
  } catch (error) {
    console.error('❌ Create project error:', error);
    res.status(500).json({ error: 'Server error creating project' });
  }
};

// @desc    Get all projects for logged-in user
// @route   GET /projects
// @access  Private
const getProjects = async (req, res) => {
  try {
    console.log('📝 Get projects for user:', req.user._id);
    
    const projects = await Project.find({ userId: req.user._id })
      .sort({ created_at: -1 });

    console.log('✅ Found projects:', projects.length);

    // Format response
    const formattedProjects = projects.map(project => ({
      id: project._id,
      name: project.name,
      description: project.description,
      video_url: project.video_url,
      transcript: project.transcript,
      summary: project.summary,
      steps: project.steps,
      status: project.status,
      created_at: project.created_at
    }));

    res.json(formattedProjects);
  } catch (error) {
    console.error('❌ Get projects error:', error);
    res.status(500).json({ error: 'Server error fetching projects' });
  }
};

// @desc    Get single project by ID
// @route   GET /projects/:id
// @access  Private
const getProjectById = async (req, res) => {
  try {
    console.log('📝 Get project:', req.params.id);
    
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Check if project belongs to user
    if (project.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to access this project' });
    }

    console.log('✅ Project found');

    // Format response
    res.json({
      id: project._id,
      name: project.name,
      description: project.description,
      video_url: project.video_url,
      transcript: project.transcript,
      summary: project.summary,
      steps: project.steps,
      status: project.status,
      created_at: project.created_at
    });
  } catch (error) {
    console.error('❌ Get project error:', error);
    res.status(500).json({ error: 'Server error fetching project' });
  }
};

// @desc    Upload video to project
// @route   POST /projects/:id/upload
// @access  Private
const uploadVideo = async (req, res) => {
  try {
    console.log('📝 Upload video to project:', req.params.id);
    
    if (!req.file) {
      return res.status(400).json({ error: 'No video file uploaded' });
    }

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Check if project belongs to user
    if (project.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to access this project' });
    }

    console.log('✅ File uploaded:', req.file.filename);

    // Get the host URL for full video URL
    const protocol = req.protocol;
    const host = req.get('host');
    const videoUrl = `${protocol}://${host}/uploads/${req.file.filename}`;

    // Update project with video info
    project.video_url = videoUrl;
    project.video_filename = req.file.filename;
    project.status = 'processing';
    await project.save();

    console.log('✅ Project updated with video');

    // Simulate AI processing
    setTimeout(async () => {
      try {
        console.log('🤖 Starting AI processing...');
        const aiResults = await aiService.processVideo(req.file.filename);
        
        project.transcript = aiResults.transcript;
        project.summary = aiResults.summary;
        project.steps = aiResults.steps;
        project.status = 'completed';
        await project.save();
        
        console.log(`✅ AI processing completed for project ${project._id}`);
      } catch (error) {
        console.error(`❌ AI processing failed for project ${project._id}:`, error);
        project.status = 'failed';
        await project.save();
      }
    }, 3000);

    // Format response
    res.json({
      id: project._id,
      name: project.name,
      description: project.description,
      video_url: project.video_url,
      transcript: project.transcript,
      summary: project.summary,
      steps: project.steps,
      status: project.status,
      created_at: project.created_at
    });
  } catch (error) {
    console.error('❌ Upload video error:', error);
    res.status(500).json({ error: 'Server error uploading video' });
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  uploadVideo
};