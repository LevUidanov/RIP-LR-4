export function sortSpartakShirtNumbers(...positionGroups) {
    const shirtNumbers = [];
    const remainingGroups = [...positionGroups];

    while (remainingGroups.length > 0) {
        const group = remainingGroups.pop();
        for (const shirtNumber of group) {
            shirtNumbers.push(shirtNumber);
        }
    }

    return shirtNumbers.sort((first, second) => second - first).join(' ');
}

export function mergeSpartakPlayerProfiles(...playerProfiles) {
    const profileFields = new Map();
    for (const profile of playerProfiles) {
        for (const [field, value] of Object.entries(profile)) {
            if (!profileFields.has(field)) profileFields.set(field, value);
        }
    }
    return Object.fromEntries(profileFields);
}

export const spartakClubProfile = {
    club: 'ФК Спартак Москва',
    city: 'Москва',
    position: 'Игрок'
};
