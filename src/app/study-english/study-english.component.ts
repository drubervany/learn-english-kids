import { Component } from '@angular/core';

interface Food {
  emoji: string;
  english: string;
  portuguese: string;
}

interface BodyPart {
  emoji: string;
  english: string;
  portuguese: string;
}

interface Toy {
  emoji: string;
  english: string;
  portuguese: string;
}

interface Number {
  num: number;
  english: string;
}

@Component({
  selector: 'app-study-english',
  templateUrl: './study-english.component.html',
  styleUrls: []
})
export class StudyEnglishComponent {
  constructor() {
    // Inicializar jogos de matching quando o componente é criado
    setTimeout(() => {
      this.initializeMatchingGame();
      this.initializeMealMatchingGame();
      this.initializeBodyPartMatchingGame();
      this.initializeToyMatchingGame();
      this.initializeNumberMatchingGame();
    }, 0);
  }
  // Unit 4 - Foods
  foodVocabulary = [
    { english: 'Rice', portuguese: 'Arroz' },
    { english: 'Beans', portuguese: 'Feijão' },
    { english: 'Pasta', portuguese: 'Macarrão' },
    { english: 'French fries', portuguese: 'Batata frita' },
    { english: 'Steak', portuguese: 'Bife' },
    { english: 'Chicken', portuguese: 'Frango' },
    { english: 'Fish', portuguese: 'Peixe' },
    { english: 'Salad', portuguese: 'Salada' },
    { english: 'Tomato', portuguese: 'Tomate' },
    { english: 'Lettuce', portuguese: 'Alface' }
  ];

  foods: Food[] = [
    { emoji: '🍚', english: 'Rice', portuguese: 'Arroz' },
    { emoji: '🫘', english: 'Beans', portuguese: 'Feijão' },
    { emoji: '🍝', english: 'Pasta', portuguese: 'Macarrão' },
    { emoji: '🍟', english: 'French fries', portuguese: 'Batata frita' },
    { emoji: '🥩', english: 'Steak', portuguese: 'Bife' },
    { emoji: '🍗', english: 'Chicken', portuguese: 'Frango' },
    { emoji: '🐟', english: 'Fish', portuguese: 'Peixe' },
    { emoji: '🥗', english: 'Salad', portuguese: 'Salada' },
    { emoji: '🍅', english: 'Tomato', portuguese: 'Tomate' },
    { emoji: '🥬', english: 'Lettuce', portuguese: 'Alface' }
  ];

  selectedFood: Food | null = null;
  quizAnswer: string | null = null;
  
  // Rastrear comidas que o usuário gosta e não gosta
  likedFoods: Set<string> = new Set();
  dislikedFoods: Set<string> = new Set();
  
  // Jogo de Matching - Ligação Inglês/Português
  selectedEnglishWord: string | null = null;
  matchedPairs: Set<string> = new Set(); // Armazena pares já acertados (ex: "Rice-Arroz")
  showErrorFood: boolean = false;
  errorTimeoutFood: any = null;
  shuffledEnglishWords: string[] = [];
  shuffledPortugueseWords: string[] = [];
  
  // Inicializar jogo de matching
  initializeMatchingGame(): void {
    // Embaralhar palavras em inglês
    this.shuffledEnglishWords = [...this.foodVocabulary.map(f => f.english)];
    this.shuffleArray(this.shuffledEnglishWords);
    
    // Embaralhar palavras em português
    this.shuffledPortugueseWords = [...this.foodVocabulary.map(f => f.portuguese)];
    this.shuffleArray(this.shuffledPortugueseWords);
    
    // Limpar seleções e pares acertados
    this.selectedEnglishWord = null;
    this.matchedPairs.clear();
  }
  
  // Função para embaralhar array
  shuffleArray(array: any[]): void {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }
  
  // Verificar se um par está correto
  isCorrectPair(english: string, portuguese: string): boolean {
    const food = this.foodVocabulary.find(f => f.english === english);
    return food?.portuguese === portuguese;
  }
  
  // Verificar se um par já foi acertado
  isMatched(english: string, portuguese: string): boolean {
    // Se passou apenas inglês (portuguese vazio), verificar se essa palavra já foi acertada
    if (english && !portuguese) {
      return Array.from(this.matchedPairs).some(pair => pair.startsWith(`${english}-`));
    }
    // Se passou apenas português (english vazio), verificar se essa palavra já foi acertada
    if (!english && portuguese) {
      return Array.from(this.matchedPairs).some(pair => pair.endsWith(`-${portuguese}`));
    }
    // Verificar par específico
    return this.matchedPairs.has(`${english}-${portuguese}`);
  }
  
  // Verificar se uma palavra em inglês está selecionada
  isEnglishSelected(word: string): boolean {
    return this.selectedEnglishWord === word;
  }
  
  // Verificar se uma palavra em português está selecionada (e é a correta)
  isPortugueseSelected(word: string): boolean {
    if (!this.selectedEnglishWord) return false;
    return this.isCorrectPair(this.selectedEnglishWord, word) && this.isMatched(this.selectedEnglishWord, word);
  }
  
