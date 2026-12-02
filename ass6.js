const { Sequelize, DataTypes, Model } = require('sequelize');

// Initialize your sequelize instance (adjust database config as needed)
const sequelize = new Sequelize('database', 'username', 'password', {
  host: 'localhost',
  dialect: 'mysql' 
});

// ==========================================
// 1. Users Model (using sequelize.define)
// ==========================================
const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true 
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      checkPasswordLength(value) {
        if (!value || value.length <= 6) {
          throw new Error('Password length must be greater than 6 characters');
        }
      }
    }
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    defaultValue: 'user'
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  }
}, {
  hooks: {
    beforeCreate: (user) => {
      if (!user.name || user.name.length <= 2) {
        throw new Error('Name must be greater than 2 characters');
      }
    }
  }
});

// ==========================================
// 2. Posts Model (using Model.init)
// ==========================================
class Post extends Model {}

Post.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  }
}, {
  sequelize,
  modelName: 'Post',
  paranoid: true // Applies soft-delete
});

// ==========================================
// 3. Comments Model (using Model.init)
// ==========================================
class Comment extends Model {}

Comment.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  postId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Posts',
      key: 'id'
    }
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  }
}, {
  sequelize,
  modelName: 'Comment'
});

// Associations
User.hasMany(Post, { foreignKey: 'userId' });
Post.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Comment, { foreignKey: 'userId' });
Comment.belongsTo(User, { foreignKey: 'userId' });

Post.hasMany(Comment, { foreignKey: 'postId' });
Comment.belongsTo(Post, { foreignKey: 'postId' });

module.exports = {
  sequelize,
  User,
  Post,
  Comment
};
/*
// =========================================================================
// Part 1: Sequelize Models Setup
// =========================================================================

const { Sequelize, DataTypes, Model } = require('sequelize');

// Initialize database connection connection
const sequelize = new Sequelize('database', 'username', 'password', {
  host: 'localhost',
  dialect: 'mysql' 
});

// 1. Users Model (using define)
const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true 
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      checkPasswordLength(value) {
        if (!value || value.length <= 6) {
          throw new Error('Password length must be greater than 6 characters');
        }
      }
    }
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    defaultValue: 'user'
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  }
}, {
  hooks: {
    beforeCreate: (user) => {
      if (!user.name || user.name.length <= 2) {
        throw new Error('Name must be greater than 2 characters');
      }
    }
  }
});

// 2. Posts Model (using init)
class Post extends Model {}

Post.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  }
}, {
  sequelize,
  modelName: 'Post',
  paranoid: true 
});

// 3. Comments Model (using init)
class Comment extends Model {}

Comment.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  postId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Posts',
      key: 'id'
    }
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  }
}, {
  sequelize,
  modelName: 'Comment'
});

// Associations definitions
User.hasMany(Post, { foreignKey: 'userId' });
Post.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Comment, { foreignKey: 'userId' });
Comment.belongsTo(User, { foreignKey: 'userId' });

Post.hasMany(Comment, { foreignKey: 'postId' });
Comment.belongsTo(Post, { foreignKey: 'postId' });


// =========================================================================
// Part 2: Express APIs Routing
// =========================================================================

const express = require('express');
const router = express.Router();

// 1. Signup endpoint (build and save)
router.post('/users/signup', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists." });
    }

    const newUser = User.build({ name, email, password, role });
    await newUser.save();

    return res.status(201).json({ message: "User added successfully." });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// 2. Upsert user endpoint (skip validation)
router.put('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body;

    const user = await User.findByPk(id);

    if (user) {
      await user.update({ name, email, password, role }, { validate: false });
    } else {
      await User.create({ id, name, email, password, role }, { validate: false });
    }

    return res.status(200).json({ message: "User created or updated successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 3. Find user by email endpoint
router.get('/users/by-email', async (req, res) => {
  try {
    const { email } = req.query;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "no user found" });
    }

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 4. Get user by PK excluding role endpoint
router.get('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: { exclude: ['role'] }
    });

    if (!user) {
      return res.status(404).json({ message: "no user found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = {
  sequelize,
  User,
  Post,
  Comment,
  router
};
const express = require('express');
const router = express.Router();
const { Post, User, Comment, sequelize } = require('../models');

// 1. Create new Post (using new instance and save)
router.post('/posts', async (req, res) => {
  try {
    const { title, content, userId } = req.body;

    const post = new Post({ title, content, userId });
    await post.save();

    return res.status(201).json({ message: "Post created successfully." });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 2. Delete a post by its id (Owner validation)
router.delete('/posts/:postId', async (req, res) => {
  try {
    const { postId } = req.params;
    const { userId } = req.body; // Assuming userId is passed in body or auth token

    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    if (post.userId !== parseInt(userId)) {
      return res.status(403).json({ message: "You are not authorized to delete this post." });
    }

    await post.destroy();
    return res.status(200).json({ message: "Post deleted." });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 3. Retrieve all posts with filtered User and Comments details
router.get('/posts/details', async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: ['id', 'title'],
      include: [
        {
          model: User,
          attributes: ['id', 'name']
        },
        {
          model: Comment,
          attributes: ['id', 'content']
        }
      ]
    });

    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 4. Retrieve all posts and count the number of comments
router.get('/posts/comment-count', async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: [
        'id',
        'title',
        [sequelize.fn('COUNT', sequelize.col('Comments.id')), 'commentCount']
      ],
      include: [
        {
          model: Comment,
          attributes: []
        }
      ],
      group: ['Post.id']
    });

    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
const express = require('express');
const router = express.Router();
const { Comment, User, Post, sequelize } = require('../models');
const { Op } = require('sequelize');

// 1. Create a bulk of Comments
router.post('/comments', async (req, res) => {
  try {
    const { comments } = req.body;

    await Comment.bulkCreate(comments);

    return res.status(201).json({ message: "comments created." });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 2. Update the content of a specific comment by its ID (Owner validation)
router.patch('/comments/:commentId', async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    const comment = await Comment.findByPk(commentId);
    if (!comment) {
      return res.status(404).json({ message: "comment not found." });
    }

    if (comment.userId !== parseInt(userId)) {
      return res.status(403).json({ message: "You are not authorized to update this comment." });
    }

    comment.content = content;
    await comment.save();

    return res.status(200).json({ message: "Comment updated." });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 3. Find a comment for a specific post, user, and content. If exists return it, otherwise create it.
router.post('/comments/find-or-create', async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    const [comment, created] = await Comment.findOrCreate({
      where: { postId, userId, content },
      defaults: { postId, userId, content }
    });

    return res.status(200).json({ comment, created });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 4. Retrieve all comments that contain a specific word in their content and return the count
router.get('/comments/search', async (req, res) => {
  try {
    const { word } = req.query;

    const { count, rows: comments } = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`
        }
      }
    });

    if (count === 0) {
      return res.status(404).json({ message: "no comments found." });
    }

    return res.status(200).json({ count, comments });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 5. Retrieve the 3 most recent comments for a specific post, ordered by creation date
router.get('/comments/newest/:postId', async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await Comment.findAll({
      where: { postId },
      attributes: ['id', 'content', 'createdAt'],
      order: [['createdAt', 'DESC']],
      limit: 3
    });

    return res.status(200).json(comments);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 6. Get Specific Comment By PK with User and Post Information
router.get('/comments/details/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findByPk(id, {
      attributes: ['id', 'content'],
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email']
        },
        {
          model: Post,
          attributes: ['id', 'title', 'content']
        }
      ]
    });

    if (!comment) {
      return res.status(404).json({ message: "no comment found" });
    }

    return res.status(200).json(comment);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;*/