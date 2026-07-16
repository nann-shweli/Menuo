import {
  Restaurant,
  Category,
  FoodItem,
  Order,
  OrderStatus,
} from "@/types";

// ─── Restaurant ─────────────────────────────────────────────────

export const mockRestaurant: Restaurant = {
  id: "restaurant-1",
  name: "La Cucina Bella",
  logo: "/images/restaurant-logo.svg",
  address: "123 Gourmet Street, Food City, FC 10001",
  phone: "+1 (555) 123-4567",
  createdAt: "2024-01-15T10:00:00Z",
};

// ─── Categories ─────────────────────────────────────────────────

export const mockCategories: Category[] = [
  { id: "cat-1", restaurantId: "restaurant-1", name: "Appetizers", icon: "🥗" },
  { id: "cat-2", restaurantId: "restaurant-1", name: "Main Course", icon: "🍖" },
  { id: "cat-3", restaurantId: "restaurant-1", name: "Pizza", icon: "🍕" },
  { id: "cat-4", restaurantId: "restaurant-1", name: "Pasta", icon: "🍝" },
  { id: "cat-5", restaurantId: "restaurant-1", name: "Drinks", icon: "🥤" },
  { id: "cat-6", restaurantId: "restaurant-1", name: "Desserts", icon: "🍰" },
];

// ─── Food Items ─────────────────────────────────────────────────

export const mockFoodItems: FoodItem[] = [
  // Appetizers
  {
    id: "food-1",
    categoryId: "cat-1",
    name: "Bruschetta Classica",
    description:
      "Toasted ciabatta topped with ripe tomatoes, fresh basil, garlic, and extra virgin olive oil. A timeless Italian starter.",
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&h=400&fit=crop",
    price: 9.5,
    available: true,
  },
  {
    id: "food-2",
    categoryId: "cat-1",
    name: "Crispy Calamari",
    description:
      "Lightly battered squid rings fried until golden and served with marinara sauce and a wedge of lemon.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=400&fit=crop",
    price: 12.0,
    available: true,
  },
  {
    id: "food-3",
    categoryId: "cat-1",
    name: "Caprese Salad",
    description:
      "Fresh mozzarella, vine-ripened tomatoes, and basil leaves drizzled with balsamic glaze and olive oil.",
    image: "https://images.unsplash.com/photo-1608032077018-c9aad9565d29?w=600&h=400&fit=crop",
    price: 11.0,
    available: true,
  },

  // Main Course
  {
    id: "food-4",
    categoryId: "cat-2",
    name: "Grilled Ribeye Steak",
    description:
      "Premium 12oz ribeye steak grilled to your liking, served with roasted vegetables and truffle mashed potatoes.",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&h=400&fit=crop",
    price: 32.0,
    available: true,
  },
  {
    id: "food-5",
    categoryId: "cat-2",
    name: "Pan-Seared Salmon",
    description:
      "Atlantic salmon fillet with a crispy skin, served on a bed of sautéed spinach with lemon butter sauce.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=400&fit=crop",
    price: 26.0,
    available: true,
  },
  {
    id: "food-6",
    categoryId: "cat-2",
    name: "Chicken Marsala",
    description:
      "Tender chicken breast in a rich marsala wine sauce with mushrooms, served with garlic bread.",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&h=400&fit=crop",
    price: 22.0,
    available: true,
  },

  // Pizza
  {
    id: "food-7",
    categoryId: "cat-3",
    name: "Margherita Pizza",
    description:
      "Classic Neapolitan pizza with San Marzano tomato sauce, fresh mozzarella, basil, and olive oil on a thin crust.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop",
    price: 16.0,
    available: true,
  },
  {
    id: "food-8",
    categoryId: "cat-3",
    name: "Quattro Formaggi",
    description:
      "Four-cheese pizza with mozzarella, gorgonzola, parmesan, and fontina on a garlic-infused base.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop",
    price: 18.5,
    available: true,
  },
  {
    id: "food-9",
    categoryId: "cat-3",
    name: "Diavola Pizza",
    description:
      "Spicy pepperoni, chili flakes, and jalapeños over tomato sauce and mozzarella. For the bold palate.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&h=400&fit=crop",
    price: 17.5,
    available: false,
  },

  // Pasta
  {
    id: "food-10",
    categoryId: "cat-4",
    name: "Spaghetti Carbonara",
    description:
      "Al dente spaghetti tossed in a creamy egg and pecorino sauce with crispy guanciale and black pepper.",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&h=400&fit=crop",
    price: 17.0,
    available: true,
  },
  {
    id: "food-11",
    categoryId: "cat-4",
    name: "Penne Arrabbiata",
    description:
      "Penne pasta in a fiery tomato sauce with garlic, red chili, and fresh parsley.",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&h=400&fit=crop",
    price: 14.5,
    available: true,
  },
  {
    id: "food-12",
    categoryId: "cat-4",
    name: "Fettuccine Alfredo",
    description:
      "Silky fettuccine in a rich parmesan cream sauce with a touch of nutmeg. Simple perfection.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600&h=400&fit=crop",
    price: 15.5,
    available: true,
  },

  // Drinks
  {
    id: "food-13",
    categoryId: "cat-5",
    name: "Fresh Lemonade",
    description:
      "Hand-squeezed lemonade with a hint of mint and honey, served over ice.",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&h=400&fit=crop",
    price: 5.5,
    available: true,
  },
  {
    id: "food-14",
    categoryId: "cat-5",
    name: "Iced Espresso",
    description:
      "Double-shot espresso over ice with a splash of cream. Bold and refreshing.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop",
    price: 4.5,
    available: true,
  },
  {
    id: "food-15",
    categoryId: "cat-5",
    name: "Sparkling Water",
    description: "Premium Italian sparkling mineral water. 750ml bottle.",
    image: "https://images.unsplash.com/photo-1560023907-5f339617ea55?w=600&h=400&fit=crop",
    price: 3.5,
    available: true,
  },

  // Desserts
  {
    id: "food-16",
    categoryId: "cat-6",
    name: "Tiramisu",
    description:
      "Layers of espresso-soaked ladyfingers and mascarpone cream, dusted with cocoa powder.",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=400&fit=crop",
    price: 10.0,
    available: true,
  },
  {
    id: "food-17",
    categoryId: "cat-6",
    name: "Panna Cotta",
    description:
      "Silky vanilla panna cotta topped with a vibrant berry compote.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop",
    price: 9.0,
    available: true,
  },
  {
    id: "food-18",
    categoryId: "cat-6",
    name: "Chocolate Lava Cake",
    description:
      "Warm chocolate cake with a molten center, served with vanilla gelato and a drizzle of raspberry coulis.",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&h=400&fit=crop",
    price: 11.5,
    available: true,
  },
];

