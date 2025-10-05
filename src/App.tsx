import { useState } from 'react'
import './App.css'
import { useQuery } from '@tanstack/react-query';
import { CircularProgress, createTheme, ImageList, Pagination, Stack, ThemeProvider } from '@mui/material';
import { RenderImage, type PicsumImage } from './components/RenderImage';

const PICSUM_URL = "https://picsum.photos/v2";

const theme = createTheme({
  palette: {
    primary: {
      main: '#fff',
      light: '#fff',
      dark: '#fff'
    },
    secondary: {
      main: '#fff',
      light: '#fff',
      dark: '#fff'
    }
  }
});

export const fetchImages = async (page: number) => {
  const res = await fetch(`${PICSUM_URL}/list?page=${page}&limit=10`);
  if (!res.ok) throw new Error(`picsum error: ${res.status}`);
  const images: PicsumImage[] = await res.json();

  return images;
};

function App() {
  const [page, setPage] = useState(1);

  const { data = [], isLoading } = useQuery({
    queryKey: ['photos', page],
    queryFn: () => fetchImages(page),
  });

  if (isLoading) return <CircularProgress />;

  return (
    <ThemeProvider theme={theme}>
      <h1>Photo Gallery</h1>
      <Stack spacing={2} alignItems="center">
        <ImageList cols={4} gap={16}>
          {data.map((photo) => (
            <RenderImage photo={photo} />
          ))}
        </ImageList>
        <Pagination
          count={100}
          page={page}
          onChange={(_e, value) => setPage(value)}
          shape="rounded"
          color="primary"
          sx={{
            '& .MuiPaginationItem-root': {
              color: '#fff',
            },
            '& .Mui-selected': {
              color: 'white',
              backgroundColor: 'red',
            },
          }}
        />
      </Stack>
    </ThemeProvider>
  )
}

export default App
