export const photos = Array.from({ length: 100 }).map((_, i) => ({
id: i + 1,
url: `https://picsum.photos/seed/${i + 1}/600/600`,
title: `Sample Photo ${i + 1}`,
}));