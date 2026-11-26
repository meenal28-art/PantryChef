const recipes = [
  {
    id: 1,
    name: "Vegetable Fried Rice",
    image: "",
    category: "Rice",
    time: 25,
    servings: 2,
    ingredients: [
      { quantity: "2 cups", name: "cooked rice" },
      { quantity: "1/2 cup", name: "carrot" },
      { quantity: "1/2 cup", name: "beans" },
      { quantity: "1", name: "onion" },
      { quantity: "1 tbsp", name: "oil" },
      { quantity: "1 tbsp", name: "soy sauce" }
    ],
    instructions: [
      "Heat oil in a pan.",
      "Add chopped onion and vegetables.",
      "Cook until the vegetables become soft.",
      "Add cooked rice and soy sauce.",
      "Mix well and serve hot."
    ],
    tips: "You can add other vegetables you have at home."
  },
  {
    id: 2,
    name: "Cheese Pasta",
    image: "",
    category: "Pasta",
    time: 20,
    servings: 2,
    ingredients: [
      { quantity: "2 cups", name: "pasta" },
      { quantity: "1/2 cup", name: "cheese" },
      { quantity: "1 cup", name: "milk" },
      { quantity: "1 tbsp", name: "butter" },
      { quantity: "1/2 tsp", name: "pepper" },
      { quantity: "1/2 tsp", name: "salt" }
    ],
    instructions: [
      "Boil pasta until cooked.",
      "Melt butter in a pan.",
      "Add milk and cheese.",
      "Stir until the sauce becomes creamy.",
      "Add pasta, salt and pepper. Mix and serve."
    ],
    tips: "Add extra vegetables if you like."
  },
  {
    id: 3,
    name: "Tomato Rice",
    image: "",
    category: "Rice",
    time: 25,
    servings: 2,
    ingredients: [
      { quantity: "2 cups", name: "cooked rice" },
      { quantity: "2", name: "tomato" },
      { quantity: "1", name: "onion" },
      { quantity: "1 tsp", name: "ginger garlic paste" },
      { quantity: "1 tbsp", name: "oil" },
      { quantity: "1/2 tsp", name: "salt" }
    ],
    instructions: [
      "Heat oil in a pan.",
      "Add onion and ginger garlic paste.",
      "Add chopped tomatoes and cook until soft.",
      "Add salt and cooked rice.",
      "Mix everything and serve."
    ],
    tips: "Garnish with coriander."
  },
  {
    id: 4,
    name: "Potato Omelette",
    image: "",
    category: "Breakfast",
    time: 15,
    servings: 2,
    ingredients: [
      { quantity: "2", name: "eggs" },
      { quantity: "1", name: "potato" },
      { quantity: "1/2", name: "onion" },
      { quantity: "1 tbsp", name: "oil" },
      { quantity: "1/4 tsp", name: "salt" }
    ],
    instructions: [
      "Peel and grate the potato.",
      "Beat the eggs in a bowl.",
      "Add potato, onion and salt.",
      "Heat oil in a pan.",
      "Pour the mixture and cook both sides until done."
    ],
    tips: "Serve with bread or toast."
  },
  {
    id: 5,
    name: "Vegetable Sandwich",
    image: "",
    category: "Snacks",
    time: 10,
    servings: 2,
    ingredients: [
      { quantity: "4 slices", name: "bread" },
      { quantity: "1", name: "tomato" },
      { quantity: "1", name: "cucumber" },
      { quantity: "1", name: "onion" },
      { quantity: "2 tbsp", name: "butter" },
      { quantity: "2 tbsp", name: "mayonnaise" }
    ],
    instructions: [
      "Spread butter on the bread slices.",
      "Add chopped tomato, cucumber and onion.",
      "Spread mayonnaise.",
      "Cover with another bread slice.",
      "Toast lightly and serve."
    ],
    tips: "Add cheese for a cheesy sandwich."
  },
  {
    id: 6,
    name: "Garlic Butter Noodles",
    image: "",
    category: "Noodles",
    time: 15,
    servings: 2,
    ingredients: [
      { quantity: "2 packs", name: "noodles" },
      { quantity: "2 tbsp", name: "butter" },
      { quantity: "3 cloves", name: "garlic" },
      { quantity: "1/2 tsp", name: "pepper" },
      { quantity: "1 tbsp", name: "soy sauce" }
    ],
    instructions: [
      "Boil the noodles and drain them.",
      "Melt butter in a pan.",
      "Add chopped garlic and cook briefly.",
      "Add noodles, pepper and soy sauce.",
      "Mix well and serve."
    ],
    tips: "Add spring onions for extra flavour."
  },
  {
    id: 7,
    name: "Aloo Paratha",
    image: "",
    category: "Breakfast",
    time: 30,
    servings: 2,
    ingredients: [
      { quantity: "2 cups", name: "wheat flour" },
      { quantity: "2", name: "potato" },
      { quantity: "1/2 tsp", name: "salt" },
      { quantity: "1 tbsp", name: "oil" },
      { quantity: "1/2 tsp", name: "chilli powder" }
    ],
    instructions: [
      "Boil and mash the potatoes.",
      "Mix potato with salt and chilli powder.",
      "Prepare dough using wheat flour and water.",
      "Fill the dough with the potato mixture.",
      "Roll gently and cook on a pan with oil."
    ],
    tips: "Serve with curd."
  },
  {
    id: 8,
    name: "Banana Pancakes",
    image: "",
    category: "Breakfast",
    time: 15,
    servings: 2,
    ingredients: [
      { quantity: "2", name: "banana" },
      { quantity: "1 cup", name: "wheat flour" },
      { quantity: "1 cup", name: "milk" },
      { quantity: "1 tbsp", name: "sugar" },
      { quantity: "1 tbsp", name: "butter" }
    ],
    instructions: [
      "Mash the bananas in a bowl.",
      "Add flour, milk and sugar.",
      "Mix until smooth.",
      "Heat a pan and add a little butter.",
      "Pour the batter and cook both sides."
    ],
    tips: "Serve with sliced banana."
  }
];
const extraRecipes = [
  ["Chicken Biryani","Rice",60,["2 cups rice","250 g chicken","2 onions","2 tomatoes","1/2 cup curd","2 tbsp oil"],"Cook rice and chicken masala separately. Layer them together and cook until done."],
  ["Paneer Biryani","Rice",45,["2 cups rice","200 g paneer","2 onions","2 tomatoes","1/2 cup curd","1 tbsp biryani masala"],"Cook paneer masala. Layer with cooked rice and steam until flavours combine."],
  ["Jeera Rice","Rice",20,["2 cups rice","1 tsp cumin","1 tbsp ghee","2 cups water","salt"],"Fry cumin in ghee, add rice and water, and cook until fluffy."],
  ["Lemon Rice","Rice",20,["2 cups cooked rice","2 tbsp lemon juice","1 tsp mustard seeds","2 green chillies","1 tbsp oil","salt"],"Prepare a mustard seed tempering, add rice and lemon juice, and mix."],
  ["Curd Rice","Rice",15,["2 cups cooked rice","1 cup curd","1/4 cup milk","1 tsp mustard seeds","curry leaves","salt"],"Mix rice with curd and milk. Add a tempering of mustard seeds and curry leaves."],
  ["Coconut Rice","Rice",20,["2 cups cooked rice","1/2 cup coconut","1 tsp mustard seeds","2 green chillies","1 tbsp oil","salt"],"Fry coconut and spices, add cooked rice and mix well."],
  ["Mushroom Fried Rice","Rice",25,["2 cups cooked rice","1 cup mushroom","1 carrot","1 onion","1 tbsp soy sauce","oil"],"Stir-fry mushrooms and vegetables. Add rice and soy sauce."],
  ["Egg Fried Rice","Rice",20,["2 cups cooked rice","2 eggs","1 onion","1 carrot","1 tbsp soy sauce","oil"],"Scramble eggs, stir-fry vegetables, then add rice and soy sauce."],
  ["Spinach Rice","Rice",25,["2 cups cooked rice","1 cup spinach","1 onion","2 garlic cloves","1 tbsp oil","salt"],"Cook spinach with onion and garlic. Mix with cooked rice."],
  ["Peas Pulao","Rice",25,["2 cups rice","1/2 cup peas","1 onion","1 tsp cumin","1 tbsp ghee","salt"],"Fry cumin and onion, add peas and rice, then cook with water."],

  ["Paneer Butter Masala","Main Course",35,["200 g paneer","2 tomatoes","1 onion","2 tbsp butter","1/4 cup cream","1 tsp garam masala"],"Prepare a tomato and onion gravy. Add paneer, butter and cream and simmer."],
  ["Palak Paneer","Main Course",30,["200 g paneer","2 cups spinach","1 onion","2 tomatoes","2 garlic cloves","1 tbsp oil"],"Cook and blend spinach. Prepare gravy and simmer paneer in it."],
  ["Kadai Paneer","Main Course",30,["200 g paneer","1 capsicum","2 tomatoes","1 onion","1 tsp kadai masala","1 tbsp oil"],"Cook onion, tomato and capsicum with spices. Add paneer."],
  ["Chilli Paneer","Snacks",25,["200 g paneer","1 capsicum","1 onion","2 tbsp soy sauce","1 tbsp tomato sauce","1 tsp cornflour"],"Cook paneer and vegetables. Add sauces and cornflour slurry."],
  ["Paneer Tikka","Snacks",35,["200 g paneer","1 capsicum","1 onion","1/2 cup curd","1 tsp chilli powder","1 tsp garam masala"],"Coat paneer and vegetables in spiced curd. Bake or grill until cooked."],
  ["Matar Paneer","Main Course",30,["200 g paneer","1/2 cup peas","2 tomatoes","1 onion","1 tsp garam masala","1 tbsp oil"],"Prepare tomato gravy, add peas and cook. Add paneer and simmer."],
  ["Aloo Gobi","Main Course",30,["2 potatoes","1 cup cauliflower","1 onion","1 tomato","1 tsp turmeric","1 tbsp oil"],"Cook potatoes and cauliflower with onion, tomato and spices."],
  ["Bhindi Masala","Main Course",25,["250 g okra","1 onion","1 tomato","1 tsp coriander powder","1/2 tsp turmeric","2 tbsp oil"],"Cook sliced okra. Add onion, tomato and spices and sauté."],
  ["Chana Masala","Main Course",35,["1 cup chickpeas","2 tomatoes","1 onion","1 tsp chana masala","1 tsp ginger garlic paste","oil"],"Cook chickpeas. Prepare spiced tomato gravy and simmer them together."],
  ["Rajma Masala","Main Course",40,["1 cup kidney beans","2 tomatoes","1 onion","1 tsp ginger garlic paste","1 tsp garam masala","oil"],"Cook kidney beans until soft. Add to tomato and onion gravy."],

  ["Masala Dosa","Breakfast",30,["2 cups dosa batter","2 potatoes","1 onion","1/2 tsp mustard seeds","curry leaves","oil"],"Prepare potato masala. Spread dosa batter on a pan and fill with masala."],
  ["Plain Dosa","Breakfast",15,["2 cups dosa batter","oil"],"Spread batter thinly on a hot pan. Cook both sides until crisp."],
  ["Idli","Breakfast",20,["2 cups idli batter","water","oil"],"Pour batter into greased idli moulds and steam until cooked."],
  ["Rava Upma","Breakfast",20,["1 cup rava","1 onion","1 green chilli","1 tsp mustard seeds","2 cups water","oil"],"Roast rava. Prepare a tempering, add water and stir in rava."],
  ["Poha","Breakfast",20,["2 cups poha","1 onion","1 potato","1 tsp mustard seeds","1 tbsp lemon juice","oil"],"Rinse poha. Cook onion and potato with spices, then mix in poha."],
  ["Vegetable Uttapam","Breakfast",20,["2 cups dosa batter","1 onion","1 tomato","1/2 capsicum","1 carrot","oil"],"Pour thick batter onto a pan. Add chopped vegetables and cook both sides."],
  ["Besan Chilla","Breakfast",20,["1 cup besan","1 onion","1 tomato","1 green chilli","1/2 tsp turmeric","water"],"Mix besan with vegetables and water. Spread on a pan and cook both sides."],
  ["Bread Upma","Breakfast",15,["4 bread slices","1 onion","1 tomato","1 green chilli","1 tsp mustard seeds","oil"],"Cut bread into pieces. Cook vegetables and spices, then add bread."],
  ["Vegetable Oats","Breakfast",15,["1 cup oats","1 carrot","1/2 cup peas","1 onion","2 cups water","salt"],"Cook vegetables, add oats and water, and simmer until soft."],
  ["French Toast","Breakfast",15,["4 bread slices","2 eggs","1/2 cup milk","1 tbsp sugar","1 tbsp butter"],"Beat eggs, milk and sugar. Dip bread and cook in butter."],

  ["Margherita Pizza","Pizza",30,["1 pizza base","1/2 cup mozzarella","1/4 cup pizza sauce","1 tomato","oregano"],"Spread sauce on the base. Add cheese and tomato and bake until melted."],
  ["Paneer Pizza","Pizza",30,["1 pizza base","100 g paneer","1/2 capsicum","1 onion","1/4 cup pizza sauce","1/2 cup cheese"],"Spread sauce on the base. Add paneer, vegetables and cheese, then bake."],
  ["Corn Cheese Pizza","Pizza",25,["1 pizza base","1/2 cup corn","1/2 cup cheese","1/4 cup pizza sauce","oregano"],"Top the base with sauce, corn and cheese. Bake until the cheese melts."],
  ["Mushroom Pizza","Pizza",25,["1 pizza base","1/2 cup mushroom","1/2 cup cheese","1/4 cup pizza sauce","1 onion"],"Add sauce, mushrooms, onion and cheese. Bake until cooked."],
  ["Veggie Pizza","Pizza",30,["1 pizza base","1/2 capsicum","1 onion","1 tomato","1/2 cup cheese","pizza sauce"],"Arrange vegetables and cheese over the sauced base and bake."],

  ["White Sauce Pasta","Pasta",25,["2 cups pasta","1 cup milk","2 tbsp butter","1 tbsp flour","1/2 cup cheese","pepper"],"Cook pasta. Make a butter, flour and milk sauce, add cheese and pasta."],
  ["Red Sauce Pasta","Pasta",25,["2 cups pasta","2 tomatoes","3 garlic cloves","1 onion","1 tbsp olive oil","oregano"],"Cook tomatoes and garlic into a sauce. Add pasta and seasoning."],
  ["Pesto Pasta","Pasta",20,["2 cups pasta","1/2 cup basil","2 tbsp olive oil","2 tbsp cheese","2 garlic cloves","salt"],"Blend basil, garlic, oil and cheese. Toss with cooked pasta."],
  ["Arrabbiata Pasta","Pasta",25,["2 cups pasta","2 tomatoes","3 garlic cloves","1 tsp chilli flakes","1 tbsp olive oil","salt"],"Cook tomato, garlic and chilli sauce. Mix with cooked pasta."],
  ["Mac and Cheese","Pasta",25,["2 cups macaroni","1 cup milk","1 cup cheddar cheese","2 tbsp butter","1 tbsp flour","salt"],"Cook macaroni. Make a cheese sauce and combine."],
  ["Vegetable Pasta","Pasta",25,["2 cups pasta","1 carrot","1 capsicum","1 onion","2 tomatoes","1 tbsp oil"],"Cook pasta. Sauté vegetables and tomatoes, then mix with pasta."],
  ["Mushroom Pasta","Pasta",25,["2 cups pasta","1 cup mushroom","1 cup milk","2 garlic cloves","2 tbsp butter","pepper"],"Cook mushrooms and garlic in butter. Add milk and cooked pasta."],
  ["Spinach Corn Pasta","Pasta",25,["2 cups pasta","1 cup spinach","1/2 cup corn","1 cup milk","1/2 cup cheese","butter"],"Cook spinach and corn. Add milk and cheese, then mix with pasta."],
  ["Tomato Basil Pasta","Pasta",20,["2 cups pasta","3 tomatoes","1/4 cup basil","2 garlic cloves","1 tbsp olive oil","salt"],"Cook tomatoes and garlic. Add basil and toss with pasta."],
  ["Broccoli Cheese Pasta","Pasta",25,["2 cups pasta","1 cup broccoli","1/2 cup cheese","1 cup milk","1 tbsp butter","pepper"],"Cook pasta and broccoli. Make a cheese sauce and combine."],

  ["Hakka Noodles","Noodles",20,["2 packs noodles","1 carrot","1 capsicum","1 onion","1 tbsp soy sauce","oil"],"Boil noodles. Stir-fry vegetables and toss with noodles and soy sauce."],
  ["Schezwan Noodles","Noodles",20,["2 packs noodles","2 tbsp schezwan sauce","1 carrot","1 capsicum","1 onion","oil"],"Cook noodles. Stir-fry vegetables with schezwan sauce and add noodles."],
  ["Veg Chow Mein","Noodles",20,["2 packs noodles","1 cabbage","1 carrot","1 capsicum","2 tbsp soy sauce","oil"],"Boil noodles. Stir-fry vegetables and toss everything together."],
  ["Peanut Noodles","Noodles",20,["2 packs noodles","2 tbsp peanut butter","1 tbsp soy sauce","1 carrot","1 garlic clove","lime juice"],"Cook noodles. Mix peanut butter sauce and toss with noodles."],
  ["Sesame Noodles","Noodles",15,["2 packs noodles","1 tbsp sesame seeds","1 tbsp soy sauce","1 tsp sesame oil","2 garlic cloves"],"Cook noodles. Toss with garlic, soy sauce, sesame oil and seeds."],

  ["Samosa","Snacks",40,["2 cups wheat flour","3 potatoes","1/2 cup peas","1 tsp cumin","1 tsp chilli powder","oil"],"Prepare a dough and spiced potato filling. Shape and bake or fry until cooked."],
  ["Vegetable Cutlet","Snacks",30,["2 potatoes","1 carrot","1/2 cup peas","1/2 cup breadcrumbs","1 tsp garam masala","oil"],"Mash cooked vegetables with spices. Shape, coat in crumbs and cook."],
  ["Onion Pakora","Snacks",20,["2 onions","1 cup besan","1/2 tsp chilli powder","1/4 tsp turmeric","water","oil"],"Mix sliced onions with besan and spices. Cook spoonfuls until crisp."],
  ["Paneer Pakora","Snacks",20,["200 g paneer","1 cup besan","1/2 tsp chilli powder","1/4 tsp turmeric","water","oil"],"Coat paneer pieces in spiced besan batter and cook until golden."],
  ["Aloo Tikki","Snacks",25,["3 potatoes","1/2 tsp cumin powder","1/2 tsp chilli powder","2 tbsp breadcrumbs","salt","oil"],"Mash potatoes with spices. Shape into patties and cook on a pan."],
  ["Cheese Balls","Snacks",25,["1 cup grated cheese","2 potatoes","1/2 cup breadcrumbs","1 tbsp cornflour","pepper","oil"],"Mix cheese and mashed potato. Shape, coat and cook until crisp."],
  ["Garlic Bread","Snacks",15,["1 baguette","3 tbsp butter","4 garlic cloves","2 tbsp coriander","1/4 cup cheese"],"Mix butter and garlic. Spread on bread, top with cheese and bake."],
  ["Corn Chaat","Snacks",10,["1 cup sweet corn","1 tomato","1 onion","1 tbsp lemon juice","1/2 tsp chaat masala","coriander"],"Mix cooked corn with chopped vegetables, lemon and spices."],
  ["Masala Fries","Snacks",25,["3 potatoes","1 tsp chilli powder","1/2 tsp chaat masala","1/2 tsp salt","oil"],"Cut potatoes into fries. Cook until crisp and toss with spices."],
  ["Vegetable Spring Rolls","Snacks",35,["6 spring roll sheets","1 cup cabbage","1 carrot","1 capsicum","1 tbsp soy sauce","oil"],"Cook the vegetable filling. Wrap in sheets and cook until crisp."],

  ["Tomato Soup","Soup",25,["4 tomatoes","1 onion","2 garlic cloves","1 tbsp butter","2 cups water","pepper"],"Cook tomatoes, onion and garlic. Blend, strain and simmer with seasoning."],
  ["Sweet Corn Soup","Soup",20,["1 cup sweet corn","1 carrot","1/2 cup cabbage","1 tbsp cornflour","3 cups water","pepper"],"Cook vegetables and corn. Add cornflour slurry and simmer."],
  ["Mushroom Soup","Soup",25,["1 cup mushroom","1 onion","2 cups milk","1 tbsp butter","1 tbsp flour","pepper"],"Cook mushrooms and onion. Add flour and milk, then simmer."],
  ["Spinach Soup","Soup",20,["2 cups spinach","1 onion","2 garlic cloves","2 cups water","1 tbsp butter","pepper"],"Cook spinach and onion. Blend and simmer with seasoning."],
  ["Carrot Soup","Soup",25,["3 carrots","1 onion","2 cups vegetable stock","1 tbsp butter","1/4 cup cream","pepper"],"Cook carrots and onion. Blend with stock and finish with cream."],

  ["Chocolate Cake","Dessert",45,["1 cup flour","1/2 cup cocoa powder","1 cup sugar","1 cup milk","1/2 cup butter","1 tsp baking powder"],"Mix dry and wet ingredients. Pour into a cake tin and bake until cooked."],
  ["Vanilla Cake","Dessert",40,["1 cup flour","3/4 cup sugar","1/2 cup butter","2 eggs","1/2 cup milk","1 tsp vanilla"],"Cream butter and sugar. Add eggs, flour and milk, then bake."],
  ["Chocolate Brownies","Dessert",35,["1/2 cup flour","1/2 cup cocoa powder","1 cup sugar","1/2 cup butter","2 eggs","1/2 cup chocolate"],"Mix ingredients into a batter. Pour into a tin and bake until set."],
  ["Rice Kheer","Dessert",40,["1/4 cup rice","1 litre milk","1/4 cup sugar","1/4 tsp cardamom","2 tbsp cashews","raisins"],"Simmer rice in milk until soft. Add sugar, cardamom and nuts."],
  ["Fruit Custard","Dessert",20,["2 cups milk","2 tbsp custard powder","3 tbsp sugar","1 apple","1 banana","1/2 cup grapes"],"Cook custard with milk and sugar. Cool and mix with chopped fruits."],
  ["Chocolate Mousse","Dessert",20,["1 cup chocolate","1 cup cream","2 tbsp sugar","1 tsp vanilla"],"Melt chocolate and cool slightly. Fold into whipped cream and chill."],
  ["Mango Smoothie","Drinks",5,["1 mango","1 cup milk","1 tbsp sugar","4 ice cubes"],"Blend mango, milk, sugar and ice until smooth."],
  ["Strawberry Milkshake","Drinks",5,["1 cup strawberries","1 cup milk","2 scoops vanilla ice cream","1 tbsp sugar"],"Blend all ingredients until creamy."],
  ["Chocolate Milkshake","Drinks",5,["1 cup milk","2 tbsp cocoa powder","2 scoops chocolate ice cream","1 tbsp sugar"],"Blend milk, cocoa, ice cream and sugar."],
  ["Oreo Milkshake","Drinks",5,["1 cup milk","4 Oreo biscuits","2 scoops vanilla ice cream"],"Blend milk, biscuits and ice cream until smooth."],

  ["Vegetable Pulao","Rice",30,["2 cups rice","1 carrot","1/2 cup peas","1 potato","1 onion","1 tsp garam masala"],"Sauté vegetables and spices. Add rice and water and cook."],
  ["Mushroom Pulao","Rice",30,["2 cups rice","1 cup mushroom","1 onion","1 tsp cumin","1 tsp garam masala","1 tbsp ghee"],"Cook mushrooms with onion and spices. Add rice and water."],
  ["Sambar Rice","Rice",35,["1 cup rice","1/2 cup toor dal","1 tomato","1/2 cup vegetables","2 tbsp sambar powder","tamarind"],"Cook rice and dal. Simmer with vegetables, tamarind and sambar powder."],
  ["Bisi Bele Bath","Rice",40,["1 cup rice","1/2 cup toor dal","1 carrot","1/2 cup peas","2 tbsp bisi bele bath powder","tamarind"],"Cook rice, dal and vegetables. Mix with spiced tamarind gravy."],
  ["Palak Khichdi","Rice",30,["1/2 cup rice","1/2 cup moong dal","1 cup spinach","1/2 tsp cumin","1/4 tsp turmeric","ghee"],"Cook rice, dal and spinach together with spices until soft."],

  ["Vegetable Manchurian","Snacks",35,["1 cup cabbage","1 carrot","1/2 cup flour","2 tbsp soy sauce","1 tbsp tomato sauce","1 tsp cornflour"],"Make vegetable balls and cook them. Toss in a thick sauce."],
  ["Gobi Manchurian","Snacks",30,["1 cauliflower","1/2 cup flour","2 tbsp soy sauce","1 tbsp tomato sauce","1 onion","garlic"],"Coat cauliflower in batter and cook. Toss with garlic and sauces."],
  ["Honey Chilli Potato","Snacks",30,["3 potatoes","2 tbsp honey","1 tbsp chilli sauce","1 tbsp soy sauce","2 garlic cloves","cornflour"],"Cook potato wedges until crisp. Toss with honey and chilli sauce."],
  ["Dahi Puri","Snacks",20,["12 puris","1 potato","1 cup curd","2 tbsp tamarind chutney","1 tbsp green chutney","sev"],"Fill puris with potato and curd. Top with chutneys and sev."],
  ["Pani Puri","Snacks",30,["12 puris","2 potatoes","1/2 cup chickpeas","1/2 cup mint","1 tbsp tamarind","chaat masala"],"Prepare spiced mint water and potato filling. Fill puris before serving."],

  ["Veg Burger","Snacks",30,["2 burger buns","2 potatoes","1 carrot","1/2 cup breadcrumbs","2 lettuce leaves","2 tbsp mayonnaise"],"Make vegetable patties and cook them. Assemble with buns and vegetables."],
  ["Paneer Wrap","Snacks",20,["2 tortillas","150 g paneer","1 capsicum","1 onion","2 tbsp mayonnaise","1 tsp chilli powder"],"Cook spiced paneer and vegetables. Fill tortillas and roll."],
  ["Veg Quesadilla","Snacks",20,["2 tortillas","1/2 cup cheese","1/2 capsicum","1 onion","1/2 cup corn","1 tsp chilli flakes"],"Fill tortillas with vegetables and cheese. Cook both sides until crisp."],
  ["Club Sandwich","Snacks",15,["3 bread slices","1 tomato","1 cucumber","1 lettuce leaf","2 tbsp mayonnaise","2 cheese slices"],"Layer bread with vegetables, mayonnaise and cheese. Cut and serve."],
  ["Corn Cheese Sandwich","Snacks",15,["4 bread slices","1/2 cup corn","1/2 cup cheese","2 tbsp butter","1/2 tsp pepper"],"Mix corn and cheese. Fill bread and toast with butter."],

  ["Vegetable Raita","Side Dish",10,["1 cup curd","1 cucumber","1 tomato","1/2 tsp cumin powder","salt","coriander"],"Whisk curd. Add chopped vegetables and seasonings."],
  ["Cucumber Salad","Salad",10,["1 cucumber","1 tomato","1 onion","1 tbsp lemon juice","salt","pepper"],"Chop all vegetables and toss with lemon juice and seasoning."],
  ["Chickpea Salad","Salad",15,["1 cup chickpeas","1 tomato","1 cucumber","1 onion","1 tbsp lemon juice","coriander"],"Mix cooked chickpeas with chopped vegetables and lemon dressing."],
  ["Greek Salad","Salad",15,["1 cucumber","2 tomatoes","1/2 capsicum","1/4 cup olives","1/2 cup feta cheese","olive oil"],"Chop vegetables and toss with olives, feta and olive oil."],
  ["Fruit Salad","Salad",10,["1 apple","1 banana","1 orange","1 cup grapes","1 tbsp honey"],"Chop fruits and gently mix with honey."],

  ["Vegetable Dal","Main Course",30,["1/2 cup toor dal","1 carrot","1 tomato","1/2 cup beans","1/4 tsp turmeric","salt"],"Cook dal and vegetables until soft. Season and simmer."],
  ["Dal Tadka","Main Course",30,["1 cup toor dal","1 tomato","1 onion","3 garlic cloves","1 tsp cumin","1 tbsp ghee"],"Cook dal until soft. Add a garlic, cumin and onion tempering."],
  ["Aloo Matar","Main Course",30,["2 potatoes","1/2 cup peas","2 tomatoes","1 onion","1 tsp garam masala","oil"],"Cook potato and peas in a spiced tomato and onion gravy."],
  ["Vegetable Korma","Main Course",35,["1 carrot","1 potato","1/2 cup peas","1/2 cup curd","2 tbsp coconut","1 tsp garam masala"],"Cook vegetables. Prepare a coconut and curd gravy and simmer together."],
  ["Mixed Vegetable Curry","Main Course",30,["1 carrot","1 potato","1/2 cup beans","1 tomato","1 onion","1 tsp curry powder"],"Cook vegetables in an onion and tomato curry until tender."],

  ["Ragi Dosa","Breakfast",20,["1 cup ragi flour","1/2 cup rice flour","1 onion","1 green chilli","2 cups water","salt"],"Mix flour with water and chopped vegetables. Spread on a pan and cook."],
  ["Pesarattu","Breakfast",25,["1 cup green gram","1 onion","1 green chilli","1 inch ginger","salt","oil"],"Grind soaked green gram into batter. Spread on a pan and cook."],
  ["Vegetable Paratha","Breakfast",30,["2 cups wheat flour","1 carrot","1/2 cup cabbage","1 potato","1 tsp chilli powder","oil"],"Prepare a spiced vegetable filling. Stuff into dough and cook on a pan."],
  ["Methi Thepla","Breakfast",25,["2 cups wheat flour","1 cup fenugreek leaves","1/2 cup curd","1 tsp chilli powder","1/2 tsp turmeric","oil"],"Mix ingredients into dough. Roll into flatbreads and cook."],
  ["Rava Idli","Breakfast",25,["1 cup rava","1/2 cup curd","1/2 tsp baking soda","1 carrot","1 tsp mustard seeds","salt"],"Mix rava and curd with vegetables. Pour into moulds and steam."],

  ["Apple Pie","Dessert",55,["2 apples","1 cup flour","1/2 cup butter","1/3 cup sugar","1 tsp cinnamon","2 tbsp water"],"Prepare pastry and spiced apple filling. Assemble and bake."],
  ["Carrot Halwa","Dessert",40,["3 carrots","2 cups milk","1/4 cup sugar","2 tbsp ghee","2 tbsp cashews","1/4 tsp cardamom"],"Cook grated carrots in milk. Add sugar, ghee and nuts."],
  ["Gulab Jamun","Dessert",40,["1 cup milk powder","1/4 cup flour","1/4 cup milk","1 cup sugar","1/2 tsp cardamom","oil"],"Make soft dough balls. Cook gently and soak in cardamom sugar syrup."],
  ["Besan Ladoo","Dessert",30,["1 cup besan","1/2 cup sugar","1/4 cup ghee","1/4 tsp cardamom","2 tbsp cashews"],"Roast besan in ghee. Cool slightly, mix sugar and shape into ladoos."],
  ["Coconut Ladoo","Dessert",20,["2 cups coconut","1/2 cup condensed milk","1/4 tsp cardamom","2 tbsp cashews"],"Cook coconut with condensed milk. Cool slightly and shape into ladoos."]
];

