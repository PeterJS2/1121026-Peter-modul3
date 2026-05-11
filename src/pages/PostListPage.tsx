import React, { useMemo, useState } from 'react';
import { 
  Container, 
  Typography, 
  Grid, 
  Box,
  Button,
  Fab
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import postData from '../data/posts.json';
import PostCard from '../components/PostCard';
import FilterBar from '../components/FilterBar';
import AddPostModal from '../components/AddPostModal';
import { Post } from '../types';
import { useAppSelector } from '../hooks/useAppSelector';

const PostListPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>(postData.records as Post[]);
  
  const { userInfo } = useAppSelector((state) => state.auth);

  const filteredAndSortedPosts = useMemo(() => {
    let result = [...posts];

    // Search Filtering
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(post => 
        post.title.toLowerCase().includes(query) || 
        post.content.toLowerCase().includes(query) || 
        post.user.name.toLowerCase().includes(query)
      );
    }

    // Sorting
    result.sort((a, b) => {
      let valA: any, valB: any;
      
      switch (sortBy) {
        case 'title':
          valA = a.title.toLowerCase();
          valB = b.title.toLowerCase();
          break;
        case 'user':
          valA = a.user.name.toLowerCase();
          valB = b.user.name.toLowerCase();
          break;
        case 'createdAt':
        default:
          valA = new Date(a.createdAt).getTime();
          valB = new Date(b.createdAt).getTime();
          break;
      }

      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [posts, searchQuery, sortBy, sortDirection]);

  const handleAddPost = (newPostData: { title: string, content: string }) => {
    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      title: newPostData.title,
      content: newPostData.content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      status: 'published',
      user: {
        name: userInfo?.name || 'Anonymous'
      },
      userId: userInfo?.id || '0'
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, textAlign: 'center', position: 'relative' }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Daftar Postingan
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Menampilkan {filteredAndSortedPosts.length} post
        </Typography>
        
        {userInfo && (
          <Box sx={{ mt: 2 }}>
            <Button 
              variant="contained" 
              startIcon={<AddIcon />} 
              onClick={() => setIsModalOpen(true)}
              sx={{ borderRadius: 2, fontWeight: 'bold' }}
            >
              Tambah Post
            </Button>
          </Box>
        )}
      </Box>

      <FilterBar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortDirection={sortDirection}
        setSortDirection={setSortDirection}
      />

      <Grid container spacing={3}>
        {filteredAndSortedPosts.map((post) => (
          <Grid item xs={12} sm={6} md={4} key={post.id}>
            <PostCard post={post} />
          </Grid>
        ))}
      </Grid>

      <AddPostModal 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddPost} 
      />

      {userInfo && (
        <Fab 
          color="primary" 
          aria-label="add" 
          sx={{ position: 'fixed', bottom: 32, right: 32, display: { xs: 'flex', sm: 'none' } }}
          onClick={() => setIsModalOpen(true)}
        >
          <AddIcon />
        </Fab>
      )}
    </Container>
  );
};

export default PostListPage;