  // Selecionar palavra em inglês
  selectEnglishWord(word: string): void {
    if (this.isMatched(word, '')) return; // Não permite selecionar palavras já acertadas
    
    if (this.selectedEnglishWord === word) {
      // Deselecionar se clicar novamente
      this.selectedEnglishWord = null;
    } else {
      this.selectedEnglishWord = word;
    }
  }
  
  // Selecionar palavra em português
  selectPortugueseWord(word: string): void {
    // Verificar se a palavra em português já foi acertada
    if (this.isMatched('', word)) return;
    
    if (!this.selectedEnglishWord) return;
    
    // Verificar se já está acertado
    if (this.isMatched(this.selectedEnglishWord, word)) return;
    
    // Verificar se o par está correto
    if (this.isCorrectPair(this.selectedEnglishWord, word)) {
      // Acertou! Adicionar ao conjunto de pares acertados
      this.matchedPairs.add(`${this.selectedEnglishWord}-${word}`);
      this.selectedEnglishWord = null;
    } else {
      // Errou! Mostrar feedback e deselecionar
      this.selectedEnglishWord = null;
      this.showErrorFood = true;
      if (this.errorTimeoutFood) clearTimeout(this.errorTimeoutFood);
      this.errorTimeoutFood = setTimeout(() => {
        this.showErrorFood = false;
      }, 3000);
    }
  }
  
  // Verificar se todas as palavras foram acertadas
  allMatched(): boolean {
    return this.matchedPairs.size === this.foodVocabulary.length;
  }
  
  // Obter emoji pela palavra em inglês (para o jogo de matching)
  getFoodEmoji(english: string): string {
    const food = this.foods.find(f => f.english === english);
    return food?.emoji || '';
  }
  
  // Obter emoji pela palavra em português (para o jogo de matching)
  getFoodEmojiByPortuguese(portuguese: string): string {
    const food = this.foods.find(f => f.portuguese === portuguese);
    return food?.emoji || '';
  }
  
  // Obter lista de pares acertados das comidas
  getMatchedFoodPairs(): Array<{english: string, portuguese: string}> {
    const matched: Array<{english: string, portuguese: string}> = [];
    this.matchedPairs.forEach(pair => {
      const [english, portuguese] = pair.split('-');
      const food = this.foodVocabulary.find(f => f.english === english && f.portuguese === portuguese);
      if (food) {
        matched.push({
          english: food.english,
          portuguese: food.portuguese
        });
      }
    });
    return matched;
  }
  
  // Jogo de Matching - Refeições (Meals)
  mealsVocabulary = [
    { emoji: '🌅', english: 'breakfast', portuguese: 'café da manhã' },
    { emoji: '☀️', english: 'lunch', portuguese: 'almoço' },
    { emoji: '🌙', english: 'dinner', portuguese: 'jantar' }
  ];
  
  selectedMealEnglish: string | null = null;
  matchedMealPairs: Set<string> = new Set();
  showErrorMeal: boolean = false;
  errorTimeoutMeal: any = null;
  shuffledMealEnglish: string[] = [];
  shuffledMealPortuguese: string[] = [];
  
  initializeMealMatchingGame(): void {
    this.shuffledMealEnglish = [...this.mealsVocabulary.map(m => m.english)];
    this.shuffleArray(this.shuffledMealEnglish);
    
    this.shuffledMealPortuguese = [...this.mealsVocabulary.map(m => m.portuguese)];
    this.shuffleArray(this.shuffledMealPortuguese);
    
    this.selectedMealEnglish = null;
    this.matchedMealPairs.clear();
  }
  
  isCorrectMealPair(english: string, portuguese: string): boolean {
    const meal = this.mealsVocabulary.find(m => m.english === english);
    return meal?.portuguese === portuguese;
  }
  
  isMealMatched(english: string, portuguese: string): boolean {
    if (english && !portuguese) {
      return Array.from(this.matchedMealPairs).some(pair => pair.startsWith(`${english}-`));
    }
    if (!english && portuguese) {
      return Array.from(this.matchedMealPairs).some(pair => pair.endsWith(`-${portuguese}`));
    }
    return this.matchedMealPairs.has(`${english}-${portuguese}`);
  }
  
  isMealEnglishSelected(word: string): boolean {
    return this.selectedMealEnglish === word;
  }
  
  selectMealEnglish(word: string): void {
    if (this.isMealMatched(word, '')) return;
    if (this.selectedMealEnglish === word) {
      this.selectedMealEnglish = null;
    } else {
      this.selectedMealEnglish = word;
    }
  }
  
  selectMealPortuguese(word: string): void {
    if (this.isMealMatched('', word)) return;
    if (!this.selectedMealEnglish) return;
    if (this.isMealMatched(this.selectedMealEnglish, word)) return;
    
    if (this.isCorrectMealPair(this.selectedMealEnglish, word)) {
      this.matchedMealPairs.add(`${this.selectedMealEnglish}-${word}`);
      this.selectedMealEnglish = null;
    } else {
      this.selectedMealEnglish = null;
      this.showErrorMeal = true;
      if (this.errorTimeoutMeal) clearTimeout(this.errorTimeoutMeal);
      this.errorTimeoutMeal = setTimeout(() => {
        this.showErrorMeal = false;
      }, 3000);
    }
  }
  
