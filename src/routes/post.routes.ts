import { Router } from 'express';
import { Post } from '../models/post.model';
import { protect } from '../middleware/auth.middleware';
import { AuthRequest } from '../types/express/express';

const router = Router();

// ## CREATE a new post ##
// PATH: POST /api/posts
// ACCESS: Private (requires login)
router.post('/', protect, async (req: AuthRequest, res) => {
  try {
    const { title, content, isPublic } = req.body;
    const authorId = req.user!.userId; // We get this from the 'protect' middleware

    const post = new Post({
      title,
      content,
      isPublic,
      author: authorId,
    });

    const createdPost = await post.save();
    res.status(201).json(createdPost);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// ## READ all public posts ##
// PATH: GET /api/posts
// ACCESS: Public
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find({ isPublic: true })
      .populate('author', 'username') // Replace author ID with username
      .sort({ createdAt: -1 }); // Show newest first
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// ## READ a single post by ID ##
// PATH: GET /api/posts/:id
// ACCESS: Public
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'username');
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});


// ## UPDATE a post ##
// PATH: PUT /api/posts/:id
// ACCESS: Private (author only)
router.put('/:id', protect, async (req: AuthRequest, res) => {
  try {
    const { title, content, isPublic } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Authorization check: Ensure the user updating the post is the author
    if (post.author.toString() !== req.user!.userId) {
      return res.status(403).json({ message: 'User not authorized' });
    }

    post.title = title || post.title;
    post.content = content || post.content;
    if (isPublic !== undefined) {
        post.isPublic = isPublic;
    }

    const updatedPost = await post.save();
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});


// ## DELETE a post ##
// PATH: DELETE /api/posts/:id
// ACCESS: Private (author only)
router.delete('/:id', protect, async (req: AuthRequest, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    // Authorization check
    if (post.author.toString() !== req.user!.userId) {
      return res.status(403).json({ message: 'User not authorized' });
    }

    await post.deleteOne();
    res.json({ message: 'Post removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});


export default router;