recipes.push(
  ...extraRecipes.map((item, index) => {
    const [name, category, time, rawIngredients, method] = item;

    return {
      id: index + 9,
      name,
      image: "",
      category,
      time,
      servings: 2,
      ingredients: rawIngredients.map((ingredient, i) => {
        const parts = ingredient.match(/^(.+?)\s+(.+)$/);
        return {
          quantity: parts ? parts[1] : "As needed",
          name: parts ? parts[2] : ingredient
        };
      }),
      instructions: [
        "Prepare and measure all the ingredients.",
        method,
        "Check that everything is fully cooked, adjust seasoning and serve."
      ],
      tips: "Adjust the seasoning and quantities to your taste."
    };
  })
);

console.log("Total recipes in PantryChef:", recipes.length); 

function openRecipe(id) {
  localStorage.setItem("selectedRecipeId", id);
  window.location.href = "recipe-details.html";
}
// PANTRYCHEF - AUTOMATIC RECIPE IMAGES

async function getRecipeImage(recipeName) {
    const cacheKey = "pantrychef_image_" + recipeName.toLowerCase();

    const savedImage = localStorage.getItem(cacheKey);
    if (savedImage) return savedImage;

    try {
        const params = new URLSearchParams({
            action: "query",
            generator: "search",
            gsrsearch: recipeName + " food filetype:bitmap",
            gsrnamespace: "6",
            gsrlimit: "8",
            prop: "imageinfo",
            iiprop: "url",
            iiurlwidth: "600",
            format: "json",
            origin: "*"
        });

        const response = await fetch(
            "https://commons.wikimedia.org/w/api.php?" + params
        );

        if (!response.ok) throw new Error("Image search failed");

        const data = await response.json();

        const pages = Object.values(data.query?.pages || {})
            .sort((a, b) => a.index - b.index);

        const match = pages.find(
            page => page.imageinfo?.[0]?.thumburl
        );

        if (match) {
            const imageUrl = match.imageinfo[0].thumburl;
            localStorage.setItem(cacheKey, imageUrl);
            return imageUrl;
        }

    } catch (error) {
        console.log("Could not load image for:", recipeName);
    }

    return "https://placehold.co/600x400?text=Image+Unavailable";
}


// Load images for recipe cards
async function loadRecipeImages(container = document) {
    const images = container.querySelectorAll("img[data-recipe-name]");

    for (const img of images) {
        const name = img.dataset.recipeName;
        img.src = await getRecipeImage(name);
    }
}