  allMealsMatched(): boolean {
    return this.matchedMealPairs.size === this.mealsVocabulary.length;
  }
  
  getMealEmoji(english: string): string {
    const meal = this.mealsVocabulary.find(m => m.english === english);
    return meal?.emoji || '';
  }
  
  getMealEmojiByPortuguese(portuguese: string): string {
    const meal = this.mealsVocabulary.find(m => m.portuguese === portuguese);
    return meal?.emoji || '';
  }
  
  // Jogo de Matching - Partes do Corpo (Body Parts)
  selectedBodyPartEnglish: string | null = null;
  matchedBodyPartPairs: Set<string> = new Set();
  showErrorBodyPart: boolean = false;
  errorTimeoutBodyPart: any = null;
  shuffledBodyPartEnglish: string[] = [];
  shuffledBodyPartPortuguese: string[] = [];
  
  initializeBodyPartMatchingGame(): void {
    this.shuffledBodyPartEnglish = [...this.bodyPartsVocabulary.map(b => b.english)];
    this.shuffleArray(this.shuffledBodyPartEnglish);
    
    this.shuffledBodyPartPortuguese = [...this.bodyPartsVocabulary.map(b => b.portuguese)];
    this.shuffleArray(this.shuffledBodyPartPortuguese);
    
    this.selectedBodyPartEnglish = null;
    this.matchedBodyPartPairs.clear();
  }
  
  isCorrectBodyPartPair(english: string, portuguese: string): boolean {
    const part = this.bodyPartsVocabulary.find(b => b.english === english);
    return part?.portuguese === portuguese;
  }
  
  isBodyPartMatched(english: string, portuguese: string): boolean {
    if (english && !portuguese) {
      return Array.from(this.matchedBodyPartPairs).some(pair => pair.startsWith(`${english}-`));
    }
    if (!english && portuguese) {
      return Array.from(this.matchedBodyPartPairs).some(pair => pair.endsWith(`-${portuguese}`));
    }
    return this.matchedBodyPartPairs.has(`${english}-${portuguese}`);
  }
  
  isBodyPartEnglishSelected(word: string): boolean {
    return this.selectedBodyPartEnglish === word;
  }
  
  selectBodyPartEnglish(word: string): void {
    if (this.isBodyPartMatched(word, '')) return;
    if (this.selectedBodyPartEnglish === word) {
      this.selectedBodyPartEnglish = null;
    } else {
      this.selectedBodyPartEnglish = word;
    }
  }
  
  selectBodyPartPortuguese(word: string): void {
    if (this.isBodyPartMatched('', word)) return;
    if (!this.selectedBodyPartEnglish) return;
    if (this.isBodyPartMatched(this.selectedBodyPartEnglish, word)) return;
    
    if (this.isCorrectBodyPartPair(this.selectedBodyPartEnglish, word)) {
      this.matchedBodyPartPairs.add(`${this.selectedBodyPartEnglish}-${word}`);
      this.selectedBodyPartEnglish = null;
    } else {
      this.selectedBodyPartEnglish = null;
      this.showErrorBodyPart = true;
      if (this.errorTimeoutBodyPart) clearTimeout(this.errorTimeoutBodyPart);
      this.errorTimeoutBodyPart = setTimeout(() => {
        this.showErrorBodyPart = false;
      }, 3000);
    }
  }
  
  allBodyPartsMatched(): boolean {
    return this.matchedBodyPartPairs.size === this.bodyPartsVocabulary.length;
  }
  
  getBodyPartEmoji(english: string): string {
    const part = this.bodyPartsVocabulary.find(b => b.english === english);
    return part?.emoji || '';
  }
  
  getBodyPartEmojiByPortuguese(portuguese: string): string {
    const part = this.bodyPartsVocabulary.find(b => b.portuguese === portuguese);
    return part?.emoji || '';
  }
  
  // Obter lista de pares acertados das partes do corpo
  getMatchedBodyPartPairs(): Array<{emoji: string, english: string, portuguese: string}> {
    const matched: Array<{emoji: string, english: string, portuguese: string}> = [];
    this.matchedBodyPartPairs.forEach(pair => {
      const [english, portuguese] = pair.split('-');
      const part = this.bodyPartsVocabulary.find(b => b.english === english && b.portuguese === portuguese);
      if (part) {
        matched.push({
          emoji: part.emoji,
          english: part.english,
          portuguese: part.portuguese
        });
      }
    });
    return matched;
  }
  
