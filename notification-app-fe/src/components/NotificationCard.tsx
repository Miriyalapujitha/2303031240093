import {
Card,
CardContent,
Typography,
Chip,
Box
} from '@mui/material';

import { useViewed } from '../context/ViewedContext';

export default function NotificationCard({ notification }: any) {
const { viewed, markViewed } = useViewed();

const isNew = !viewed.has(notification.ID);

return (
<Card
sx={{
mb: 2,
cursor: 'pointer',
backgroundColor: isNew ? '#f5f5f5' : 'white'
}}
onClick={() => markViewed(notification.ID)}
> <CardContent>
<Box
sx={{
display: 'flex',
justifyContent: 'space-between'
}}
> <Chip label={notification.Type} />
      {isNew && (
        <Chip
          label="NEW"
          color="success"
        />
      )}
    </Box>

    <Typography variant="h6" sx={{ mt: 2 }}>
      {notification.Message}
    </Typography>

    <Typography variant="caption">
      {new Date(notification.Timestamp).toLocaleString()}
    </Typography>
  </CardContent>
</Card>
);
{isNew && (
  <Chip
    label="NEW"
    color="success"
    size="small"
  />
)}
}

