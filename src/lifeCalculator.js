function calculateLifeStats(birthDateStr) {
    const birthDate = new Date(birthDateStr);
    if (isNaN(birthDate.getTime())) {
        throw new Error("Invalid date format. Use YYYY-MM-DD");
    }

    const today = new Date();
    if (birthDate > today) {
        throw new Error("Birthdate cannot be in the future");
    }

    const ageYears = today.getFullYear() - birthDate.getFullYear();
    const hasBirthdayPassed =
        today.getMonth() > birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

    const realAge = hasBirthdayPassed ? ageYears : ageYears - 1;

    const diffTime = today - birthDate;
    const daysLived = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const weeksLived = Math.floor(daysLived / 7);

    return {
        age: realAge,
        days: daysLived,
        weeks: weeksLived
    };
}

module.exports = { calculateLifeStats };
