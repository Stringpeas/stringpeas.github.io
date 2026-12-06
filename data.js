const TAGS = {
    ASSEMBLY: { id: "assembly", name: "Assembly" },
    C: { id: "c", name: "C" },
    CPP: { id: "cpp", name: "C++" },
    CSHARP: { id: "csharp", name: "C#" },
    PYTHON: { id: "python", name: "Python" },
    UNITY: { id: "unity", name: "Unity" },
    TWO_D: { id: "2d", name: "2D" },
    UNREAL: { id: "unreal", name: "Unreal Engine" },
    HLSL: { id: "hlsl", name: "HLSL" },
    GLSL: { id: "glsl", name: "GLSL" },
    GRAPHICS: { id: "graphics", name: "Graphics Programming" },
    PHYSICS: { id: "physics", name: "Physics Programming"},
    GAME_AI: { id: "game_ai", name: "Game AI Programming"},
    OPENGL: { id: "opengl", name: "OpenGL" },
    VULKAN: { id: "vulkan", name: "Vulkan" },
    SDL: { id: "sdl", name: "SDL" },
    RAYLIB: { id: "raylib", name: "raylib" },
    DIRECTX11: { id: "directx11", name: "DirectX 11" },
    CMAKE: { id: "cmake", name: "CMake" },
    IMGUI: { id: "imgui", name: "ImGui" },
    NSIGHT: { id: "nsight", name: "NVIDIA Nsight Graphics" },
    ECS: { id: "ecs", name: "ECS" },
    DOD: { id: "dod", name: "Data-Oriented Design (DOD)" },
    MEMORY: { id: "memory", name: "Memory Management" },
    MULTITHREADING: { id: "multithreading", name: "Multithreading" },
    ENGINE_ARCH: { id: "engine-architecture", name: "Custom Engine Architecture" },
    VR: { id: "vr", name: "VR"},
    MINECRAFT: { id: "minecraft", name: "Minecraft" },
    EDUCATION: { id: "education", name: "Education" },
};

const FOOTER_TOPICS = [
    TAGS.UNREAL, TAGS.UNITY,
    TAGS.CPP, TAGS.CSHARP,
    TAGS.GRAPHICS, TAGS.OPENGL, TAGS.VULKAN,
    TAGS.SDL, TAGS.RAYLIB
];

