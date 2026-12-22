const _unorderedGames = [
    {
        "id": "Catan",
        "year": "1995",
        "type": "Board Game",
        "description": [
            "CATAN is <i>the</i> classic strategy and trading game where players collect resources, trade with each other, and build roads, settlements and cities to be the first to reach 10 victory points.",
            "Roll the dice to produce resources, then use them to expand your empire. Trade wisely to get what you need and outsmart your opponents!",
        ],
        "complexity": "Medium",
        "learningTime": "Medium-Quick",
        "duration": "90 to 120 minutes",
        "image": "images/catan.webp",
    },
    {
        "id": "Dixit",
        "year": "2008",
        "type": "Board Game",
        "description": [
            "DIXIT is a creative guessing game where one player, the storyteller, describes one of their cards using words, sounds or clues. Everyone else chooses a card from their hand that best matches the description. The cards are shuffled and revealed, and players must guess which one belongs to the storyteller.",
            "Score points by being creative with your clues and clever with your guesses!",
        ],
        "complexity": "Light",
        "learningTime": "Very Quick",
        "duration": "45 to 60 minutes",
        "image": "images/dixit.webp",
    },
    {
        "id": "Magical Athlete",
        "year": "2025",
        "type": "Board Game",
        "description": [
            "MAGICAL ATHLETE is a racing game of pure chaos, full of bizarre characters and game-changing abilities!",
            "Draft a team of four racers, then choose one to compete in each of four races. Roll the dice, move towards the finish line and use your racer's unique abilities to gain an advantage. The first two racers to finish end each race, and the player with the most points after four races wins!",
        ],
        "complexity": "Medium-Light",
        "learningTime": "Very Quick",
        "duration": "30 to 45 minutes",
        "image": "images/magical.webp",
    },
    {
        "id": "Root",
        "year": "2018",
        "type": "Board Game",
        "description": [
            "The ruthless Marquise de Cat has seized control of the forest, eager to exploit its riches. The Woodland Alliance are rising up to break free from their feline oppressors, while the ambitious Eyrie have united under a new leader, determined to reclaim their ancient birthright. Amidst the turmoil, a wandering Vagabond seeks to turn the growing conflict to their own advantage.",
            "ROOT is a game of adventure and war in which players battle for control of the forest. Each faction has unique abilities, strategies and victory conditions. Choose your side, outsmart your opponents and fight to rule the woodland!",
        ],
        "complexity": "Medium-Heavy",
        "learningTime": "Long",
        "duration": "120 to 150 minutes",
        "image": "images/root.webp",
        "bannerPosition": "0 -140px",
    },
    /*
    {
        "id": "Lord of the Rings: Fate of the Fellowship",
        "year": "2025",
        "type": "Board Game",
        "description": [
            "As members of The Fellowship and the allies who rise to aid them, you must embark on a journey that may either save or doom Middle-earth. Navigate a world beset by shadow, where every choice forges a new path. The threads of destiny weave together, and the fate of The Free Peoples lies in your valor, friendship, and resolve. Will the One Ring be cast into the fire, or will the bearer be lost to despair?",
            "The Lord of the Rings: Fate of the Fellowship is a co-operative game in which each player controls two characters, lending their unique abilities to protect Frodo, battle enemies in pivotal locations, and evade the menacing Nazgûl and Sauron's searching Eye.",
            "Each playthrough presents new challenges with 24 different objectives, 14 events, and 13 playable characters. The game is won if the group destroys the One Ring before Frodo loses all hope.",
        ],
        "complexity": "Heavy",
        "learningTime": "Medium-Long",
        "duration": "90 to 150 minutes",
        "image": "images/lotr.webp",
    },
    */
    {
        "id": "Skull King",
        "year": "2013",
        "type": "Card Game",
        "description": [
            "SKULL KING is a trick-taking game where players simultaneously bid on how many tricks they think they'll win each round. Play your cards carefully, using special cards like Pirates, Mermaids and the Skull King to outsmart your opponents.",
            "Get your prediction exactly right to score points - winning too many tricks is just as bad as winning too few!",
        ],
        "complexity": "Medium-Light",
        "learningTime": "Quick",
        "duration": "45 to 60 minutes",
        "image": "images/skull-king.webp",
    },
    {
        "id": "Wingspan",
        "year": "2019",
        "type": "Board Game",
        "description": [
            "WINGSPAN is a competitive engine-building game where you attract birds to your wildlife reserve. Collect food, lay eggs and play bird cards across three habitats, each with unique abilities.",
            "Build the best reserve and score the most points over four rounds to win!",
        ],
        "complexity": "Medium",
        "learningTime": "Medium",
        "duration": "90 to 120 minutes",
        "image": "images/wingspan.webp",
        "bannerPosition": "0 -85px",
    },
    {
        "id": "Carcassonne",
        "year": "2000",
        "type": "Board Game",
        "description": [
            "CARCASSONNE is a tile-placement game where players build a landscape of cities, roads, cloisters and fields. Place tiles strategically, deploy your meeples and score points by completing features across the map."
        ],
        "complexity": "Medium-Light",
        "learningTime": "Medium-Quick",
        "duration": "60 to 90 minutes",
        "image": "images/carcassonne.webp",
    },
    {
        "id": "Codenames: Pictures",
        "year": "2016",
        "type": "Board Game",
        "description": [
            "Two rival spymasters know the secret identities hidden behind the symbols on the map. Using clever one-word clues, they guide their teammates to find their agents. Guess carefully, though - a wrong choice could reveal an enemy agent or lead straight to the assassin!",
        ],
        "complexity": "Light",
        "learningTime": "Quick",
        "duration": "15 to 30 minutes",
        "image": "images/codenames.webp",
    },
];

const _games = _unorderedGames.sort((a,b) => a.id.localeCompare(b.id));
