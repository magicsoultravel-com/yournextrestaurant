// Menu data embedded statically
const categories = [
    { "index": "1", "name_pl": "Przystawki", "name_en": "Appetizers", "name_fr": "Entrées", "name_es": "Entrantes", "name_el": "Αρίσματα", "name_zh": "开胃菜" },
    { "index": "2", "name_pl": "Zupy", "name_en": "Soups", "name_fr": "Soupes", "name_es": "Sopas", "name_el": "Σούπες", "name_zh": "汤" },
    { "index": "3", "name_pl": "Dania Główne", "name_en": "Main Dishes", "name_fr": "Plats Principaux", "name_es": "Platos Principales", "name_el": "Κύρια Σερβίτ", "name_zh": "主菜" },
    { "index": "4", "name_pl": "Napoje Gorące", "name_en": "Hot Drinks", "name_fr": "Boissons Chaudes", "name_es": "Bebidas Calientes", "name_el": "Θερμοί Ποτό", "name_zh": "热饮" },
    { "index": "5", "name_pl": "Napoje Zimne", "name_en": "Cold Drinks", "name_fr": "Boissons Froides", "name_es": "Bebidas Frías", "name_el": "Ψυχρά Ποτά", "name_zh": "冷饮" },
    { "index": "6", "name_pl": "Desery", "name_en": "Desserts", "name_fr": "Desserts", "name_es": "Postres", "name_el": "Δερμάτα", "name_zh": "甜点" }
];

