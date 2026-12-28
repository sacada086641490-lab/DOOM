// BASE_URL keeps image paths working on GitHub Pages
const base = import.meta.env.BASE_URL;

export const menu = [
  { id: 13, name: "BFG 9000", subtitle: "Big F***ing Gun", description: "The Slayer's ultimate weapon, powered by a devastating Argent-energy blast.", image: `${base}images/bfg9000.jpeg`, price: 9000, available: true, popular: true, icon: "🔥" },
  { id: 14, name: "Crucible", subtitle: "The Blade of Power", description: "An ancient energy blade capable of cutting down even the mightiest demons.", image: `${base}images/crucible.jpeg`, price: 99, available: true, popular: true, icon: "🔥" },
  { id: 15, name: "Super Shotgun", subtitle: "Pure Brutality", description: "A double-barreled close-range powerhouse with the legendary Meat Hook.", image: `${base}images/super-shotgun.jpeg`, price: 666, available: true, popular: true, icon: "🔥" },
  { id: 1, name: "Fried Rice", image: `${base}images/fried-rice.jpg`, category: "Food", price: 2.50, available: true, icon: "🍛" },
  { id: 2, name: "Noodle Soup", image: `${base}images/noodle-soup.jpg`, category: "Food", price: 2.00, available: true, icon: "🍜" },
  { id: 3, name: "Chicken Sandwich", image: `${base}images/chicken-sandwich.jpg`, category: "Food", price: 1.75, available: false, icon: "🥪" },
  { id: 4, name: "Iced Coffee", image: `${base}images/iced-coffee.jpg`, category: "Drink", price: 1.25, available: true, icon: "🧋" },
  { id: 5, name: "Orange Juice", image: `${base}images/orange-juice.jpg`, category: "Drink", price: 1.50, available: true, icon: "🍊" },
  { id: 6, name: "Green Tea", image: `${base}images/green-tea.jpg`, category: "Drink", price: 1.00, available: false, icon: "🍵" },
  { id: 7, name: "Burger", image: `${base}images/burger.jpg`, category: "Food", price: 2.25, available: true, icon: "🍔" },
  { id: 8, name: "Pizza", image: `${base}images/pizza.jpg`, category: "Food", price: 1.50, available: true, icon: "🍕" },
  { id: 9, name: "Spring Rolls", image: `${base}images/spring-rolls.jpg`, category: "Food", price: 1.25, available: true, icon: "🥢" },
  { id: 10, name: "Dumplings", image: `${base}images/dumplings.jpg`, category: "Food", price: 1.75, available: true, icon: "🥟" },
  { id: 11, name: "Milk Tea", image: `${base}images/milk-tea.jpg`, category: "Drink", price: 1.50, available: true, icon: "🧋" },
  { id: 12, name: "Lemonade", image: `${base}images/lemonade.jpg`, category: "Drink", price: 1.25, available: true, icon: "🍋" },
];