// Both projects pages read this list. Asset paths are relative to the portfolio root.
const PROJECTS = [
    {
        id: "digital-guardians",
        classes: "tech-professional tech-featured",
        title: "Digital Guardians",
        company: "Humber Polytechnic",
        year: "2026",
        thumbnail: "assets/digital-guardians-title.webp",
        media: [{ type: "image", src: "assets/digital-guardians-title.webp", alt: "Digital Guardians title screen in Minecraft" }],
        links: [{ icon: "bi-globe", text: "Visit Website", url: "https://digitalguardians.framer.website/", target: "_blank" }],
        tags: [TAGS.MINECRAFT, TAGS.EDUCATION],
        description: "A Minecraft-based educational game teaching cyber-safety to Indigenous children through a two-eyed seeing approach.",
        bullets: [
            "Designed game levels and mechanics to deliver **cybersecurity curriculum** through Minecraft.",
            "Blended **Indigenous language and stories** with modern game design to support cultural preservation."
        ],
        context: ["Minecraft", "Research"],
        ticker: [
            "[ DIGITAL GUARDIANS ]",
            "· LANGUAGES INTEGRATED: 4 ·",
            "LEARNED HOW TO SAY BEAVER IN CREE",
            "· LEVELS DESIGNED: 5 ·",
            "CYBERSECURITY CURRICULUM: DELIVERED",
            "· EAGLE FEATHERS COLLECTED: MANY ·",
            "UNDERWATER LEVELS: SURPRISINGLY FUN",
            "· MFA TEEPEES BUILT: COUNTLESS ·",
            "LANGUAGE SWAP SYSTEM: FULLY OPERATIONAL",
            "· TIMES MINECRAFT CRASHED DURING DEVELOPMENT: YES ·"
        ],
        writeup: "projects/digital-guardians.md"
    },
    {
        id: "simulations",
        classes: "tech-cpp tech-graphics tech-featured",
        title: "Simulations",
        status: "In Development",
        year: "2025–Present",
        thumbnail: "assets/simulations-render.png",
        media: [{ type: "image", src: "assets/simulations-render.png", alt: "Two rendered skulls on a wooden table in a library" }],
        links: [{ icon: "bi-github", text: "View Repo", url: "https://github.com/", target: "_blank" }],
        tags: [TAGS.CPP, TAGS.PHYSICS, TAGS.OPENGL],
        description: "A collection of class physics assignments built in my own C++ engine.",
        bullets: [
            "Implementing **collision handling**, **inverse kinematics**, and **constraints**.",
            "Using **OpenGL** to visualize the simulations."
        ],
        ticker: [
            "[ PHYSICS LAB ]",
            "· STATUS: IN DEVELOPMENT ·",
            "ENGINE: CUSTOM C++",
            "· COLLISION HANDLING ·",
            "INVERSE KINEMATICS",
            "· CONSTRAINTS ·",
            "RENDERING: OPENGL"
        ],
        writeup: "projects/simulations.md?v=2"
    },
    {
        id: "parkour-game",
        classes: "tech-professional",
        title: "Parkour Game",
        company: "Humber Polytechnic",
        status: "In Development",
        year: "2026–Present",
        thumbnail: "assets/parkour-racing.png",
        framedThumbnail: true,
        media: [{ type: "image", src: "assets/parkour-racing.png", alt: "Pink skeletal runner in mid-stride against a black background" }],
        links: [{ icon: "bi-github", text: "View Repo", url: "https://github.com/", target: "_blank" }],
        tags: [TAGS.UNREAL],
        description: "A four-player parkour racing game in Unreal Engine 5.",
        bullets: [
            "Lead **10 programmers** on a 20-person team.",
            "Work on **multiplayer networking** and **player movement**, with a focus on responsive controls."
        ],
        ticker: [
            "[ PARKOUR GAME ]",
            "· LOREM IPSUM DOLOR SIT AMET ·",
            "CONSECTETUR ADIPISCING ELIT",
            "· SED DO EIUSMOD TEMPOR ·",
            "INCIDIDUNT UT LABORE ET DOLORE MAGNA ALIQUA"
        ],
        writeup: "projects/parkour-game.md"
    },
    {
        id: "keybloom",
        classes: "tech-csharp tech-personal tech-featured",
        title: "Keybloom",
        year: "2025",
        thumbnail: "personal/img/projects/keybloom1.png",
        media: [
            { type: "image", src: "personal/img/projects/keybloom3.png", alt: "Farm plots and the typing field during gameplay" },
            { type: "image", src: "personal/img/projects/keybloom2.png", alt: "The upgrade shop before the next day" },
            { type: "image", src: "personal/img/projects/keybloom1.png", alt: "Keybloom title screen" },
            { type: "image", src: "personal/img/projects/keybloompic.png", alt: "Pixel art of the farm" },
            { type: "image", src: "personal/img/projects/keybloomprofile.png", alt: "Keybloom character art" }
        ],
        links: [{ icon: "bi-controller", text: "Play on itch.io", url: "https://stringpeas.itch.io/keybloom", target: "_blank" }],
        tags: [TAGS.UNITY, TAGS.CSHARP, TAGS.TWO_D],
        description: "A solo Unity farming game where you type words and symbols to plant, water, harvest, and fill orders.",
        bullets: [
            "Grow and sell as much as you can in **five timed days**.",
            "Spend each day’s earnings on upgrades like faster growth, better tools, and extra crop slots."
        ],
        context: ["PC", "Web", "Solo"],
        ticker: [
            "[ BUILD 0.3.1 ]",
            "· LAST UPDATED JUL 2026 ·",
            "STATUS: IN DEVELOPMENT",
            "· CROPS PLANTED: 847 ·",
            "CROPS HARVESTED: 391",
            "· CROPS LEFT TO ROT: 456 ·",
            "TYPOS MADE DURING DEVELOPMENT: MANY",
            "· CHRYSANTHEMUM TYPED CORRECTLY ON FIRST TRY: 0 TIMES ·",
            "UPGRADES ADDED: 12",
            "· UPGRADES THE DEVELOPER ACTUALLY USES: 3 ·",
            "DAYS COMPLETED IN PLAYTESTING: 5",
            "· DAYS COMPLETED WITHOUT PANICKING: 0 ·",
            "ORDERS FULFILLED: 203",
            "· ORDERS EXPIRED WHILE TYPING THE WRONG CROP: ALSO MANY ·",
            "COZY CONFIRMED",
            "· CHAOS ALSO CONFIRMED ·",
            "RELEASE DATE: SOON™",
            "· DEFINITION OF SOON: UNKNOWN ·"
        ],
        writeup: "projects/keybloom.md"
    },
    {
        id: "starry-soar",
        classes: "tech-csharp tech-personal",
        title: "Starry Soar",
        year: "2024",
        thumbnail: "personal/img/projects/starrysoarpic.png",
        media: [{ type: "image", src: "personal/img/projects/starrysoarpic.png", alt: "Pixel art of the witch from Starry Soar" }],
        links: [{ icon: "bi-controller", text: "Play on itch.io", url: "https://stringpeas.itch.io/starrysoar", target: "_blank" }],
        tags: [TAGS.UNITY, TAGS.CSHARP, TAGS.TWO_D],
        description: "My first Unity game, an endless runner where you play as a witch racing through the woods.",
        bullets: [
            "Collect **power-ups** and use abilities to keep the run going.",
            "Built a **parallax background** with forest layers that scroll at different speeds."
        ]
    },
    {
        id: "weather-wizard",
        classes: "tech-personal",
        title: "Weather Wizard",
        year: "2024",
        thumbnail: "personal/img/projects/weatherwizardpic.png",
        media: [{ type: "image", src: "personal/img/projects/weatherwizardpic.png", alt: "Weather Wizard title screen" }],
        links: [{ icon: "bi-controller", text: "Play on itch.io", url: "https://stringpeas.itch.io/weather-wizard", target: "_blank" }],
        tags: [TAGS.TWO_D],
        description: "A story-driven puzzle game for the Game Boy.",
        bullets: [
            "Built in **GB Studio** to run smoothly on Game Boy hardware.",
            "Solve puzzles to move the story forward."
        ]
    }
];

const SITE_DATA = {
    email: "mdrdoming@gmail.com",
    cv_link: "assets/MIGUEL_DOMINGUES_RESUME_2027.pdf",
    url_git: "https://github.com/Stringpeas",
    url_linkedin: "https://www.linkedin.com/in/mdrdoming/",
    url_itch: "https://stringpeas.itch.io/"
};

