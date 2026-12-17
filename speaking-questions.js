(function () {
  const QUESTION_COUNT = 50000;
  const QUESTIONS_PER_CATEGORY = 2500;

  const categories = [
    "Personal",
    "Family",
    "Friends",
    "Feelings",
    "Daily Life",
    "Food",
    "Drinks",
    "Home",
    "School",
    "Work",
    "Shopping",
    "Places",
    "Travel",
    "Weather",
    "Time",
    "Clothes",
    "Colors",
    "Animals",
    "Technology",
    "Hobbies"
  ];

  const items = {
    names: ["your name", "your age", "your city", "your country", "your school", "your job", "your birthday", "your favourite food", "your favourite colour", "your favourite animal", "your favourite book", "your favourite sport", "your best friend", "your hobby", "your phone number", "your home", "your language", "your dream", "your teacher", "your morning", "your weekend", "your plan", "your bag", "your shoes", "your family", "your brother", "your sister", "your pet", "your lunch", "your drink", "your route", "your holiday", "your class", "your lesson", "your work", "your day", "your idea", "your feeling", "your problem", "your success", "your room", "your picture", "your book", "your music", "your game", "your programme", "your shirt", "your journey", "your weather", "your time"],
    people: ["your mother", "your father", "your brother", "your sister", "your friend", "your teacher", "your cousin", "your uncle", "your aunt", "your neighbour", "your classmate", "your teammate", "your doctor", "your nurse", "your shopkeeper", "your manager", "your daughter", "your son", "your grandmother", "your grandfather", "the baby", "the child", "the student", "the visitor", "the driver", "the cook", "the leader", "the worker", "the player", "the singer", "the dancer", "the writer", "the reader", "the artist", "the farmer", "the engineer", "the police officer", "the dentist", "the pilot", "the waiter", "the cleaner", "the librarian", "the baker", "the seller", "the buyer", "the owner", "the helper", "the guest", "the speaker", "the trainer"],
    activities: ["read", "write", "listen", "speak", "walk", "run", "eat", "drink", "sleep", "study", "work", "play", "watch", "cook", "clean", "open", "close", "help", "learn", "swim", "drive", "ride", "sing", "dance", "draw", "paint", "make", "buy", "sell", "visit", "wait", "wait for the bus", "wash", "pack", "carry", "fix", "check", "call", "answer", "ask", "change", "choose", "share", "start", "finish", "plan", "rest", "exercise", "laugh", "smile"],
    places: ["home", "school", "classroom", "office", "library", "hospital", "park", "shop", "market", "restaurant", "station", "airport", "bus stop", "bank", "post office", "city", "village", "beach", "hotel", "museum", "cinema", "theatre", "stadium", "garden", "farm", "kitchen", "bedroom", "bathroom", "living room", "garage", "road", "street", "bridge", "mountain", "river", "lake", "forest", "island", "playground", "gym", "supermarket", "town hall", "college", "church", "temple", "mosque", "booking office", "train station", "police station", "factory"],
    objects: ["book", "bag", "pen", "phone", "computer", "chair", "table", "door", "window", "key", "bottle", "cup", "plate", "spoon", "fork", "shirt", "shoe", "hat", "watch", "camera", "box", "paper", "map", "ticket", "money", "card", "bus", "car", "bicycle", "train", "bed", "mirror", "lamp", "toothbrush", "towel", "soap", "basket", "notebook", "pencil", "eraser", "ruler", "desk", "clock", "calendar", "umbrella", "radio", "television", "refrigerator", "laptop", "charger"],
    foods: ["rice", "bread", "egg", "fish", "chicken", "beef", "vegetables", "fruit", "apple", "banana", "orange", "mango", "milk", "tea", "coffee", "water", "juice", "cake", "pizza", "noodles", "soup", "salad", "cheese", "butter", "yogurt", "sandwich", "burger", "curry", "roti", "pasta", "potato", "tomato", "carrot", "beans", "corn", "ice cream", "chocolate", "cookies", "honey", "sugar", "salt", "pepper", "fish curry", "egg curry", "fried rice", "grilled chicken", "oats", "cereal", "milkshake", "fruit salad"],
    feelings: ["happy", "sad", "tired", "hungry", "thirsty", "angry", "excited", "afraid", "nervous", "surprised", "bored", "calm", "busy", "sick", "healthy", "cold", "hot", "sleepy", "lonely", "proud", "worried", "kind", "brave", "shy", "confident", "friendly", "confused", "curious", "relaxed", "ready", "lucky", "thankful", "safe", "comfortable", "jealous", "hopeful", "energetic", "peaceful", "strong", "weak", "patient", "impatient", "pleased", "upset", "worried", "glad", "sorry", "interested", "careful", "beautiful"],
    times: ["morning", "afternoon", "evening", "night", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "today", "tomorrow", "yesterday", "next week", "last week", "this month", "next month", "breakfast", "lunch", "dinner", "bedtime", "weekend", "holiday", "summer", "winter", "spring", "autumn", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December", "six o'clock", "seven o'clock", "eight o'clock", "nine o'clock", "ten o'clock", "twelve o'clock", "the first hour", "the second hour", "the afternoon", "the evening", "the night"],
    colors: ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "brown", "grey", "gold", "silver", "light blue", "dark blue", "light green", "dark green", "sky blue", "navy", "violet", "beige", "cream", "turquoise", "maroon", "teal", "lime", "peach", "lavender", "coral", "cyan", "magenta", "olive", "indigo", "tan", "chestnut", "amber", "bronze", "ivory", "apricot", "ruby", "scarlet", "emerald", "sapphire", "aqua", "mint", "mustard", "charcoal", "burgundy", "rose", "platinum"],
    animals: ["cat", "dog", "cow", "goat", "sheep", "horse", "rabbit", "bird", "fish", "elephant", "lion", "tiger", "bear", "monkey", "deer", "fox", "wolf", "snake", "lizard", "frog", "butterfly", "bee", "ant", "spider", "chicken", "duck", "goose", "pig", "camel", "kangaroo", "zebra", "giraffe", "hippopotamus", "rhinoceros", "panda", "koala", "penguin", "seal", "whale", "dolphin", "shark", "octopus", "crab", "eagle", "owl", "parrot", "peacock", "turtle", "squirrel", "mouse"]
  };

  function pick(list, index) {
    return list[index % list.length];
  }

  function answerOf(questionType, item) {
    const answers = {
      like: "Yes, I like " + item + ".",
      have: "Yes, I have " + item + ".",
      can: "Yes, I can " + item + ".",
      is: "Yes, it is " + item + ".",
      do: "Yes, I do " + item + "."
    };
    return answers[questionType] || "Yes, I do.";
  }

  function buildQuestion(categoryIndex, localIndex) {
    const a = localIndex % 50;
    const b = Math.floor(localIndex / 50) % 50;
    const c = Math.floor(localIndex / 2500) % 50;

    let question;
    let answer;
    let sinhala;

    switch (categoryIndex) {
      case 0:
        question = "What is " + pick(items.names, a) + "?";
        if (a === 0) {
          answer = "My name is Alex.";
        } else if (a === 1) {
          answer = "I am " + (b + 10) + " years old.";
        } else if (a === 2) {
          answer = "I live in " + pick(["Colombo", "Kandy", "Galle", "Matara", "Jaffna"], b) + ".";
        } else if (a === 3) {
          answer = "I am from Sri Lanka.";
        } else {
          answer = "It is " + pick(items.names, b) + ".";
        }
        sinhala = "ඔයාගේ/ඔබගේ " + pick(items.names, a) + " කුමක්ද?";
        break;
      case 1:
        question = "How is " + pick(items.people, a) + "?";
        answer = pick(["good", "happy", "busy", "healthy", "well"], b) + ".";
        sinhala = "ඔබගේ " + pick(items.people, a) + " කොහොමද?";
        break;
      case 2:
        question = "Do you spend time with " + pick(items.people, a) + "?";
        answer = "Yes, I spend time with " + pick(items.people, b) + ".";
        sinhala = "ඔයා " + pick(items.people, a) + " සමඟ කාලය ගත කරනවද?";
        break;
      case 3:
        question = "Why do you feel " + pick(items.feelings, a) + "?";
        answer = "I feel " + pick(items.feelings, b) + " today.";
        sinhala = "ඔයා " + pick(items.feelings, a) + " දැනෙන ඇයි?";
        break;
      case 4:
        question = "Do you " + pick(items.activities, a) + " every " + pick(items.times, b) + "?";
        answer = "Yes, I " + pick(items.activities, a) + " every " + pick(items.times, b) + ".";
        sinhala = "ඔයා සෑම " + pick(items.times, b) + "කම " + pick(items.activities, a) + " කරනවද?";
        break;
      case 5:
        question = "Do you like " + pick(items.foods, a) + "?";
        answer = "Yes, I like " + pick(items.foods, b) + ".";
        sinhala = "ඔයාට " + pick(items.foods, a) + " රුචිද?";
        break;
      case 6:
        question = "Would you like " + pick(["tea", "coffee", "milk", "water", "juice", "lemonade", "hot chocolate", "iced tea"], a) + "?";
        answer = "Yes, please.";
        sinhala = "ඔයාට " + pick(["තේ", "කෝපි", "කිරි", "වතුර", "පණිවිඩය", "ලෙමන් කරා"], a) + " අවශ්‍යද?";
        break;
      case 7:
        question = "Where is " + pick(items.objects, a) + "?";
        answer = "It is in " + pick(items.places, b) + ".";
        sinhala = "ඒ " + pick(items.objects, a) + " තියෙන්නේ කොහෙද?";
        break;
      case 8:
        question = "What do you learn in " + pick(items.places, a) + "?";
        answer = "I learn English.";
        sinhala = "ඔයා " + pick(items.places, a) + " ළඟ ඉගෙනගන්නේ කුමක්ද?";
        break;
      case 9:
        question = "Can you " + pick(items.activities, a) + " at work?";
        answer = "Yes, I can " + pick(items.activities, a) + " at work.";
        sinhala = "ඔයාට රැකියාවේදී " + pick(items.activities, a) + " පුළුවන්ද?";
        break;
      case 10:
        question = "How much is " + pick(items.objects, a) + "?";
        answer = "It costs " + (b + 1) * 100 + " rupees.";
        sinhala = "ඒ " + pick(items.objects, a) + " කට කොච්චරද?";
        break;
      case 11:
        question = "How do you go to " + pick(items.places, a) + "?";
        answer = "I go by " + pick(["bus", "train", "car", "bicycle", "foot"], b) + ".";
        sinhala = "ඔයා " + pick(items.places, a) + " යන්නේ කොහොමද?";
        break;
      case 12:
        question = "Have you been to " + pick(items.places, a) + "?";
        answer = "Yes, I have been to " + pick(items.places, b) + ".";
        sinhala = "ඔයා " + pick(items.places, a) + " වෙලා තියෙනවද?";
        break;
      case 13:
        question = "What is the weather like " + pick(items.times, a) + "?";
        answer = "It is " + pick(["sunny", "rainy", "cloudy", "windy", "hot", "cold"], b) + ".";
        sinhala = pick(items.times, a) + " කාලගුණය කොහොමද?";
        break;
      case 14:
        question = "What time do you " + pick(items.activities, a) + "?";
        answer = "I " + pick(items.activities, a) + " at " + (b + 6) % 12 + " o'clock.";
        sinhala = "ඔයා " + pick(items.activities, a) + " කරන වෙලාව කීයද?";
        break;
      case 15:
        question = "Which " + pick(["shirt", "dress", "hat", "shoe", "bag", "jacket", "trousers", "skirt"], a) + " do you wear?";
        answer = "I wear " + pick(items.colors, b) + " " + pick(["shirt", "dress", "hat", "shoe", "bag", "jacket", "trousers", "skirt"], a) + ".";
        sinhala = "ඔයා ඇඳන්නේ කුමන " + pick(["කමිසය", "ගවුම", "හාට්ටය", "පාවඩය", "බෑගය"], a) + "ද?";
        break;
      case 16:
        question = "What colour is " + pick(items.objects, a) + "?";
        answer = "It is " + pick(items.colors, b) + ".";
        sinhala = "ඒ " + pick(items.objects, a) + " හි වර්ණය කුමක්ද?";
        break;
      case 17:
        question = "Have you seen " + pick(items.animals, a) + "?";
        answer = "Yes, I have seen " + pick(items.animals, b) + ".";
        sinhala = "ඔයා " + pick(items.animals, a) + " දැකලා තියෙනවද?";
        break;
      case 18:
        question = "Do you use " + pick(["a phone", "a computer", "the internet", "email", "a laptop", "a tablet", "social media", "a printer", "a keyboard", "a charger"], a) + "?";
        answer = "Yes, I use " + pick(["a phone", "a computer", "the internet", "email", "a laptop", "a tablet", "social media", "a printer", "a keyboard", "a charger"], b) + ".";
        sinhala = "ඔයා " + pick(["දුරකථනය", "පරිගණකය", "අන්තර්ජාලය", "ඊමේල්", "ලැප්ටොප් එක"], a) + " භාවිතා කරනවද?";
        break;
      default:
        question = "Do you enjoy " + pick(["reading", "writing", "singing", "dancing", "drawing", "painting", "swimming", "running", "cycling", "cooking", "gardening", "photography", "football", "cricket", "chess", "music", "films", "games", "travel", "walking"], a) + "?";
        answer = "Yes, I enjoy " + pick(["reading", "writing", "singing", "dancing", "drawing", "painting", "swimming", "running", "cycling", "cooking", "gardening", "photography", "football", "cricket", "chess", "music", "films", "games", "travel", "walking"], b) + ".";
        sinhala = "ඔයාට " + pick(["කියවීම", "ලිවීම", "ගායනය", "නර්තනය", "චිත්‍ර ඇඳීම", "පින්තාරු කිරීම"], a) + " කරන්න පුළුවන්ද?";
        break;
    }

    return {
      id: categoryIndex * QUESTIONS_PER_CATEGORY + localIndex + 1,
      category: categories[categoryIndex],
      question: question,
      answer: answer,
      sinhala: sinhala
    };
  }

  function buildQuestions() {
    const result = new Array(QUESTION_COUNT);
    for (let categoryIndex = 0; categoryIndex < categories.length; categoryIndex++) {
      for (let localIndex = 0; localIndex < QUESTIONS_PER_CATEGORY; localIndex++) {
        result[categoryIndex * QUESTIONS_PER_CATEGORY + localIndex] =
          buildQuestion(categoryIndex, localIndex);
      }
    }
    return result;
  }

  window.speakingQuestionBank = {
    count: QUESTION_COUNT,
    categories: categories,
    questions: buildQuestions()
  };
})();
