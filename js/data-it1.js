/* Tiếng Anh cho dân IT – cấp 1: IT cơ bản */
DATA.levels.push({
  id: "it1", name: "💻 IT cơ bản", icon: "💻", kids: false, desc: "Tiếng Anh cho IT support và công việc văn phòng IT",
  topics: [
    { id: "hardware", name: "Phần cứng", icon: "🖥️", words: [
      ["laptop", "máy tính xách tay", "I need a new laptop for work.", "Tôi cần một chiếc laptop mới để làm việc."],
      ["monitor", "màn hình", "Please connect the second monitor to your PC.", "Vui lòng kết nối màn hình thứ hai với máy tính của bạn."],
      ["keyboard", "bàn phím", "The keyboard is not responding.", "Bàn phím không phản hồi."],
      ["printer", "máy in", "The printer on the second floor is out of paper.", "Máy in ở tầng hai đã hết giấy."],
      ["hard drive", "ổ cứng", "The hard drive is almost full.", "Ổ cứng gần như đã đầy."],
      ["memory", "bộ nhớ (RAM)", "This laptop has 16 GB of memory.", "Chiếc laptop này có 16 GB bộ nhớ."],
      ["power supply", "bộ nguồn", "The power supply has failed, so the PC won't turn on.", "Bộ nguồn bị hỏng nên máy tính không bật lên được."],
      ["cable", "dây cáp", "Check whether the cable is plugged in properly.", "Hãy kiểm tra xem dây cáp đã được cắm đúng chưa."],
      ["docking station", "đế cắm laptop (docking station)", "Put your laptop on the docking station.", "Hãy đặt laptop của bạn lên đế cắm."],
      ["USB drive", "ổ USB", "Do not plug an unknown USB drive into your computer.", "Đừng cắm ổ USB không rõ nguồn gốc vào máy tính của bạn."]
    ]},
    { id: "software", name: "Phần mềm và hệ điều hành", icon: "💿", words: [
      ["operating system", "hệ điều hành", "Which operating system are you using?", "Bạn đang dùng hệ điều hành nào?"],
      ["install", "cài đặt", "I can install the software for you.", "Tôi có thể cài đặt phần mềm này cho bạn."],
      ["update", "cập nhật", "Please update your computer before Friday.", "Vui lòng cập nhật máy tính của bạn trước thứ Sáu."],
      ["patch", "bản vá lỗi", "We will apply the security patch tonight.", "Chúng tôi sẽ cài bản vá bảo mật vào tối nay."],
      ["license", "giấy phép bản quyền", "Your software license expires next month.", "Bản quyền phần mềm của bạn sẽ hết hạn vào tháng sau."],
      ["application", "ứng dụng", "This application is not installed on your laptop.", "Ứng dụng này chưa được cài trên laptop của bạn."],
      ["browser", "trình duyệt", "Try opening the page in a different browser.", "Hãy thử mở trang này bằng một trình duyệt khác."],
      ["driver", "trình điều khiển (driver)", "You need to update the printer driver.", "Bạn cần cập nhật driver của máy in."],
      ["version", "phiên bản", "Which version of Windows do you have?", "Máy bạn đang dùng phiên bản Windows nào?"],
      ["uninstall", "gỡ cài đặt", "Uninstall the old program and restart the computer.", "Hãy gỡ chương trình cũ rồi khởi động lại máy tính."]
    ]},
    { id: "network", name: "Mạng cơ bản", icon: "🌐", words: [
      ["Wi-Fi", "mạng Wi-Fi", "The Wi-Fi in the meeting room is very slow.", "Wi-Fi trong phòng họp rất chậm."],
      ["router", "bộ định tuyến (router)", "Please restart the router and wait two minutes.", "Hãy khởi động lại router và đợi hai phút."],
      ["switch", "bộ chuyển mạch (switch)", "The switch in the server room needs to be replaced.", "Switch trong phòng máy chủ cần được thay thế."],
      ["IP address", "địa chỉ IP", "What is the IP address of your computer?", "Địa chỉ IP của máy tính bạn là gì?"],
      ["bandwidth", "băng thông", "Video calls use a lot of bandwidth.", "Các cuộc gọi video dùng rất nhiều băng thông."],
      ["connection", "kết nối", "I lost my network connection this morning.", "Sáng nay tôi bị mất kết nối mạng."],
      ["VPN", "mạng riêng ảo (VPN)", "You must connect to the VPN to access the company files.", "Bạn phải kết nối VPN để truy cập các tệp của công ty."],
      ["firewall", "tường lửa", "The firewall blocks this website.", "Tường lửa chặn trang web này."],
      ["server", "máy chủ", "The file server is down right now.", "Máy chủ tệp hiện đang ngừng hoạt động."],
      ["offline", "ngoại tuyến, không có mạng", "The system is offline for maintenance.", "Hệ thống đang ngoại tuyến để bảo trì."]
    ]},
    { id: "accounts", name: "Tài khoản và quyền truy cập", icon: "🔑", words: [
      ["username", "tên đăng nhập", "Please enter your username and password.", "Vui lòng nhập tên đăng nhập và mật khẩu của bạn."],
      ["password", "mật khẩu", "Your password must be at least twelve characters long.", "Mật khẩu của bạn phải dài ít nhất mười hai ký tự."],
      ["reset", "đặt lại", "I can reset your password right now.", "Tôi có thể đặt lại mật khẩu cho bạn ngay bây giờ."],
      ["log in", "đăng nhập", "I can't log in to my email account.", "Tôi không thể đăng nhập vào tài khoản email của mình."],
      ["permission", "quyền hạn", "You don't have permission to open this folder.", "Bạn không có quyền mở thư mục này."],
      ["access", "quyền truy cập; truy cập", "I need access to the shared drive.", "Tôi cần quyền truy cập vào ổ đĩa dùng chung."],
      ["administrator", "quản trị viên", "Only an administrator can install new software.", "Chỉ quản trị viên mới có thể cài phần mềm mới."],
      ["two-factor authentication", "xác thực hai yếu tố", "Please turn on two-factor authentication for your account.", "Vui lòng bật xác thực hai yếu tố cho tài khoản của bạn."],
      ["locked out", "bị khóa tài khoản", "I'm locked out of my account after three wrong attempts.", "Tôi bị khóa tài khoản sau ba lần nhập sai."],
      ["request", "yêu cầu", "Submit a request if you need a new account.", "Hãy gửi yêu cầu nếu bạn cần một tài khoản mới."]
    ]},
    { id: "helpdesk", name: "Hỗ trợ kỹ thuật", icon: "🎧", words: [
      ["ticket", "phiếu yêu cầu hỗ trợ (ticket)", "I'll create a ticket for your problem.", "Tôi sẽ tạo một ticket cho vấn đề của bạn."],
      ["issue", "vấn đề, sự cố", "What seems to be the issue?", "Vấn đề bạn đang gặp là gì?"],
      ["priority", "mức ưu tiên", "This ticket has high priority.", "Ticket này có mức ưu tiên cao."],
      ["escalate", "chuyển cấp xử lý cao hơn", "I'll escalate this to the network team.", "Tôi sẽ chuyển vấn đề này lên nhóm mạng."],
      ["assign", "giao việc, phân công", "The ticket was assigned to Minh.", "Ticket đã được giao cho Minh."],
      ["resolve", "giải quyết", "We resolved the problem in ten minutes.", "Chúng tôi đã giải quyết vấn đề trong mười phút."],
      ["workaround", "giải pháp tạm thời", "Here is a workaround until we fix the bug.", "Đây là giải pháp tạm thời cho đến khi chúng tôi sửa lỗi."],
      ["response time", "thời gian phản hồi", "Our response time is within one hour.", "Thời gian phản hồi của chúng tôi là trong vòng một giờ."],
      ["remote support", "hỗ trợ từ xa", "Can I use remote support to access your screen?", "Tôi có thể dùng hỗ trợ từ xa để truy cập màn hình của bạn không?"],
      ["follow up", "theo dõi, hỏi lại sau", "I'll follow up with you tomorrow morning.", "Tôi sẽ liên hệ lại với bạn vào sáng mai."]
    ]},
    { id: "troubleshoot", name: "Xử lý sự cố", icon: "🛠️", words: [
      ["restart", "khởi động lại", "Have you tried restarting your computer?", "Bạn đã thử khởi động lại máy tính chưa?"],
      ["crash", "bị treo, bị sập", "The program crashes every time I open it.", "Chương trình bị sập mỗi lần tôi mở nó."],
      ["freeze", "bị đơ", "My screen froze during the meeting.", "Màn hình của tôi bị đơ trong cuộc họp."],
      ["error message", "thông báo lỗi", "What does the error message say?", "Thông báo lỗi nói gì?"],
      ["slow", "chậm", "My computer has been very slow since yesterday.", "Máy tính của tôi rất chậm từ hôm qua."],
      ["check", "kiểm tra", "Let me check the network settings.", "Để tôi kiểm tra cài đặt mạng."],
      ["diagnose", "chẩn đoán", "We need to diagnose the problem first.", "Trước tiên chúng ta cần chẩn đoán vấn đề."],
      ["fix", "sửa lỗi", "The engineer fixed the problem quickly.", "Kỹ sư đã sửa lỗi rất nhanh."],
      ["replace", "thay thế", "We will replace the broken hard drive.", "Chúng tôi sẽ thay ổ cứng bị hỏng."],
      ["screenshot", "ảnh chụp màn hình", "Could you send me a screenshot of the error?", "Bạn có thể gửi cho tôi ảnh chụp màn hình lỗi không?"]
    ]},
    { id: "security", name: "An toàn thông tin cơ bản", icon: "🛡️", words: [
      ["phishing", "lừa đảo qua email (phishing)", "This email looks like a phishing attempt.", "Email này trông giống một vụ lừa đảo phishing."],
      ["virus", "vi-rút", "The antivirus found a virus on your laptop.", "Phần mềm diệt vi-rút đã phát hiện vi-rút trên laptop của bạn."],
      ["malware", "phần mềm độc hại", "Malware can steal your personal data.", "Phần mềm độc hại có thể đánh cắp dữ liệu cá nhân của bạn."],
      ["antivirus", "phần mềm diệt vi-rút", "Make sure your antivirus is up to date.", "Hãy đảm bảo phần mềm diệt vi-rút của bạn luôn được cập nhật."],
      ["suspicious", "đáng ngờ", "Don't click on suspicious links.", "Đừng bấm vào các đường dẫn đáng ngờ."],
      ["encrypt", "mã hóa", "We encrypt all laptops in the company.", "Chúng tôi mã hóa tất cả laptop trong công ty."],
      ["secure", "an toàn, bảo mật", "Is this connection secure?", "Kết nối này có an toàn không?"],
      ["data breach", "rò rỉ dữ liệu", "The company reported a data breach yesterday.", "Hôm qua công ty đã báo cáo một vụ rò rỉ dữ liệu."],
      ["report", "báo cáo", "Please report any suspicious email to the IT team.", "Vui lòng báo cáo mọi email đáng ngờ cho nhóm IT."],
      ["strong password", "mật khẩu mạnh", "Use a strong password with letters, numbers and symbols.", "Hãy dùng mật khẩu mạnh gồm chữ cái, số và ký hiệu."]
    ]},
    { id: "email", name: "Email và họp trực tuyến", icon: "📧", words: [
      ["attachment", "tệp đính kèm", "I'm sending the report as an attachment.", "Tôi gửi báo cáo dưới dạng tệp đính kèm."],
      ["subject line", "dòng tiêu đề email", "Please write a clear subject line.", "Vui lòng viết dòng tiêu đề rõ ràng."],
      ["reply all", "trả lời tất cả", "Please don't use reply all for this message.", "Vui lòng đừng dùng trả lời tất cả cho thư này."],
      ["schedule", "lên lịch", "Let's schedule a meeting for Monday.", "Hãy lên lịch một cuộc họp vào thứ Hai."],
      ["share screen", "chia sẻ màn hình", "Can you share your screen, please?", "Bạn có thể chia sẻ màn hình được không?"],
      ["mute", "tắt tiếng", "Please mute your microphone when you're not speaking.", "Vui lòng tắt micro khi bạn không nói."],
      ["agenda", "chương trình họp", "I'll send the agenda before the meeting.", "Tôi sẽ gửi chương trình họp trước cuộc họp."],
      ["minutes", "biên bản họp", "Who will take the minutes today?", "Hôm nay ai sẽ ghi biên bản họp?"],
      ["deadline", "hạn chót", "The deadline for this task is Friday.", "Hạn chót của công việc này là thứ Sáu."],
      ["urgent", "khẩn cấp", "This is an urgent request from the manager.", "Đây là một yêu cầu khẩn từ quản lý."]
    ]},
    { id: "cloud", name: "Đám mây và sao lưu", icon: "☁️", words: [
      ["cloud", "điện toán đám mây", "We store our files in the cloud.", "Chúng tôi lưu các tệp trên đám mây."],
      ["storage", "lưu trữ, dung lượng lưu trữ", "You have 50 GB of storage in your account.", "Tài khoản của bạn có 50 GB dung lượng lưu trữ."],
      ["upload", "tải lên", "Please upload the file to the shared folder.", "Vui lòng tải tệp lên thư mục dùng chung."],
      ["download", "tải xuống", "You can download the installer from the intranet.", "Bạn có thể tải bộ cài từ mạng nội bộ."],
      ["backup", "sao lưu", "We run a backup every night.", "Chúng tôi chạy sao lưu mỗi đêm."],
      ["restore", "khôi phục", "I need to restore a file I deleted by mistake.", "Tôi cần khôi phục một tệp mà tôi đã xóa nhầm."],
      ["sync", "đồng bộ", "Your files sync automatically across devices.", "Các tệp của bạn tự động đồng bộ giữa các thiết bị."],
      ["folder", "thư mục", "Create a new folder for the project documents.", "Hãy tạo một thư mục mới cho tài liệu dự án."],
      ["shared drive", "ổ đĩa dùng chung", "All team documents are on the shared drive.", "Mọi tài liệu của nhóm đều ở trên ổ đĩa dùng chung."],
      ["recovery", "phục hồi", "Data recovery can take several hours.", "Việc phục hồi dữ liệu có thể mất vài giờ."]
    ]},
    { id: "it-verbs", name: "Động từ thường dùng trong IT", icon: "⚙️", words: [
      ["configure", "cấu hình", "I'll configure your email on the new phone.", "Tôi sẽ cấu hình email của bạn trên điện thoại mới."],
      ["deploy", "triển khai", "We will deploy the new software to all computers.", "Chúng tôi sẽ triển khai phần mềm mới lên tất cả máy tính."],
      ["back up", "sao lưu (động từ)", "Please back up your files before the update.", "Vui lòng sao lưu các tệp của bạn trước khi cập nhật."],
      ["migrate", "di chuyển, chuyển đổi hệ thống", "We are migrating all mailboxes to the cloud.", "Chúng tôi đang chuyển tất cả hộp thư lên đám mây."],
      ["upgrade", "nâng cấp", "We plan to upgrade the old computers next month.", "Chúng tôi dự định nâng cấp các máy tính cũ vào tháng sau."],
      ["enable", "bật, kích hoạt", "Please enable the camera in the settings.", "Vui lòng bật camera trong phần cài đặt."],
      ["disable", "tắt, vô hiệu hóa", "We disabled the old account.", "Chúng tôi đã vô hiệu hóa tài khoản cũ."],
      ["connect", "kết nối", "Connect your laptop to the projector.", "Hãy kết nối laptop của bạn với máy chiếu."],
      ["log out", "đăng xuất", "Please log out before you leave the office.", "Vui lòng đăng xuất trước khi rời văn phòng."],
      ["set up", "thiết lập", "I'll set up your new account today.", "Hôm nay tôi sẽ thiết lập tài khoản mới cho bạn."]
    ]}
  ],
  dialogues: [
    { title: "Gọi helpdesk", icon: "☎️", lines: [
      ["A", "IT Helpdesk, how can I help you?", "Bộ phận hỗ trợ IT xin nghe, tôi giúp gì được cho bạn?"],
      ["B", "Hi, my laptop won't start this morning.", "Chào, sáng nay laptop của tôi không khởi động được."],
      ["A", "Is the power cable plugged in properly?", "Dây nguồn đã được cắm đúng chưa?"],
      ["B", "Yes, and the battery light is on, but the screen is black.", "Rồi, đèn pin có sáng nhưng màn hình đen."],
      ["A", "I see. I'll create a ticket and send an engineer to your desk.", "Tôi hiểu rồi. Tôi sẽ tạo ticket và cử kỹ sư đến chỗ bạn."],
      ["B", "Thank you. How long will it take?", "Cảm ơn bạn. Sẽ mất bao lâu?"],
      ["A", "Usually within one hour. You'll get an email with the ticket number.", "Thường là trong vòng một giờ. Bạn sẽ nhận được email kèm số ticket."]
    ]},
    { title: "Quên mật khẩu", icon: "🔑", lines: [
      ["A", "Hello, I forgot my password and I can't log in.", "Xin chào, tôi quên mật khẩu và không đăng nhập được."],
      ["B", "No problem. Can you tell me your username?", "Không sao. Bạn cho tôi biết tên đăng nhập được không?"],
      ["A", "It's linh.nguyen.", "Là linh.nguyen."],
      ["B", "Thanks. I've sent a reset link to your phone.", "Cảm ơn. Tôi đã gửi liên kết đặt lại mật khẩu đến điện thoại của bạn."],
      ["A", "I got it. Do I need a special password?", "Tôi nhận được rồi. Tôi có cần mật khẩu đặc biệt không?"],
      ["B", "Please use a strong password with at least twelve characters.", "Hãy dùng mật khẩu mạnh có ít nhất mười hai ký tự."],
      ["A", "Done. I can log in now. Thank you!", "Xong rồi. Giờ tôi đăng nhập được rồi. Cảm ơn bạn!"]
    ]},
    { title: "Cài đặt laptop mới", icon: "💻", lines: [
      ["A", "Welcome to the team! Here is your new laptop.", "Chào mừng bạn đến với nhóm! Đây là laptop mới của bạn."],
      ["B", "Thank you. Is the software already installed?", "Cảm ơn. Phần mềm đã được cài sẵn chưa?"],
      ["A", "Yes, the basic applications are ready. I'll set up your email now.", "Rồi, các ứng dụng cơ bản đã sẵn sàng. Tôi sẽ thiết lập email cho bạn ngay."],
      ["B", "Do I need to connect to the VPN from home?", "Tôi có cần kết nối VPN khi làm việc ở nhà không?"],
      ["A", "Yes. I'll install the VPN client and show you how to use it.", "Có. Tôi sẽ cài ứng dụng VPN và hướng dẫn bạn cách dùng."],
      ["B", "Great. Can I install other programs myself?", "Tuyệt. Tôi có thể tự cài các chương trình khác không?"],
      ["A", "Please send a request first. Only the administrator can install new software.", "Bạn hãy gửi yêu cầu trước. Chỉ quản trị viên mới được cài phần mềm mới."]
    ]},
    { title: "Báo mạng bị chậm", icon: "🐢", lines: [
      ["A", "The internet is very slow on the third floor.", "Mạng internet ở tầng ba rất chậm."],
      ["B", "Since when? Is it only Wi-Fi, or the cable connection too?", "Từ khi nào? Chỉ Wi-Fi hay cả mạng dây cũng chậm?"],
      ["A", "Only Wi-Fi. The cable connection is fine.", "Chỉ Wi-Fi. Mạng dây vẫn bình thường."],
      ["B", "Let me check the router. It may need a restart.", "Để tôi kiểm tra router. Có thể cần khởi động lại."],
      ["A", "Will the connection be offline during the restart?", "Mạng có bị mất trong lúc khởi động lại không?"],
      ["B", "Yes, for about three minutes. Is that OK?", "Có, khoảng ba phút. Như vậy được không?"],
      ["A", "Yes, please go ahead. Thanks for the quick help.", "Được, bạn cứ làm đi. Cảm ơn vì đã hỗ trợ nhanh."]
    ]},
    { title: "Email lừa đảo nghi ngờ", icon: "🎣", lines: [
      ["A", "I received a strange email from the bank. Is it safe?", "Tôi nhận được một email lạ từ ngân hàng. Có an toàn không?"],
      ["B", "Don't click on any link. It might be phishing.", "Đừng bấm vào bất kỳ liên kết nào. Có thể đó là lừa đảo."],
      ["A", "I haven't opened the attachment yet.", "Tôi chưa mở tệp đính kèm."],
      ["B", "Good. Please forward the email to the security team.", "Tốt. Vui lòng chuyển tiếp email cho nhóm bảo mật."],
      ["A", "Should I delete it after that?", "Sau đó tôi có nên xóa nó không?"],
      ["B", "Yes. We will check it and warn the other employees.", "Có. Chúng tôi sẽ kiểm tra và cảnh báo các nhân viên khác."],
      ["A", "Thanks. I'll report suspicious emails from now on.", "Cảm ơn. Từ giờ tôi sẽ báo cáo các email đáng ngờ."]
    ]},
    { title: "Xin cấp quyền truy cập", icon: "📂", lines: [
      ["A", "I can't open the finance folder on the shared drive.", "Tôi không mở được thư mục tài chính trên ổ đĩa dùng chung."],
      ["B", "You probably don't have permission. Have you submitted a request?", "Có lẽ bạn chưa có quyền. Bạn đã gửi yêu cầu chưa?"],
      ["A", "Not yet. What information do I need to include?", "Chưa. Tôi cần ghi những thông tin gì?"],
      ["B", "Your name, the folder path, and the reason you need access.", "Tên của bạn, đường dẫn thư mục và lý do bạn cần quyền truy cập."],
      ["A", "Does my manager have to approve it?", "Quản lý của tôi có phải duyệt không?"],
      ["B", "Yes. After the approval, we will grant access within one day.", "Có. Sau khi được duyệt, chúng tôi sẽ cấp quyền trong vòng một ngày."],
      ["A", "Understood. I'll send the request now.", "Tôi hiểu rồi. Tôi sẽ gửi yêu cầu ngay."]
    ]},
    { title: "Sao lưu và khôi phục dữ liệu", icon: "💾", lines: [
      ["A", "I deleted an important file by mistake. Can you restore it?", "Tôi lỡ xóa một tệp quan trọng. Bạn khôi phục giúp được không?"],
      ["B", "Maybe. When did you delete it?", "Có thể. Bạn xóa nó khi nào?"],
      ["A", "Yesterday afternoon. It was in the shared folder.", "Chiều hôm qua. Nó nằm trong thư mục dùng chung."],
      ["B", "We run a backup every night, so I can restore last night's version.", "Chúng tôi sao lưu mỗi đêm nên tôi có thể khôi phục phiên bản đêm qua."],
      ["A", "That would be great. Will it take long?", "Vậy thì tuyệt quá. Có lâu không?"],
      ["B", "About thirty minutes. I'll tell you when the recovery is finished.", "Khoảng ba mươi phút. Tôi sẽ báo khi việc phục hồi xong."],
      ["A", "Thank you. From now on I'll save my files to the cloud.", "Cảm ơn bạn. Từ giờ tôi sẽ lưu tệp lên đám mây."]
    ]}
  ]
});