const products = [
    { "index": "1", "category_index": "1", "price": "25,00", 
      "name_pl": "Śledź w oleju z cebulką po naszemu", "desc_pl": "",
      "name_en": "Herring in oil with onions, Polish style", "desc_en": "",
      "name_fr": "Hareng à l'huile avec oignons, façon polonaise", "desc_fr": "",
      "name_es": "Arenque en aceite con cebollas, estilo polaco", "desc_es": "",
      "name_el": "Ταρσα σε ελαιόλαδο με κρεμμυδιά, σεπλωνικό στυλ", "desc_el": "",
      "name_zh": "油炸鲑鱼配洋葱，波兰风味", "desc_zh": "" },

    { "index": "2", "category_index": "1", "price": "30,00",
      "name_pl": "Śledź w śmietanie", "desc_pl": "Z gorącymi ziemniakami z masłem i szczypiorkiem",
      "name_en": "Herring in cream", "desc_en": "With hot potatoes, butter, and chives",
      "name_fr": "Hareng à la crème", "desc_fr": "Avec pommes de terre chaudes, beurre et ciboulette",
      "name_es": "Arenque en crema", "desc_es": "Con patatas calientes, mantequilla y cebollino",
      "name_el": "Ταρσα σε κρέμα", "desc_el": "Με ζεστές πατάτες, βούτλα και σκιπόρι",
      "name_zh": "奶油炸鱼", "desc_zh": "配热土豆，黄油和细香葱" },

    { "index": "3", "category_index": "1", "price": "48,00",
      "name_pl": "Tatar wołowy z dodatkami", "desc_pl": "",
      "name_en": "Beef tartare with accompaniments", "desc_en": "",
      "name_fr": "Tartare de bœuf avec accompagnements", "desc_fr": "",
      "name_es": "Tartar de ternera con acompañamientos", "desc_es": "",
      "name_el": "Ταρτάρ με κομμάτια", "desc_el": "",
      "name_zh": "牛碎肉配菜", "desc_zh": "" },

    { "index": "4", "category_index": "1", "price": "25,00",
      "name_pl": "Bliny gryczane ze śmietaną", "desc_pl": "",
      "name_en": "Buckwheat pancakes with sour cream", "desc_en": "",
      "name_fr": "Crêpes de sarrasin à la crème aigre", "desc_fr": "",
      "name_es": "Tortitas de trigo sarraceno con nata agria", "desc_es": "",
      "name_el": "Φλατσάκια με σιροπι", "desc_el": "",
      "name_zh": "苦瓜煎饼配酸奶", "desc_zh": "" },

    { "index": "5", "category_index": "1", "price": "28,00",
      "name_pl": "Studzina warszawska", "desc_pl": "",
      "name_en": "Warsaw-style cold cuts", "desc_en": "",
      "name_fr": "Charcuterie froide à la varsovienne", "desc_fr": "",
      "name_es": "Cocina fría al estilo varsoviano", "desc_es": "",
      "name_el": "Ψυχρά κοτόπουλο στυλ", "desc_el": "",
      "name_zh": "波兰风味冷肉拼盘", "desc_zh": "" },

    { "index": "6", "category_index": "1", "price": "28,00",
      "name_pl": "Sałatka na delikatnych liściach z maślaną kromką", "desc_pl": "",
      "name_en": "Salad on delicate leaves with buttery toast", "desc_en": "",
      "name_fr": "Salade sur feuilles délicates avec toast beurré", "desc_fr": "",
      "name_es": "Ensalada sobre hojas delicadas con tostada con mantequilla", "desc_es": "",
      "name_el": "Σαλάτα σε λιγάνες", "desc_el": "",
      "name_zh": "细腻叶子上的沙拉配黄油吐司", "desc_zh": "" },

    { "index": "7", "category_index": "2", "price": "28,00",
      "name_pl": "Rosół z kołdunami", "desc_pl": "",
      "name_en": "Chicken broth with dumplings", "desc_en": "",
      "name_fr": "Bouillon de poulet avec quenelles", "desc_fr": "",
      "name_es": "Caldo de pollo con albóndigas", "desc_es": "",
      "name_el": "Μούσο με κομμουτές", "desc_el": "",
      "name_zh": "鸡汤沙司", "desc_zh": "" },

    { "index": "8", "category_index": "2", "price": "38,00",
      "name_pl": "Flaki po warszawsku z pulpetami", "desc_pl": "",
      "name_en": "Warsaw-style tripe soup with meatballs", "desc_en": "",
      "name_fr": "Soupe de tripes à la varsovienne avec boulettes", "desc_fr": "",
      "name_es": "Sopa de callos al estilo varsoviano con albóndigas", "desc_es": "",
      "name_el": "Φλάκι σε σούπα", "desc_el": "",
      "name_zh": "波兰风味小品汤", "desc_zh": "" },

    { "index": "9", "category_index": "2", "price": "38,00",
      "name_pl": "Żur z jajkiem i żeberkiem", "desc_pl": "",
      "name_en": "Sour rye soup with egg and pork rib", "desc_en": "",
      "name_fr": "Soupe de seigle aigre avec œuf et côte de porc", "desc_fr": "",
      "name_es": "Sopa de centeno agria con huevo y costilla de cerdo", "desc_es": "",
      "name_el": "Ψουρί με αυγό", "desc_el": "",
      "name_zh": "酸面汤配蛋和肋骨", "desc_zh": "" },

    { "index": "10", "category_index": "3", "price": "58,00",
      "name_pl": "Gęsie żołądki z szalotką", "desc_pl": "Grzanka z chleba wiejskiego z czosnkiem",
      "name_en": "Goose stomachs with shallots", "desc_en": "Rustic bread toast with garlic",
      "name_fr": "Estomacs de canard aux échalotes", "desc_fr": "Toast de pain rustique à l'ail",
      "name_es": "Tripas de ganso con cebollas", "desc_es": "Tostada de pan rústico con ajo",
      "name_el": "Υστράκια με σαλόνια", "desc_el": "Ψωμό λούβη με σκόρδο",
      "name_zh": "鹅胃配葱", "desc_zh": "蒜香复古面包唔" },

    { "index": "11", "category_index": "3", "price": "68,00",
      "name_pl": "Sznycel ministerski z kością", "desc_pl": "Ziemniaki opiekane, marchewka glazurowana z miodem lub surówka sezonowa",
      "name_en": "Minister's chicken schnitzel", "desc_en": "Roasted potatoes, honey-glazed carrots or seasonal salad",
      "name_fr": "Escalope de poulet du ministre", "desc_fr": "Pommes de terre rôties, carottes glacées au miel ou salade de saison",
      "name_es": "Escalope de pollo del ministro", "desc_es": "Patatas asadas, zanahorias glaseadas con miel o ensalada de temporada",
      "name_el": "Σούβλα κουνέλι", "desc_el": "Ψωμί με ρίγανη, μοργανάτες ή σαλάτα",
      "name_zh": "部长鸡炸排", "desc_zh": "烤土豆，蜜瓜焦糖胡萝卜或季节沙拉" },

    { "index": "12", "category_index": "3", "price": "75,00",
      "name_pl": "Sztufada wołowa szpikowana słoniną", "desc_pl": "Kluska śląska, buraczki zasmażane lub surówka sezonowa",
      "name_en": "Beef stew with pork belly", "desc_en": "Silesian dumplings, fried beets or seasonal salad",
      "name_fr": "Goulash de bœuf à la moelle et au bacon", "desc_fr": "Quenelles silesiennes, betteraves sautées ou salade de saison",
      "name_es": "Estofado de ternera con médula y bacon", "desc_es": "Quenelles silesianas, remolachas salteadas o ensalada de temporada",
      "name_el": "Μπουγάτσα με κρεμμύδι", "desc_el": "Κολοκύθου σάλτσα ή σαλάτα",
      "name_zh": "牛肉梨肉炖菜", "desc_zh": "西尔维安 dumplings，炒甜菜或季节沙拉" },

    { "index": "13", "category_index": "3", "price": "75,00",
      "name_pl": "Befsztyk bity wiejski", "desc_pl": "Ziemniaki z koperkiem, buraczki zasmażane lub surówka sezonowa",
      "name_en": "Country-style beefsteak", "desc_en": "Potatoes with dill, fried beets or seasonal salad",
      "name_fr": "Steak de bœuf campagnard", "desc_fr": "Pommes de terre à l'aneth, betteraves sautées ou salade de saison",
      "name_es": "Filete de ternera campesino", "desc_es": "Patatas con eneldo, remolachas salteadas o ensalada de temporada",
      "name_el": "Μοσχάτο με λαδι", "desc_el": "Πατάτες με κούρνα, μοργανάτες ή σαλάτα",
      "name_zh": "乡村风味牛排", "desc_zh": "香草土豆，炒甜菜或季节沙拉" },

    { "index": "14", "category_index": "3", "price": "65,00",
      "name_pl": "Schabowy z kością", "desc_pl": "Ziemniaczki z koperkiem, kapusta zasmażana lub mizeria ze śmietaną",
      "name_en": "Pork chop with bone", "desc_en": "Potatoes with dill, braised cabbage or cucumber salad with cream",
      "name_fr": "Côte de porc avec os", "desc_fr": "Pommes de terre à l'aneth, chou braisé ou salade de concombre à la crème",
      "name_es": "Chuleta de cerdo con hueso", "desc_es": "Patatas con eneldo, col estofada o ensalada de pepino con nata",
      "name_el": "Κοτόπουλο με οστό", "desc_el": "Πατάτες με κούρνα, λαδιμένα λαχανικά",
      "name_zh": "带骨猪排", "desc_zh": "香草土豆，炖卷心菜或奶油黄瓜沙拉" },

    { "index": "15", "category_index": "3", "price": "75,00",
      "name_pl": "Szczupak w śmietanie", "desc_pl": "Ziemniaki z koperkiem, fasola szparagowa z masłem i bułeczką",
      "name_en": "Pike in cream sauce", "desc_en": "Potatoes with dill, green beans with butter and a roll",
      "name_fr": "Brochet à la crème", "desc_fr": "Pommes de terre à l'aneth, haricots verts au beurre et petit pain",
      "name_es": "Lucioperca en salsa de nata", "desc_es": "Patatas con eneldo, judías verdes con mantequilla y panecillo",
      "name_el": "Τσίπουρο σε κρέμα", "desc_el": "Πατάτες, φασολάκια με βούτλα",
      "name_zh": "鳕鱼奶油酱", "desc_zh": "香草土豆，黄油烤青豆和面包" },

    { "index": "16", "category_index": "3", "price": "36,00",
      "name_pl": "Pierogi z dudkami", "desc_pl": "Polane skwarkami ze świni",
      "name_en": "Dumplings with pork cracklings", "desc_en": "Topped with pork cracklings",
      "name_fr": "Pierogi aux couennes de porc", "desc_fr": "Nappés de couennes de porc croustillantes",
      "name_es": "Pierogi con chicharrones", "desc_es": "Cubiertos con chicharrones crujientes",
      "name_el": "Πιέρογκι", "desc_el": "Με βουτάλια κρέμας",
      "name_zh": "碗粉配猪肉肉乳", "desc_zh": "撒上熟猪肉" },

    { "index": "17", "category_index": "3", "price": "38,00",
      "name_pl": "Pyzy po różycku", "desc_pl": "Z mięsem z boczku lub twarogiem oraz cebulką prażoną",
      "name_en": "Pyzy with bacon or cottage cheese and fried onions", "desc_en": "",
      "name_fr": "Pyzy po różycku", "desc_fr": "Au bacon ou au fromage blanc et oignons frits",
      "name_es": "Pyzy po różycku", "desc_es": "Con bacon o queso cottage y cebollas fritas",
      "name_el": "Πίζυ", "desc_el": "Με σαλμόνι ή τυρί",
      "name_zh": "瓦式碗粉", "desc_zh": "配猪肉或奶酪和焦炸洋葱" },

    { "index": "18", "category_index": "4", "price": "10,00",
      "name_pl": "Herbata czarna", "desc_pl": "",
      "name_en": "Black tea", "desc_en": "",
      "name_fr": "Thé noir", "desc_fr": "",
      "name_es": "Té negro", "desc_es": "",
      "name_el": "Μαύρη τά σα", "desc_el": "",
      "name_zh": "黑茶", "desc_zh": "" },

    { "index": "19", "category_index": "4", "price": "10,00",
      "name_pl": "Herbata smakowa", "desc_pl": "(jaśminowa, zielona, owocowa)",
      "name_en": "Flavored tea", "desc_en": "(jasmine, green, fruit)",
      "name_fr": "Thé parfumé", "desc_fr": "(jasmin, vert, fruits)",
      "name_es": "Té aromatizado", "desc_es": "(jazmín, verde, frutas)",
      "name_el": "Αρωματισμένη τά σα", "desc_el": "(γιάσμιν, πράσινη, φρούτα)",
      "name_zh": "香茶", "desc_zh": "(茉莉，绿茶，水果)" },

    { "index": "20", "category_index": "4", "price": "8,00",
      "name_pl": "Kawa espresso", "desc_pl": "",
      "name_en": "Espresso", "desc_en": "",
      "name_fr": "Espresso", "desc_fr": "",
      "name_es": "Espresso", "desc_es": "",
      "name_el": "Εσπρέσο", "desc_el": "",
      "name_zh": "浓缩咖啡", "desc_zh": "" },

    { "index": "21", "category_index": "4", "price": "16,00",
      "name_pl": "Kawa Late", "desc_pl": "",
      "name_en": "Caffè latte", "desc_en": "",
      "name_fr": "Café latte", "desc_fr": "",
      "name_es": "Café latte", "desc_es": "",
      "name_el": "Λατέ", "desc_el": "",
      "name_zh": "拿铁咖啡", "desc_zh": "" },

    { "index": "22", "category_index": "4", "price": "10,00",
      "name_pl": "Americano", "desc_pl": "",
      "name_en": "Americano", "desc_en": "",
      "name_fr": "Americano", "desc_fr": "",
      "name_es": "Americano", "desc_es": "",
      "name_el": "Αμερικανό", "desc_el": "",
      "name_zh": "美式咖啡", "desc_zh": "" },

    { "index": "23", "category_index": "4", "price": "18,00",
      "name_pl": "Flat white", "desc_pl": "",
      "name_en": "Flat white", "desc_en": "",
      "name_fr": "Flat white", "desc_fr": "",
      "name_es": "Flat white", "desc_es": "",
      "name_el": "Φλάτ white", "desc_el": "",
      "name_zh": "白巧咖啡", "desc_zh": "" },

    { "index": "24", "category_index": "4", "price": "18,00",
      "name_pl": "Affogato", "desc_pl": "Gałka lodów waniliowych",
      "name_en": "Affogato", "desc_en": "Scoop of vanilla ice cream",
      "name_fr": "Affogato", "desc_fr": "Boule de glace vanille",
      "name_es": "Affogato", "desc_es": "Bola de helado de vainilla",
      "name_el": "Αφγκάτο", "desc_el": "Παγωτό βανίλιας",
      "name_zh": "阿佛朗托", "desc_zh": "香草冰淇淋" },

    { "index": "25", "category_index": "5", "price": "12,00",
      "name_pl": "Coca Cola", "desc_pl": "0,2 l/but",
      "name_en": "Coca Cola", "desc_en": "0.2 l/bottle",
      "name_fr": "Coca Cola", "desc_fr": "0,2 l/bouteille",
      "name_es": "Coca Cola", "desc_es": "0,2 l/botella",
      "name_el": "Κόκα Κολα", "desc_el": "0,2 λίτρα",
      "name_zh": "可乐", "desc_zh": "0.2瓶装" },

    { "index": "26", "category_index": "5", "price": "12,00",
      "name_pl": "Fanta", "desc_pl": "0,2 l/but",
      "name_en": "Fanta", "desc_en": "0.2 l/bottle",
      "name_fr": "Fanta", "desc_fr": "0,2 l/bouteille",
      "name_es": "Fanta", "desc_es": "0,2 l/botella",
      "name_el": "Φάντα", "desc_el": "0,2 λίτρα",
      "name_zh": "福糖", "desc_zh": "0.2瓶装" },

    { "index": "27", "category_index": "5", "price": "12,00",
      "name_pl": "Sprite", "desc_pl": "0,2 l/but",
      "name_en": "Sprite", "desc_en": "0.2 l/bottle",
      "name_fr": "Sprite", "desc_fr": "0,2 l/bouteille",
      "name_es": "Sprite", "desc_es": "0,2 l/botella",
      "name_el": "Σπάραιτ", "desc_el": "0,2 λίτρα",
      "name_zh": "雪碧", "desc_zh": "0.2瓶装" },

    { "index": "28", "category_index": "5", "price": "10,00",
      "name_pl": "Woda min gaz", "desc_pl": "Mała butelka",
      "name_en": "Sparkling water", "desc_en": "Small bottle",
      "name_fr": "Eau gazeuse", "desc_fr": "Petite bouteille",
      "name_es": "Agua con gas", "desc_es": "Botella pequeña",
      "name_el": "Φυσικό νερό", "desc_el": "Μικρό βάζο",
      "name_zh": "汀水", "desc_zh": "小瓶装" },

    { "index": "29", "category_index": "5", "price": "12,00",
      "name_pl": "Soki naturalne", "desc_pl": "0,2 l",
      "name_en": "Natural juices", "desc_en": "0.2 l",
      "name_fr": "Jus naturels", "desc_fr": "0,2 l",
      "name_es": "Zumos naturales", "desc_es": "0,2 l",
      "name_el": "Φυσικά χυμιά", "desc_el": "0,2 λίτρα",
      "name_zh": "自然果汁", "desc_zh": "0.2升" },

    { "index": "30", "category_index": "5", "price": "12,00",
      "name_pl": "Soki butelka", "desc_pl": "0,33 l/but",
      "name_en": "Bottled juices", "desc_en": "0.33 l/bottle",
      "name_fr": "Jus en bouteille", "desc_fr": "0,33 l/bouteille",
      "name_es": "Zumos en botella", "desc_es": "0,33 l/botella",
      "name_zh": "瓶装果汁", "desc_zh": "0.33瓶装" },

    { "index": "31", "category_index": "6", "price": "25,00",
      "name_pl": "Krem sułtański", "desc_pl": "",
      "name_en": "Sultan cream", "desc_en": "",
      "name_fr": "Crème du sultan", "desc_fr": "",
      "name_es": "Crema del sultán", "desc_es": "",
      "name_el": "Κρέμα του σουλτανή", "desc_el": "",
      "name_zh": "苏丹奶油", "desc_zh": "" },

    { "index": "32", "category_index": "6", "price": "22,00",
      "name_pl": "W - Z po naszemu", "desc_pl": "",
      "name_en": "W - Z cake our way", "desc_en": "",
      "name_fr": "Gâteau W-Z à notre façon", "desc_fr": "",
      "name_es": "Pastel W-Z a nuestra manera", "desc_es": "",
      "name_el": "Τούρτη W-Z", "desc_el": "",
      "name_zh": "W-Z蛋糕我们的风格", "desc_zh": "" },

    { "index": "33", "category_index": "6", "price": "25,00",
      "name_pl": "Puchar lodowy", "desc_pl": "",
      "name_en": "Ice cream cup", "desc_en": "",
      "name_fr": "Coupe de glace", "desc_fr": "",
      "name_es": "Copa de helado", "desc_es": "",
      "name_el": "Κύβος παγωτιού", "desc_el": "",
      "name_zh": "冰淇淋杯", "desc_zh": "" }
];

