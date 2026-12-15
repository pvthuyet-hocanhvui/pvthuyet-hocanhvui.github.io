// Từ: [tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji]
// Hội thoại: [người nói "A"|"B", tiếng Anh, tiếng Việt]
window.DATA = window.DATA || { levels: [] };
DATA.levels.push({
  id: "kid4", name: "Bé lớp 4", icon: "🌟", kids: true, desc: "Chương trình tiếng Anh lớp 4",
  topics: [
    { id: "g4_greetings", name: "Chào hỏi & tạm biệt", icon: "👋", words: [
      ["nice to see you again", "rất vui được gặp lại bạn", "Nice to see you again, Mai.", "Rất vui được gặp lại bạn, Mai.", "🤗"],
      ["good morning", "chào buổi sáng", "Good morning, my dear teacher.", "Chào buổi sáng, cô giáo kính yêu.", "🌅"],
      ["good afternoon", "chào buổi chiều", "Good afternoon, Mr. Long.", "Chào buổi chiều, thầy Long.", "🌞"],
      ["good evening", "chào buổi tối", "Good evening, Mom and Dad.", "Chào buổi tối, ba mẹ.", "🌆"],
      ["good night", "chúc ngủ ngon", "Good night, Mom. Sleep well.", "Chúc mẹ ngủ ngon. Mẹ ngủ ngon nhé.", "🌙"],
      ["goodbye", "tạm biệt", "Goodbye, class. See you soon.", "Tạm biệt cả lớp. Hẹn sớm gặp lại.", "👋"],
      ["see you tomorrow", "hẹn gặp lại ngày mai", "Bye, Nam. See you tomorrow.", "Tạm biệt Nam. Hẹn mai gặp lại.", "📅"],
      ["see you later", "hẹn gặp lại sau", "I have to go. See you later.", "Mình phải đi rồi. Hẹn gặp lại sau nhé.", "🙋"],
      ["thank you", "cảm ơn bạn", "Thank you for your help.", "Cảm ơn bạn đã giúp mình.", "🙏"]
    ]},
    { id: "g4_countries", name: "Quốc gia & quốc tịch", icon: "🌍", words: [
      ["Vietnam", "nước Việt Nam", "I am from Vietnam.", "Mình đến từ Việt Nam.", "🇻🇳"],
      ["Vietnamese", "người Việt Nam", "My best friend is Vietnamese.", "Bạn thân của mình là người Việt Nam.", "🧒"],
      ["Japan", "nước Nhật Bản", "Mika is from Japan.", "Mika đến từ Nhật Bản.", "🇯🇵"],
      ["Japanese", "người Nhật", "Mika is a Japanese girl.", "Mika là một bạn gái người Nhật.", "🎎"],
      ["Australia", "nước Úc", "Tom is from Australia.", "Tom đến từ nước Úc.", "🇦🇺"],
      ["England", "nước Anh", "Linda is from England.", "Linda đến từ nước Anh.", "🇬🇧"],
      ["America", "nước Mỹ", "Peter is from America.", "Peter đến từ nước Mỹ.", "🇺🇸"],
      ["American", "người Mỹ", "Peter is an American boy.", "Peter là một bạn trai người Mỹ.", "🗽"],
      ["Malaysia", "nước Ma-lai-xi-a", "Ali is from Malaysia.", "Ali đến từ Ma-lai-xi-a.", "🇲🇾"],
      ["nationality", "quốc tịch", "What is your nationality?", "Quốc tịch của bạn là gì?", "🛂"]
    ]},
    { id: "g4_days", name: "Các ngày trong tuần", icon: "📅", words: [
      ["Monday", "thứ Hai", "We have English on Monday.", "Chúng mình học tiếng Anh vào thứ Hai.", "1️⃣"],
      ["Tuesday", "thứ Ba", "I go swimming on Tuesday.", "Mình đi bơi vào thứ Ba.", "2️⃣"],
      ["Wednesday", "thứ Tư", "We have Music on Wednesday.", "Chúng mình học Âm nhạc vào thứ Tư.", "3️⃣"],
      ["Thursday", "thứ Năm", "I help Mom on Thursday.", "Mình giúp mẹ vào thứ Năm.", "4️⃣"],
      ["Friday", "thứ Sáu", "We have PE on Friday.", "Chúng mình học thể dục vào thứ Sáu.", "5️⃣"],
      ["Saturday", "thứ Bảy", "I play with friends on Saturday.", "Mình chơi với bạn vào thứ Bảy.", "6️⃣"],
      ["Sunday", "Chủ nhật", "We visit Grandma on Sunday.", "Chúng mình thăm bà vào Chủ nhật.", "☀️"],
      ["weekend", "cuối tuần", "I rest at the weekend.", "Mình nghỉ ngơi vào cuối tuần.", "🛌"],
      ["today", "hôm nay", "What day is it today?", "Hôm nay là thứ mấy?", "📆"],
      ["tomorrow", "ngày mai", "Tomorrow is a school day.", "Ngày mai là ngày đi học.", "⏭️"]
    ]},
    { id: "g4_months", name: "Các tháng trong năm", icon: "🗓️", words: [
      ["January", "tháng Một", "It is cold in January.", "Tháng Một trời lạnh.", "❄️"],
      ["February", "tháng Hai", "My mom's birthday is in February.", "Sinh nhật mẹ mình vào tháng Hai.", "💝"],
      ["March", "tháng Ba", "Flowers bloom in March.", "Hoa nở vào tháng Ba.", "🌸"],
      ["April", "tháng Tư", "It rains a lot in April.", "Tháng Tư mưa nhiều.", "🌧️"],
      ["May", "tháng Năm", "My birthday is in May.", "Sinh nhật của mình vào tháng Năm.", "🌺"],
      ["June", "tháng Sáu", "School ends in June.", "Năm học kết thúc vào tháng Sáu.", "🏫"],
      ["July", "tháng Bảy", "It is hot in July.", "Tháng Bảy trời nóng.", "☀️"],
      ["August", "tháng Tám", "We go to the sea in August.", "Chúng mình đi biển vào tháng Tám.", "🏖️"],
      ["September", "tháng Chín", "School starts in September.", "Năm học bắt đầu vào tháng Chín.", "🎒"],
      ["October", "tháng Mười", "The weather is nice in October.", "Thời tiết đẹp vào tháng Mười.", "🍂"],
      ["November", "tháng Mười một", "Teachers' Day is in November.", "Ngày Nhà giáo vào tháng Mười một.", "🍁"],
      ["December", "tháng Mười hai", "Christmas is in December.", "Giáng sinh vào tháng Mười hai.", "🎄"]
    ]},
    { id: "g4_abilities", name: "Khả năng của em", icon: "💪", words: [
      ["swim", "bơi", "I can swim very well.", "Mình bơi rất giỏi.", "🏊"],
      ["ride a bike", "đi xe đạp", "My brother can ride a bike.", "Anh mình biết đi xe đạp.", "🚴"],
      ["play the piano", "chơi đàn piano", "She can play the piano.", "Bạn ấy biết chơi đàn piano.", "🎹"],
      ["play the guitar", "chơi đàn ghi-ta", "Dad can play the guitar.", "Ba biết chơi đàn ghi-ta.", "🎸"],
      ["skate", "trượt pa-tanh", "I can skate in the park.", "Mình biết trượt pa-tanh ở công viên.", "⛸️"],
      ["dance", "nhảy múa", "Lan can dance very well.", "Lan nhảy múa rất giỏi.", "💃"],
      ["sing", "hát", "We can sing an English song.", "Chúng mình biết hát một bài tiếng Anh.", "🎤"],
      ["draw", "vẽ", "I can draw a cat.", "Mình biết vẽ một con mèo.", "✏️"],
      ["cook", "nấu ăn", "My mom can cook fish.", "Mẹ mình biết nấu cá.", "🍳"],
      ["play table tennis", "chơi bóng bàn", "Can you play table tennis?", "Bạn có biết chơi bóng bàn không?", "🏓"]
    ]},
    { id: "g4_places", name: "Các nơi trong trường", icon: "🏫", words: [
      ["school", "trường học", "My school is big and nice.", "Trường của mình to và đẹp.", "🏫"],
      ["classroom", "lớp học", "Our classroom is on the first floor.", "Lớp học của chúng mình ở tầng một.", "🧑‍🏫"],
      ["gym", "phòng tập thể dục", "We play basketball in the gym.", "Chúng mình chơi bóng rổ trong phòng thể dục.", "🏋️"],
      ["library", "thư viện", "I read books in the library.", "Mình đọc sách ở thư viện.", "📚"],
      ["computer room", "phòng máy tính", "We have IT in the computer room.", "Chúng mình học Tin học ở phòng máy tính.", "🖥️"],
      ["music room", "phòng âm nhạc", "We sing in the music room.", "Chúng mình hát trong phòng âm nhạc.", "🎼"],
      ["art room", "phòng mỹ thuật", "We paint pictures in the art room.", "Chúng mình vẽ tranh trong phòng mỹ thuật.", "🎨"],
      ["playground", "sân chơi", "The children are in the playground.", "Các bạn nhỏ đang ở sân chơi.", "🛝"],
      ["canteen", "căng-tin", "We eat lunch in the canteen.", "Chúng mình ăn trưa ở căng-tin.", "🍽️"],
      ["school gate", "cổng trường", "Mom waits at the school gate.", "Mẹ đợi ở cổng trường.", "🚪"]
    ]},
    { id: "g4_hobbies", name: "Sở thích", icon: "🎯", words: [
      ["hobby", "sở thích", "What is your hobby?", "Sở thích của bạn là gì?", "⭐"],
      ["go fishing", "đi câu cá", "My father likes to go fishing.", "Ba mình thích đi câu cá.", "🎣"],
      ["collect stamps", "sưu tầm tem", "My uncle likes to collect stamps.", "Chú mình thích sưu tầm tem.", "💌"],
      ["take photos", "chụp ảnh", "I like to take photos of flowers.", "Mình thích chụp ảnh hoa.", "📷"],
      ["listen to music", "nghe nhạc", "I listen to music every day.", "Mình nghe nhạc mỗi ngày.", "🎧"],
      ["go cycling", "đi đạp xe", "We go cycling on Sunday.", "Chúng mình đi đạp xe vào Chủ nhật.", "🚲"],
      ["play football", "chơi bóng đá", "Boys like to play football.", "Các bạn trai thích chơi bóng đá.", "⚽"],
      ["play badminton", "chơi cầu lông", "We play badminton after school.", "Chúng mình chơi cầu lông sau giờ học.", "🏸"],
      ["read comic books", "đọc truyện tranh", "She likes to read comic books.", "Bạn ấy thích đọc truyện tranh.", "📖"],
      ["fly a kite", "thả diều", "We fly a kite in the field.", "Chúng mình thả diều trên cánh đồng.", "🪁"]
    ]},
    { id: "g4_subjects", name: "Môn học", icon: "📓", words: [
      ["subject", "môn học", "What subject do you like?", "Bạn thích môn học nào?", "📘"],
      ["timetable", "thời khóa biểu", "Look at my timetable.", "Hãy nhìn thời khóa biểu của mình.", "🗒️"],
      ["Maths", "môn Toán", "I like Maths very much.", "Mình rất thích môn Toán.", "➕"],
      ["Science", "môn Khoa học", "We do experiments in Science.", "Chúng mình làm thí nghiệm trong môn Khoa học.", "🔬"],
      ["Art", "môn Mỹ thuật", "I draw flowers in Art.", "Mình vẽ hoa trong giờ Mỹ thuật.", "🖌️"],
      ["PE", "môn Thể dục", "We run and jump in PE.", "Chúng mình chạy và nhảy trong giờ Thể dục.", "🤸"],
      ["Music", "môn Âm nhạc", "We sing songs in Music.", "Chúng mình hát trong giờ Âm nhạc.", "🎵"],
      ["IT", "môn Tin học", "We use computers in IT.", "Chúng mình dùng máy tính trong giờ Tin học.", "💻"],
      ["English", "môn Tiếng Anh", "I love English lessons.", "Mình yêu các giờ học tiếng Anh.", "🔤"]
    ]},
    { id: "g4_now", name: "Đang làm gì?", icon: "🏃", words: [
      ["reading", "đang đọc", "Nam is reading a book.", "Nam đang đọc sách.", "📖"],
      ["writing", "đang viết", "She is writing a letter.", "Bạn ấy đang viết thư.", "✍️"],
      ["cooking", "đang nấu ăn", "Mom is cooking dinner.", "Mẹ đang nấu bữa tối.", "🍲"],
      ["watching TV", "đang xem ti vi", "My brother is watching TV now.", "Anh mình đang xem ti vi.", "📺"],
      ["drawing", "đang vẽ", "I am drawing a house.", "Mình đang vẽ một ngôi nhà.", "🖍️"],
      ["singing", "đang hát", "They are singing a song.", "Các bạn ấy đang hát một bài hát.", "🎶"],
      ["dancing", "đang nhảy múa", "The girls are dancing happily.", "Các bạn gái đang nhảy múa vui vẻ.", "🕺"],
      ["painting", "đang tô màu", "We are painting a picture.", "Chúng mình đang tô màu một bức tranh.", "🎨"],
      ["washing the dishes", "đang rửa bát", "Dad is washing the dishes.", "Ba đang rửa bát.", "🧽"],
      ["listening to music", "đang nghe nhạc", "She is listening to music.", "Bạn ấy đang nghe nhạc.", "🎧"]
    ]},
    { id: "g4_past", name: "Hôm qua em ở đâu?", icon: "⏪", words: [
      ["yesterday", "hôm qua", "I was at home yesterday.", "Hôm qua mình ở nhà.", "⏮️"],
      ["last week", "tuần trước", "We went to Hue last week.", "Tuần trước chúng mình đi Huế.", "🗓️"],
      ["last weekend", "cuối tuần trước", "I was busy last weekend.", "Cuối tuần trước mình bận.", "📆"],
      ["at home", "ở nhà", "My cat was at home.", "Con mèo của mình ở nhà.", "🏠"],
      ["at the zoo", "ở sở thú", "We were at the zoo yesterday.", "Hôm qua chúng mình ở sở thú.", "🦁"],
      ["at the park", "ở công viên", "She was at the park.", "Bạn ấy đã ở công viên.", "🌳"],
      ["at the cinema", "ở rạp chiếu phim", "I was at the cinema with Dad.", "Mình đã ở rạp chiếu phim cùng ba.", "🎬"],
      ["at the museum", "ở bảo tàng", "They were at the museum.", "Các bạn ấy đã ở bảo tàng.", "🏛️"],
      ["at the farm", "ở nông trại", "We were at the farm on Sunday.", "Chủ nhật chúng mình ở nông trại.", "🚜"],
      ["on holiday", "đi nghỉ mát", "My family was on holiday.", "Gia đình mình đã đi nghỉ mát.", "🧳"]
    ]},
    { id: "g4_routines", name: "Giờ giấc & việc hằng ngày", icon: "⏰", words: [
      ["o'clock", "giờ đúng", "It is seven o'clock.", "Bây giờ là bảy giờ đúng.", "🕖"],
      ["time", "thời gian, giờ", "What time is it now?", "Bây giờ là mấy giờ?", "⏱️"],
      ["get up", "thức dậy", "I get up at six.", "Mình thức dậy lúc sáu giờ.", "🛏️"],
      ["brush my teeth", "đánh răng", "I brush my teeth every morning.", "Mình đánh răng mỗi sáng.", "🪥"],
      ["have breakfast", "ăn sáng", "We have breakfast at seven.", "Chúng mình ăn sáng lúc bảy giờ.", "🥣"],
      ["go to school", "đi học", "I go to school by bike.", "Mình đi học bằng xe đạp.", "🎒"],
      ["have lunch", "ăn trưa", "We have lunch at noon.", "Chúng mình ăn trưa vào buổi trưa.", "🍱"],
      ["do homework", "làm bài tập", "I do homework after dinner.", "Mình làm bài tập sau bữa tối.", "📝"],
      ["have dinner", "ăn tối", "We have dinner with our family.", "Chúng mình ăn tối cùng gia đình.", "🍛"],
      ["go to bed", "đi ngủ", "I go to bed at nine.", "Mình đi ngủ lúc chín giờ.", "😴"]
    ]},
    { id: "g4_jobs", name: "Nghề nghiệp", icon: "👨‍🔧", words: [
      ["worker", "công nhân", "My uncle is a worker.", "Chú mình là công nhân.", "👷"],
      ["farmer", "nông dân", "My grandfather is a farmer.", "Ông mình là nông dân.", "👨‍🌾"],
      ["doctor", "bác sĩ", "The doctor helps sick people.", "Bác sĩ giúp đỡ người bệnh.", "👨‍⚕️"],
      ["nurse", "y tá", "My aunt is a nurse.", "Dì mình là y tá.", "👩‍⚕️"],
      ["driver", "lái xe", "My father is a driver.", "Ba mình là tài xế.", "🚗"],
      ["clerk", "nhân viên văn phòng", "My mother is a clerk.", "Mẹ mình là nhân viên văn phòng.", "🧑‍💼"],
      ["engineer", "kỹ sư", "My cousin is an engineer.", "Anh họ mình là kỹ sư.", "🧑‍🔧"],
      ["factory", "nhà máy", "He works in a factory.", "Chú ấy làm việc trong nhà máy.", "🏭"],
      ["hospital", "bệnh viện", "She works in a hospital.", "Cô ấy làm việc ở bệnh viện.", "🏥"],
      ["office", "văn phòng", "My mom works in an office.", "Mẹ mình làm việc trong văn phòng.", "🏢"]
    ]},
    { id: "g4_food", name: "Đồ ăn & thức uống", icon: "🥛", words: [
      ["milk", "sữa", "Would you like some milk?", "Bạn có muốn uống chút sữa không?", "🥛"],
      ["orange juice", "nước cam", "I'd like some orange juice.", "Mình muốn uống chút nước cam.", "🧃"],
      ["lemonade", "nước chanh", "The lemonade is cold.", "Nước chanh rất lạnh.", "🍋"],
      ["water", "nước", "I drink water every day.", "Mình uống nước mỗi ngày.", "💧"],
      ["bread", "bánh mì", "I eat bread for breakfast.", "Mình ăn bánh mì vào bữa sáng.", "🍞"],
      ["rice", "cơm, gạo", "We eat rice for lunch.", "Chúng mình ăn cơm vào bữa trưa.", "🍚"],
      ["chicken", "thịt gà", "Would you like some chicken?", "Bạn có muốn ăn chút thịt gà không?", "🍗"],
      ["noodles", "mì, phở", "My sister likes noodles.", "Chị mình thích ăn mì.", "🍜"],
      ["ice cream", "kem", "I love chocolate ice cream.", "Mình thích kem sô-cô-la.", "🍦"],
      ["biscuit", "bánh quy", "Can I have a biscuit, please?", "Cho mình một cái bánh quy nhé?", "🍪"]
    ]},
    { id: "g4_appearance", name: "Ngoại hình", icon: "🧍", words: [
      ["tall", "cao", "My father is tall.", "Ba mình cao.", "📏"],
      ["short", "thấp, ngắn", "My little brother is short.", "Em trai mình thấp.", "🧒"],
      ["slim", "mảnh mai", "My aunt is slim.", "Dì mình mảnh mai.", "🧍‍♀️"],
      ["big", "to lớn", "The dog is very big.", "Con chó rất to.", "🐕"],
      ["small", "nhỏ bé", "The kitten is small.", "Chú mèo con nhỏ xíu.", "🐱"],
      ["strong", "khỏe mạnh", "My uncle is strong.", "Chú mình khỏe mạnh.", "💪"],
      ["young", "trẻ", "My teacher is young.", "Cô giáo mình còn trẻ.", "🧑"],
      ["old", "già, cũ", "My grandpa is old.", "Ông mình đã già.", "👴"],
      ["beautiful", "xinh đẹp", "Your sister is beautiful.", "Chị của bạn xinh đẹp.", "👩"],
      ["handsome", "đẹp trai", "He is a handsome boy.", "Anh ấy là một chàng trai đẹp trai.", "🧔"]
    ]},
    { id: "g4_festivals", name: "Lễ hội & sinh nhật", icon: "🎉", words: [
      ["Children's Day", "Tết Thiếu nhi", "We have a party on Children's Day.", "Chúng mình có tiệc vào Tết Thiếu nhi.", "🧒"],
      ["Tet", "Tết Nguyên đán", "We eat banh chung at Tet.", "Chúng mình ăn bánh chưng vào dịp Tết.", "🧧"],
      ["Teachers' Day", "Ngày Nhà giáo", "We give flowers on Teachers' Day.", "Chúng mình tặng hoa vào Ngày Nhà giáo.", "💐"],
      ["Mid-Autumn Festival", "Tết Trung thu", "I love the Mid-Autumn Festival.", "Mình yêu Tết Trung thu.", "🏮"],
      ["Christmas", "lễ Giáng sinh", "We sing songs at Christmas.", "Chúng mình hát vào dịp Giáng sinh.", "🎅"],
      ["lucky money", "tiền mừng tuổi", "I get lucky money at Tet.", "Mình nhận tiền mừng tuổi vào dịp Tết.", "💰"],
      ["birthday", "sinh nhật", "When is your birthday?", "Sinh nhật của bạn là khi nào?", "🎂"],
      ["party", "bữa tiệc", "Come to my party, please.", "Hãy đến dự tiệc của mình nhé.", "🥳"],
      ["present", "món quà", "I have a present for you.", "Mình có một món quà cho bạn.", "🎁"]
    ]},
    { id: "g4_shopping", name: "Mua sắm & quần áo", icon: "👕", words: [
      ["T-shirt", "áo phông", "The T-shirt is blue.", "Chiếc áo phông màu xanh dương.", "👕"],
      ["skirt", "chân váy", "I like your pink skirt.", "Mình thích chân váy màu hồng của bạn.", "👗"],
      ["jacket", "áo khoác", "Wear a jacket. It is cold.", "Hãy mặc áo khoác. Trời lạnh.", "🧥"],
      ["jeans", "quần bò", "My jeans are new.", "Quần bò của mình còn mới.", "👖"],
      ["hat", "mũ", "Put on your hat, please.", "Hãy đội mũ vào nhé.", "🧢"],
      ["shoes", "đôi giày", "These shoes are too small.", "Đôi giày này nhỏ quá.", "👟"],
      ["how much", "bao nhiêu tiền", "How much is the hat?", "Chiếc mũ giá bao nhiêu?", "🏷️"],
      ["expensive", "đắt", "This bag is very expensive.", "Chiếc cặp này rất đắt.", "💎"],
      ["cheap", "rẻ", "These socks are cheap.", "Những đôi tất này rẻ.", "🪙"],
      ["dong", "đồng (tiền Việt)", "It is fifty thousand dong.", "Nó giá năm mươi nghìn đồng.", "💵"]
    ]},
    { id: "g4_numbers", name: "Số đếm & số điện thoại", icon: "🔢", words: [
      ["phone number", "số điện thoại", "What is your phone number?", "Số điện thoại của bạn là gì?", "📱"],
      ["twenty", "hai mươi", "There are twenty pupils here.", "Có hai mươi học sinh ở đây.", "🔢"],
      ["thirty", "ba mươi", "My class has thirty pupils.", "Lớp mình có ba mươi học sinh.", "🔢"],
      ["forty", "bốn mươi", "My teacher is forty years old.", "Cô giáo mình bốn mươi tuổi.", "🔢"],
      ["fifty", "năm mươi", "I have fifty stickers.", "Mình có năm mươi hình dán.", "🔢"],
      ["sixty", "sáu mươi", "My grandma is sixty.", "Bà mình sáu mươi tuổi.", "🔢"],
      ["seventy", "bảy mươi", "The bus has seventy seats.", "Chiếc xe buýt có bảy mươi chỗ ngồi.", "🔢"],
      ["eighty", "tám mươi", "I read eighty pages today.", "Hôm nay mình đọc tám mươi trang.", "🔢"],
      ["ninety", "chín mươi", "He got ninety points.", "Bạn ấy được chín mươi điểm.", "🔢"],
      ["one hundred", "một trăm", "I count to one hundred.", "Mình đếm đến một trăm.", "💯"]
    ]},
    { id: "g4_zoo", name: "Động vật trong sở thú", icon: "🦒", words: [
      ["elephant", "con voi", "The elephant is very big.", "Con voi rất to.", "🐘"],
      ["monkey", "con khỉ", "The monkey can climb trees.", "Con khỉ biết trèo cây.", "🐵"],
      ["tiger", "con hổ", "The tiger is fast and strong.", "Con hổ nhanh và khỏe.", "🐯"],
      ["lion", "sư tử", "The lion is the king.", "Sư tử là vua của muôn loài.", "🦁"],
      ["giraffe", "hươu cao cổ", "The giraffe has a long neck.", "Hươu cao cổ có chiếc cổ dài.", "🦒"],
      ["zebra", "ngựa vằn", "The zebra has black and white stripes.", "Ngựa vằn có sọc đen và trắng.", "🦓"],
      ["kangaroo", "chuột túi", "The kangaroo can jump high.", "Chuột túi nhảy được rất cao.", "🦘"],
      ["crocodile", "cá sấu", "The crocodile lives in the river.", "Cá sấu sống ở dưới sông.", "🐊"],
      ["bear", "con gấu", "I like the brown bear.", "Mình thích con gấu nâu.", "🐻"],
      ["peacock", "con công", "The peacock has beautiful feathers.", "Con công có bộ lông rất đẹp.", "🦚"]
    ]},
    { id: "g4_summer", name: "Kế hoạch mùa hè", icon: "🏖️", words: [
      ["summer holiday", "kỳ nghỉ hè", "I love the summer holiday.", "Mình yêu kỳ nghỉ hè.", "🌞"],
      ["plan", "kế hoạch", "What is your summer plan?", "Kế hoạch mùa hè của bạn là gì?", "📋"],
      ["go camping", "đi cắm trại", "We will go camping in July.", "Chúng mình sẽ đi cắm trại vào tháng Bảy.", "🏕️"],
      ["visit grandparents", "thăm ông bà", "I will visit grandparents in Hue.", "Mình sẽ về thăm ông bà ở Huế.", "👵"],
      ["go on a trip", "đi chơi xa", "We will go on a trip to Da Lat.", "Chúng mình sẽ đi chơi xa ở Đà Lạt.", "🧭"],
      ["seaside", "bãi biển", "We will go to the seaside.", "Chúng mình sẽ ra bãi biển.", "🌊"],
      ["mountains", "vùng núi", "We will climb the mountains.", "Chúng mình sẽ leo núi.", "⛰️"],
      ["tent", "cái lều", "We sleep in a tent.", "Chúng mình ngủ trong lều.", "⛺"],
      ["swimsuit", "đồ bơi", "Pack your swimsuit, please.", "Hãy xếp đồ bơi của bạn vào nhé.", "🩱"],
      ["sandcastle", "lâu đài cát", "I will build a sandcastle.", "Mình sẽ xây một lâu đài cát.", "🏰"]
    ]}
  ],
  dialogues: [
    { title: "Rất vui được gặp lại bạn", icon: "👋", lines: [
      ["A", "Good morning, Mai.", "Chào buổi sáng, Mai."],
      ["B", "Good morning, Nam. Nice to see you again.", "Chào buổi sáng, Nam. Rất vui được gặp lại bạn."],
      ["A", "Nice to see you too. How are you?", "Mình cũng rất vui được gặp bạn. Bạn khỏe không?"],
      ["B", "I'm fine, thank you. And you?", "Mình khỏe, cảm ơn bạn. Còn bạn?"],
      ["A", "I'm very well. I have to go now.", "Mình rất khỏe. Giờ mình phải đi rồi."],
      ["B", "Okay. See you tomorrow.", "Được rồi. Hẹn gặp lại ngày mai."],
      ["A", "Goodbye, Mai.", "Tạm biệt, Mai."],
      ["B", "Bye, Nam.", "Tạm biệt, Nam."]
    ]},
    { title: "Bạn đến từ đâu?", icon: "🌍", lines: [
      ["A", "Hello. I'm Tom.", "Xin chào. Mình là Tom."],
      ["B", "Hi, Tom. I'm Linh. Nice to meet you.", "Chào Tom. Mình là Linh. Rất vui được gặp bạn."],
      ["A", "Nice to meet you too. Where are you from?", "Mình cũng rất vui được gặp bạn. Bạn đến từ đâu?"],
      ["B", "I'm from Vietnam. And you?", "Mình đến từ Việt Nam. Còn bạn?"],
      ["A", "I'm from Australia.", "Mình đến từ nước Úc."],
      ["B", "What nationality are you?", "Quốc tịch của bạn là gì?"],
      ["A", "I'm Australian. What about you?", "Mình là người Úc. Còn bạn thì sao?"],
      ["B", "I'm Vietnamese.", "Mình là người Việt Nam."]
    ]},
    { title: "Hôm nay là thứ mấy?", icon: "📅", lines: [
      ["A", "What day is it today?", "Hôm nay là thứ mấy?"],
      ["B", "It's Monday.", "Hôm nay là thứ Hai."],
      ["A", "What do you do on Monday?", "Bạn làm gì vào thứ Hai?"],
      ["B", "I go to school in the morning.", "Mình đi học vào buổi sáng."],
      ["A", "What do you do in the afternoon?", "Bạn làm gì vào buổi chiều?"],
      ["B", "I help my mom at home.", "Mình giúp mẹ ở nhà."],
      ["A", "That's great. What about Sunday?", "Hay quá. Còn Chủ nhật thì sao?"],
      ["B", "I visit my grandparents on Sunday.", "Mình đi thăm ông bà vào Chủ nhật."]
    ]},
    { title: "Sinh nhật bạn khi nào?", icon: "🎂", lines: [
      ["A", "When's your birthday, Nam?", "Sinh nhật của bạn khi nào, Nam?"],
      ["B", "It's on the fifth of May.", "Vào ngày mùng năm tháng Năm."],
      ["A", "Oh, it's in May. That's soon.", "Ồ, tháng Năm. Sắp đến rồi."],
      ["B", "Yes. I'm having a party. Can you come?", "Ừ. Mình sắp tổ chức tiệc. Bạn đến được không?"],
      ["A", "Yes, I can. Thank you.", "Được chứ. Cảm ơn bạn."],
      ["B", "When's your birthday, Hoa?", "Sinh nhật của bạn khi nào, Hoa?"],
      ["A", "It's on the tenth of October.", "Vào ngày mùng mười tháng Mười."],
      ["B", "Happy birthday in advance!", "Chúc mừng sinh nhật bạn trước nhé!"]
    ]},
    { title: "Bạn biết bơi không?", icon: "🏊", lines: [
      ["A", "What can you do, Lan?", "Bạn biết làm gì, Lan?"],
      ["B", "I can dance and sing.", "Mình biết nhảy múa và hát."],
      ["A", "Can you swim?", "Bạn có biết bơi không?"],
      ["B", "No, I can't. But I can ride a bike.", "Không, mình không biết. Nhưng mình biết đi xe đạp."],
      ["A", "Can you play the piano?", "Bạn có biết chơi đàn piano không?"],
      ["B", "Yes, I can. Can you skate?", "Có, mình biết. Bạn có biết trượt pa-tanh không?"],
      ["A", "Yes, I can skate very well.", "Có, mình trượt pa-tanh rất giỏi."],
      ["B", "Wow! Let's skate together.", "Ồ! Mình cùng trượt nhé."]
    ]},
    { title: "Hôm nay học môn gì?", icon: "📚", lines: [
      ["A", "What subjects do you have today?", "Hôm nay bạn có những môn học nào?"],
      ["B", "I have Maths and English.", "Mình có Toán và tiếng Anh."],
      ["A", "Do you have Science today?", "Hôm nay bạn có môn Khoa học không?"],
      ["B", "No, I don't. I have it on Wednesday.", "Không. Mình học nó vào thứ Tư."],
      ["A", "What's your favourite subject?", "Môn học yêu thích của bạn là gì?"],
      ["B", "I like Music. I love singing.", "Mình thích môn Âm nhạc. Mình yêu ca hát."],
      ["A", "Where do you have Music?", "Bạn học Âm nhạc ở đâu?"],
      ["B", "In the music room.", "Ở phòng âm nhạc."]
    ]},
    { title: "Bây giờ là mấy giờ?", icon: "⏰", lines: [
      ["A", "What time is it, Nam?", "Mấy giờ rồi, Nam?"],
      ["B", "It's six o'clock.", "Sáu giờ rồi."],
      ["A", "What time do you get up?", "Bạn thức dậy lúc mấy giờ?"],
      ["B", "I get up at six. And you?", "Mình thức dậy lúc sáu giờ. Còn bạn?"],
      ["A", "I get up at half past six.", "Mình thức dậy lúc sáu rưỡi."],
      ["B", "What time do you go to school?", "Bạn đi học lúc mấy giờ?"],
      ["A", "I go to school at seven.", "Mình đi học lúc bảy giờ."],
      ["B", "Me too. Let's go together.", "Mình cũng vậy. Mình cùng đi nhé."]
    ]},
    { title: "Ba bạn làm nghề gì?", icon: "👨‍⚕️", lines: [
      ["A", "What does your father do, Mai?", "Ba bạn làm nghề gì, Mai?"],
      ["B", "He's a doctor. He works in a hospital.", "Ba mình là bác sĩ. Ba làm việc ở bệnh viện."],
      ["A", "What does your mother do?", "Còn mẹ bạn làm nghề gì?"],
      ["B", "She's a teacher. What about your parents?", "Mẹ mình là giáo viên. Còn ba mẹ bạn thì sao?"],
      ["A", "My father is a farmer.", "Ba mình là nông dân."],
      ["B", "And your mother?", "Còn mẹ bạn?"],
      ["A", "She's a clerk. She works in an office.", "Mẹ mình là nhân viên văn phòng. Mẹ làm việc trong văn phòng."],
      ["B", "Great! Our parents are very busy.", "Tuyệt quá! Ba mẹ chúng mình đều rất bận."]
    ]},
    { title: "Bạn muốn uống sữa không?", icon: "🥛", lines: [
      ["A", "What would you like to drink?", "Bạn muốn uống gì?"],
      ["B", "I'd like some orange juice, please.", "Cho mình chút nước cam nhé."],
      ["A", "Would you like some milk?", "Bạn có muốn uống chút sữa không?"],
      ["B", "No, thanks. I'd like some water.", "Không, cảm ơn. Mình muốn uống nước."],
      ["A", "What would you like to eat?", "Bạn muốn ăn gì?"],
      ["B", "I'd like some noodles and chicken.", "Mình muốn ăn mì và thịt gà."],
      ["A", "Here you are.", "Của bạn đây."],
      ["B", "Thank you very much.", "Cảm ơn bạn nhiều."]
    ]},
    { title: "Chiếc áo này giá bao nhiêu?", icon: "👕", lines: [
      ["A", "Good morning. Can I help you?", "Chào buổi sáng. Tôi giúp gì được cho bạn?"],
      ["B", "Yes, please. How much is the T-shirt?", "Vâng. Chiếc áo phông này giá bao nhiêu ạ?"],
      ["A", "It's sixty thousand dong.", "Nó giá sáu mươi nghìn đồng."],
      ["B", "And how much are the jeans?", "Còn chiếc quần bò giá bao nhiêu ạ?"],
      ["A", "They're ninety thousand dong.", "Chúng giá chín mươi nghìn đồng."],
      ["B", "They're expensive. I'll take the T-shirt.", "Đắt quá. Cháu sẽ mua chiếc áo phông."],
      ["A", "Here you are.", "Của cháu đây."],
      ["B", "Thank you. Goodbye.", "Cảm ơn ạ. Tạm biệt."]
    ]},
    { title: "Hè này bạn sẽ làm gì?", icon: "🏖️", lines: [
      ["A", "What are you going to do this summer?", "Mùa hè này bạn sẽ làm gì?"],
      ["B", "I'm going to visit my grandparents.", "Mình sẽ về thăm ông bà."],
      ["A", "Where are they?", "Ông bà bạn ở đâu?"],
      ["B", "They're in Hue. What about you?", "Ông bà mình ở Huế. Còn bạn thì sao?"],
      ["A", "I'm going to go camping.", "Mình sẽ đi cắm trại."],
      ["B", "Who are you going with?", "Bạn sẽ đi cùng ai?"],
      ["A", "With my family. We'll go to the seaside.", "Cùng gia đình mình. Chúng mình sẽ ra biển."],
      ["B", "That sounds great. Have fun!", "Nghe thật tuyệt. Chúc bạn vui nhé!"]
    ]}
  ]
});