// ─── Sample Orders ──────────────────────────────────────────────

export const mockOrders: Order[] = [
  {
    id: "ORD-ABC123",
    tableId: "table-3",
    tableNumber: 3,
    restaurantId: "restaurant-1",
    items: [
      {
        id: "oi-1",
        orderId: "ORD-ABC123",
        foodId: "food-7",
        foodName: "Margherita Pizza",
        quantity: 1,
        note: "",
        price: 16.0,
      },
      {
        id: "oi-2",
        orderId: "ORD-ABC123",
        foodId: "food-10",
        foodName: "Spaghetti Carbonara",
        quantity: 2,
        note: "Extra cheese please",
        price: 17.0,
      },
      {
        id: "oi-3",
        orderId: "ORD-ABC123",
        foodId: "food-13",
        foodName: "Fresh Lemonade",
        quantity: 2,
        note: "",
        price: 5.5,
      },
    ],
    totalPrice: 61.0,
    status: OrderStatus.PREPARING,
    specialInstructions: "No onions on everything please",
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
];

// ─── Helper Functions ───────────────────────────────────────────

export function getFoodsByCategory(categoryId: string): FoodItem[] {
  return mockFoodItems.filter((food) => food.categoryId === categoryId);
}

export function getFoodById(foodId: string): FoodItem | undefined {
  return mockFoodItems.find((food) => food.id === foodId);
}

export function getCategoryById(categoryId: string): Category | undefined {
  return mockCategories.find((cat) => cat.id === categoryId);
}

export function getOrderById(orderId: string): Order | undefined {
  return mockOrders.find((order) => order.id === orderId);
}

export function searchFoods(query: string): FoodItem[] {
  const lowerQuery = query.toLowerCase();
  return mockFoodItems.filter(
    (food) =>
      food.name.toLowerCase().includes(lowerQuery) ||
      food.description.toLowerCase().includes(lowerQuery)
  );
}