  // Obter lista de pares acertados das refeições
  getMatchedMealPairs(): Array<{emoji: string, english: string, portuguese: string}> {
    const matched: Array<{emoji: string, english: string, portuguese: string}> = [];
    this.matchedMealPairs.forEach(pair => {
      const [english, portuguese] = pair.split('-');
      const meal = this.mealsVocabulary.find(m => m.english === english && m.portuguese === portuguese);
      if (meal) {
        matched.push({
          emoji: meal.emoji,
          english: meal.english,
          portuguese: meal.portuguese
        });
      }
    });
    return matched;
  }
  
  // Jogo de Matching - Brinquedos (Toys)
  selectedToyEnglish: string | null = null;
  matchedToyPairs: Set<string> = new Set();
  showErrorToy: boolean = false;
  errorTimeoutToy: any = null;
  shuffledToyEnglish: string[] = [];
  shuffledToyPortuguese: string[] = [];
  
  initializeToyMatchingGame(): void {
    this.shuffledToyEnglish = [...this.toysVocabulary.map(t => t.english)];
    this.shuffleArray(this.shuffledToyEnglish);
    
    this.shuffledToyPortuguese = [...this.toysVocabulary.map(t => t.portuguese)];
    this.shuffleArray(this.shuffledToyPortuguese);
    
    this.selectedToyEnglish = null;
    this.matchedToyPairs.clear();
  }
  
  isCorrectToyPair(english: string, portuguese: string): boolean {
    const toy = this.toysVocabulary.find(t => t.english === english);
    return toy?.portuguese === portuguese;
  }
  
  isToyMatched(english: string, portuguese: string): boolean {
    if (english && !portuguese) {
      return Array.from(this.matchedToyPairs).some(pair => pair.startsWith(`${english}-`));
    }
    if (!english && portuguese) {
      return Array.from(this.matchedToyPairs).some(pair => pair.endsWith(`-${portuguese}`));
    }
    return this.matchedToyPairs.has(`${english}-${portuguese}`);
  }
  
  isToyEnglishSelected(word: string): boolean {
    return this.selectedToyEnglish === word;
  }
  
  selectToyEnglish(word: string): void {
    if (this.isToyMatched(word, '')) return;
    if (this.selectedToyEnglish === word) {
      this.selectedToyEnglish = null;
    } else {
      this.selectedToyEnglish = word;
    }
  }
  
  selectToyPortuguese(word: string): void {
    if (this.isToyMatched('', word)) return;
    if (!this.selectedToyEnglish) return;
    if (this.isToyMatched(this.selectedToyEnglish, word)) return;
    
    if (this.isCorrectToyPair(this.selectedToyEnglish, word)) {
      this.matchedToyPairs.add(`${this.selectedToyEnglish}-${word}`);
      this.selectedToyEnglish = null;
    } else {
      this.selectedToyEnglish = null;
      this.showErrorToy = true;
      if (this.errorTimeoutToy) clearTimeout(this.errorTimeoutToy);
      this.errorTimeoutToy = setTimeout(() => {
        this.showErrorToy = false;
      }, 3000);
    }
  }
  
  allToysMatched(): boolean {
    return this.matchedToyPairs.size === this.toysVocabulary.length;
  }
  
  getToyEmoji(english: string): string {
    const toy = this.toysVocabulary.find(t => t.english === english);
    return toy?.emoji || '';
  }
  
  getToyEmojiByPortuguese(portuguese: string): string {
    const toy = this.toysVocabulary.find(t => t.portuguese === portuguese);
    return toy?.emoji || '';
  }
  
  getMatchedToyPairs(): Array<{emoji: string, english: string, portuguese: string}> {
    const matched: Array<{emoji: string, english: string, portuguese: string}> = [];
    this.matchedToyPairs.forEach(pair => {
      const [english, portuguese] = pair.split('-');
      const toy = this.toysVocabulary.find(t => t.english === english && t.portuguese === portuguese);
      if (toy) {
        matched.push({
          emoji: toy.emoji,
          english: toy.english,
          portuguese: toy.portuguese
        });
      }
    });
    return matched;
  }
  
  // Jogo de Matching - Números (Numbers)
  selectedNumber: number | null = null;
  matchedNumberPairs: Set<string> = new Set();
  showErrorNumber: boolean = false;
  errorTimeoutNumber: any = null;
  shuffledNumbers: number[] = [];
  shuffledNumberWords: string[] = [];
  
  initializeNumberMatchingGame(): void {
    this.shuffledNumbers = [...this.birthdayNumbers.map(n => n.num)];
    this.shuffleArray(this.shuffledNumbers);
    
    this.shuffledNumberWords = [...this.birthdayNumbers.map(n => n.english)];
    this.shuffleArray(this.shuffledNumberWords);
    
    this.selectedNumber = null;
    this.matchedNumberPairs.clear();
  }
  
  isCorrectNumberPair(num: number, word: string): boolean {
    const number = this.birthdayNumbers.find(n => n.num === num);
    return number?.english === word;
  }
  
