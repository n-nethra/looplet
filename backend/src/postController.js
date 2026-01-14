const db = require('./db');

// ✅ Create a new post
const createPost = async (req, res) => {
    const { title, location, description, tags } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!title || !location || !description || !image || !Array.isArray(tags)) {
        return res.status(400).json({ message: 'Fill in all categories.' });
    }

    const insertSql = `INSERT INTO posts (title, location, description, image, status) VALUES (?, ?, ?, ?, 'pending')`;

    db.run(insertSql, [title, location, description, image], function (err) {
        if (err) return res.status(500).json({ message: err.message });

        const postID = this.lastID;

        // Insert tags and relationships
        tags.forEach(tag => {
            const tagg = tag.toLowerCase().trim();
            db.run(`INSERT OR IGNORE INTO tags (name) VALUES (?)`, [tagg], function (err) {
                if (err) return console.error(err.message);

                db.get(`SELECT id FROM tags WHERE name = ?`, [tagg], (err, row) => {
                    if (err || !row) return console.error(err.message);
                    const tagId = row.id;

                    db.run(`INSERT INTO postTags (postID, tagID) VALUES (?, ?)`, [postID, tagId], err => {
                        if (err) console.error(err.message);
                    });
                });
            });
        });

        res.status(201).json({ success: `New user post created!` });
    });
};

// ✅ Approve or decline a post
const updatePostStatus = (req, res) => {
    const { postId, status } = req.body;

    if (!postId || !["approved", "declined"].includes(status)) {
        return res.status(400).json({ message: "Invalid postId or status." });
    }

    const query = `UPDATE posts SET status = ? WHERE id = ?`;
    db.run(query, [status, postId], function (err) {
        if (err) return res.status(500).json({ message: err.message });
        return res.json({ success: `Post ${postId} marked as ${status}.` });
    });
};

// ✅ Get all pending posts (for admin)
const getPendingPosts = (req, res) => {
    const query = `SELECT * FROM posts WHERE status = 'pending'`;
    db.all(query, [], (err, rows) => {
        if (err) return res.status(500).json({ message: err.message });
        return res.json(rows);
    });
};

// ✅ Search posts (approved only)
const searchPosts = async (req, res) => {
    const { filter, value } = req.query;

    if (!filter || !value) {
        const query = `SELECT * FROM posts WHERE status = 'approved'`;
        db.all(query, [], (err, rows) => {
            if (err) return res.status(500).json({ message: err.message });
            return res.json(rows);
        });
        return;
    }

    if (filter === 'title') {
        const query = `SELECT * FROM posts WHERE title LIKE ? AND status = 'approved'`;
        db.all(query, [`%${value}%`], (err, rows) => {
            if (err) return res.status(500).json({ message: err.message });
            if (rows.length === 0) return res.status(404).json({ message: 'No posts found.' });
            return res.json(rows);
        });
        return;
    }

    if (filter === 'tags') {
        const tags = value.split(' ')
            .filter(t => t.startsWith('#'))
            .map(t => t.slice(1).toLowerCase());

        if (tags.length === 0) return res.status(400).json({ message: 'No valid tags provided.' });

        const temp = tags.map(() => '?').join(',');
        const sql = `
            SELECT DISTINCT posts.*
            FROM posts
            JOIN postTags ON posts.id = postTags.postID
            JOIN tags ON tags.id = postTags.tagID
            WHERE tags.name IN (${temp}) AND posts.status = 'approved'
        `;

        return db.all(sql, tags, (err, rows) => {
            if (err) return res.status(500).json({ message: err.message });
            if (rows.length === 0) return res.status(404).json({ message: 'No posts found with those tags.' });
            return res.json(rows);
        });
    }

    return res.status(400).json({ message: 'Invalid search filter.' });
};

module.exports = {
    createPost,
    searchPosts,
    updatePostStatus,
    getPendingPosts
};
