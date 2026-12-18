const playersBaseUrl = 'http://localhost:3000/players';

export const playerUrls = {
    list({ title = '', position = '' } = {}) {
        const url = new URL(playersBaseUrl);
        if (title.trim()) url.searchParams.set('title', title.trim());
        if (position) url.searchParams.set('position', position);
        return url.href;
    },

    byId(id) {
        return `${playersBaseUrl}/${encodeURIComponent(id)}`;
    }
};
