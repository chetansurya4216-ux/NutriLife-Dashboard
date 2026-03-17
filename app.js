// ==================== FOOD DATA ====================
const FOODS = {
    avocado: { name: 'Avocado', emoji: '🥑', calories: 160, protein: 2, carbs: 9, fat: 15, fiber: 7, benefit: '💚 Avocados are packed with heart-healthy fats.' },
    apple: { name: 'Apple', emoji: '🍎', calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, benefit: '❤️ Apples support gut health.' },
    broccoli: { name: 'Broccoli', emoji: '🥦', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6, benefit: '🥦 Broccoli boosts immunity.' },
    blueberry: { name: 'Blueberries', emoji: '🫐', calories: 57, protein: 0.7, carbs: 14, fat: 0.3, fiber: 2.4, benefit: '🧠 Blueberries improve memory.' },
    salmon: { name: 'Salmon', emoji: '🐟', calories: 208, protein: 20, carbs: 0, fat: 13, fiber: 0, benefit: '🐟 Salmon is rich in omega-3.' }
};

// ==================== NAVBAR SCROLL ====================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });

    document.querySelectorAll('.nav-link').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.nav-link[onclick="scrollToSection('${sectionId}')"]`);
    if (activeBtn) activeBtn.classList.add('active');
}

// ==================== FOOD MODAL ====================
function openModal(foodKey) {
    const food = FOODS[foodKey];
    if (!food) return;
    document.getElementById('modalEmoji').textContent = food.emoji;
    document.getElementById('modalName').textContent = food.name;
    document.getElementById('modalCal').textContent = `${food.calories} kcal per 100g`;
    document.getElementById('modalBenefit').textContent = food.benefit;
    document.getElementById('foodModal').style.display = 'flex';
}
function closeModal() { document.getElementById('foodModal').style.display = 'none'; }

// ==================== LOGOUT ====================
function logout() {
    alert("Logged out!");
    window.location.href = "index.html";
}

// ==================== DIET PLANNER ====================
function generateDiet() {
    const weight = parseFloat(document.getElementById('userWeight').value);
    const height = parseFloat(document.getElementById('userHeight').value);
    const age = parseInt(document.getElementById('userAge').value);
    const activity = parseFloat(document.getElementById('userActivity').value);
    const gender = document.getElementById('userGender').value;

    if (!weight || !height || !age || !activity || !gender) {
        alert("⚠️ Please fill all details");
        return;
    }

    const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
    const bmr = gender === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;
    const dailyCalories = Math.round(bmr * activity);

    const dietResult = document.getElementById('dietResult');
    dietResult.innerHTML = ""; // Clear previous results

    const dayDiv = document.createElement('div');
    dayDiv.classList.add('day');

    const title = document.createElement('h3');
    title.textContent = `Daily Diet Plan`;
    dayDiv.appendChild(title);

    const caloriesDiv = document.createElement('div');
    caloriesDiv.textContent = `🔥 Daily Calories: ${dailyCalories} kcal`;
    dayDiv.appendChild(caloriesDiv);

    const bmiDiv = document.createElement('div');
    bmiDiv.textContent = `⚖️ BMI: ${bmi}`;
    dayDiv.appendChild(bmiDiv);

    const meals = generateMeals(weight, gender);
    for (const meal in meals) {
        const mealDiv = document.createElement('div');
        mealDiv.textContent = `🍽️ ${meal}: ${meals[meal]}`;
        mealDiv.style.margin = '5px 0';
        dayDiv.appendChild(mealDiv);
    }

    dietResult.appendChild(dayDiv);
    dietResult.style.display = 'block';
}

function generateMeals(weight, gender) {
    let breakfast = 'Oats, 1 egg, fruit';
    let lunch = 'Rice, chicken/fish, veggies';
    let snacks = 'Nuts, protein shake';
    let dinner = 'Salad, soup, lean protein';

    if (weight > 80) {
        breakfast += ' (large)';
        lunch += ' (large)';
        snacks += ' (medium)';
        dinner += ' (medium)';
    } else if (weight < 60) {
        breakfast += ' (small)';
        lunch += ' (small)';
        snacks += ' (small)';
        dinner += ' (small)';
    }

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
// ==================== FOOD SCANNER ====================
function scanFood() {
    const fileInput = document.getElementById('foodUpload');
    if (!fileInput.files.length) {
        alert("⚠️ Please upload a food image first!");
        return;
    }

    const knownFruits = ["Apple", "Mango", "Grapes", "Orange", "Banana", "Pomegranate"];
    const fileName = fileInput.files[0].name.toLowerCase();

    // Detect fruit from filename or pick random
    let detectedFruit = knownFruits.find(fruit => fileName.includes(fruit.toLowerCase()));
    if (!detectedFruit) {
        detectedFruit = knownFruits[Math.floor(Math.random() * knownFruits.length)];
    }

    // Food details database (subset of FOODS + some random defaults)
    const FOOD_DETAILS = {
        "Apple": { emoji: '🍎', calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, benefit: '❤️ Apples support gut health.' },
        "Mango": { emoji: '🥭', calories: 60, protein: 0.8, carbs: 15, fat: 0.4, fiber: 1.6, benefit: '🥭 Mangoes are rich in vitamin C.' },
        "Grapes": { emoji: '🍇', calories: 69, protein: 0.7, carbs: 18, fat: 0.2, fiber: 0.9, benefit: '🍇 Grapes improve heart health.' },
        "Orange": { emoji: '🍊', calories: 47, protein: 0.9, carbs: 12, fat: 0.1, fiber: 2.4, benefit: '🍊 Oranges boost immunity.' },
        "Banana": { emoji: '🍌', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, benefit: '🍌 Bananas provide energy and potassium.' },
        "Pomegranate": { emoji: '🫐', calories: 83, protein: 1.7, carbs: 19, fat: 1.2, fiber: 4, benefit: '❤️ Pomegranate is antioxidant-rich.' }
    };

    const details = FOOD_DETAILS[detectedFruit] || {
        emoji: '🍏', calories: 50, protein: 1, carbs: 12, fat: 0.2, fiber: 2, benefit: '🍏 Healthy fruit.'
    };

    // Show result in scanner section
    const scannerCard = document.querySelector('.scanner-card');
    let resultDiv = document.getElementById('scannerResult');

    if (!resultDiv) {
        resultDiv = document.createElement('div');
        resultDiv.id = 'scannerResult';
        resultDiv.style.marginTop = '15px';
        resultDiv.style.fontWeight = '600';
        resultDiv.style.background = '#f1f7f4';
        resultDiv.style.padding = '12px';
        resultDiv.style.borderRadius = '10px';
        scannerCard.appendChild(resultDiv);
    }

    resultDiv.innerHTML = `
        ${details.emoji} <strong>${detectedFruit}</strong><br>
        🔥 Calories: ${details.calories} kcal<br>
        🥩 Protein: ${details.protein} g<br>
        🍞 Carbs: ${details.carbs} g<br>
        🧈 Fat: ${details.fat} g<br>
        🌾 Fiber: ${details.fiber} g<br>
        💡 Benefit: ${details.benefit}
    `;
}