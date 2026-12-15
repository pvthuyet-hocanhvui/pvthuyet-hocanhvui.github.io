// Từ: [tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji]
// Hội thoại: [người nói "A"|"B", tiếng Anh, tiếng Việt]
window.DATA = window.DATA || { levels: [] };
DATA.levels.push({
  id: "kid3", name: "Bé lớp 3", icon: "🚀", kids: true, desc: "Chương trình tiếng Anh lớp 3",
  topics: [
    { id: "greetings", name: "Chào hỏi & cảm xúc", icon: "👋", words: [
      ["hello", "xin chào", "Hello, my name is Mai.", "Xin chào, tên mình là Mai.", "👋"],
      ["goodbye", "tạm biệt", "Goodbye, see you tomorrow!", "Tạm biệt, mai gặp lại nhé!", "🙋"],
      ["good morning", "chào buổi sáng", "Good morning, my dear teacher!", "Chào buổi sáng, cô giáo yêu quý!", "🌅"],
      ["good night", "chúc ngủ ngon", "Good night, Mom and Dad.", "Chúc bố mẹ ngủ ngon.", "🌙"],
      ["thank you", "cảm ơn", "Thank you for your help.", "Cảm ơn bạn đã giúp đỡ.", "🙏"],
      ["sorry", "xin lỗi", "I'm sorry, I'm late.", "Con xin lỗi, con đến muộn.", "😔"],
      ["happy", "vui vẻ", "I am happy today.", "Hôm nay con rất vui.", "😊"],
      ["sad", "buồn", "The little boy is sad.", "Cậu bé đang buồn.", "😢"],
      ["tired", "mệt", "I am tired after the game.", "Con mệt sau trận đấu.", "😴"],
      ["hungry", "đói", "I am hungry, Mom.", "Con đói rồi mẹ ơi.", "🤤"]
    ]},
    { id: "body", name: "Cơ thể", icon: "🧍", words: [
      ["head", "cái đầu", "Touch your head and smile.", "Hãy chạm vào đầu và mỉm cười.", "🗣️"],
      ["eyes", "đôi mắt", "I have two brown eyes.", "Mình có đôi mắt nâu.", "👀"],
      ["ears", "đôi tai", "The rabbit has long ears.", "Con thỏ có đôi tai dài.", "👂"],
      ["nose", "cái mũi", "Touch your nose with your finger.", "Hãy chạm ngón tay vào mũi của bạn.", "👃"],
      ["mouth", "cái miệng", "Open your mouth, please.", "Làm ơn há miệng ra.", "👄"],
      ["hand", "bàn tay", "Raise your hand, please.", "Hãy giơ tay lên.", "✋"],
      ["arm", "cánh tay", "My arm is strong.", "Cánh tay của mình khỏe.", "💪"],
      ["leg", "cái chân", "He hurt his leg.", "Bạn ấy bị đau chân.", "🦵"],
      ["foot", "bàn chân", "My left foot is big.", "Bàn chân trái của mình to.", "🦶"],
      ["hair", "mái tóc", "She has long black hair.", "Bạn ấy có mái tóc đen dài.", "💇"]
    ]},
    { id: "school", name: "Trường học", icon: "🏫", words: [
      ["teacher", "giáo viên", "My teacher is kind.", "Cô giáo của con rất tốt bụng.", "🧑‍🏫"],
      ["pencil", "bút chì", "I have a new pencil.", "Con có một chiếc bút chì mới.", "✏️"],
      ["library", "thư viện", "We read books in the library.", "Chúng con đọc sách ở thư viện.", "📚"],
      ["classroom", "lớp học", "The classroom is clean.", "Lớp học sạch sẽ.", "🏫"],
      ["homework", "bài tập về nhà", "I do my homework after school.", "Con làm bài tập sau giờ học.", "📝"],
      ["ruler", "thước kẻ", "Can I borrow your ruler?", "Mình mượn thước của bạn được không?", "📏"],
      ["playground", "sân chơi", "We play on the playground.", "Chúng con chơi ở sân chơi.", "🛝"],
      ["subject", "môn học", "Maths is my favourite subject.", "Toán là môn học con thích nhất.", "📖"]
    ]},
    { id: "objects", name: "Đồ dùng học tập", icon: "🎒", words: [
      ["book", "quyển sách", "This is my English book.", "Đây là sách tiếng Anh của mình.", "📕"],
      ["bag", "cái cặp", "What is in your bag?", "Trong cặp của bạn có gì?", "🎒"],
      ["notebook", "quyển vở", "I write in my notebook.", "Mình viết vào quyển vở.", "📓"],
      ["eraser", "cục tẩy", "I need an eraser.", "Mình cần một cục tẩy.", "🧽"],
      ["pen", "bút mực", "Her pen is blue.", "Bút của bạn ấy màu xanh.", "🖊️"],
      ["desk", "bàn học", "My desk is near the window.", "Bàn học của mình ở gần cửa sổ.", "🪑"],
      ["chair", "cái ghế", "Sit on the chair.", "Hãy ngồi lên ghế.", "💺"],
      ["board", "cái bảng", "The teacher writes on the board.", "Cô giáo viết lên bảng.", "🧑‍🏫"],
      ["scissors", "cái kéo", "Use scissors to cut paper.", "Dùng kéo để cắt giấy.", "✂️"],
      ["crayon", "bút sáp màu", "I draw with a red crayon.", "Mình vẽ bằng bút sáp màu đỏ.", "🖍️"]
    ]},
    { id: "toys", name: "Đồ chơi", icon: "🧸", words: [
      ["doll", "búp bê", "She has a pretty doll.", "Bạn ấy có một con búp bê xinh.", "🪆"],
      ["ball", "quả bóng", "Throw the ball to me.", "Hãy ném quả bóng cho mình.", "🏀"],
      ["kite", "con diều", "We fly a kite in the park.", "Chúng mình thả diều trong công viên.", "🪁"],
      ["robot", "người máy", "My robot can dance.", "Người máy của mình biết nhảy.", "🤖"],
      ["teddy bear", "gấu bông", "I sleep with my teddy bear.", "Mình ngủ cùng gấu bông.", "🧸"],
      ["car", "xe ô tô", "This toy car is fast.", "Chiếc ô tô đồ chơi này chạy nhanh.", "🚗"],
      ["train", "tàu hỏa", "The train goes choo choo.", "Tàu hỏa kêu tu tu.", "🚂"],
      ["puzzle", "trò xếp hình", "I love this puzzle.", "Mình thích trò xếp hình này.", "🧩"],
      ["balloon", "bóng bay", "The red balloon is big.", "Quả bóng bay màu đỏ rất to.", "🎈"],
      ["board game", "trò chơi cờ bàn", "We play a board game.", "Chúng mình chơi một trò chơi cờ bàn.", "🎲"]
    ]},
    { id: "pets", name: "Thú cưng & nông trại", icon: "🐶", words: [
      ["pet", "thú cưng", "Do you have a pet?", "Bạn có thú cưng không?", "🐾"],
      ["dog", "con chó", "My dog likes to run.", "Chú chó của mình thích chạy.", "🐶"],
      ["cat", "con mèo", "The cat sleeps on the sofa.", "Con mèo ngủ trên ghế sofa.", "🐱"],
      ["parrot", "con vẹt", "The parrot can talk.", "Con vẹt biết nói.", "🦜"],
      ["goldfish", "cá vàng", "I have a small goldfish.", "Mình có một chú cá vàng nhỏ.", "🐠"],
      ["rabbit", "con thỏ", "The rabbit eats a carrot.", "Con thỏ ăn một củ cà rốt.", "🐰"],
      ["cow", "con bò", "The cow gives us milk.", "Con bò cho chúng ta sữa.", "🐮"],
      ["horse", "con ngựa", "The horse runs very fast.", "Con ngựa chạy rất nhanh.", "🐴"],
      ["pig", "con lợn", "The pig is pink and fat.", "Con lợn màu hồng và mập.", "🐷"],
      ["chicken", "con gà", "The chicken lays an egg.", "Con gà đẻ một quả trứng.", "🐔"]
    ]},
    { id: "family", name: "Gia đình & nghề nghiệp", icon: "👪", words: [
      ["mother", "mẹ", "My mother is a teacher.", "Mẹ mình là giáo viên.", "👩"],
      ["father", "bố", "My father drives a bus.", "Bố mình lái xe buýt.", "👨"],
      ["sister", "chị/em gái", "My sister is ten.", "Chị của mình mười tuổi.", "👧"],
      ["brother", "anh/em trai", "I play with my brother.", "Mình chơi với anh trai.", "👦"],
      ["grandmother", "bà", "My grandmother is kind.", "Bà của mình rất hiền.", "👵"],
      ["grandfather", "ông", "My grandfather likes tea.", "Ông của mình thích uống trà.", "👴"],
      ["doctor", "bác sĩ", "The doctor helps sick people.", "Bác sĩ giúp đỡ người bệnh.", "🧑‍⚕️"],
      ["farmer", "nông dân", "The farmer has many cows.", "Bác nông dân có nhiều bò.", "🧑‍🌾"],
      ["driver", "tài xế", "The bus driver is nice.", "Bác tài xế xe buýt rất tốt.", "🚌"],
      ["nurse", "y tá", "The nurse works at the hospital.", "Cô y tá làm việc ở bệnh viện.", "👩‍⚕️"]
    ]},
    { id: "clothes", name: "Quần áo", icon: "👕", words: [
      ["shirt", "áo sơ mi", "He wears a white shirt.", "Bạn ấy mặc áo sơ mi trắng.", "👔"],
      ["skirt", "chân váy", "I like your blue skirt.", "Mình thích chân váy xanh của bạn.", "👗"],
      ["dress", "váy liền", "She has a pretty dress.", "Bạn ấy có một chiếc váy xinh.", "👗"],
      ["shorts", "quần soóc", "I wear shorts in summer.", "Mình mặc quần soóc vào mùa hè.", "🩳"],
      ["trousers", "quần dài", "These trousers are too long.", "Chiếc quần dài này dài quá.", "👖"],
      ["jacket", "áo khoác", "Put on your jacket.", "Hãy mặc áo khoác vào.", "🧥"],
      ["hat", "cái mũ", "The hat is on my head.", "Chiếc mũ ở trên đầu mình.", "🧢"],
      ["shoes", "đôi giày", "Where are my shoes?", "Giày của mình đâu rồi?", "👟"],
      ["socks", "đôi tất", "I have warm socks.", "Mình có đôi tất ấm.", "🧦"],
      ["uniform", "đồng phục", "I wear a uniform to school.", "Mình mặc đồng phục đến trường.", "🎽"]
    ]},
    { id: "food", name: "Đồ ăn & thức uống", icon: "🍎", words: [
      ["bread", "bánh mì", "I eat bread for breakfast.", "Mình ăn bánh mì vào bữa sáng.", "🍞"],
      ["milk", "sữa", "I drink milk every morning.", "Mình uống sữa mỗi buổi sáng.", "🥛"],
      ["juice", "nước ép", "Would you like some juice?", "Bạn có muốn uống nước ép không?", "🧃"],
      ["water", "nước", "Please give me some water.", "Làm ơn cho mình ít nước.", "💧"],
      ["noodles", "mì", "My mom cooks noodles.", "Mẹ mình nấu mì.", "🍜"],
      ["rice", "cơm", "We eat rice every day.", "Chúng mình ăn cơm mỗi ngày.", "🍚"],
      ["fish", "cá", "Fish is good for you.", "Cá rất tốt cho bạn.", "🐟"],
      ["sandwich", "bánh sandwich", "I have a sandwich for lunch.", "Mình ăn bánh sandwich vào bữa trưa.", "🥪"],
      ["ice cream", "kem", "I like chocolate ice cream.", "Mình thích kem sô-cô-la.", "🍦"],
      ["banana", "quả chuối", "The monkey likes a banana.", "Chú khỉ thích một quả chuối.", "🍌"]
    ]},
    { id: "colors", name: "Màu sắc", icon: "🎨", words: [
      ["red", "màu đỏ", "The apple is red.", "Quả táo màu đỏ.", "🔴"],
      ["blue", "màu xanh dương", "The sky is blue.", "Bầu trời màu xanh dương.", "🔵"],
      ["green", "màu xanh lá", "The grass is green.", "Cỏ màu xanh lá.", "🟢"],
      ["yellow", "màu vàng", "I like the yellow flower.", "Mình thích bông hoa màu vàng.", "🟡"],
      ["purple", "màu tím", "She has a purple bag.", "Bạn ấy có một chiếc cặp màu tím.", "🟣"],
      ["orange", "màu cam", "I have an orange ball.", "Mình có một quả bóng màu cam.", "🟠"],
      ["black", "màu đen", "The cat is black.", "Con mèo màu đen.", "⚫"],
      ["white", "màu trắng", "The snow is white.", "Tuyết màu trắng.", "⚪"],
      ["brown", "màu nâu", "The dog is brown.", "Con chó màu nâu.", "🟤"],
      ["pink", "màu hồng", "My dress is pink.", "Váy của mình màu hồng.", "🌸"]
    ]},
    { id: "numbers", name: "Số đếm (1-100)", icon: "🔢", words: [
      ["one", "số một", "I have one sister.", "Mình có một chị gái.", "1️⃣"],
      ["two", "số hai", "There are two cats.", "Có hai con mèo.", "2️⃣"],
      ["five", "số năm", "She has five pencils.", "Bạn ấy có năm cây bút chì.", "5️⃣"],
      ["ten", "số mười", "I have ten stickers.", "Mình có mười miếng dán.", "🔟"],
      ["fifteen", "số mười lăm", "There are fifteen books here.", "Ở đây có mười lăm quyển sách.", "🔢"],
      ["twenty", "số hai mươi", "Twenty children are in my class.", "Hai mươi bạn nhỏ ở trong lớp mình.", "🔢"],
      ["thirty", "số ba mươi", "My class has thirty students.", "Lớp mình có ba mươi học sinh.", "🔢"],
      ["fifty", "số năm mươi", "I can count to fifty.", "Mình có thể đếm đến năm mươi.", "🔢"],
      ["ninety", "số chín mươi", "My grandpa is ninety years old.", "Ông của mình chín mươi tuổi.", "🔢"],
      ["one hundred", "số một trăm", "I can count to one hundred.", "Mình có thể đếm đến một trăm.", "💯"]
    ]},
    { id: "home", name: "Ngôi nhà", icon: "🏠", words: [
      ["kitchen", "nhà bếp", "Mom cooks in the kitchen.", "Mẹ nấu ăn trong bếp.", "🍳"],
      ["bedroom", "phòng ngủ", "My bedroom is small.", "Phòng ngủ của con nhỏ.", "🛏️"],
      ["bathroom", "phòng tắm", "Wash your hands in the bathroom.", "Hãy rửa tay trong phòng tắm.", "🛁"],
      ["garden", "khu vườn", "There are flowers in the garden.", "Có hoa trong vườn.", "🌷"],
      ["sofa", "ghế sofa", "Dad sits on the sofa.", "Bố ngồi trên ghế sofa.", "🛋️"],
      ["window", "cửa sổ", "Open the window, please.", "Làm ơn mở cửa sổ ra.", "🪟"],
      ["door", "cửa ra vào", "Close the door, please.", "Làm ơn đóng cửa lại.", "🚪"],
      ["roof", "mái nhà", "A bird is on the roof.", "Một chú chim đậu trên mái nhà.", "🏠"]
    ]},
    { id: "town", name: "Nơi chốn trong thị trấn", icon: "🏙️", words: [
      ["park", "công viên", "We play in the park.", "Chúng mình chơi trong công viên.", "🌳"],
      ["zoo", "sở thú", "We go to the zoo on Sunday.", "Chúng mình đi sở thú vào Chủ nhật.", "🦁"],
      ["hospital", "bệnh viện", "The doctor works in a hospital.", "Bác sĩ làm việc trong bệnh viện.", "🏥"],
      ["shop", "cửa hàng", "Mom is in the shop.", "Mẹ đang ở trong cửa hàng.", "🏪"],
      ["supermarket", "siêu thị", "We buy food at the supermarket.", "Chúng mình mua đồ ăn ở siêu thị.", "🛒"],
      ["market", "chợ", "My grandma goes to the market.", "Bà của mình đi chợ.", "🧺"],
      ["cinema", "rạp chiếu phim", "Let's go to the cinema.", "Chúng mình đi xem phim nhé.", "🎬"],
      ["post office", "bưu điện", "The post office is near here.", "Bưu điện ở gần đây.", "📮"],
      ["bus stop", "trạm xe buýt", "Wait at the bus stop.", "Hãy đợi ở trạm xe buýt.", "🚏"],
      ["street", "con phố", "Be careful on the street.", "Hãy cẩn thận trên phố.", "🛣️"]
    ]},
    { id: "zoo", name: "Động vật trong sở thú", icon: "🦒", words: [
      ["lion", "sư tử", "The lion is very strong.", "Con sư tử rất khỏe.", "🦁"],
      ["tiger", "con hổ", "The tiger has stripes.", "Con hổ có vằn.", "🐯"],
      ["elephant", "con voi", "The elephant has a long nose.", "Con voi có chiếc mũi dài.", "🐘"],
      ["monkey", "con khỉ", "The monkey climbs the tree.", "Con khỉ trèo lên cây.", "🐵"],
      ["giraffe", "hươu cao cổ", "The giraffe is very tall.", "Hươu cao cổ rất cao.", "🦒"],
      ["zebra", "ngựa vằn", "The zebra is black and white.", "Ngựa vằn có màu đen và trắng.", "🦓"],
      ["bear", "con gấu", "The bear likes honey.", "Con gấu thích mật ong.", "🐻"],
      ["snake", "con rắn", "The snake is long.", "Con rắn rất dài.", "🐍"],
      ["crocodile", "cá sấu", "The crocodile has big teeth.", "Cá sấu có hàm răng to.", "🐊"],
      ["kangaroo", "chuột túi", "The kangaroo can jump high.", "Chuột túi có thể nhảy cao.", "🦘"]
    ]},
    { id: "weather", name: "Thời tiết", icon: "⛅", words: [
      ["sunny", "có nắng", "It is sunny today.", "Hôm nay trời nắng.", "☀️"],
      ["rainy", "có mưa", "It is rainy in the morning.", "Buổi sáng trời mưa.", "🌧️"],
      ["windy", "có gió", "It is windy, so we fly a kite.", "Trời có gió nên chúng con thả diều.", "💨"],
      ["cloudy", "nhiều mây", "The sky is cloudy.", "Bầu trời nhiều mây.", "☁️"],
      ["snowy", "có tuyết", "It is snowy in winter.", "Mùa đông có tuyết.", "❄️"],
      ["hot", "nóng", "It is hot in summer.", "Mùa hè trời nóng.", "🥵"],
      ["cold", "lạnh", "It is cold in winter.", "Mùa đông trời lạnh.", "🥶"],
      ["storm", "cơn bão", "There is a big storm tonight.", "Tối nay có một cơn bão lớn.", "⛈️"]
    ]},
    { id: "seasons", name: "Mùa & tháng", icon: "📅", words: [
      ["spring", "mùa xuân", "Flowers bloom in spring.", "Hoa nở vào mùa xuân.", "🌸"],
      ["summer", "mùa hè", "We go swimming in summer.", "Chúng mình đi bơi vào mùa hè.", "🏖️"],
      ["autumn", "mùa thu", "Leaves fall in autumn.", "Lá rụng vào mùa thu.", "🍂"],
      ["winter", "mùa đông", "I wear a jacket in winter.", "Mình mặc áo khoác vào mùa đông.", "⛄"],
      ["January", "tháng Một", "My birthday is in January.", "Sinh nhật của mình vào tháng Một.", "🗓️"],
      ["March", "tháng Ba", "Women's Day is in March.", "Ngày Quốc tế Phụ nữ vào tháng Ba.", "🌹"],
      ["May", "tháng Năm", "Mother's Day is in May.", "Ngày của Mẹ vào tháng Năm.", "💐"],
      ["July", "tháng Bảy", "School is closed in July.", "Tháng Bảy trường nghỉ học.", "🌞"],
      ["September", "tháng Chín", "School starts in September.", "Trường học bắt đầu vào tháng Chín.", "🎒"],
      ["December", "tháng Mười Hai", "Christmas is in December.", "Giáng sinh vào tháng Mười Hai.", "🎄"]
    ]},
    { id: "hobbies", name: "Sở thích", icon: "🎯", words: [
      ["swimming", "bơi lội", "I like swimming in summer.", "Con thích bơi vào mùa hè.", "🏊"],
      ["drawing", "vẽ tranh", "She likes drawing animals.", "Bạn ấy thích vẽ động vật.", "🎨"],
      ["singing", "ca hát", "He loves singing.", "Bạn ấy yêu ca hát.", "🎤"],
      ["dancing", "nhảy múa", "We enjoy dancing.", "Chúng con thích nhảy múa.", "💃"],
      ["cycling", "đạp xe", "My dad likes cycling.", "Bố con thích đạp xe.", "🚴"],
      ["reading", "đọc sách", "Reading is fun.", "Đọc sách rất vui.", "📖"],
      ["football", "bóng đá", "They play football after school.", "Các bạn chơi bóng đá sau giờ học.", "⚽"],
      ["cooking", "nấu ăn", "My mom is good at cooking.", "Mẹ con nấu ăn giỏi.", "🍲"]
    ]},
    { id: "daily", name: "Hoạt động hằng ngày", icon: "⏰", words: [
      ["get up", "thức dậy", "I get up at six o'clock.", "Mình thức dậy lúc sáu giờ.", "⏰"],
      ["brush teeth", "đánh răng", "I brush teeth every morning.", "Mình đánh răng mỗi buổi sáng.", "🪥"],
      ["have breakfast", "ăn sáng", "I have breakfast at seven.", "Mình ăn sáng lúc bảy giờ.", "🥣"],
      ["go to school", "đi học", "I go to school by bike.", "Mình đi học bằng xe đạp.", "🚲"],
      ["have lunch", "ăn trưa", "We have lunch at noon.", "Chúng mình ăn trưa vào buổi trưa.", "🍱"],
      ["watch TV", "xem ti vi", "I watch TV after dinner.", "Mình xem ti vi sau bữa tối.", "📺"],
      ["have dinner", "ăn tối", "We have dinner together.", "Cả nhà mình ăn tối cùng nhau.", "🍽️"],
      ["take a shower", "tắm vòi sen", "I take a shower at night.", "Mình tắm vào buổi tối.", "🚿"],
      ["go to bed", "đi ngủ", "I go to bed at nine.", "Mình đi ngủ lúc chín giờ.", "🛌"]
    ]}
  ],
  dialogues: [
    { title: "Giờ ra chơi", icon: "🛝", lines: [
      ["A", "What do you do at break time?", "Giờ ra chơi bạn làm gì?"],
      ["B", "I play chess with my friends.", "Mình chơi cờ với các bạn."],
      ["A", "Can I play with you?", "Mình chơi cùng được không?"],
      ["B", "Sure! Come and join us.", "Được chứ! Lại đây chơi cùng bọn mình."],
      ["A", "Thank you. I like chess too.", "Cảm ơn bạn. Mình cũng thích cờ."],
      ["B", "Great! Let's play.", "Tuyệt! Chơi thôi nào."]
    ]},
    { title: "Gia đình bạn", icon: "👪", lines: [
      ["A", "How many people are there in your family?", "Gia đình bạn có mấy người?"],
      ["B", "There are four people.", "Có bốn người."],
      ["A", "What does your mother do?", "Mẹ bạn làm nghề gì?"],
      ["B", "She's a teacher.", "Mẹ mình là giáo viên."],
      ["A", "What do you do at home?", "Ở nhà bạn làm gì?"],
      ["B", "I help my parents and do my homework.", "Mình giúp bố mẹ và làm bài tập."]
    ]},
    { title: "Sở thích của bạn", icon: "🎯", lines: [
      ["A", "What's your hobby?", "Sở thích của bạn là gì?"],
      ["B", "I like drawing.", "Mình thích vẽ tranh."],
      ["A", "What do you draw?", "Bạn vẽ gì?"],
      ["B", "I draw animals and flowers.", "Mình vẽ động vật và hoa."],
      ["A", "That sounds fun!", "Nghe vui quá!"],
      ["B", "Yes, it is. I draw every weekend.", "Đúng vậy. Mình vẽ mỗi cuối tuần."]
    ]},
    { title: "Tên của bạn", icon: "🪪", lines: [
      ["A", "Hello! What's your name?", "Xin chào! Bạn tên là gì?"],
      ["B", "Hi! My name's Linh.", "Chào bạn! Mình tên là Linh."],
      ["A", "How do you spell your name?", "Tên bạn đánh vần thế nào?"],
      ["B", "L-I-N-H.", "L-I-N-H."],
      ["A", "How old are you, Linh?", "Bạn mấy tuổi, Linh?"],
      ["B", "I'm eight years old. And you?", "Mình tám tuổi. Còn bạn?"],
      ["A", "I'm eight too. Nice to meet you!", "Mình cũng tám tuổi. Rất vui được gặp bạn!"],
      ["B", "Nice to meet you, too!", "Mình cũng rất vui được gặp bạn!"]
    ]},
    { title: "Đây là ai?", icon: "🧑‍🤝‍🧑", lines: [
      ["A", "Who's that?", "Đó là ai vậy?"],
      ["B", "That's my friend, Nam.", "Đó là bạn mình, Nam."],
      ["A", "Is he your classmate?", "Bạn ấy là bạn cùng lớp của bạn à?"],
      ["B", "Yes, he is.", "Vâng, đúng vậy."],
      ["A", "And who's that girl?", "Còn cô bé kia là ai?"],
      ["B", "That's my sister, Mai.", "Đó là em gái mình, Mai."],
      ["A", "She's pretty!", "Bạn ấy xinh quá!"],
      ["B", "Thank you!", "Cảm ơn bạn!"]
    ]},
    { title: "Trong cặp có gì?", icon: "🎒", lines: [
      ["A", "What's in your bag?", "Trong cặp của bạn có gì?"],
      ["B", "I have a book and two pens.", "Mình có một quyển sách và hai cây bút."],
      ["A", "Is this your ruler?", "Đây có phải thước của bạn không?"],
      ["B", "No, it isn't. It's Tom's.", "Không phải. Đó là của Tom."],
      ["A", "Is this your pencil case?", "Đây có phải hộp bút của bạn không?"],
      ["B", "Yes, it is. Thank you!", "Đúng rồi. Cảm ơn bạn!"],
      ["A", "You're welcome.", "Không có gì."]
    ]},
    { title: "Thú cưng của mình", icon: "🐶", lines: [
      ["A", "Do you have a pet?", "Bạn có nuôi thú cưng không?"],
      ["B", "Yes, I do. I have a dog.", "Có. Mình có một chú chó."],
      ["A", "What's its name?", "Tên của nó là gì?"],
      ["B", "Its name is Lucky.", "Tên nó là Lucky."],
      ["A", "What colour is it?", "Nó màu gì?"],
      ["B", "It's brown and white.", "Nó màu nâu và trắng."],
      ["A", "I have two cats at home.", "Mình có hai con mèo ở nhà."],
      ["B", "Wow! You are lucky!", "Ồ! Bạn may mắn thật!"]
    ]},
    { title: "Đếm đồ vật", icon: "🔢", lines: [
      ["A", "How many pencils do you have?", "Bạn có bao nhiêu cây bút chì?"],
      ["B", "I have ten pencils.", "Mình có mười cây bút chì."],
      ["A", "How many books are there on the desk?", "Có bao nhiêu quyển sách trên bàn?"],
      ["B", "There are five books.", "Có năm quyển sách."],
      ["A", "How many students are there in your class?", "Lớp bạn có bao nhiêu học sinh?"],
      ["B", "There are thirty students.", "Có ba mươi học sinh."],
      ["A", "That's a lot!", "Nhiều thật đấy!"],
      ["B", "Yes, we have lots of fun together.", "Đúng vậy, chúng mình vui lắm."]
    ]}
  ]
});
