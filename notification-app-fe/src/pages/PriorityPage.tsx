import { useEffect, useState } from 'react';

import {
Container,
Typography,
Box,
FormControl,
InputLabel,
Select,
MenuItem
} from '@mui/material';

import { fetchNotifications } from '../api/notifications';

import NotificationCard from '../components/NotificationCard';

const WEIGHT: any = {
placement: 3,
result: 2,
event: 1
};

export default function PriorityPage() {
const [n, setN] = useState(10);

const [type, setType] = useState('all');

const [notifications, setNotifications] = useState<any[]>([]);

useEffect(() => {
loadData();
}, [n, type]);

async function loadData() {
const res = await fetchNotifications(
1,
100,
type === 'all' ? undefined : type
);
const sorted = res.notifications
  .map((n: any) => ({
    ...n,
    weight: WEIGHT[n.Type.toLowerCase()],
    time: new Date(n.Timestamp).getTime()
  }))
  .sort((a: any, b: any) => {
    if (b.weight !== a.weight) {
      return b.weight - a.weight;
    }

    return b.time - a.time;
  })
  .slice(0, n);

setNotifications(sorted);

}

return (
<Container maxWidth="md" sx={{ py: 4 }}>
<Typography variant="h4" sx={{ mb: 3 }}>
Priority Inbox </Typography>
  <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
    <FormControl size="small">
      <InputLabel>Top</InputLabel>

      <Select
        value={n}
        label="Top"
        onChange={(e) =>
          setN(Number(e.target.value))
        }
      >
        <MenuItem value={10}>10</MenuItem>
        <MenuItem value={15}>15</MenuItem>
        <MenuItem value={20}>20</MenuItem>
      </Select>
    </FormControl>

    <FormControl size="small">
      <InputLabel>Type</InputLabel>

      <Select
        value={type}
        label="Type"
        onChange={(e) =>
          setType(e.target.value)
        }
      >
        <MenuItem value="all">All</MenuItem>
        <MenuItem value="Placement">Placement</MenuItem>
        <MenuItem value="Result">Result</MenuItem>
        <MenuItem value="Event">Event</MenuItem>
      </Select>
    </FormControl>
  </Box>

  {notifications.map((n: any) => (
    <NotificationCard
      key={n.ID}
      notification={n}
    />
  ))}
</Container>

);
}
