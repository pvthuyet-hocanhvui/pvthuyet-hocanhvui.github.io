// Từ: [tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji]
// Hội thoại: [người nói "A"|"B", tiếng Anh, tiếng Việt]
window.DATA = window.DATA || { levels: [] };
DATA.levels.push({
  id: "kid5", name: "Bé lớp 5", icon: "🏆", kids: true, desc: "Chương trình tiếng Anh lớp 5",
  topics: [
    { id: "g5-address", name: "Địa chỉ & nơi ở", icon: "🏠", words: [
      ["address", "địa chỉ", "What is your address, Nam?", "Địa chỉ của bạn là gì, Nam?", "📮"],
      ["street", "phố, đường phố", "I live on a quiet street.", "Mình sống ở một con phố yên tĩnh.", "🛣️"],
      ["road", "con đường", "The road is wide and busy.", "Con đường rộng và đông đúc.", "🛤️"],
      ["village", "ngôi làng", "My grandparents live in a small village.", "Ông bà mình sống ở một ngôi làng nhỏ.", "🏡"],
      ["town", "thị trấn", "This town is small but beautiful.", "Thị trấn này nhỏ nhưng đẹp.", "🏘️"],
      ["flat", "căn hộ", "We live in a flat on the tenth floor.", "Nhà mình ở căn hộ trên tầng mười.", "🏢"],
      ["city", "thành phố", "Hanoi is a big city.", "Hà Nội là một thành phố lớn.", "🌆"],
      ["quiet", "yên tĩnh", "My village is quiet at night.", "Làng mình yên tĩnh vào ban đêm.", "🤫"],
      ["crowded", "đông đúc", "The market is very crowded today.", "Hôm nay chợ rất đông đúc.", "👥"],
      ["neighbour", "hàng xóm", "My neighbour is kind and friendly.", "Người hàng xóm của mình tốt bụng và thân thiện.", "🧑‍🤝‍🧑"]
    ]},
    { id: "g5-routine", name: "Thói quen hằng ngày", icon: "⏰", words: [
      ["always", "luôn luôn", "I always wash my hands before meals.", "Mình luôn rửa tay trước bữa ăn.", "💯"],
      ["usually", "thường xuyên", "She usually walks to school.", "Cô ấy thường đi bộ đến trường.", "🔁"],
      ["often", "hay, thường", "We often play football after school.", "Chúng mình hay chơi bóng đá sau giờ học.", "⚽"],
      ["sometimes", "thỉnh thoảng", "Sometimes I help my mum cook dinner.", "Thỉnh thoảng mình giúp mẹ nấu bữa tối.", "🍳"],
      ["never", "không bao giờ", "I never go to bed late.", "Mình không bao giờ đi ngủ muộn.", "🚫"],
      ["get up", "thức dậy", "I get up at six o'clock.", "Mình thức dậy lúc sáu giờ.", "🌅"],
      ["brush teeth", "đánh răng", "We should brush teeth twice a day.", "Chúng ta nên đánh răng hai lần một ngày.", "🪥"],
      ["have breakfast", "ăn sáng", "I have breakfast with my family.", "Mình ăn sáng cùng gia đình.", "🥣"],
      ["do homework", "làm bài tập về nhà", "I do homework after dinner.", "Mình làm bài tập về nhà sau bữa tối.", "📝"],
      ["go to bed", "đi ngủ", "I go to bed at nine o'clock.", "Mình đi ngủ lúc chín giờ.", "🛏️"]
    ]},
    { id: "g5-holiday", name: "Kỳ nghỉ & chuyến đi", icon: "🏖️", words: [
      ["holiday", "kỳ nghỉ", "Where did you go on holiday?", "Bạn đã đi đâu vào kỳ nghỉ?", "🧳"],
      ["trip", "chuyến đi", "We had a great trip last summer.", "Chúng mình có một chuyến đi tuyệt vời hè năm ngoái.", "🚌"],
      ["visited", "đã thăm", "We visited my aunt in Da Nang.", "Chúng mình đã thăm dì ở Đà Nẵng.", "🗺️"],
      ["seaside", "bờ biển", "My family went to the seaside.", "Gia đình mình đã đi biển.", "🌊"],
      ["beach", "bãi biển", "We played on the beach all day.", "Chúng mình chơi trên bãi biển cả ngày.", "🏖️"],
      ["cave", "hang động", "We saw many bats in the cave.", "Chúng mình thấy nhiều con dơi trong hang động.", "🦇"],
      ["citadel", "thành cổ", "The old citadel is very big.", "Thành cổ rất rộng lớn.", "🏯"],
      ["island", "hòn đảo", "We took a boat to the island.", "Chúng mình đi thuyền ra hòn đảo.", "🏝️"],
      ["souvenir", "quà lưu niệm", "I bought a souvenir for my friend.", "Mình đã mua một món quà lưu niệm cho bạn.", "🎁"],
      ["took photos", "đã chụp ảnh", "We took photos of the beautiful bay.", "Chúng mình đã chụp ảnh vịnh xinh đẹp.", "📸"]
    ]},
    { id: "g5-party", name: "Tiệc & hoạt động đã qua", icon: "🎉", words: [
      ["party", "bữa tiệc", "Did you enjoy the party?", "Bạn có thích bữa tiệc không?", "🎉"],
      ["sang", "đã hát", "We sang Happy Birthday to Lan.", "Chúng mình đã hát chúc mừng sinh nhật Lan.", "🎤"],
      ["danced", "đã nhảy", "The children danced to the music.", "Các bạn nhỏ đã nhảy theo nhạc.", "💃"],
      ["cooked", "đã nấu ăn", "My dad cooked a big dinner.", "Bố mình đã nấu một bữa tối thịnh soạn.", "🍲"],
      ["watched", "đã xem", "We watched a funny film at the party.", "Chúng mình đã xem một bộ phim vui ở bữa tiệc.", "📺"],
      ["balloon", "bóng bay", "I got a red balloon.", "Mình nhận được một quả bóng bay màu đỏ.", "🎈"],
      ["present", "món quà", "She gave me a nice present.", "Cô ấy tặng mình một món quà đẹp.", "🎁"],
      ["candle", "cây nến", "Mai blew out the candle.", "Mai đã thổi tắt cây nến.", "🕯️"],
      ["had fun", "đã vui vẻ", "We had fun at the party.", "Chúng mình đã rất vui ở bữa tiệc.", "😄"],
      ["decorated", "đã trang trí", "We decorated the room with flowers.", "Chúng mình đã trang trí căn phòng bằng hoa.", "🎀"]
    ]},
    { id: "g5-weekend-plan", name: "Kế hoạch cuối tuần", icon: "📅", words: [
      ["weekend", "cuối tuần", "Where will you be this weekend?", "Cuối tuần này bạn sẽ ở đâu?", "🗓️"],
      ["will", "sẽ", "I will play badminton with Tom.", "Mình sẽ chơi cầu lông với Tom.", "🔮"],
      ["be at home", "ở nhà", "I will be at home on Sunday.", "Mình sẽ ở nhà vào Chủ nhật.", "🏠"],
      ["go to the cinema", "đi xem phim", "We will go to the cinema tonight.", "Tối nay chúng mình sẽ đi xem phim.", "🎬"],
      ["visit grandparents", "thăm ông bà", "We will visit grandparents on Saturday.", "Chúng mình sẽ thăm ông bà vào thứ Bảy.", "👵"],
      ["go camping", "đi cắm trại", "My class will go camping in the mountains.", "Lớp mình sẽ đi cắm trại trên núi.", "⛺"],
      ["have a picnic", "đi dã ngoại", "Let's have a picnic in the park.", "Chúng mình cùng đi dã ngoại ở công viên nhé.", "🧺"],
      ["go fishing", "đi câu cá", "My uncle will go fishing tomorrow.", "Ngày mai chú mình sẽ đi câu cá.", "🎣"],
      ["next week", "tuần tới", "We will have a test next week.", "Tuần tới chúng mình sẽ có bài kiểm tra.", "➡️"],
      ["tomorrow", "ngày mai", "I will clean my room tomorrow.", "Ngày mai mình sẽ dọn phòng.", "🌤️"]
    ]},
    { id: "g5-timetable", name: "Thời khóa biểu & môn học", icon: "📚", words: [
      ["timetable", "thời khóa biểu", "Look at our timetable on the wall.", "Hãy nhìn thời khóa biểu của chúng mình trên tường.", "🗒️"],
      ["lesson", "bài học, tiết học", "The English lesson is fun.", "Tiết tiếng Anh rất vui.", "👩‍🏫"],
      ["subject", "môn học", "What subject do you have today?", "Hôm nay bạn có môn học nào?", "📖"],
      ["today", "hôm nay", "We have Science and Maths today.", "Hôm nay chúng mình có môn Khoa học và Toán.", "📆"],
      ["Maths", "môn Toán", "We have Maths on Monday.", "Chúng mình có môn Toán vào thứ Hai.", "➗"],
      ["Science", "môn Khoa học", "I like Science because it is interesting.", "Mình thích môn Khoa học vì nó thú vị.", "🔬"],
      ["IT", "môn Tin học", "We have IT in the computer room.", "Chúng mình học Tin học ở phòng máy tính.", "💻"],
      ["Music", "môn Âm nhạc", "We sing songs in Music.", "Chúng mình hát các bài hát trong giờ Âm nhạc.", "🎵"],
      ["PE", "môn Thể dục", "We play volleyball in PE.", "Chúng mình chơi bóng chuyền trong giờ Thể dục.", "🏃"],
      ["Vietnamese", "môn Tiếng Việt", "Vietnamese is my favourite lesson.", "Tiếng Việt là tiết học mình yêu thích nhất.", "🇻🇳"]
    ]},
    { id: "g5-learn-english", name: "Học tiếng Anh", icon: "🔤", words: [
      ["learn English", "học tiếng Anh", "I learn English every day.", "Mình học tiếng Anh mỗi ngày.", "🇬🇧"],
      ["listen to", "lắng nghe", "We listen to the teacher in class.", "Chúng mình lắng nghe cô giáo trong lớp.", "👂"],
      ["speak", "nói", "I can speak English with my friends.", "Mình có thể nói tiếng Anh với bạn bè.", "🗣️"],
      ["write", "viết", "Please write your name here.", "Hãy viết tên của bạn ở đây.", "✍️"],
      ["vocabulary", "từ vựng", "I learn new vocabulary every week.", "Mình học từ vựng mới mỗi tuần.", "📒"],
      ["word", "từ", "What does this word mean?", "Từ này có nghĩa là gì?", "🔠"],
      ["pronunciation", "cách phát âm", "Her pronunciation is very good.", "Cách phát âm của bạn ấy rất tốt.", "🔊"],
      ["practise", "luyện tập", "I practise English with my sister.", "Mình luyện tập tiếng Anh với chị gái.", "🏋️"],
      ["dictionary", "từ điển", "I look up new words in a dictionary.", "Mình tra từ mới trong từ điển.", "📕"],
      ["grammar", "ngữ pháp", "Grammar is not difficult if you practise.", "Ngữ pháp không khó nếu bạn luyện tập.", "📐"]
    ]},
    { id: "g5-books", name: "Sách & việc đọc", icon: "📖", words: [
      ["story", "câu chuyện", "My mum tells me a story at night.", "Mẹ kể cho mình một câu chuyện vào buổi tối.", "📜"],
      ["comic book", "truyện tranh", "I like reading a comic book.", "Mình thích đọc truyện tranh.", "🦸"],
      ["novel", "tiểu thuyết", "This novel is very long.", "Cuốn tiểu thuyết này rất dài.", "📚"],
      ["author", "tác giả", "Who is the author of this book?", "Ai là tác giả của cuốn sách này?", "🖋️"],
      ["character", "nhân vật", "My favourite character is a brave boy.", "Nhân vật yêu thích của mình là một cậu bé dũng cảm.", "🦹"],
      ["fairy tale", "truyện cổ tích", "I love reading a fairy tale.", "Mình thích đọc truyện cổ tích.", "🧚"],
      ["poem", "bài thơ", "We learnt a poem about spring.", "Chúng mình đã học một bài thơ về mùa xuân.", "🪶"],
      ["page", "trang sách", "Open your book at page ten.", "Hãy mở sách ở trang mười.", "📄"],
      ["bookshop", "hiệu sách", "We bought books at the bookshop.", "Chúng mình đã mua sách ở hiệu sách.", "🏪"]
    ]},
    { id: "g5-last-weekend", name: "Cuối tuần vừa qua", icon: "🧹", words: [
      ["last weekend", "cuối tuần trước", "What did you do last weekend?", "Cuối tuần trước bạn đã làm gì?", "⏪"],
      ["yesterday", "hôm qua", "I helped my dad yesterday.", "Hôm qua mình đã giúp bố.", "🌙"],
      ["washed", "đã rửa, đã giặt", "I washed the dishes after lunch.", "Mình đã rửa bát sau bữa trưa.", "🧼"],
      ["tidied", "đã dọn dẹp", "I tidied my bedroom this morning.", "Sáng nay mình đã dọn dẹp phòng ngủ.", "🧺"],
      ["played", "đã chơi", "We played chess at home.", "Chúng mình đã chơi cờ ở nhà.", "♟️"],
      ["stayed", "đã ở lại", "I stayed at home with my brother.", "Mình đã ở nhà với em trai.", "🛋️"],
      ["helped", "đã giúp đỡ", "Tom helped his mother in the kitchen.", "Tom đã giúp mẹ trong nhà bếp.", "🤝"],
      ["watered", "đã tưới nước", "I watered the flowers in the garden.", "Mình đã tưới hoa trong vườn.", "🌻"],
      ["cleaned", "đã lau chùi", "We cleaned the windows together.", "Chúng mình đã cùng nhau lau cửa sổ.", "🪟"],
      ["painted", "đã vẽ, đã sơn", "I painted a picture of my family.", "Mình đã vẽ một bức tranh về gia đình.", "🖼️"]
    ]},
    { id: "g5-sports-day", name: "Ngày hội thể thao", icon: "🏅", words: [
      ["Sports Day", "ngày hội thể thao", "Our school has Sports Day in May.", "Trường mình có ngày hội thể thao vào tháng Năm.", "🏟️"],
      ["race", "cuộc đua", "Who won the race last Friday?", "Ai đã thắng cuộc đua thứ Sáu tuần trước?", "🏁"],
      ["competition", "cuộc thi", "There is a swimming competition on Friday.", "Có một cuộc thi bơi vào thứ Sáu.", "🏆"],
      ["relay", "chạy tiếp sức", "Our class won the relay.", "Lớp mình đã thắng cuộc chạy tiếp sức.", "🏃‍♂️"],
      ["winner", "người chiến thắng", "Linh is the winner of the game.", "Linh là người chiến thắng của trò chơi.", "🥇"],
      ["team", "đội", "Our team played very well.", "Đội của chúng mình chơi rất tốt.", "👫"],
      ["medal", "huy chương", "He got a gold medal.", "Cậu ấy nhận được một huy chương vàng.", "🏅"],
      ["cheer", "cổ vũ", "We cheer for our team loudly.", "Chúng mình cổ vũ đội của mình thật to.", "📣"],
      ["prize", "giải thưởng", "She won the first prize.", "Cô bé đã giành giải nhất.", "🎖️"]
    ]},
    { id: "g5-health", name: "Sức khỏe & lời khuyên", icon: "🤒", words: [
      ["toothache", "đau răng", "I have a toothache and I feel tired.", "Mình bị đau răng và thấy mệt.", "🦷"],
      ["headache", "đau đầu", "She has a headache today.", "Hôm nay cô ấy bị đau đầu.", "🤕"],
      ["earache", "đau tai", "He has an earache and cannot sleep.", "Cậu ấy bị đau tai và không ngủ được.", "👂"],
      ["sore throat", "đau họng", "I have a sore throat and a cough.", "Mình bị đau họng và ho.", "😷"],
      ["fever", "sốt", "My brother has a fever.", "Em trai mình bị sốt.", "🌡️"],
      ["stomachache", "đau bụng", "I ate too much and got a stomachache.", "Mình ăn quá nhiều nên bị đau bụng.", "🤢"],
      ["cough", "ho", "Drink warm water if you cough.", "Hãy uống nước ấm nếu bạn bị ho, nhé.", "🤧"],
      ["see a dentist", "đi khám nha sĩ", "You should see a dentist.", "Bạn nên đi khám nha sĩ.", "🧑‍⚕️"],
      ["take a rest", "nghỉ ngơi", "You should take a rest.", "Bạn nên nghỉ ngơi.", "😴"],
      ["medicine", "thuốc", "Take your medicine after meals.", "Hãy uống thuốc sau bữa ăn.", "💊"]
    ]},
    { id: "g5-safety", name: "An toàn giao thông", icon: "🚦", words: [
      ["careful", "cẩn thận", "Be careful on the road.", "Hãy cẩn thận trên đường.", "⚠️"],
      ["traffic lights", "đèn giao thông", "Stop at red traffic lights.", "Hãy dừng lại ở đèn giao thông màu đỏ.", "🚦"],
      ["zebra crossing", "vạch kẻ qua đường", "Use the zebra crossing here.", "Hãy đi qua vạch kẻ đường ở đây.", "🦓"],
      ["helmet", "mũ bảo hiểm", "Always wear a helmet on a bike.", "Luôn đội mũ bảo hiểm khi đi xe.", "⛑️"],
      ["don't ride too fast", "đừng đi xe quá nhanh", "Remember, don't ride too fast near school.", "Hãy nhớ, đừng đi xe quá nhanh gần trường.", "🛵"],
      ["seat belt", "dây an toàn", "Fasten your seat belt in the car.", "Hãy thắt dây an toàn khi ngồi trên xe.", "🚗"],
      ["dangerous", "nguy hiểm", "It is dangerous to play in the street.", "Chơi dưới lòng đường rất nguy hiểm.", "☠️"],
      ["rule", "quy tắc", "We must follow the safety rule.", "Chúng ta phải tuân theo quy tắc an toàn.", "📏"],
      ["pavement", "vỉa hè", "Walk on the pavement, not on the road.", "Hãy đi trên vỉa hè, không đi dưới lòng đường.", "🚶"],
      ["cross the road", "băng qua đường", "Look left and right before you cross the road.", "Hãy nhìn trái và phải trước khi băng qua đường.", "↔️"]
    ]},
    { id: "g5-free-time", name: "Hoạt động lúc rảnh", icon: "🎮", words: [
      ["free time", "thời gian rảnh", "What do you do in your free time?", "Bạn làm gì vào thời gian rảnh?", "🕒"],
      ["surf the Internet", "lướt mạng", "I surf the Internet to find information.", "Mình lướt mạng để tìm thông tin.", "🌐"],
      ["chat", "trò chuyện", "I chat with my friends online.", "Mình trò chuyện với bạn bè trực tuyến.", "💬"],
      ["play computer games", "chơi trò chơi điện tử", "I sometimes play computer games with my cousin.", "Thỉnh thoảng mình chơi trò chơi điện tử với anh họ.", "🕹️"],
      ["go shopping", "đi mua sắm", "My mum and I go shopping on Sundays.", "Mẹ và mình đi mua sắm vào các Chủ nhật.", "🛍️"],
      ["listen to music", "nghe nhạc", "I like to listen to music.", "Mình thích nghe nhạc.", "🎧"],
      ["watch TV", "xem ti vi", "We watch TV after dinner.", "Chúng mình xem ti vi sau bữa tối.", "📺"],
      ["ride a bike", "đạp xe", "I ride a bike in the park.", "Mình đạp xe trong công viên.", "🚲"],
      ["hobby", "sở thích", "Reading is my favourite hobby.", "Đọc sách là sở thích yêu thích nhất của mình.", "🎨"],
      ["go for a walk", "đi dạo", "Grandpa likes to go for a walk every morning.", "Ông thích đi dạo mỗi buổi sáng.", "🚶‍♂️"]
    ]},
    { id: "g5-story", name: "Sự kiện trong câu chuyện", icon: "🐺", words: [
      ["once upon a time", "ngày xửa ngày xưa", "Once upon a time, there was a king.", "Ngày xửa ngày xưa, có một vị vua.", "📜"],
      ["happened", "đã xảy ra", "What happened in the story?", "Điều gì đã xảy ra trong câu chuyện?", "❓"],
      ["wolf", "con sói", "The wolf was very hungry.", "Con sói rất đói.", "🐺"],
      ["king", "nhà vua", "The king lived in a big castle.", "Nhà vua sống trong một lâu đài lớn.", "🤴"],
      ["farmer", "người nông dân", "The farmer worked in the field.", "Người nông dân làm việc ngoài đồng.", "🧑‍🌾"],
      ["princess", "công chúa", "The princess was kind and beautiful.", "Nàng công chúa tốt bụng và xinh đẹp.", "👸"],
      ["fox", "con cáo", "The fox was very clever.", "Con cáo rất thông minh.", "🦊"],
      ["castle", "lâu đài", "The castle was on a high hill.", "Lâu đài nằm trên một ngọn đồi cao.", "🏰"],
      ["lived", "đã sống", "A poor farmer lived in a small house.", "Một người nông dân nghèo sống trong một ngôi nhà nhỏ.", "🏚️"],
      ["in the end", "cuối cùng", "In the end, everyone was happy.", "Cuối cùng, mọi người đều hạnh phúc.", "🏁"]
    ]},
    { id: "g5-jobs", name: "Nghề nghiệp tương lai", icon: "👩‍🚀", words: [
      ["future", "tương lai", "What would you like to be in the future?", "Trong tương lai bạn muốn làm nghề gì?", "🔭"],
      ["pilot", "phi công", "I want to be a pilot.", "Mình muốn trở thành phi công.", "👨‍✈️"],
      ["architect", "kiến trúc sư", "An architect designs houses and tall buildings.", "Kiến trúc sư thiết kế nhà và các tòa nhà cao.", "📐"],
      ["engineer", "kỹ sư", "My uncle is an engineer.", "Chú mình là một kỹ sư.", "👷"],
      ["writer", "nhà văn", "She would like to be a writer.", "Cô ấy muốn trở thành nhà văn.", "📝"],
      ["artist", "họa sĩ", "The artist paints beautiful pictures.", "Họa sĩ vẽ những bức tranh đẹp.", "👩‍🎨"],
      ["scientist", "nhà khoa học", "A scientist works in a laboratory.", "Nhà khoa học làm việc trong phòng thí nghiệm.", "🧑‍🔬"],
      ["firefighter", "lính cứu hỏa", "A firefighter is very brave.", "Lính cứu hỏa rất dũng cảm.", "🧑‍🚒"],
      ["vet", "bác sĩ thú y", "I love animals, so I want to be a vet.", "Mình yêu động vật nên mình muốn làm bác sĩ thú y.", "🐾"],
      ["journalist", "nhà báo", "A journalist writes news for newspapers.", "Nhà báo viết tin tức cho các tờ báo.", "📰"]
    ]},
    { id: "g5-directions", name: "Chỉ đường & địa điểm", icon: "🧭", words: [
      ["post office", "bưu điện", "Where is the post office?", "Bưu điện ở đâu vậy?", "📮"],
      ["bakery", "tiệm bánh mì", "The bakery sells fresh bread.", "Tiệm bánh bán bánh mì tươi.", "🥖"],
      ["supermarket", "siêu thị", "My mum shops at the supermarket.", "Mẹ mình mua sắm ở siêu thị.", "🛒"],
      ["turn left", "rẽ trái", "Turn left at the corner.", "Hãy rẽ trái ở góc phố.", "⬅️"],
      ["turn right", "rẽ phải", "Turn right and you will see the bank.", "Hãy rẽ phải và bạn sẽ thấy ngân hàng.", "➡️"],
      ["go straight", "đi thẳng", "Go straight for two blocks.", "Hãy đi thẳng qua hai dãy nhà.", "⬆️"],
      ["opposite", "đối diện", "The bookshop is opposite the school.", "Hiệu sách ở đối diện trường học.", "↔️"],
      ["next to", "bên cạnh", "The bakery is next to the bank.", "Tiệm bánh ở bên cạnh ngân hàng.", "🤝"],
      ["between", "ở giữa", "The park is between the library and the museum.", "Công viên nằm giữa thư viện và bảo tàng.", "🔀"],
      ["bus stop", "trạm xe buýt", "Wait for the bus at the bus stop.", "Hãy đợi xe buýt ở trạm xe buýt.", "🚏"]
    ]},
    { id: "g5-food", name: "Đồ ăn & thức uống", icon: "🍜", words: [
      ["would you like", "bạn có muốn", "What would you like for lunch?", "Bạn muốn ăn gì cho bữa trưa?", "🙋"],
      ["noodles", "mì, phở", "I would like some noodles.", "Mình muốn ăn một ít mì.", "🍜"],
      ["fish", "cá", "My grandma cooks fish with tomatoes.", "Bà mình nấu cá với cà chua.", "🐟"],
      ["vegetables", "rau củ", "Eat more vegetables to stay healthy.", "Hãy ăn nhiều rau củ để khỏe mạnh.", "🥦"],
      ["rice", "cơm, gạo", "We eat rice every day.", "Chúng mình ăn cơm mỗi ngày.", "🍚"],
      ["soup", "món súp, canh", "This soup is hot and tasty.", "Món súp này nóng và ngon.", "🥣"],
      ["beef", "thịt bò", "I like beef with noodles.", "Mình thích thịt bò ăn với mì.", "🥩"],
      ["fruit", "trái cây", "I eat fruit after every meal.", "Mình ăn trái cây sau mỗi bữa ăn.", "🍇"],
      ["hungry", "đói", "I am very hungry now.", "Bây giờ mình đang rất đói.", "😋"],
      ["thirsty", "khát nước", "I am thirsty. I need some water.", "Mình khát nước. Mình cần một ít nước.", "🥤"]
    ]},
    { id: "g5-weather", name: "Thời tiết & dự báo", icon: "⛅", words: [
      ["forecast", "dự báo", "Let's watch the weather forecast.", "Chúng mình cùng xem dự báo thời tiết nhé.", "📡"],
      ["will be", "sẽ là", "It will be sunny in Da Nang.", "Trời sẽ nắng ở Đà Nẵng.", "🔮"],
      ["sunny", "có nắng", "It is sunny and warm today.", "Hôm nay trời nắng và ấm.", "☀️"],
      ["windy", "có gió", "It is windy at the seaside.", "Ở bờ biển trời có gió.", "💨"],
      ["stormy", "có bão", "It will be stormy tonight.", "Tối nay trời sẽ có bão.", "⛈️"],
      ["cloudy", "nhiều mây", "It is cloudy in the morning.", "Buổi sáng trời nhiều mây.", "☁️"],
      ["rainy", "có mưa", "It is rainy in Hue today.", "Hôm nay ở Huế trời mưa.", "🌧️"],
      ["foggy", "có sương mù", "It is foggy in Sa Pa in winter.", "Ở Sa Pa mùa đông có sương mù.", "🌫️"],
      ["cold", "lạnh", "It is cold in the mountains.", "Ở trên núi trời lạnh.", "🥶"],
      ["hot", "nóng", "It is very hot in summer.", "Mùa hè trời rất nóng.", "🥵"]
    ]},
    { id: "g5-places", name: "Địa danh muốn đến thăm", icon: "🗺️", words: [
      ["Ha Long Bay", "vịnh Hạ Long", "I would like to visit Ha Long Bay.", "Mình muốn đến thăm vịnh Hạ Long.", "🚢"],
      ["Hue", "Huế", "Hue is famous for its old citadel.", "Huế nổi tiếng với kinh thành cổ.", "🏯"],
      ["Sa Pa", "Sa Pa", "It is cold in Sa Pa in winter.", "Ở Sa Pa mùa đông trời lạnh.", "⛰️"],
      ["Ho Chi Minh City", "Thành phố Hồ Chí Minh", "Ho Chi Minh City is a very busy place.", "Thành phố Hồ Chí Minh là nơi rất nhộn nhịp.", "🌇"],
      ["Hanoi", "Hà Nội", "Hanoi is the capital of Viet Nam.", "Hà Nội là thủ đô của Việt Nam.", "🏛️"],
      ["Da Nang", "Đà Nẵng", "Da Nang has beautiful beaches.", "Đà Nẵng có những bãi biển xinh đẹp.", "🌉"],
      ["Nha Trang", "Nha Trang", "We swam in the sea in Nha Trang.", "Chúng mình đã bơi biển ở Nha Trang.", "🐠"],
      ["Hoi An", "Hội An", "Hoi An is famous for its lanterns.", "Hội An nổi tiếng với những chiếc đèn lồng.", "🏮"],
      ["Phu Quoc", "Phú Quốc", "Phu Quoc is a lovely island.", "Phú Quốc là một hòn đảo đáng yêu.", "🌴"],
      ["Can Tho", "Cần Thơ", "Can Tho has a famous floating market.", "Cần Thơ có một khu chợ nổi nổi tiếng.", "🛶"]
    ]},
    { id: "g5-school-life", name: "Môn học yêu thích & trường học", icon: "🏫", words: [
      ["favourite", "yêu thích", "What is your favourite subject?", "Môn học yêu thích của bạn là gì?", "⭐"],
      ["Art", "môn Mỹ thuật", "I like Art because I can draw.", "Mình thích môn Mỹ thuật vì mình có thể vẽ.", "🎨"],
      ["History", "môn Lịch sử", "In History, we learn about Vietnamese heroes.", "Trong môn Lịch sử, chúng mình học về các anh hùng Việt Nam.", "🏺"],
      ["Geography", "môn Địa lý", "Geography helps us learn about countries.", "Môn Địa lý giúp chúng mình tìm hiểu về các quốc gia.", "🌍"],
      ["classmate", "bạn cùng lớp", "My classmate is good at Maths.", "Bạn cùng lớp của mình học giỏi môn Toán.", "🧑‍🎓"],
      ["teacher", "giáo viên", "Our teacher is kind and funny.", "Giáo viên của chúng mình tốt bụng và vui tính.", "👩‍🏫"],
      ["library", "thư viện", "I read books in the school library.", "Mình đọc sách ở thư viện trường.", "🏛️"],
      ["uniform", "đồng phục", "We wear a uniform on Monday.", "Chúng mình mặc đồng phục vào thứ Hai.", "👔"],
      ["exam", "kỳ thi", "I am ready for the exam.", "Mình đã sẵn sàng cho kỳ thi.", "📋"]
    ]}
  ],
  dialogues: [
    { title: "Địa chỉ của bạn là gì?", icon: "🏠", lines: [
      ["A", "What's your address?", "Địa chỉ của bạn là gì?"],
      ["B", "It's 25 Hoa Binh Street.", "Là số 25 phố Hòa Bình."],
      ["A", "Is it a big street?", "Đó có phải là một con phố lớn không?"],
      ["B", "No, it's small and quiet.", "Không, nó nhỏ và yên tĩnh."],
      ["A", "Do you live in a house?", "Bạn sống trong một ngôi nhà à?"],
      ["B", "No, I live in a flat.", "Không, mình sống trong một căn hộ."],
      ["A", "That sounds nice!", "Nghe thích quá!"],
      ["B", "Yes, I like it very much.", "Ừ, mình rất thích nó."]
    ]},
    { title: "Mấy giờ bạn thức dậy?", icon: "⏰", lines: [
      ["A", "What time do you get up?", "Bạn thức dậy lúc mấy giờ?"],
      ["B", "I get up at six o'clock.", "Mình thức dậy lúc sáu giờ."],
      ["A", "What do you do after that?", "Sau đó bạn làm gì?"],
      ["B", "I brush my teeth and have breakfast.", "Mình đánh răng và ăn sáng."],
      ["A", "How often do you do morning exercise?", "Bạn có thường xuyên tập thể dục buổi sáng không?"],
      ["B", "I do it every day.", "Mình tập mỗi ngày."],
      ["A", "That's a good habit!", "Đó là một thói quen tốt!"]
    ]},
    { title: "Kỳ nghỉ của bạn", icon: "🏖️", lines: [
      ["A", "Where did you go on holiday?", "Bạn đã đi đâu vào kỳ nghỉ?"],
      ["B", "I went to Da Nang.", "Mình đã đi Đà Nẵng."],
      ["A", "Who did you go with?", "Bạn đã đi với ai?"],
      ["B", "I went with my family.", "Mình đã đi cùng gia đình."],
      ["A", "What did you do there?", "Bạn đã làm gì ở đó?"],
      ["B", "We swam in the sea and ate seafood.", "Chúng mình đã bơi biển và ăn hải sản."],
      ["A", "Did you enjoy the trip?", "Bạn có thích chuyến đi không?"],
      ["B", "Yes, it was wonderful!", "Có, nó thật tuyệt vời!"]
    ]},
    { title: "Cuối tuần này bạn ở đâu?", icon: "📅", lines: [
      ["A", "Where will you be this weekend?", "Cuối tuần này bạn sẽ ở đâu?"],
      ["B", "I'll be at home.", "Mình sẽ ở nhà."],
      ["A", "What will you do there?", "Bạn sẽ làm gì ở đó?"],
      ["B", "I'll help my mum and read books.", "Mình sẽ giúp mẹ và đọc sách."],
      ["A", "Will you go out on Sunday?", "Chủ nhật bạn có đi chơi không?"],
      ["B", "Yes, I'll go to the cinema with Nam.", "Có, mình sẽ đi xem phim với Nam."],
      ["A", "Have a nice weekend!", "Chúc bạn cuối tuần vui vẻ!"]
    ]},
    { title: "Hôm nay học môn gì?", icon: "📚", lines: [
      ["A", "What subjects do you have today?", "Hôm nay bạn có những môn học nào?"],
      ["B", "I have Maths and English.", "Mình có Toán và tiếng Anh."],
      ["A", "Do you like English?", "Bạn có thích tiếng Anh không?"],
      ["B", "Yes, I do. It's my favourite subject.", "Có. Đó là môn học yêu thích của mình."],
      ["A", "Why do you like it?", "Tại sao bạn thích nó?"],
      ["B", "Because I want to speak to foreign friends.", "Vì mình muốn nói chuyện với bạn bè nước ngoài."],
      ["A", "That's a great reason!", "Đó là một lý do tuyệt vời!"]
    ]},
    { title: "Cậu bị làm sao vậy?", icon: "🤒", lines: [
      ["A", "What's the matter with you?", "Bạn bị làm sao vậy?"],
      ["B", "I have a toothache.", "Mình bị đau răng."],
      ["A", "You should see a dentist.", "Bạn nên đi khám nha sĩ."],
      ["B", "Yes, I will go this afternoon.", "Ừ, chiều nay mình sẽ đi."],
      ["A", "And don't eat too many sweets.", "Và đừng ăn quá nhiều kẹo nhé."],
      ["B", "OK, I won't. Thank you.", "Được, mình sẽ không ăn. Cảm ơn bạn."],
      ["A", "I hope you feel better soon.", "Mình mong bạn sớm khỏe lại."]
    ]},
    { title: "Lúc rảnh bạn làm gì?", icon: "🎮", lines: [
      ["A", "What do you do in your free time?", "Lúc rảnh bạn làm gì?"],
      ["B", "I usually surf the Internet.", "Mình thường lướt mạng."],
      ["A", "What do you do on the Internet?", "Bạn làm gì trên mạng?"],
      ["B", "I chat with my friends and watch videos.", "Mình trò chuyện với bạn bè và xem video."],
      ["A", "How often do you do that?", "Bạn làm việc đó bao lâu một lần?"],
      ["B", "Three times a week.", "Ba lần một tuần."],
      ["A", "Don't spend too much time online.", "Đừng dành quá nhiều thời gian trên mạng nhé."],
      ["B", "I know. I'll be careful.", "Mình biết rồi. Mình sẽ chú ý."]
    ]},
    { title: "Tương lai bạn muốn làm gì?", icon: "👩‍🚀", lines: [
      ["A", "What would you like to be in the future?", "Trong tương lai bạn muốn làm nghề gì?"],
      ["B", "I'd like to be a pilot.", "Mình muốn trở thành phi công."],
      ["A", "Why would you like to be a pilot?", "Tại sao bạn muốn làm phi công?"],
      ["B", "Because I want to fly around the world.", "Vì mình muốn bay quanh thế giới."],
      ["A", "That sounds exciting!", "Nghe thật thú vị!"],
      ["B", "What about you?", "Còn bạn thì sao?"],
      ["A", "I'd like to be an engineer.", "Mình muốn làm kỹ sư."]
    ]},
    { title: "Bưu điện ở đâu?", icon: "🧭", lines: [
      ["A", "Excuse me. Where's the post office?", "Xin lỗi. Bưu điện ở đâu ạ?"],
      ["B", "Go straight and turn left.", "Hãy đi thẳng rồi rẽ trái."],
      ["A", "Is it far from here?", "Nó có xa đây không?"],
      ["B", "No, it's about two hundred metres.", "Không, khoảng hai trăm mét thôi."],
      ["A", "Is it next to the bakery?", "Nó có ở cạnh tiệm bánh không?"],
      ["B", "Yes, it is. You can't miss it.", "Đúng vậy. Bạn sẽ thấy ngay."],
      ["A", "Thank you very much.", "Cảm ơn bạn rất nhiều."],
      ["B", "You're welcome.", "Không có gì."]
    ]},
    { title: "Thời tiết ngày mai", icon: "⛅", lines: [
      ["A", "What will the weather be like tomorrow?", "Ngày mai thời tiết sẽ thế nào?"],
      ["B", "It will be sunny and hot.", "Trời sẽ nắng và nóng."],
      ["A", "Great! Let's go to the beach.", "Tuyệt quá! Mình cùng đi biển nhé."],
      ["B", "Good idea. What will we take?", "Ý hay đấy. Chúng ta sẽ mang gì?"],
      ["A", "We'll take hats and sun cream.", "Chúng ta sẽ mang mũ và kem chống nắng."],
      ["B", "I'll bring some fruit and water.", "Mình sẽ mang trái cây và nước."],
      ["A", "See you tomorrow morning!", "Hẹn gặp bạn sáng mai!"]
    ]},
    { title: "Nơi bạn muốn đến thăm", icon: "🗺️", lines: [
      ["A", "Which place would you like to visit?", "Bạn muốn đến thăm nơi nào?"],
      ["B", "I'd like to visit Ha Long Bay.", "Mình muốn đến thăm vịnh Hạ Long."],
      ["A", "Why would you like to go there?", "Tại sao bạn muốn đến đó?"],
      ["B", "Because it has beautiful islands and caves.", "Vì ở đó có những hòn đảo và hang động xinh đẹp."],
      ["A", "What would you like to do there?", "Bạn muốn làm gì ở đó?"],
      ["B", "I'd like to take a boat trip.", "Mình muốn đi một chuyến thuyền."],
      ["A", "I'd like to go there too!", "Mình cũng muốn đến đó!"]
    ]}
  ]
});