let currentLang = 'pl';
let currentPage = 0;
let currentCategory = null;

function setMenuLanguage(lang) {
    currentLang = lang;
    if (currentCategory) {
        renderCategory();
    }
}

function toggleMenuModal() {
    const overlay = document.getElementById('modal-overlay');
    const toggleBtn = document.getElementById('toggle-modal-btn');
    if (!overlay) return;

    const isVisible = overlay.style.display === 'flex';

    if (isVisible) {
        overlay.style.display = 'none';
        overlay.classList.remove('show');
        if (toggleBtn) {
            toggleBtn.innerHTML = getLabel('label1');
        }
    } else {
        overlay.style.display = 'flex';
        overlay.classList.add('show');
        if (toggleBtn) {
            toggleBtn.innerHTML = getLabel('label2');
        }
    }
}

function getLabel(labelKey) {
    const labels = {
        'label1': currentLang === 'pl' ? 'Menu' : 
                  currentLang === 'en' ? 'Menu' : 
                  currentLang === 'fr' ? 'Menu' : 
                  currentLang === 'es' ? 'Menú' : 
                  currentLang === 'el' ? 'Μενού' : 
                  currentLang === 'zh' ? '菜单' : 'Menu',
        'label2': currentLang === 'pl' ? 'Zamknij' : 
                  currentLang === 'en' ? 'Close' : 
                  currentLang === 'fr' ? 'Fermer' : 
                  currentLang === 'es' ? 'Cerrar' : 
                  currentLang === 'el' ? 'Κλείστε' : 
                  currentLang === 'zh' ? '关闭' : 'Close'
    };
    return labels[labelKey] || labelKey;
}

