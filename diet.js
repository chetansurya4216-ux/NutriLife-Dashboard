document.getElementById('generateBtn').addEventListener('click', function () {
    const days = parseInt(document.getElementById('days').value);
    const weight = parseInt(document.getElementById('weight').value);
    const gender = document.getElementById('gender').value;

    const dietDisplay = document.getElementById('dietDisplay');
    dietDisplay.innerHTML = ''; // clear previous diet

    for (let i = 1; i <= days; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day');

        const dayTitle = document.createElement('h3');
        dayTitle.textContent = `Day ${i}`;
        dayDiv.appendChild(dayTitle);

        const meals = generateMeals(weight, gender);

        for (const mealName in meals) {
            const mealDiv = document.createElement('div');
            mealDiv.classList.add('meal');
            mealDiv.textContent = `${mealName}: ${meals[mealName]}`;
            dayDiv.appendChild(mealDiv);
        }

        dietDisplay.appendChild(dayDiv);
    }
});

function generateMeals(weight, gender) {
    // Basic diet logic
    let breakfast = 'Oats, 1 egg, fruit';
    let lunch = 'Rice, chicken/fish, veggies';
    let snacks = 'Nuts, protein shake';
    let dinner = 'Salad, soup, lean protein';

    // Adjust portions based on weight
    if (weight > 80) {
        breakfast += ' (large portion)';
        lunch += ' (large portion)';
        snacks += ' (medium portion)';
        dinner += ' (medium portion)';
    } else if (weight < 60) {
        breakfast += ' (small portion)';
        lunch += ' (small portion)';
        snacks += ' (small portion)';
        dinner += ' (small portion)';
    }

    // Gender-based adjustments
    if (gender === 'female') {
        breakfast += ', low-fat milk';
        dinner += ', extra veggies';
    }

    return {
        'Breakfast': breakfast,
        'Lunch': lunch,
        'Snacks': snacks,
        'Dinner': dinner
    };
}