import CloseIcon from '@mui/icons-material/Close';
import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query';
import { Box, Dialog, DialogContent, DialogTitle, IconButton, ImageListItem, ImageListItemBar, Skeleton } from '@mui/material';
import { postJsonWithRetry } from '../utils/postJsonWithRetry';

const LAMBDA_URL = "https://t2ixuytkdbo5fhyzhn56k6f2di0birfo.lambda-url.eu-central-1.on.aws/";

export type PicsumImage = {
    id: string;
    author: string;
    width: number;
    height: number;
    url: string;
    download_url: string;
    label?: string;
};

const fetchLabel = async (photo: PicsumImage) => {
    const data = await postJsonWithRetry<{
        labels?: Array<{ Name?: string; Confidence?: number }>;
    }>(LAMBDA_URL, { imageUrl: photo.download_url }, {
        retries: 2,
        timeoutMs: 8000,
    });
    const names = (data.labels ?? [])
        .filter((l) => !!l?.Name)
        .sort((a, b) => (b.Confidence ?? 0) - (a.Confidence ?? 0))
        .slice(0, 1)
        .map((l) => l.Name!.trim())
        .filter(Boolean);
    return names.length > 0 ? names[0] : undefined;
}

type RenderImageProps = {
    photo: PicsumImage
}

export const RenderImage = ({ photo }: RenderImageProps) => {
    const { data = [], isLoading: isDescriptionLoading } = useQuery({
        queryKey: ['photos', photo.download_url],
        queryFn: () => fetchLabel(photo),
    });

    photo.label = data as string || "";

    const [loading, setLoading] = useState(true);

    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => setIsLoaded(!loading && !isDescriptionLoading), [loading, isDescriptionLoading])

    const [open, setOpen] = useState(false);

    return <>
        <ImageListItem >
            <img
                onClick={() => setOpen(true)}
                style={{
                    width: 210,
                    height: 118,
                    display: isLoaded ? 'block' : 'none',
                    borderRadius: 8,
                    cursor: 'pointer'

                }}
                src={photo.download_url}
                key={photo.id}
                alt={photo.author || 'Photo'}
                onLoad={() => {
                    setLoading(false);
                }}
            />
            {isLoaded && (
                <ImageListItemBar
                    title={photo.label ?? 'No labels'}
                    subtitle={photo.author}
                    style={{
                        height: '30',
                        width: '15',
                    }}
                />
            )}
            {
                !isLoaded && <Skeleton variant="rectangular" width={210} height={118} style={{ borderRadius: 8 }} />
            }
        </ImageListItem>
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            maxWidth="lg"
            fullWidth
            style={{ backgroundColor: '#242424' }}
        >
            <DialogTitle sx={{ m: 0, p: 2, backgroundColor: '#000', color: 'white' }}>
                {photo.author} - {photo.label ?? 'No labels'}
                <IconButton
                    aria-label="close"
                    onClick={() => setOpen(false)}
                    sx={{
                        position: 'absolute',
                        right: 8,
                        top: 10,
                        color: (theme) => theme.palette.common.white,
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent sx={{ p: 0 }}
            >
                <Box
                    component="img"
                    src={photo.download_url}
                    alt={photo.author || 'Photo'}
                    sx={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                    }}
                />
            </DialogContent>
        </Dialog>
    </>
}
