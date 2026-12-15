// Từ: [tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji]
// Hội thoại: [người nói "A"|"B", tiếng Anh, tiếng Việt]
window.DATA = window.DATA || { levels: [] };
DATA.levels.push(
{
  id: "kid1", name: "Bé lớp 1", icon: "🐣", kids: true, desc: "Từ đơn giản, hình ảnh vui",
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
    ]}
  ]
},
{
  id: "kid3", name: "Bé lớp 3", icon: "🚀", kids: true, desc: "Trường học, gia đình, sở thích",
  topics: [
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
    { id: "hobbies", name: "Sở thích", icon: "🎯", words: [
      ["swimming", "bơi lội", "I like swimming in summer.", "Con thích bơi vào mùa hè.", "🏊"],
      ["drawing", "vẽ tranh", "She likes drawing animals.", "Bạn ấy thích vẽ động vật.", "🎨"],
      ["singing", "ca hát", "He loves singing.", "Bạn ấy yêu ca hát.", "🎤"],
      ["dancing", "nhảy múa", "We enjoy dancing.", "Chúng con thích nhảy múa.", "💃"],
      ["cycling", "đạp xe", "My dad likes cycling.", "Bố con thích đạp xe.", "🚴"],
      ["reading", "đọc sách", "Reading is fun.", "Đọc sách rất vui.", "📖"],
      ["football", "bóng đá", "They play football after school.", "Các bạn chơi bóng đá sau giờ học.", "⚽"],
      ["cooking", "nấu ăn", "My mom is good at cooking.", "Mẹ con nấu ăn giỏi.", "🍲"]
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
    ]}
  ]
}
);
