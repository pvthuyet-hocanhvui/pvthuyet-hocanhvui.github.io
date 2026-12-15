// Từ: [tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji]
// Hội thoại: [người nói "A"|"B", tiếng Anh, tiếng Việt]
window.DATA = window.DATA || { levels: [] };
DATA.levels.push({
  id: "kid1", name: "Bé lớp 1", icon: "🐣", kids: true, desc: "Chương trình tiếng Anh lớp 1",
  topics: [
    { id: "animals", name: "Con vật", icon: "🐶", words: [
      ["cat", "con mèo", "The cat is small.", "Con mèo nhỏ xíu.", "🐱"],
      ["dog", "con chó", "I like my dog.", "Con thích chú chó của con.", "🐶"],
      ["bird", "con chim", "The bird can fly.", "Con chim biết bay.", "🐦"],
      ["fish", "con cá", "The fish is in the water.", "Con cá ở trong nước.", "🐟"],
      ["duck", "con vịt", "The duck is yellow.", "Con vịt màu vàng.", "🦆"],
      ["rabbit", "con thỏ", "The rabbit likes carrots.", "Con thỏ thích cà rốt.", "🐰"],
      ["elephant", "con voi", "The elephant is big.", "Con voi to lớn.", "🐘"],
      ["monkey", "con khỉ", "The monkey eats a banana.", "Con khỉ ăn một quả chuối.", "🐵"]
    ]},
    { id: "colors", name: "Màu sắc", icon: "🎨", words: [
      ["red", "màu đỏ", "The apple is red.", "Quả táo màu đỏ.", "🔴"],
      ["blue", "màu xanh dương", "The sky is blue.", "Bầu trời màu xanh.", "🔵"],
      ["green", "màu xanh lá", "The frog is green.", "Con ếch màu xanh lá.", "🟢"],
      ["yellow", "màu vàng", "The sun is yellow.", "Mặt trời màu vàng.", "🟡"],
      ["pink", "màu hồng", "My bag is pink.", "Cặp của con màu hồng.", "🌸"],
      ["black", "màu đen", "The cat is black.", "Con mèo màu đen.", "⚫"],
      ["white", "màu trắng", "The milk is white.", "Sữa màu trắng.", "⚪"],
      ["orange", "màu cam", "I see an orange ball.", "Con thấy quả bóng màu cam.", "🟠"]
    ]},
    { id: "food", name: "Đồ ăn", icon: "🍎", words: [
      ["apple", "quả táo", "I like apples.", "Con thích táo.", "🍎"],
      ["banana", "quả chuối", "The banana is yellow.", "Quả chuối màu vàng.", "🍌"],
      ["milk", "sữa", "I drink milk every day.", "Con uống sữa mỗi ngày.", "🥛"],
      ["bread", "bánh mì", "I want some bread.", "Con muốn ít bánh mì.", "🍞"],
      ["egg", "quả trứng", "I eat an egg for breakfast.", "Con ăn một quả trứng vào bữa sáng.", "🥚"],
      ["rice", "cơm", "We eat rice for lunch.", "Chúng con ăn cơm vào bữa trưa.", "🍚"],
      ["cake", "bánh ngọt", "The cake is yummy.", "Bánh ngọt rất ngon.", "🎂"],
      ["water", "nước", "I drink water.", "Con uống nước.", "💧"]
    ]},
    { id: "family", name: "Gia đình", icon: "👪", words: [
      ["mom", "mẹ", "I love my mom.", "Con yêu mẹ.", "👩"],
      ["dad", "bố", "My dad is tall.", "Bố con cao.", "👨"],
      ["sister", "chị/em gái", "My sister is six.", "Em gái con sáu tuổi.", "👧"],
      ["brother", "anh/em trai", "My brother can run fast.", "Anh con chạy nhanh.", "👦"],
      ["baby", "em bé", "The baby is sleeping.", "Em bé đang ngủ.", "👶"],
      ["grandma", "bà", "My grandma tells me stories.", "Bà kể chuyện cho con.", "👵"],
      ["grandpa", "ông", "My grandpa has a garden.", "Ông con có một khu vườn.", "👴"],
      ["friend", "bạn bè", "She is my friend.", "Bạn ấy là bạn của con.", "🧑‍🤝‍🧑"]
    ]},
    { id: "greetings", name: "Chào hỏi", icon: "👋", words: [
      ["hello", "xin chào", "Hello, I am Nam.", "Xin chào, mình là Nam.", "👋"],
      ["hi", "chào", "Hi, Lan!", "Chào Lan!", "🙋"],
      ["goodbye", "tạm biệt", "Goodbye, teacher!", "Tạm biệt cô giáo ạ!", "🫡"],
      ["good morning", "chào buổi sáng", "Good morning, Mom!", "Chào buổi sáng mẹ!", "🌅"],
      ["good night", "chúc ngủ ngon", "Good night, Dad.", "Chúc bố ngủ ngon.", "🌙"],
      ["thank you", "cảm ơn", "Thank you, Grandma.", "Con cảm ơn bà.", "🙏"],
      ["sorry", "xin lỗi", "I am sorry.", "Con xin lỗi.", "😔"],
      ["please", "làm ơn", "Milk, please.", "Cho con sữa với ạ.", "🥺"],
      ["yes", "vâng, có", "Yes, I like it.", "Vâng, con thích nó.", "✅"],
      ["no", "không", "No, I don't.", "Không, con không thích.", "❌"]
    ]},
    { id: "school", name: "Đồ dùng học tập", icon: "🎒", words: [
      ["book", "quyển sách", "I read a book.", "Con đọc một quyển sách.", "📘"],
      ["pen", "bút mực", "This is my pen.", "Đây là bút mực của con.", "🖊️"],
      ["pencil", "bút chì", "I have a pencil.", "Con có một cây bút chì.", "✏️"],
      ["ruler", "thước kẻ", "This is a ruler.", "Đây là cái thước kẻ.", "📏"],
      ["bag", "cặp sách", "My bag is new.", "Cặp sách của con mới.", "🎒"],
      ["eraser", "cục tẩy", "I need an eraser.", "Con cần một cục tẩy.", "🧽"],
      ["desk", "bàn học", "The book is on the desk.", "Quyển sách ở trên bàn học.", "🪑"],
      ["chair", "cái ghế", "Sit on the chair.", "Hãy ngồi lên ghế.", "💺"],
      ["crayon", "bút sáp màu", "I have a red crayon.", "Con có một bút sáp màu đỏ.", "🖍️"],
      ["school", "trường học", "I go to school.", "Con đi đến trường.", "🏫"]
    ]},
    { id: "numbers", name: "Các số từ 1 đến 10", icon: "🔢", words: [
      ["one", "số một", "I have one cat.", "Con có một con mèo.", "1️⃣"],
      ["two", "số hai", "I see two birds.", "Con thấy hai con chim.", "2️⃣"],
      ["three", "số ba", "I have three books.", "Con có ba quyển sách.", "3️⃣"],
      ["four", "số bốn", "I see four ducks.", "Con thấy bốn con vịt.", "4️⃣"],
      ["five", "số năm", "I see five apples.", "Con thấy năm quả táo.", "5️⃣"],
      ["six", "số sáu", "I am six years old.", "Con sáu tuổi.", "6️⃣"],
      ["seven", "số bảy", "I see seven stars.", "Con thấy bảy ngôi sao.", "7️⃣"],
      ["eight", "số tám", "I have eight crayons.", "Con có tám bút sáp màu.", "8️⃣"],
      ["nine", "số chín", "I see nine fish.", "Con thấy chín con cá.", "9️⃣"],
      ["ten", "số mười", "I have ten fingers.", "Con có mười ngón tay.", "🔟"]
    ]},
    { id: "body", name: "Cơ thể", icon: "🧍", words: [
      ["head", "cái đầu", "This is my head.", "Đây là cái đầu của con.", "🗣️"],
      ["eye", "con mắt", "Close your eye.", "Hãy nhắm mắt lại.", "👁️"],
      ["ear", "cái tai", "This is my ear.", "Đây là cái tai của con.", "👂"],
      ["nose", "cái mũi", "Touch your nose.", "Hãy chạm vào mũi của bạn.", "👃"],
      ["mouth", "cái miệng", "Open your mouth.", "Hãy mở miệng ra.", "👄"],
      ["hand", "bàn tay", "Wash your hand.", "Hãy rửa tay của bạn.", "✋"],
      ["leg", "cái chân", "This is my leg.", "Đây là cái chân của con.", "🦵"],
      ["foot", "bàn chân", "This is my foot.", "Đây là bàn chân của con.", "🦶"],
      ["hair", "mái tóc", "My hair is black.", "Tóc của con màu đen.", "💇"],
      ["arm", "cánh tay", "Raise your arm.", "Hãy giơ cánh tay lên.", "💪"]
    ]},
    { id: "toys", name: "Đồ chơi", icon: "🧸", words: [
      ["ball", "quả bóng", "I kick the ball.", "Con đá quả bóng.", "⚽"],
      ["doll", "búp bê", "She has a doll.", "Bạn ấy có một con búp bê.", "🪆"],
      ["kite", "con diều", "The kite is high.", "Con diều bay cao.", "🪁"],
      ["robot", "người máy", "I have a robot.", "Con có một người máy.", "🤖"],
      ["teddy bear", "gấu bông", "I hug my teddy bear.", "Con ôm gấu bông của con.", "🧸"],
      ["train", "tàu hỏa", "The train is long.", "Đoàn tàu hỏa rất dài.", "🚂"],
      ["puzzle", "bộ xếp hình", "I like this puzzle.", "Con thích bộ xếp hình này.", "🧩"],
      ["balloon", "bóng bay", "The balloon is red.", "Quả bóng bay màu đỏ.", "🎈"],
      ["car", "xe hơi", "The car is fast.", "Chiếc xe hơi chạy nhanh.", "🚗"]
    ]},
    { id: "farm", name: "Trang trại", icon: "🚜", words: [
      ["cow", "con bò", "The cow gives milk.", "Con bò cho sữa.", "🐄"],
      ["pig", "con heo", "The pig is fat.", "Con heo béo.", "🐷"],
      ["horse", "con ngựa", "The horse can run.", "Con ngựa biết chạy.", "🐴"],
      ["sheep", "con cừu", "The sheep is white.", "Con cừu màu trắng.", "🐑"],
      ["chicken", "con gà", "The chicken eats rice.", "Con gà ăn thóc.", "🐔"],
      ["goat", "con dê", "The goat is on the hill.", "Con dê ở trên đồi.", "🐐"],
      ["buffalo", "con trâu", "The buffalo is big.", "Con trâu to lớn.", "🐃"],
      ["frog", "con ếch", "The frog can jump.", "Con ếch biết nhảy.", "🐸"],
      ["farm", "trang trại", "I see a cow on the farm.", "Con thấy một con bò ở trang trại.", "🚜"]
    ]},
    { id: "clothes", name: "Quần áo", icon: "👕", words: [
      ["shirt", "áo sơ mi", "I wear a white shirt.", "Con mặc áo sơ mi trắng.", "👕"],
      ["dress", "cái váy liền", "She has a pink dress.", "Bạn ấy có một chiếc váy hồng.", "👗"],
      ["hat", "cái mũ", "I have a blue hat.", "Con có một chiếc mũ xanh.", "👒"],
      ["shoes", "đôi giày", "I wear red shoes.", "Con đi đôi giày đỏ.", "👟"],
      ["socks", "đôi tất", "These are my socks.", "Đây là đôi tất của con.", "🧦"],
      ["pants", "quần dài", "I wear black pants.", "Con mặc quần dài màu đen.", "👖"],
      ["skirt", "chân váy", "Her skirt is yellow.", "Chân váy của bạn ấy màu vàng.", "🩱"],
      ["coat", "áo khoác", "Put on your coat.", "Hãy mặc áo khoác vào.", "🧥"],
      ["scarf", "khăn quàng", "My scarf is warm.", "Khăn quàng của con rất ấm.", "🧣"]
    ]},
    { id: "fruits", name: "Trái cây và đồ uống", icon: "🍓", words: [
      ["mango", "quả xoài", "I like mango.", "Con thích xoài.", "🥭"],
      ["grape", "quả nho", "This grape is sweet.", "Quả nho này ngọt.", "🍇"],
      ["watermelon", "quả dưa hấu", "The watermelon is big.", "Quả dưa hấu to.", "🍉"],
      ["strawberry", "quả dâu tây", "The strawberry is red.", "Quả dâu tây màu đỏ.", "🍓"],
      ["pineapple", "quả dứa", "I eat pineapple.", "Con ăn dứa.", "🍍"],
      ["lemon", "quả chanh", "The lemon is sour.", "Quả chanh rất chua.", "🍋"],
      ["coconut", "quả dừa", "I drink coconut water.", "Con uống nước dừa.", "🥥"],
      ["juice", "nước ép", "I want some juice.", "Con muốn một ít nước ép.", "🧃"],
      ["tea", "trà", "Grandpa drinks tea.", "Ông uống trà.", "🍵"]
    ]},
    { id: "house", name: "Ngôi nhà của em", icon: "🏠", words: [
      ["house", "ngôi nhà", "This is my house.", "Đây là ngôi nhà của con.", "🏠"],
      ["living room", "phòng khách", "We sit in the living room.", "Chúng con ngồi ở phòng khách.", "🛋️"],
      ["bedroom", "phòng ngủ", "This is my bedroom.", "Đây là phòng ngủ của con.", "🛏️"],
      ["kitchen", "nhà bếp", "Mom is in the kitchen.", "Mẹ đang ở trong bếp.", "🍳"],
      ["bathroom", "phòng tắm", "I wash in the bathroom.", "Con tắm ở phòng tắm.", "🛁"],
      ["bed", "cái giường", "I sleep in my bed.", "Con ngủ trên giường của con.", "🛌"],
      ["table", "cái bàn", "The cake is on the table.", "Chiếc bánh ở trên bàn.", "🍽️"],
      ["door", "cửa ra vào", "Close the door.", "Hãy đóng cửa lại.", "🚪"],
      ["window", "cửa sổ", "Look out the window.", "Hãy nhìn ra cửa sổ.", "🪟"],
      ["garden", "khu vườn", "I play in the garden.", "Con chơi trong vườn.", "🌷"]
    ]},
    { id: "actions", name: "Hành động ở lớp", icon: "🧑‍🏫", words: [
      ["sit down", "ngồi xuống", "Sit down, please.", "Mời các con ngồi xuống.", "🪑"],
      ["stand up", "đứng lên", "Stand up, please.", "Mời các con đứng lên.", "🧍"],
      ["open", "mở", "Open your book.", "Hãy mở sách ra.", "📖"],
      ["close", "đóng", "Close your book.", "Hãy đóng sách lại.", "📕"],
      ["run", "chạy", "I can run fast.", "Con có thể chạy nhanh.", "🏃"],
      ["jump", "nhảy", "I can jump high.", "Con có thể nhảy cao.", "🤸"],
      ["walk", "đi bộ", "We walk to school.", "Chúng con đi bộ đến trường.", "🚶"],
      ["clap", "vỗ tay", "Clap your hands.", "Hãy vỗ tay nào.", "👏"],
      ["point", "chỉ", "Point to the cat.", "Hãy chỉ vào con mèo.", "👉"],
      ["listen", "lắng nghe", "Listen to the teacher.", "Hãy lắng nghe cô giáo.", "👂"]
    ]},
    { id: "weather", name: "Thời tiết", icon: "⛅", words: [
      ["sun", "mặt trời", "The sun is bright.", "Mặt trời rất sáng.", "☀️"],
      ["rain", "cơn mưa", "I see the rain.", "Con thấy cơn mưa.", "🌧️"],
      ["wind", "gió", "The wind is strong.", "Gió rất mạnh.", "💨"],
      ["cloud", "đám mây", "I see a white cloud.", "Con thấy một đám mây trắng.", "☁️"],
      ["rainbow", "cầu vồng", "Look at the rainbow!", "Nhìn cầu vồng kìa!", "🌈"],
      ["sunny", "có nắng", "It is sunny today.", "Hôm nay trời nắng.", "🌞"],
      ["rainy", "có mưa", "It is rainy today.", "Hôm nay trời mưa.", "☔"],
      ["hot", "nóng", "It is hot today.", "Hôm nay trời nóng.", "🥵"],
      ["cold", "lạnh", "It is cold today.", "Hôm nay trời lạnh.", "🥶"],
      ["snow", "tuyết", "I see white snow.", "Con thấy tuyết trắng.", "❄️"]
    ]},
    { id: "shapes", name: "Hình khối và kích thước", icon: "🔷", words: [
      ["circle", "hình tròn", "The ball is a circle.", "Quả bóng là hình tròn.", "⭕"],
      ["square", "hình vuông", "The box is a square.", "Cái hộp là hình vuông.", "🟦"],
      ["triangle", "hình tam giác", "I draw a triangle.", "Con vẽ một hình tam giác.", "🔺"],
      ["rectangle", "hình chữ nhật", "The door is a rectangle.", "Cửa ra vào là hình chữ nhật.", "▬"],
      ["star", "ngôi sao", "I see a star.", "Con thấy một ngôi sao.", "⭐"],
      ["heart", "trái tim", "I draw a red heart.", "Con vẽ một trái tim đỏ.", "❤️"],
      ["oval", "hình bầu dục", "The egg is an oval.", "Quả trứng là hình bầu dục.", "🥚"],
      ["big", "to, lớn", "The elephant is big.", "Con voi to lớn.", "🐘"],
      ["small", "nhỏ", "The mouse is small.", "Con chuột nhỏ xíu.", "🐭"]
    ]}
  ],
  dialogues: [
    { title: "Chào hỏi", icon: "👋", lines: [
      ["A", "Hello! What's your name?", "Xin chào! Bạn tên là gì?"],
      ["B", "My name is Na.", "Tên mình là Na."],
      ["A", "How old are you?", "Bạn mấy tuổi?"],
      ["B", "I'm six.", "Mình sáu tuổi."],
      ["A", "Nice to meet you!", "Rất vui được gặp bạn!"],
      ["B", "Nice to meet you, too!", "Mình cũng rất vui được gặp bạn!"]
    ]},
    { title: "Con vật yêu thích", icon: "🐶", lines: [
      ["A", "Do you like dogs?", "Bạn có thích chó không?"],
      ["B", "Yes, I do.", "Có, mình thích."],
      ["A", "What color is your dog?", "Chó của bạn màu gì?"],
      ["B", "It's brown.", "Nó màu nâu."],
      ["A", "It's so cute!", "Dễ thương quá!"],
      ["B", "Thank you!", "Cảm ơn bạn!"]
    ]},
    { title: "Đồ chơi của bạn", icon: "🧸", lines: [
      ["A", "Hi! What's this?", "Chào bạn! Đây là cái gì?"],
      ["B", "It's my robot.", "Đây là người máy của mình."],
      ["A", "Wow! It's cool!", "Ôi! Ngầu quá!"],
      ["B", "Do you have a toy?", "Bạn có đồ chơi không?"],
      ["A", "Yes, I have a doll.", "Có, mình có một con búp bê."],
      ["B", "Let's play together!", "Cùng chơi nhé!"],
      ["A", "Great idea!", "Ý hay quá!"]
    ]},
    { title: "Màu sắc trong lớp", icon: "🖍️", lines: [
      ["A", "Look! I have a crayon.", "Nhìn này! Mình có một bút sáp màu."],
      ["B", "What color is it?", "Nó màu gì?"],
      ["A", "It's red.", "Nó màu đỏ."],
      ["B", "I like red. What's your bag?", "Mình thích màu đỏ. Cặp của bạn màu gì?"],
      ["A", "My bag is blue.", "Cặp của mình màu xanh dương."],
      ["B", "Is your pencil blue, too?", "Bút chì của bạn cũng màu xanh dương à?"],
      ["A", "No, it's yellow.", "Không, nó màu vàng."]
    ]},
    { title: "Bữa trưa ngon miệng", icon: "🍚", lines: [
      ["A", "I'm hungry. Let's eat!", "Mình đói rồi. Ăn thôi!"],
      ["B", "What do you want?", "Bạn muốn ăn gì?"],
      ["A", "I want rice and an egg.", "Mình muốn cơm và một quả trứng."],
      ["B", "Do you want some juice?", "Bạn có muốn uống nước ép không?"],
      ["A", "Yes, please.", "Có, cho mình với."],
      ["B", "Here you are.", "Của bạn đây."],
      ["A", "Thank you! Yummy!", "Cảm ơn bạn! Ngon quá!"]
    ]},
    { title: "Gia đình của mình", icon: "👪", lines: [
      ["A", "Who is this?", "Đây là ai?"],
      ["B", "This is my mom.", "Đây là mẹ mình."],
      ["A", "And who is he?", "Còn đây là ai?"],
      ["B", "He is my dad.", "Đây là bố mình."],
      ["A", "Do you have a sister?", "Bạn có em gái không?"],
      ["B", "Yes, I do. She is six.", "Có. Em ấy sáu tuổi."],
      ["A", "You have a nice family!", "Gia đình bạn thật đẹp!"],
      ["B", "Thank you!", "Cảm ơn bạn!"]
    ]}
  ]
});