function renderCategory() {
    currentCategory = categories[currentPage];
    const container = document.getElementById('category-container');
    if (!container) return;
    container.innerHTML = '';

    const title = document.createElement('h1');
    title.textContent = currentCategory[`name_${currentLang}`] || currentCategory.name_en;
    container.appendChild(title);

    const ul = document.createElement('ul');

    products.forEach(product => {
        if (product.category_index == currentCategory.index) {
            const li = document.createElement('li');
            const line = document.createElement('div');
            line.style.display = 'flex';
            line.style.justifyContent = 'space-between';
            line.style.alignItems = 'center';
            line.style.width = '100%';

            const name = document.createElement('span');
            name.textContent = product[`name_${currentLang}`] || product.name_en;
            name.style.fontSize = '1.05em';

            const price = document.createElement('span');
            price.textContent = `${product.price} zł`;

            line.appendChild(name);
            line.appendChild(price);
            li.appendChild(line);

            const descText = product[`desc_${currentLang}`] || product.desc_en || '';
            if (descText.trim() !== '') {
                const desc = document.createElement('p');
                desc.textContent = descText;
                desc.style.margin = '5px 0 0 0';
                desc.style.fontStyle = 'italic';
                desc.style.fontSize = '0.95em';
                desc.style.textAlign = 'left';
                li.appendChild(desc);
            }
            ul.appendChild(li);
        }
    });

    container.appendChild(ul);
}

function updatePageCounter() {
    const counter = document.getElementById('page-counter');
    if (counter) {
        counter.textContent = `${currentPage + 1} / ${categories.length}`;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggle-modal-btn');
    const overlay = document.getElementById('modal-overlay');

    if (toggleBtn && overlay) {
        toggleBtn.addEventListener('click', toggleMenuModal);
        
        // Add event listener for close modal
        const closeBtn = document.getElementById('close-modal');
        if (closeBtn) {
            closeBtn.addEventListener('click', toggleMenuModal);
        }

        // Pagination buttons
        const prevBtn = document.getElementById('prev-page');
        const nextBtn = document.getElementById('next-page');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentPage > 0) { currentPage--; renderCategory(); updatePageCounter(); }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (currentPage < categories.length - 1) { currentPage++; renderCategory(); updatePageCounter(); }
            });
        }

        // Initial render
        renderCategory();
        updatePageCounter();
    }
});