  isNumberMatched(num: number, word: string): boolean {
    // Se passou apenas número (word vazio), verificar se esse número já foi acertado
    if (num > 0 && !word) {
      return Array.from(this.matchedNumberPairs).some(pair => pair.startsWith(`${num}-`));
    }
    // Se passou apenas palavra (num 0), verificar se essa palavra já foi acertada
    if (num === 0 && word) {
      return Array.from(this.matchedNumberPairs).some(pair => pair.endsWith(`-${word}`));
    }
    // Verificar par específico
    return this.matchedNumberPairs.has(`${num}-${word}`);
  }
  
  isNumberSelected(num: number): boolean {
    return this.selectedNumber === num;
  }
  
  selectNumber(num: number): void {
    if (this.isNumberMatched(num, '')) return;
    if (this.selectedNumber === num) {
      this.selectedNumber = null;
    } else {
      this.selectedNumber = num;
    }
  }
  
  selectNumberWord(word: string): void {
    if (this.isNumberMatched(0, word)) return;
    if (!this.selectedNumber) return;
    if (this.isNumberMatched(this.selectedNumber, word)) return;
    
    if (this.isCorrectNumberPair(this.selectedNumber, word)) {
      this.matchedNumberPairs.add(`${this.selectedNumber}-${word}`);
      this.selectedNumber = null;
    } else {
      this.selectedNumber = null;
      this.showErrorNumber = true;
      if (this.errorTimeoutNumber) clearTimeout(this.errorTimeoutNumber);
      this.errorTimeoutNumber = setTimeout(() => {
        this.showErrorNumber = false;
      }, 3000);
    }
  }
  
  allNumbersMatched(): boolean {
    return this.matchedNumberPairs.size === this.birthdayNumbers.length;
  }
  
  getMatchedNumberPairs(): Array<{num: number, english: string}> {
    const matched: Array<{num: number, english: string}> = [];
    this.matchedNumberPairs.forEach(pair => {
      const [numStr, english] = pair.split('-');
      const num = parseInt(numStr);
      const number = this.birthdayNumbers.find(n => n.num === num && n.english === english);
      if (number) {
        matched.push({
          num: number.num,
          english: number.english
        });
      }
    });
    return matched;
  }

  // Unit 4 - Exercises
  completeWordsUnit4 = [
    { pattern: 'R _ C _', answer: 'RICE' },
    { pattern: 'B _ A N S', answer: 'BEANS' },
    { pattern: 'P A S T _', answer: 'PASTA' },
    { pattern: 'F _ S H', answer: 'FISH' },
    { pattern: 'C H I C K _ N', answer: 'CHICKEN' }
  ];
  wordAnswersUnit4: string[] = ['', '', '', '', ''];
  wordResultsUnit4: string[] = ['', '', '', '', ''];

  translationsUnit4 = [
    { english: 'Rice', answer: 'Arroz' },
    { english: 'Chicken', answer: 'Frango' },
    { english: 'Fish', answer: 'Peixe' }
  ];
  transAnswersUnit4: string[] = ['', '', ''];
  transResultsUnit4: string[] = ['', '', ''];

  questionsUnit4 = [
    { question: 'Você gosta de arroz?', hint: '👉 __________________ rice.', answer: 'I like' },
    { question: 'Você não gosta de peixe?', hint: '👉 __________________ fish.', answer: 'I don\'t like' },
    { question: 'Você gosta de frango?', hint: '👉 __________________ chicken.', answer: 'I like' },
    { question: 'Você não gosta de salada?', hint: '👉 __________________ salad.', answer: 'I don\'t like' },
    { question: 'Você gosta de macarrão?', hint: '👉 __________________ pasta.', answer: 'I like' },
    { question: 'Você não gosta de feijão?', hint: '👉 __________________ beans.', answer: 'I don\'t like' }
  ];
  questionAnswersUnit4: string[] = ['', '', '', '', '', ''];
  questionResultsUnit4: string[] = ['', '', '', '', '', ''];

  pastaChoice: string = '';
  pastaResult: string = '';
  
  circleCorrectUnit4 = [
    { question: 'Eu gosto de macarrão:', options: ['I like pasta', 'I don\'t like pasta'], correct: 'I like pasta' },
    { question: 'Eu não gosto de arroz:', options: ['I like rice', 'I don\'t like rice'], correct: 'I don\'t like rice' },
    { question: 'Eu gosto de frango:', options: ['I like chicken', 'I don\'t like chicken'], correct: 'I like chicken' },
    { question: 'Eu não gosto de peixe:', options: ['I like fish', 'I don\'t like fish'], correct: 'I don\'t like fish' },
    { question: 'Eu gosto de pão:', options: ['I like bread', 'I don\'t like bread', 'I like pasta'], correct: 'I like bread' },
    { question: 'Eu não gosto de queijo:', options: ['I like cheese', 'I don\'t like cheese', 'I like chicken'], correct: 'I don\'t like cheese' }
  ];
  circleAnswersUnit4: string[] = ['', '', '', '', '', ''];
  circleResultsUnit4: string[] = ['', '', '', '', '', ''];

