import React from 'react';
import { Card, CardContent, Typography, Box, Avatar, Divider } from '@mui/material';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const formattedDate = format(new Date(post.createdAt), 'EEEE, d MMMM yyyy HH:mm', { locale: id });

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.3s', '&:hover': { transform: 'translateY(-5px)', boxShadow: 6 } }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="div" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
          {post.title}
        </Typography>
        <Divider sx={{ my: 1.5 }} />
        <Typography variant="body2" color="text.secondary" sx={{ 
          display: '-webkit-box',
          WebkitLineClamp: 4,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          mb: 2,
          minHeight: '4.8em'
        }}>
          {post.content}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 'auto' }}>
          <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32, mr: 1, fontSize: '0.875rem' }}>
            {post.user.name.charAt(0).toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="subtitle2" component="div">
              {post.user.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {formattedDate}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PostCard;
