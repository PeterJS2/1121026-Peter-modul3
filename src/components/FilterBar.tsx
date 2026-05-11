import React from 'react';
import { 
  Paper, 
  TextField, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel, 
  Box, 
  InputAdornment,
  IconButton
} from '@mui/material';
import { Search as SearchIcon, Sort as SortIcon, SwapVert as SwapIcon } from '@mui/icons-material';

interface FilterBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: string;
  setSortBy: (sortBy: string) => void;
  sortDirection: 'asc' | 'desc';
  setSortDirection: (direction: 'asc' | 'desc') => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ 
  searchQuery, 
  setSearchQuery, 
  sortBy, 
  setSortBy, 
  sortDirection, 
  setSortDirection 
}) => {
  return (
    <Paper sx={{ p: 2, mb: 4, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', borderRadius: 2 }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Cari judul, konten, atau penulis..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        sx={{ flex: { xs: '1 1 100%', md: '1 1 auto' } }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="action" />
            </InputAdornment>
          ),
        }}
      />
      
      <Box sx={{ display: 'flex', gap: 2, flex: { xs: '1 1 100%', md: '0 0 auto' } }}>
        <FormControl variant="outlined" sx={{ minWidth: 150 }}>
          <InputLabel id="sort-by-label">Urutkan Berdasarkan</InputLabel>
          <Select
            labelId="sort-by-label"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as string)}
            label="Urutkan Berdasarkan"
            startAdornment={
              <InputAdornment position="start">
                <SortIcon fontSize="small" />
              </InputAdornment>
            }
          >
            <MenuItem value="title">Judul</MenuItem>
            <MenuItem value="createdAt">Tanggal Dibuat</MenuItem>
            <MenuItem value="user">Penulis</MenuItem>
          </Select>
        </FormControl>

        <IconButton 
          onClick={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')}
          color="primary"
          sx={{ border: '1px solid rgba(0, 0, 0, 0.23)', borderRadius: 1 }}
        >
          <SwapIcon sx={{ transform: sortDirection === 'desc' ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
        </IconButton>
      </Box>
    </Paper>
  );
};

export default FilterBar;