  // Unit 6 - Body Parts
  bodyPartsVocabulary = [
    { emoji: '💪', english: 'Arms', portuguese: 'Braços' },
    { emoji: '👂', english: 'Ears', portuguese: 'Orelhas / Ouvidos' },
    { emoji: '👀', english: 'Eyes', portuguese: 'Olhos' },
    { emoji: '🦶', english: 'Feet', portuguese: 'Pés' },
    { emoji: '✋', english: 'Hands', portuguese: 'Mãos' },
    { emoji: '👤', english: 'Head', portuguese: 'Cabeça' },
    { emoji: '🦵', english: 'Legs', portuguese: 'Pernas' },
    { emoji: '👄', english: 'Mouth', portuguese: 'Boca' },
    { emoji: '👃', english: 'Nose', portuguese: 'Nariz' },
    { emoji: '👆', english: 'Fingers', portuguese: 'Dedos das mãos' },
    { emoji: '🦶', english: 'Toes', portuguese: 'Dedos dos pés' }
  ];

  bodyParts: BodyPart[] = [
    { emoji: '💪', english: 'Arms', portuguese: 'Braços' },
    { emoji: '👂', english: 'Ears', portuguese: 'Orelhas' },
    { emoji: '👀', english: 'Eyes', portuguese: 'Olhos' },
    { emoji: '🦶', english: 'Feet', portuguese: 'Pés' },
    { emoji: '✋', english: 'Hands', portuguese: 'Mãos' },
    { emoji: '👤', english: 'Head', portuguese: 'Cabeça' },
    { emoji: '🦵', english: 'Legs', portuguese: 'Pernas' },
    { emoji: '👄', english: 'Mouth', portuguese: 'Boca' },
    { emoji: '👃', english: 'Nose', portuguese: 'Nariz' },
    { emoji: '👆', english: 'Fingers', portuguese: 'Dedos' },
    { emoji: '🦶', english: 'Toes', portuguese: 'Dedos dos pés' }
  ];

  selectedBodyPart: BodyPart | null = null;
  activeCommand: string | null = null;
  selectedTouchCommand: string | null = null;
  
  // Mapeamento de comandos para partes do corpo e emojis
  touchCommandEmojis: { [key: string]: { part: string, emoji: string } } = {
    'Touch your head!': { part: 'Head', emoji: '👤' },
    'Touch your feet!': { part: 'Feet', emoji: '🦶' },
    'Touch your hands!': { part: 'Hands', emoji: '✋' },
    'Touch your nose!': { part: 'Nose', emoji: '👃' },
    'Touch your ears!': { part: 'Ears', emoji: '👂' },
    'Touch your eyes!': { part: 'Eyes', emoji: '👀' },
    'Touch your mouth!': { part: 'Mouth', emoji: '👄' },
    'Touch your arms!': { part: 'Arms', emoji: '💪' },
    'Touch your legs!': { part: 'Legs', emoji: '🦵' }
  };

  touchCommands = [
    'Touch your head!',
    'Touch your feet!',
    'Touch your hands!',
    'Touch your nose!',
    'Touch your ears!',
    'Touch your eyes!',
    'Touch your mouth!',
    'Touch your arms!',
    'Touch your legs!'
  ];

  pointAndSay = ['Head', 'Arms', 'Hands', 'Legs', 'Feet', 'Toes', 'Nose', 'Eyes'];
  selectedPointAndSay: string | null = null;
  
  // Mapeamento de partes do corpo para emojis grandes
  bodyPartEmojis: { [key: string]: string } = {
    'Head': '👤',
    'Arms': '💪',
    'Hands': '✋',
    'Legs': '🦵',
    'Feet': '🦶',
    'Toes': '🦶',
    'Nose': '👃',
    'Eyes': '👀'
  };

  // Unit 6 - Exercises
  completeWordsUnit6 = [
    { pattern: 'H _ A D', answer: 'HEAD' },
    { pattern: 'F _ _ T', answer: 'FEET' },
    { pattern: 'N O S _', answer: 'NOSE' }
  ];
  wordAnswersUnit6: string[] = ['', '', ''];
  wordResultsUnit6: string[] = ['', '', ''];

  translationsUnit6 = [
    { english: 'Arms', answer: 'Braços' },
    { english: 'Toes', answer: 'Dedos dos pés' },
    { english: 'Mouth', answer: 'Boca' }
  ];
  transAnswersUnit6: string[] = ['', '', ''];
  transResultsUnit6: string[] = ['', '', ''];

  choicesUnit6 = [
    { question: 'Você chuta uma bola com:', options: ['HANDS', 'FEET'], correct: 'FEET' },
    { question: 'Você abraça alguém com:', options: ['ARMS', 'EYES'], correct: 'ARMS' },
    { question: 'Você vê com:', options: ['EYES', 'EARS'], correct: 'EYES' },
    { question: 'Você ouve com:', options: ['NOSE', 'EARS'], correct: 'EARS' },
    { question: 'Você cheira com:', options: ['NOSE', 'MOUTH', 'EYES'], correct: 'NOSE' },
    { question: 'Você fala com:', options: ['MOUTH', 'HEAD', 'EARS'], correct: 'MOUTH' }
  ];
  choiceAnswersUnit6: string[] = ['', '', '', '', '', ''];
  choiceResultsUnit6: string[] = ['', '', '', '', '', ''];

