import { useEffect, useState } from 'react';

import {
Container,
Typography,
Pagination,
CircularProgress
} from '@mui/material';

import { fetchNotifications } from '../api/notifications';

import NotificationCard from '../components/NotificationCard';

export default function AllNotifications() {
const [page, setPage] = useState(1);

const [loading, setLoading] = useState(true);

const [data, setData] = useState<any>({
notifications: [],
totalCount: 0
});

const limit = 10;

useEffect(() => {
loadData();
}, [page]);

async function loadData() {
setLoading(true);
const res = await fetchNotifications(page, limit);

setData(res);

setLoading(false);

}

return (
<Container maxWidth="md" sx={{ py: 4 }}>
<Typography variant="h4" sx={{ mb: 3 }}>
All Notifications </Typography>

```
  {loading ? (
    <CircularProgress />
  ) : (
    <>
      {data.notifications.map((n: any) => (
        <NotificationCard
          key={n.ID}
          notification={n}
        />
      ))}

      <Pagination
        sx={{ mt: 3 }}
        page={page}
        count={Math.ceil(data.totalCount / limit)}
        onChange={(_, p) => setPage(p)}
      />
    </>
  )}
</Container>

);
}
