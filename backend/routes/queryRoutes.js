const express = require('express');
const router = express.Router();
const Query = require('../models/Query');
const upload = require('../middleware/upload');

// @route   POST /api/queries
router.post('/', upload.array('attachments', 5), async (req, res) => {
  try {
    const {
      studentId, studentName, studentClass,
      subject, question, priority = 'Medium', tags, isPublic = false
    } = req.body;

    if (!studentId || !studentName || !studentClass || !subject || !question) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const attachments = req.files ? req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      fileSize: file.size,
      mimetype: file.mimetype
    })) : [];

    const processedTags = tags
      ? (Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim()))
      : [];

    const newQuery = new Query({
      studentId, studentName, studentClass,
      subject, question, priority,
      tags: processedTags, attachments, isPublic
    });

    await newQuery.save();
    res.status(201).json({ message: 'Query submitted successfully', query: newQuery });

  } catch (error) {
    console.error('Error creating query:', error);
    res.status(500).json({ message: 'Failed to submit query' });
  }
});

// @route   GET /api/queries/stats  ← MUST be before /:id routes
router.get('/stats', async (req, res) => {
  try {
    const stats = {
      total: await Query.countDocuments(),
      pending: await Query.countDocuments({ status: 'Pending' }),
      answered: await Query.countDocuments({ status: 'Answered' }),
      resolved: await Query.countDocuments({ status: 'Resolved' }),
      bySubject: await Query.aggregate([
        { $group: { _id: '$subject', count: { $sum: 1 } } },
        { $sort: { count: -1 } }, { $limit: 10 }
      ]),
      byPriority: await Query.aggregate([
        { $group: { _id: '$priority', count: { $sum: 1 } } }
      ]),
      recent: await Query.find()
        .sort({ createdAt: -1 }).limit(5)
        .select('studentName subject status createdAt')
    };
    res.json(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ message: 'Failed to fetch statistics' });
  }
});

// @route   GET /api/queries/student/:studentId
router.get('/student/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;
    const { page = 1, limit = 10, status } = req.query;

    let filter = { studentId };
    if (status && status !== 'All') filter.status = status;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    const queries = await Query.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    const total = await Query.countDocuments(filter);

    res.json({
      queries,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(total / limitNum),
        totalQueries: total,
        hasNext: pageNum < Math.ceil(total / limitNum),
        hasPrev: pageNum > 1
      }
    });
  } catch (error) {
    console.error('Error fetching student queries:', error);
    res.status(500).json({ message: 'Failed to fetch queries' });
  }
});

// @route   GET /api/queries/teacher/:teacherId
router.get('/teacher/:teacherId', async (req, res) => {
  try {
    const { teacherId } = req.params;
    const { page = 1, limit = 10, status, subject } = req.query;

    let filter = { teacherId };
    if (status && status !== 'All') filter.status = status;
    if (subject && subject !== 'All') filter.subject = subject;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    const queries = await Query.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    const total = await Query.countDocuments(filter);

    const stats = {
      total: await Query.countDocuments({ teacherId }),
      pending: await Query.countDocuments({ teacherId, status: 'Pending' }),
      answered: await Query.countDocuments({ teacherId, status: 'Answered' }),
      resolved: await Query.countDocuments({ teacherId, status: 'Resolved' })
    };

    res.json({
      queries,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(total / limitNum),
        totalQueries: total,
        hasNext: pageNum < Math.ceil(total / limitNum),
        hasPrev: pageNum > 1
      },
      stats
    });
  } catch (error) {
    console.error('Error fetching teacher queries:', error);
    res.status(500).json({ message: 'Failed to fetch queries' });
  }
});

// @route   GET /api/queries
router.get('/', async (req, res) => {
  try {
    const {
      page = 1, limit = 10, status, subject, priority,
      studentId, teacherId, search,
      sortBy = 'createdAt', sortOrder = 'desc'
    } = req.query;

    let filter = {};
    if (status && status !== 'All') filter.status = status;
    if (subject && subject !== 'All') filter.subject = subject;
    if (priority && priority !== 'All') filter.priority = priority;
    if (studentId) filter.studentId = studentId;
    if (teacherId) filter.teacherId = teacherId;

    if (search) {
      filter.$or = [
        { studentName: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
        { question: { $regex: search, $options: 'i' } },
        { reply: { $regex: search, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const sortConfig = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    // ✅ NO populate — studentName is already stored as a string field
    const queries = await Query.find(filter)
      .sort(sortConfig)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    const total = await Query.countDocuments(filter);

    const stats = {
      total: await Query.countDocuments(),
      pending: await Query.countDocuments({ status: 'Pending' }),
      answered: await Query.countDocuments({ status: 'Answered' }),
      resolved: await Query.countDocuments({ status: 'Resolved' })
    };

    res.json({
      queries,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(total / limitNum),
        totalQueries: total,
        hasNext: pageNum < Math.ceil(total / limitNum),
        hasPrev: pageNum > 1
      },
      stats
    });

  } catch (error) {
    console.error('Error fetching queries:', error);
    res.status(500).json({ message: 'Failed to fetch queries' });
  }
});

// @route   PUT /api/queries/:id/reply
router.put('/:id/reply', async (req, res) => {
  try {
    const { reply, teacherId, status = 'Answered' } = req.body;
    if (!reply || !teacherId) {
      return res.status(400).json({ message: 'Reply and teacher ID are required' });
    }

    const query = await Query.findByIdAndUpdate(
      req.params.id,
      { reply, teacherId, status, repliedAt: new Date() },
      { new: true }
    );

    if (!query) return res.status(404).json({ message: 'Query not found' });
    res.json({ message: 'Reply submitted successfully', query });

  } catch (error) {
    console.error('Error replying:', error);
    res.status(500).json({ message: 'Failed to submit reply' });
  }
});

// @route   PUT /api/queries/:id/status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Pending', 'Answered', 'Resolved'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const query = await Query.findByIdAndUpdate(
      req.params.id, { status }, { new: true }
    );
    if (!query) return res.status(404).json({ message: 'Query not found' });
    res.json({ message: 'Status updated successfully', query });

  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ message: 'Failed to update status' });
  }
});

// @route   PUT /api/queries/:id/assign
router.put('/:id/assign', async (req, res) => {
  try {
    const { teacherId } = req.body;
    if (!teacherId) return res.status(400).json({ message: 'Teacher ID is required' });

    const query = await Query.findByIdAndUpdate(
      req.params.id, { teacherId }, { new: true }
    );
    if (!query) return res.status(404).json({ message: 'Query not found' });
    res.json({ message: 'Query assigned successfully', query });

  } catch (error) {
    console.error('Error assigning query:', error);
    res.status(500).json({ message: 'Failed to assign query' });
  }
});

// @route   PUT /api/queries/:id/views
router.put('/:id/views', async (req, res) => {
  try {
    const query = await Query.findByIdAndUpdate(
      req.params.id, { $inc: { views: 1 } }, { new: true }
    );
    if (!query) return res.status(404).json({ message: 'Query not found' });
    res.json({ message: 'Views updated', views: query.views });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update views' });
  }
});

// @route   DELETE /api/queries/:id
router.delete('/:id', async (req, res) => {
  try {
    const query = await Query.findByIdAndDelete(req.params.id);
    if (!query) return res.status(404).json({ message: 'Query not found' });
    res.json({ message: 'Query deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete query' });
  }
});

module.exports = router;