  // Unit 8 - Toys
  toysVocabulary = [
    { emoji: '🔄', english: 'Spinning top', portuguese: 'Pião' },
    { emoji: '🎈', english: 'Balloon', portuguese: 'Balão' },
    { emoji: '⚽', english: 'Ball', portuguese: 'Bola' },
    { emoji: '🧱', english: 'Building blocks', portuguese: 'Blocos de montar' },
    { emoji: '🎁', english: 'Gift', portuguese: 'Presente' },
    { emoji: '🚗', english: 'Car', portuguese: 'Carrinho' },
    { emoji: '🧸', english: 'Doll', portuguese: 'Boneca' },
    { emoji: '🎨', english: 'Playdough', portuguese: 'Massinha' }
  ];

  toys: Toy[] = [
    { emoji: '🔄', english: 'Spinning top', portuguese: 'Pião' },
    { emoji: '🎈', english: 'Balloon', portuguese: 'Balão' },
    { emoji: '⚽', english: 'Ball', portuguese: 'Bola' },
    { emoji: '🧱', english: 'Building blocks', portuguese: 'Blocos' },
    { emoji: '🎁', english: 'Gift', portuguese: 'Presente' },
    { emoji: '🚗', english: 'Car', portuguese: 'Carrinho' },
    { emoji: '🧸', english: 'Doll', portuguese: 'Boneca' },
    { emoji: '🎨', english: 'Playdough', portuguese: 'Massinha' }
  ];

  selectedToy: Toy | null = null;

  birthdayNumbers: Number[] = [
    { num: 11, english: 'Eleven' },
    { num: 13, english: 'Thirteen' },
    { num: 15, english: 'Fifteen' },
    { num: 18, english: 'Eighteen' },
    { num: 19, english: 'Nineteen' },
    { num: 20, english: 'Twenty' }
  ];

  currentNumber: number = 15;
  numberOptions: string[] = ['Fifteen', 'Eleven', 'Twenty'];
  numberAnswer: string | null = null;
  numberCorrect: boolean = false;

  // Unit 8 - Exercises
  completeWordsUnit8 = [
    { pattern: 'B A L _', answer: 'BALL' },
    { pattern: 'C A _', answer: 'CAR' },
    { pattern: 'D O L _', answer: 'DOLL' },
    { pattern: 'G I F _', answer: 'GIFT' },
    { pattern: 'B U I L D I N G B L O C K _', answer: 'BUILDING BLOCKS' }
  ];
  wordAnswersUnit8: string[] = ['', '', '', '', ''];
  wordResultsUnit8: string[] = ['', '', '', '', ''];

  numbersUnit8 = [
    { num: 11, answer: 'Eleven' },
    { num: 13, answer: 'Thirteen' },
    { num: 15, answer: 'Fifteen' },
    { num: 18, answer: 'Eighteen' },
    { num: 20, answer: 'Twenty' }
  ];
  numberAnswersUnit8: string[] = ['', '', '', '', ''];
  numberResultsUnit8: string[] = ['', '', '', '', ''];

  choicesUnit8 = [
    // 3 questões de objetos (brinquedos)
    { question: 'Boneca →', options: ['Doll', 'Ball'], correct: 'Doll' },
    { question: '11 →', options: ['Eleven', 'Twelve'], correct: 'Eleven' },
    { question: '15 →', options: ['Fifteen', 'Fourteen'], correct: 'Fifteen' },
    
    // 3 questões de números
    { question: 'Pião →', options: ['Balloon', 'Spinning top'], correct: 'Spinning top' },
    { question: 'Balão →', options: ['Balloon', 'Doll', 'Car'], correct: 'Balloon' },
    { question: '20 →', options: ['Twenty', 'Nineteen', 'Eighteen'], correct: 'Twenty' }
  ];
  choiceAnswersUnit8: string[] = ['', '', '', '', '', ''];
  choiceResultsUnit8: string[] = ['', '', '', '', '', ''];

  // Unit 4 Methods
  selectFood(food: Food): void {
    this.selectedFood = food;
  }

  likeFood(food: Food): void {
    // Remove de disliked se estiver lá
    this.dislikedFoods.delete(food.english);
    // Adiciona ou remove de liked (toggle)
    if (this.likedFoods.has(food.english)) {
      this.likedFoods.delete(food.english);
    } else {
      this.likedFoods.add(food.english);
    }
    console.log(`I like ${food.english}!`);
  }

  dontLikeFood(food: Food): void {
    // Remove de liked se estiver lá
    this.likedFoods.delete(food.english);
    // Adiciona ou remove de disliked (toggle)
    if (this.dislikedFoods.has(food.english)) {
      this.dislikedFoods.delete(food.english);
    } else {
      this.dislikedFoods.add(food.english);
    }
    console.log(`I don't like ${food.english}!`);
  }
  
