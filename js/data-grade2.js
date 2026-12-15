// Từ: [tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji]
// Hội thoại: [người nói "A"|"B", tiếng Anh, tiếng Việt]
window.DATA = window.DATA || { levels: [] };
DATA.levels.push({
  id: "kid2", name: "Bé lớp 2", icon: "🌱", kids: true, desc: "Chương trình tiếng Anh lớp 2",
  topics: [
    { id: "g2-feelings", name: "Chào hỏi & cảm xúc", icon: "😊", words: [
      ["hello", "xin chào", "Hello, my name is Mai.", "Xin chào, mình tên là Mai.", "👋"],
      ["goodbye", "tạm biệt", "Goodbye, see you tomorrow.", "Tạm biệt, mai gặp lại nhé.", "🙋"],
      ["happy", "vui vẻ", "I am happy today.", "Hôm nay con vui lắm.", "😊"],
      ["sad", "buồn", "The girl is sad.", "Cô bé đang buồn.", "😢"],
      ["angry", "tức giận", "The boy is angry.", "Cậu bé đang tức giận.", "😠"],
      ["tired", "mệt", "I am tired now.", "Bây giờ con thấy mệt.", "😴"],
      ["hungry", "đói", "I am hungry. Let's eat!", "Con đói rồi. Ăn thôi nào!", "🤤"],
      ["thirsty", "khát nước", "She is thirsty.", "Bạn ấy khát nước.", "🥤"],
      ["scared", "sợ hãi", "The kitten is scared.", "Chú mèo con đang sợ.", "😨"],
      ["fine", "khỏe", "I am fine, thank you.", "Mình khỏe, cảm ơn bạn.", "👍"]
    ]},
    { id: "g2-classroom", name: "Đồ dùng học tập", icon: "✏️", words: [
      ["pencil", "bút chì", "I have a pencil.", "Con có một cây bút chì.", "✏️"],
      ["ruler", "cái thước kẻ", "This is my ruler.", "Đây là thước kẻ của con.", "📏"],
      ["eraser", "cục tẩy", "Can I use your eraser?", "Mình dùng cục tẩy của bạn được không?", "🧽"],
      ["notebook", "quyển vở", "My notebook is blue.", "Quyển vở của con màu xanh.", "📓"],
      ["school bag", "cặp sách", "My school bag is new.", "Cặp sách của con còn mới.", "🎒"],
      ["book", "quyển sách", "I read a book.", "Con đọc một quyển sách.", "📖"],
      ["desk", "bàn học", "The book is on the desk.", "Quyển sách ở trên bàn học.", "🪑"],
      ["board", "cái bảng", "Look at the board.", "Hãy nhìn lên bảng.", "🧑‍🏫"],
      ["stand up", "đứng lên", "Please stand up, children.", "Các con hãy đứng lên nào.", "🧍"],
      ["sit down", "ngồi xuống", "Please sit down now.", "Bây giờ các con ngồi xuống nhé.", "💺"]
    ]},
    { id: "g2-numbers", name: "Số từ 11 đến 20", icon: "🔢", words: [
      ["eleven", "số 11", "I have eleven stickers.", "Con có mười một hình dán.", "1️⃣"],
      ["twelve", "số 12", "There are twelve eggs.", "Có mười hai quả trứng.", "🥚"],
      ["thirteen", "số 13", "I see thirteen birds.", "Con thấy mười ba con chim.", "🐦"],
      ["fourteen", "số 14", "I have fourteen crayons.", "Con có mười bốn cây bút sáp.", "🖍️"],
      ["fifteen", "số 15", "He has fifteen balls.", "Bạn ấy có mười lăm quả bóng.", "⚽"],
      ["sixteen", "số 16", "I count sixteen stars.", "Con đếm được mười sáu ngôi sao.", "⭐"],
      ["seventeen", "số 17", "There are seventeen apples.", "Có mười bảy quả táo.", "🍎"],
      ["eighteen", "số 18", "She has eighteen books.", "Bạn ấy có mười tám quyển sách.", "📚"],
      ["nineteen", "số 19", "I see nineteen flowers.", "Con thấy mười chín bông hoa.", "🌼"],
      ["twenty", "số 20", "We have twenty pencils.", "Chúng ta có hai mươi cây bút chì.", "🔟"]
    ]},
    { id: "g2-toys", name: "Đồ chơi & trò chơi", icon: "🧸", words: [
      ["doll", "búp bê", "She has a pretty doll.", "Bạn ấy có một búp bê xinh.", "🪆"],
      ["kite", "con diều", "The kite is in the sky.", "Con diều ở trên bầu trời.", "🪁"],
      ["robot", "người máy", "My robot can dance.", "Người máy của con biết nhảy.", "🤖"],
      ["ball", "quả bóng", "I kick the ball.", "Con đá quả bóng.", "⚽"],
      ["teddy bear", "gấu bông", "I love my teddy bear.", "Con yêu gấu bông của con.", "🧸"],
      ["puzzle", "bộ xếp hình", "I like this puzzle.", "Con thích bộ xếp hình này.", "🧩"],
      ["train", "tàu hỏa", "The toy train is fast.", "Chiếc tàu hỏa đồ chơi chạy nhanh.", "🚂"],
      ["car", "xe ô tô", "He has a red car.", "Bạn ấy có một xe ô tô đỏ.", "🚗"],
      ["balloon", "bóng bay", "The balloon is big.", "Quả bóng bay to quá.", "🎈"],
      ["board game", "trò chơi cờ", "Let's play a board game.", "Chúng mình chơi trò chơi cờ nhé.", "🎲"]
    ]},
    { id: "g2-pets", name: "Thú cưng", icon: "🐶", words: [
      ["dog", "con chó", "My dog is brown.", "Con chó của con màu nâu.", "🐶"],
      ["cat", "con mèo", "The cat sleeps on the sofa.", "Con mèo ngủ trên ghế sofa.", "🐱"],
      ["rabbit", "con thỏ", "The rabbit eats a carrot.", "Con thỏ ăn một củ cà rốt.", "🐰"],
      ["bird", "con chim", "The bird can sing.", "Con chim biết hót.", "🐦"],
      ["fish", "con cá", "I have a gold fish.", "Con có một con cá vàng.", "🐟"],
      ["hamster", "chuột hamster", "My hamster is very small.", "Chuột hamster của con rất nhỏ.", "🐹"],
      ["turtle", "con rùa", "The turtle is slow.", "Con rùa đi chậm.", "🐢"],
      ["puppy", "chó con", "The puppy is cute.", "Chú chó con dễ thương.", "🐕"],
      ["kitten", "mèo con", "The kitten drinks milk.", "Chú mèo con uống sữa.", "🐈"],
      ["parrot", "con vẹt", "The parrot can talk.", "Con vẹt biết nói.", "🦜"]
    ]},
    { id: "g2-zoo", name: "Động vật hoang dã", icon: "🦁", words: [
      ["lion", "sư tử", "The lion is strong.", "Con sư tử rất khỏe.", "🦁"],
      ["tiger", "con hổ", "The tiger is orange.", "Con hổ có màu cam.", "🐯"],
      ["elephant", "con voi", "The elephant has a long nose.", "Con voi có cái mũi dài.", "🐘"],
      ["monkey", "con khỉ", "The monkey likes bananas.", "Con khỉ thích chuối.", "🐒"],
      ["giraffe", "hươu cao cổ", "The giraffe is very tall.", "Hươu cao cổ rất cao.", "🦒"],
      ["zebra", "ngựa vằn", "The zebra is black and white.", "Ngựa vằn có màu đen và trắng.", "🦓"],
      ["bear", "con gấu", "The bear is big and brown.", "Con gấu to và màu nâu.", "🐻"],
      ["snake", "con rắn", "I see a long snake.", "Con thấy một con rắn dài.", "🐍"],
      ["crocodile", "cá sấu", "The crocodile is in the river.", "Con cá sấu ở dưới sông.", "🐊"],
      ["hippo", "hà mã", "The hippo likes water.", "Con hà mã thích nước.", "🦛"]
    ]},
    { id: "g2-family", name: "Gia đình", icon: "👨‍👩‍👧", words: [
      ["family", "gia đình", "I love my family.", "Con yêu gia đình con.", "👨‍👩‍👧‍👦"],
      ["mother", "mẹ", "My mother is kind.", "Mẹ của con rất hiền.", "👩"],
      ["father", "bố", "My father is tall.", "Bố của con rất cao.", "👨"],
      ["sister", "chị/em gái", "My sister is six.", "Em gái của con sáu tuổi.", "👧"],
      ["brother", "anh/em trai", "My brother plays football.", "Anh trai của con chơi bóng đá.", "👦"],
      ["grandmother", "bà", "My grandmother tells stories.", "Bà của con kể chuyện.", "👵"],
      ["grandfather", "ông", "My grandfather is old.", "Ông của con đã già.", "👴"],
      ["baby", "em bé", "The baby is sleeping.", "Em bé đang ngủ.", "👶"],
      ["uncle", "chú/bác/cậu", "My uncle has a car.", "Chú của con có một chiếc xe ô tô.", "🧔"],
      ["aunt", "cô/dì", "My aunt is a teacher.", "Cô của con là giáo viên.", "👩‍🏫"]
    ]},
    { id: "g2-body", name: "Khuôn mặt & cơ thể", icon: "🧍", words: [
      ["head", "cái đầu", "Touch your head.", "Hãy chạm vào đầu của bạn.", "🗣️"],
      ["eye", "con mắt", "I close one eye.", "Con nhắm một mắt lại.", "👁️"],
      ["ear", "cái tai", "The rabbit has a long ear.", "Con thỏ có cái tai dài.", "👂"],
      ["nose", "cái mũi", "Touch your nose.", "Hãy chạm vào mũi của bạn.", "👃"],
      ["mouth", "cái miệng", "Open your mouth.", "Hãy mở miệng ra.", "👄"],
      ["hair", "tóc", "She has long hair.", "Bạn ấy có mái tóc dài.", "💇"],
      ["hand", "bàn tay", "Wash your hand.", "Hãy rửa tay của bạn.", "✋"],
      ["arm", "cánh tay", "Raise your arm.", "Hãy giơ cánh tay lên.", "💪"],
      ["leg", "cái chân", "My leg is strong.", "Chân của con rất khỏe.", "🦵"],
      ["foot", "bàn chân", "I hurt my foot.", "Con bị đau bàn chân.", "🦶"]
    ]},
    { id: "g2-clothes", name: "Quần áo", icon: "👕", words: [
      ["shirt", "áo sơ mi", "He wears a white shirt.", "Bạn ấy mặc áo sơ mi trắng.", "👕"],
      ["dress", "váy liền", "She has a pink dress.", "Bạn ấy có một chiếc váy liền màu hồng.", "👗"],
      ["skirt", "chân váy", "I like your skirt.", "Mình thích chân váy của bạn.", "🩳"],
      ["shorts", "quần short", "I wear shorts in summer.", "Con mặc quần short vào mùa hè.", "🩳"],
      ["trousers", "quần dài", "My trousers are blue.", "Quần dài của con màu xanh.", "👖"],
      ["hat", "cái mũ", "Put on your hat.", "Hãy đội mũ của bạn lên.", "👒"],
      ["cap", "mũ lưỡi trai", "He has a red cap.", "Bạn ấy có một chiếc mũ lưỡi trai đỏ.", "🧢"],
      ["shoes", "đôi giày", "I wear new shoes.", "Con đi đôi giày mới.", "👟"],
      ["socks", "đôi tất", "My socks are warm.", "Đôi tất của con rất ấm.", "🧦"],
      ["jacket", "áo khoác", "Wear your jacket today.", "Hôm nay hãy mặc áo khoác vào nhé.", "🧥"]
    ]},
    { id: "g2-food", name: "Đồ ăn & thức uống", icon: "🍚", words: [
      ["rice", "cơm, gạo", "I eat rice for lunch.", "Con ăn cơm vào bữa trưa.", "🍚"],
      ["bread", "bánh mì", "I eat bread for breakfast.", "Con ăn bánh mì vào bữa sáng.", "🍞"],
      ["egg", "quả trứng", "I like a boiled egg.", "Con thích trứng luộc.", "🥚"],
      ["milk", "sữa", "I drink milk every day.", "Con uống sữa mỗi ngày.", "🥛"],
      ["water", "nước", "I need some water.", "Con cần một ít nước.", "💧"],
      ["juice", "nước ép", "Orange juice is sweet.", "Nước ép cam rất ngọt.", "🧃"],
      ["cake", "bánh ngọt", "The cake is yummy.", "Cái bánh ngọt rất ngon.", "🍰"],
      ["chicken", "thịt gà", "I like chicken and rice.", "Con thích cơm với thịt gà.", "🍗"],
      ["noodles", "mì, phở", "We eat noodles for dinner.", "Nhà con ăn mì vào bữa tối.", "🍜"],
      ["ice cream", "kem", "I want an ice cream.", "Con muốn một que kem.", "🍦"]
    ]},
    { id: "g2-house", name: "Ngôi nhà & đồ đạc", icon: "🏠", words: [
      ["bedroom", "phòng ngủ", "My bedroom is small.", "Phòng ngủ của con nhỏ xíu.", "🛏️"],
      ["kitchen", "nhà bếp", "Mom is in the kitchen.", "Mẹ đang ở trong bếp.", "🍳"],
      ["bathroom", "phòng tắm", "The bathroom is clean.", "Phòng tắm sạch sẽ.", "🛁"],
      ["living room", "phòng khách", "We watch TV in the living room.", "Nhà con xem ti vi ở phòng khách.", "🛋️"],
      ["bed", "cái giường", "My bed is soft.", "Giường của con rất êm.", "🛏️"],
      ["table", "cái bàn", "The cup is on the table.", "Cái cốc ở trên bàn.", "🍽️"],
      ["chair", "cái ghế", "Sit on the chair.", "Hãy ngồi lên ghế.", "🪑"],
      ["sofa", "ghế sofa", "Dad sits on the sofa.", "Bố ngồi trên ghế sofa.", "🛋️"],
      ["door", "cửa ra vào", "Please close the door.", "Làm ơn đóng cửa lại.", "🚪"],
      ["window", "cửa sổ", "Open the window, please.", "Làm ơn mở cửa sổ ra.", "🪟"]
    ]},
    { id: "g2-actions", name: "Hành động hằng ngày", icon: "🏃", words: [
      ["run", "chạy", "I can run fast.", "Con có thể chạy nhanh.", "🏃"],
      ["jump", "nhảy", "I can jump high.", "Con có thể nhảy cao.", "🤸"],
      ["swim", "bơi", "Fish can swim.", "Cá biết bơi.", "🏊"],
      ["eat", "ăn", "I eat an apple.", "Con ăn một quả táo.", "🍽️"],
      ["drink", "uống", "I drink water.", "Con uống nước.", "🥤"],
      ["sing", "hát", "I like to sing.", "Con thích hát.", "🎤"],
      ["dance", "nhảy múa", "We dance at school.", "Chúng con nhảy múa ở trường.", "💃"],
      ["read", "đọc", "I read a story.", "Con đọc một câu chuyện.", "📚"],
      ["draw", "vẽ", "I draw a house.", "Con vẽ một ngôi nhà.", "🎨"],
      ["sleep", "ngủ", "The baby can sleep.", "Em bé có thể ngủ.", "😴"]
    ]},
    { id: "g2-weather", name: "Thời tiết & mùa", icon: "🌦️", words: [
      ["sunny", "có nắng", "It is sunny today.", "Hôm nay trời có nắng.", "☀️"],
      ["rainy", "có mưa", "It is rainy today.", "Hôm nay trời mưa.", "🌧️"],
      ["cloudy", "có mây", "It is cloudy now.", "Bây giờ trời có mây.", "☁️"],
      ["windy", "có gió", "It is windy, so I fly a kite.", "Trời có gió nên con thả diều.", "💨"],
      ["hot", "nóng", "The sun is hot.", "Mặt trời rất nóng.", "🥵"],
      ["cold", "lạnh", "It is cold in winter.", "Trời lạnh vào mùa đông.", "🥶"],
      ["spring", "mùa xuân", "Flowers grow in spring.", "Hoa nở vào mùa xuân.", "🌷"],
      ["summer", "mùa hè", "I swim in summer.", "Con đi bơi vào mùa hè.", "🏖️"],
      ["autumn", "mùa thu", "Leaves fall in autumn.", "Lá rơi vào mùa thu.", "🍂"],
      ["winter", "mùa đông", "I wear a jacket in winter.", "Con mặc áo khoác vào mùa đông.", "⛄"]
    ]},
    { id: "g2-places", name: "Nơi chốn", icon: "🏫", words: [
      ["school", "trường học", "I go to school by bike.", "Con đi học bằng xe đạp.", "🏫"],
      ["park", "công viên", "We play in the park.", "Chúng con chơi ở công viên.", "🌳"],
      ["shop", "cửa hàng", "Mom is at the shop.", "Mẹ đang ở cửa hàng.", "🏪"],
      ["market", "chợ", "I go to the market with Grandma.", "Con đi chợ cùng bà.", "🛒"],
      ["library", "thư viện", "We read books in the library.", "Chúng con đọc sách ở thư viện.", "📚"],
      ["farm", "nông trại", "The cow lives on the farm.", "Con bò sống ở nông trại.", "🚜"],
      ["playground", "sân chơi", "I play on the playground.", "Con chơi ở sân chơi.", "🛝"],
      ["garden", "khu vườn", "The garden has many flowers.", "Khu vườn có nhiều hoa.", "🌻"],
      ["zoo", "sở thú", "We go to the zoo.", "Chúng con đi sở thú.", "🦓"],
      ["hospital", "bệnh viện", "The doctor is at the hospital.", "Bác sĩ ở bệnh viện.", "🏥"]
    ]},
    { id: "g2-time", name: "Buổi trong ngày", icon: "🕒", words: [
      ["morning", "buổi sáng", "Good morning, Mom!", "Chào buổi sáng mẹ ạ!", "🌅"],
      ["afternoon", "buổi chiều", "Good afternoon, teacher!", "Con chào cô buổi chiều ạ!", "🌤️"],
      ["evening", "buổi tối", "Good evening, Dad!", "Chào buổi tối bố ạ!", "🌆"],
      ["night", "ban đêm", "Good night, sleep well.", "Chúc ngủ ngon nhé.", "🌙"],
      ["today", "hôm nay", "Today is Monday.", "Hôm nay là thứ Hai.", "📅"],
      ["tomorrow", "ngày mai", "See you tomorrow.", "Ngày mai gặp lại nhé.", "➡️"],
      ["breakfast", "bữa sáng", "I eat breakfast at seven.", "Con ăn sáng lúc bảy giờ.", "🥞"],
      ["lunch", "bữa trưa", "We have lunch at school.", "Chúng con ăn trưa ở trường.", "🍱"],
      ["dinner", "bữa tối", "Dinner is ready.", "Bữa tối đã sẵn sàng rồi.", "🍲"]
    ]}
  ],
  dialogues: [
    { title: "Đây là cái gì?", icon: "❓", lines: [
      ["A", "What's this?", "Đây là cái gì?"],
      ["B", "It's a pencil.", "Đó là một cây bút chì."],
      ["A", "What's that?", "Kia là cái gì?"],
      ["B", "It's a ruler.", "Đó là một cái thước kẻ."],
      ["A", "Is it your ruler?", "Đó có phải thước của bạn không?"],
      ["B", "Yes, it is.", "Đúng rồi."],
      ["A", "It's nice!", "Đẹp quá!"],
      ["B", "Thank you.", "Cảm ơn bạn."]
    ]},
    { title: "Bạn có thú cưng không?", icon: "🐶", lines: [
      ["A", "Do you have a pet?", "Bạn có thú cưng không?"],
      ["B", "Yes, I do. I have a dog.", "Có. Mình có một chú chó."],
      ["A", "What's his name?", "Tên của nó là gì?"],
      ["B", "His name is Lucky.", "Tên của nó là Lucky."],
      ["A", "Is he big?", "Nó có to không?"],
      ["B", "No, he isn't. He is small.", "Không. Nó nhỏ thôi."],
      ["A", "I have a cat.", "Mình có một con mèo."],
      ["B", "Great! I like cats too.", "Hay quá! Mình cũng thích mèo."]
    ]},
    { title: "Màu gì vậy?", icon: "🎨", lines: [
      ["A", "Look at my kite!", "Nhìn con diều của mình này!"],
      ["B", "What colour is it?", "Nó màu gì vậy?"],
      ["A", "It's red and yellow.", "Nó màu đỏ và vàng."],
      ["B", "What colour is your bag?", "Cặp của bạn màu gì?"],
      ["A", "It's blue.", "Nó màu xanh dương."],
      ["B", "I like blue too.", "Mình cũng thích màu xanh dương."],
      ["A", "Let's fly the kite!", "Mình thả diều thôi!"],
      ["B", "Yes, let's go!", "Ừ, đi thôi!"]
    ]},
    { title: "Mình biết làm gì", icon: "🤸", lines: [
      ["A", "What can you do?", "Bạn biết làm gì?"],
      ["B", "I can swim and jump.", "Mình biết bơi và nhảy."],
      ["A", "Can you sing?", "Bạn biết hát không?"],
      ["B", "Yes, I can. Can you dance?", "Có. Bạn biết nhảy múa không?"],
      ["A", "No, I can't.", "Không, mình không biết."],
      ["B", "Don't worry. I can help you.", "Đừng lo. Mình giúp bạn nhé."],
      ["A", "Thank you!", "Cảm ơn bạn!"],
      ["B", "You're welcome.", "Không có gì."]
    ]},
    { title: "Bạn thích ăn gì?", icon: "🍽️", lines: [
      ["A", "I'm hungry.", "Mình đói rồi."],
      ["B", "What do you like to eat?", "Bạn thích ăn gì?"],
      ["A", "I like chicken and rice.", "Mình thích cơm với thịt gà."],
      ["B", "Do you like noodles?", "Bạn có thích mì không?"],
      ["A", "Yes, I do. I like noodles too.", "Có. Mình cũng thích mì."],
      ["B", "Would you like some juice?", "Bạn uống nước ép nhé?"],
      ["A", "Yes, please.", "Vâng, cảm ơn bạn."],
      ["B", "Here you are.", "Của bạn đây."]
    ]},
    { title: "Quả bóng ở đâu?", icon: "⚽", lines: [
      ["A", "Where is my ball?", "Quả bóng của mình ở đâu?"],
      ["B", "Is it in your bedroom?", "Nó ở trong phòng ngủ của bạn à?"],
      ["A", "No, it isn't.", "Không phải."],
      ["B", "Is it in the living room?", "Nó ở trong phòng khách à?"],
      ["A", "No, it isn't.", "Không phải."],
      ["B", "Look! It's under the table.", "Nhìn kìa! Nó ở dưới bàn."],
      ["A", "Oh, yes! Thank you.", "Ồ, đúng rồi! Cảm ơn bạn."],
      ["B", "Let's play in the garden.", "Mình ra vườn chơi nhé."]
    ]},
    { title: "Hôm nay thời tiết thế nào?", icon: "🌤️", lines: [
      ["A", "Good morning!", "Chào buổi sáng!"],
      ["B", "Good morning! How are you?", "Chào buổi sáng! Bạn khỏe không?"],
      ["A", "I'm fine, thank you.", "Mình khỏe, cảm ơn bạn."],
      ["B", "How's the weather today?", "Hôm nay thời tiết thế nào?"],
      ["A", "It's sunny and hot.", "Trời nắng và nóng."],
      ["B", "Let's go to the park.", "Mình đi công viên nhé."],
      ["A", "Great idea! Let's go!", "Ý hay đấy! Đi thôi!"]
    ]}
  ]
});
