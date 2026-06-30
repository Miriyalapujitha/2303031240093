export async function fetchNotifications(
page: number,
limit: number,
type?: string
) {
const all = [
{
ID: '1',
Type: 'Placement',
Message: 'Google placement drive tomorrow',
Timestamp: new Date().toISOString()
},
{
ID: '2',
Type: 'Result',
Message: 'Midterm results published',
Timestamp: new Date().toISOString()
},
{
ID: '3',
Type: 'Event',
Message: 'Hackathon this weekend',
Timestamp: new Date().toISOString()
}
];

let filtered = all;

if (type && type !== 'all') {
filtered = all.filter(
(n) =>
n.Type.toLowerCase() ===
type.toLowerCase()
);
}

return {
notifications: filtered,
totalCount: filtered.length
};
}