  // Verificar se uma comida está marcada como "like"
  isLiked(food: Food): boolean {
    return this.likedFoods.has(food.english);
  }
  
  // Verificar se uma comida está marcada como "don't like"
  isDisliked(food: Food): boolean {
    return this.dislikedFoods.has(food.english);
  }
  
  // Obter lista de comidas que o usuário gosta
  getLikedFoodsList(): Food[] {
    return this.foods.filter(food => this.likedFoods.has(food.english));
  }
  
  // Obter lista de comidas que o usuário não gosta
  getDislikedFoodsList(): Food[] {
    return this.foods.filter(food => this.dislikedFoods.has(food.english));
  }

  answerQuiz(answer: string): void {
    this.quizAnswer = answer;
  }

  checkWordUnit4(index: number): void {
    const answer = this.wordAnswersUnit4[index].toUpperCase().trim();
    const correct = this.completeWordsUnit4[index].answer;
    this.wordResultsUnit4[index] = answer === correct ? 'Correto!' : `Errado! A resposta é: ${correct}`;
  }

  checkTranslationUnit4(index: number): void {
    const answer = this.transAnswersUnit4[index].toLowerCase().trim();
    const correct = this.translationsUnit4[index].answer.toLowerCase();
    this.transResultsUnit4[index] = answer === correct ? 'Correto!' : `Errado! A resposta é: ${this.translationsUnit4[index].answer}`;
  }

  checkQuestionUnit4(index: number): void {
    const answer = this.questionAnswersUnit4[index].trim();
    const correct = this.questionsUnit4[index].answer;
    this.questionResultsUnit4[index] = answer.toLowerCase() === correct.toLowerCase() ? 'Correto!' : `Errado! A resposta é: ${correct}`;
  }

  checkPastaChoice(): void {
    this.pastaResult = this.pastaChoice === 'like' ? 'Correto! 🎉' : 'Errado! A resposta correta é: I like pasta';
  }
  
  checkCircleCorrectUnit4(index: number): void {
    const question = this.circleCorrectUnit4[index];
    if (this.circleAnswersUnit4[index] === question.correct) {
      this.circleResultsUnit4[index] = 'Correto! 🎉';
    } else {
      this.circleResultsUnit4[index] = `Errado! A resposta correta é: ${question.correct}`;
    }
  }

  // Unit 6 Methods
  selectBodyPart(part: BodyPart): void {
    this.selectedBodyPart = part;
  }

  playCommand(command: string): void {
    this.activeCommand = command;
    this.selectedTouchCommand = command;
    console.log(command);
  }

  playPointAndSay(part: string): void {
    this.selectedPointAndSay = part;
    console.log(`Point to your ${part}!`);
  }

  checkWordUnit6(index: number): void {
    const answer = this.wordAnswersUnit6[index].toUpperCase().trim();
    const correct = this.completeWordsUnit6[index].answer;
    this.wordResultsUnit6[index] = answer === correct ? 'Correto!' : `Errado! A resposta é: ${correct}`;
  }

  checkTranslationUnit6(index: number): void {
    const answer = this.transAnswersUnit6[index].toLowerCase().trim();
    const correct = this.translationsUnit6[index].answer.toLowerCase();
    this.transResultsUnit6[index] = answer === correct ? 'Correto!' : `Errado! A resposta é: ${this.translationsUnit6[index].answer}`;
  }

  checkChoiceUnit6(index: number): void {
    const answer = this.choiceAnswersUnit6[index];
    const correct = this.choicesUnit6[index].correct;
    this.choiceResultsUnit6[index] = answer === correct ? 'Correto! 🎉' : `Errado! A resposta correta é: ${correct}`;
  }

  // Unit 8 Methods
  selectToy(toy: Toy): void {
    this.selectedToy = toy;
  }

  checkNumber(option: string): void {
    this.numberAnswer = option;
    this.numberCorrect = option === 'Fifteen';
  }

  checkWordUnit8(index: number): void {
    const answer = this.wordAnswersUnit8[index].toUpperCase().trim();
    const correct = this.completeWordsUnit8[index].answer.toUpperCase();
    this.wordResultsUnit8[index] = answer === correct ? 'Correto!' : `Errado! A resposta é: ${correct}`;
  }

  checkNumberUnit8(index: number): void {
    const answer = this.numberAnswersUnit8[index].trim();
    const correct = this.numbersUnit8[index].answer;
    this.numberResultsUnit8[index] = answer.toLowerCase() === correct.toLowerCase() ? 'Correto!' : `Errado! A resposta é: ${correct}`;
  }

  checkChoiceUnit8(index: number): void {
    const answer = this.choiceAnswersUnit8[index];
    const correct = this.choicesUnit8[index].correct;
    this.choiceResultsUnit8[index] = answer === correct ? 'Correto! 🎉' : `Errado! A resposta correta é: ${correct}`;
  }

  // Helper method to get letter from index (a, b, c, etc.)
  getLetter(index: number): string {
    return String.fromCharCode(97 + index);
  }
}

