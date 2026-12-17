/* Tiếng Anh cho dân IT – cấp 2: IT System nâng cao */
DATA.levels.push({
  id: "it2", name: "🛠️ IT System", icon: "🛠️", kids: false, desc: "Tiếng Anh cho quản trị hệ thống, hạ tầng và DevOps",
  topics: [
    { id: "servers", name: "Máy chủ và hạ tầng", icon: "🗄️", words: [
      ["data center", "trung tâm dữ liệu", "Our main data center is in Hanoi.", "Trung tâm dữ liệu chính của chúng tôi ở Hà Nội."],
      ["rack", "tủ rack", "We installed two new servers in the rack.", "Chúng tôi đã lắp hai máy chủ mới vào tủ rack."],
      ["uptime", "thời gian hoạt động liên tục", "The service had 99.9% uptime last month.", "Dịch vụ đạt 99,9% thời gian hoạt động tháng trước."],
      ["downtime", "thời gian ngừng hoạt động", "We need to keep downtime as short as possible.", "Chúng ta cần giữ thời gian ngừng hoạt động càng ngắn càng tốt."],
      ["capacity", "dung lượng, năng lực xử lý", "We are running out of storage capacity.", "Chúng ta sắp hết dung lượng lưu trữ."],
      ["redundancy", "tính dự phòng", "Power redundancy protects us from sudden outages.", "Dự phòng nguồn điện bảo vệ chúng ta khỏi sự cố mất điện đột ngột."],
      ["failover", "chuyển đổi dự phòng", "The failover to the backup server took ten seconds.", "Việc chuyển đổi dự phòng sang máy chủ backup mất mười giây."],
      ["high availability", "tính sẵn sàng cao", "This cluster is designed for high availability.", "Cụm này được thiết kế để có tính sẵn sàng cao."],
      ["bare metal", "máy chủ vật lý (không ảo hóa)", "The database runs on bare metal for better performance.", "Cơ sở dữ liệu chạy trên máy chủ vật lý để có hiệu năng tốt hơn."],
      ["provisioning", "cấp phát tài nguyên", "Server provisioning now takes less than an hour.", "Việc cấp phát máy chủ giờ chỉ mất chưa đến một giờ."]
    ]},
    { id: "network-adv", name: "Mạng nâng cao", icon: "🔌", words: [
      ["subnet", "mạng con", "Each department has its own subnet.", "Mỗi phòng ban có một mạng con riêng."],
      ["gateway", "cổng kết nối (gateway)", "The default gateway is not responding.", "Gateway mặc định không phản hồi."],
      ["load balancer", "bộ cân bằng tải", "The load balancer distributes traffic across three servers.", "Bộ cân bằng tải phân phối lưu lượng cho ba máy chủ."],
      ["DNS record", "bản ghi DNS", "I updated the DNS record this morning.", "Sáng nay tôi đã cập nhật bản ghi DNS."],
      ["latency", "độ trễ", "Network latency between the two sites is too high.", "Độ trễ mạng giữa hai site quá cao."],
      ["packet loss", "mất gói tin", "We are seeing packet loss on the VPN link.", "Chúng tôi đang thấy tình trạng mất gói tin trên đường VPN."],
      ["proxy", "máy chủ proxy", "All outbound traffic goes through the proxy.", "Toàn bộ lưu lượng đi ra đều qua proxy."],
      ["VLAN", "mạng LAN ảo (VLAN)", "The cameras are on a separate VLAN.", "Các camera nằm trên một VLAN riêng."],
      ["routing", "định tuyến", "There is a routing problem between the two networks.", "Có sự cố định tuyến giữa hai mạng."],
      ["port forwarding", "chuyển tiếp cổng", "We set up port forwarding on the firewall.", "Chúng tôi đã cấu hình chuyển tiếp cổng trên tường lửa."]
    ]},
    { id: "database", name: "Cơ sở dữ liệu", icon: "🗃️", words: [
      ["query", "truy vấn", "This query takes too long to run.", "Truy vấn này chạy quá lâu."],
      ["index", "chỉ mục", "We added an index to speed up the search.", "Chúng tôi đã thêm chỉ mục để tìm kiếm nhanh hơn."],
      ["table", "bảng dữ liệu", "The customer table has two million rows.", "Bảng khách hàng có hai triệu dòng."],
      ["replication", "sao chép dữ liệu (replication)", "Database replication is running between the two sites.", "Quá trình sao chép cơ sở dữ liệu đang chạy giữa hai site."],
      ["transaction", "giao dịch", "The transaction failed and was rolled back.", "Giao dịch thất bại và đã được hoàn tác."],
      ["schema", "lược đồ cơ sở dữ liệu", "We need to change the database schema.", "Chúng ta cần thay đổi lược đồ cơ sở dữ liệu."],
      ["deadlock", "khóa chết (deadlock)", "A deadlock caused the application to hang.", "Một deadlock đã khiến ứng dụng bị treo."],
      ["retention", "thời gian lưu giữ", "Our backup retention is thirty days.", "Thời gian lưu giữ bản sao lưu của chúng tôi là ba mươi ngày."],
      ["slow query", "truy vấn chậm", "The slow query log shows several problems.", "Nhật ký truy vấn chậm cho thấy nhiều vấn đề."],
      ["primary key", "khóa chính", "Every table must have a primary key.", "Mỗi bảng đều phải có khóa chính."]
    ]},
    { id: "devops", name: "Triển khai và DevOps", icon: "🚀", words: [
      ["deployment", "việc triển khai", "The deployment finished without any errors.", "Việc triển khai đã hoàn tất mà không có lỗi nào."],
      ["release", "phát hành", "The next release is planned for Thursday.", "Bản phát hành tiếp theo được lên kế hoạch vào thứ Năm."],
      ["pipeline", "đường ống CI/CD (pipeline)", "The pipeline failed at the test stage.", "Pipeline bị lỗi ở bước kiểm thử."],
      ["build", "bản dựng; biên dịch", "The build takes about ten minutes.", "Quá trình build mất khoảng mười phút."],
      ["rollback", "hoàn tác về bản trước", "We performed a rollback after the release failed.", "Chúng tôi đã hoàn tác về bản trước sau khi bản phát hành thất bại."],
      ["staging", "môi trường thử nghiệm (staging)", "Please test the change in staging first.", "Hãy thử thay đổi này trên môi trường staging trước."],
      ["production", "môi trường vận hành thật", "Never change production without approval.", "Đừng bao giờ thay đổi môi trường thật khi chưa được duyệt."],
      ["environment", "môi trường", "The test environment is different from production.", "Môi trường kiểm thử khác với môi trường thật."],
      ["repository", "kho mã nguồn", "All scripts are stored in the repository.", "Tất cả các script được lưu trong kho mã nguồn."],
      ["automation", "tự động hóa", "Automation saves us several hours every week.", "Tự động hóa giúp chúng tôi tiết kiệm vài giờ mỗi tuần."]
    ]},
    { id: "monitoring", name: "Giám sát và nhật ký", icon: "📈", words: [
      ["monitoring", "giám sát", "Monitoring shows that memory usage is rising.", "Hệ thống giám sát cho thấy mức dùng bộ nhớ đang tăng."],
      ["alert", "cảnh báo", "We received an alert at three in the morning.", "Chúng tôi nhận được một cảnh báo lúc ba giờ sáng."],
      ["threshold", "ngưỡng", "The alert triggers when CPU usage passes the threshold.", "Cảnh báo được kích hoạt khi mức dùng CPU vượt ngưỡng."],
      ["log", "nhật ký (log)", "Let's check the application log for errors.", "Hãy kiểm tra nhật ký ứng dụng xem có lỗi không."],
      ["metric", "chỉ số đo lường", "Response time is our most important metric.", "Thời gian phản hồi là chỉ số quan trọng nhất của chúng tôi."],
      ["dashboard", "bảng điều khiển (dashboard)", "The dashboard shows the status of all services.", "Dashboard hiển thị trạng thái của tất cả các dịch vụ."],
      ["trace", "truy vết", "We used a trace to find the slow service.", "Chúng tôi dùng truy vết để tìm dịch vụ chậm."],
      ["health check", "kiểm tra tình trạng hoạt động", "The health check failed on two nodes.", "Việc kiểm tra tình trạng hoạt động bị lỗi trên hai node."],
      ["CPU usage", "mức sử dụng CPU", "CPU usage reached ninety percent.", "Mức sử dụng CPU đã đạt chín mươi phần trăm."],
      ["spike", "đột biến tăng vọt", "There was a spike in traffic after the campaign.", "Lưu lượng truy cập tăng vọt sau chiến dịch."]
    ]},
    { id: "incident", name: "Quản lý sự cố", icon: "🚨", words: [
      ["incident", "sự cố", "We are handling a major incident right now.", "Hiện chúng tôi đang xử lý một sự cố lớn."],
      ["outage", "sự cố gián đoạn dịch vụ", "The outage lasted about forty minutes.", "Sự cố gián đoạn kéo dài khoảng bốn mươi phút."],
      ["root cause", "nguyên nhân gốc", "We still don't know the root cause.", "Chúng tôi vẫn chưa biết nguyên nhân gốc."],
      ["impact", "mức độ ảnh hưởng", "What is the impact on our customers?", "Khách hàng của chúng ta bị ảnh hưởng ở mức nào?"],
      ["mitigation", "biện pháp giảm thiểu", "The mitigation was to move traffic to the backup site.", "Biện pháp giảm thiểu là chuyển lưu lượng sang site dự phòng."],
      ["severity", "mức độ nghiêm trọng", "This incident has severity one.", "Sự cố này có mức độ nghiêm trọng cấp một."],
      ["postmortem", "báo cáo sau sự cố (postmortem)", "We will write a postmortem after the incident.", "Chúng tôi sẽ viết báo cáo postmortem sau sự cố."],
      ["escalation", "việc chuyển cấp xử lý", "Please follow the escalation process.", "Vui lòng làm theo quy trình chuyển cấp xử lý."],
      ["SLA", "cam kết chất lượng dịch vụ (SLA)", "We must meet the SLA for this customer.", "Chúng ta phải đáp ứng SLA của khách hàng này."],
      ["on-call", "trực sự cố", "I'm on-call this weekend.", "Cuối tuần này tôi trực sự cố."]
    ]},
    { id: "security-adv", name: "Bảo mật hệ thống", icon: "🔐", words: [
      ["vulnerability", "lỗ hổng bảo mật", "A critical vulnerability was found in the web server.", "Một lỗ hổng nghiêm trọng đã được phát hiện trên máy chủ web."],
      ["patch management", "quản lý bản vá", "Patch management is part of our monthly routine.", "Quản lý bản vá là một phần công việc hằng tháng của chúng tôi."],
      ["penetration test", "kiểm thử xâm nhập", "An external company will run a penetration test.", "Một công ty bên ngoài sẽ thực hiện kiểm thử xâm nhập."],
      ["audit", "kiểm toán, đánh giá", "The security audit starts next week.", "Đợt kiểm toán bảo mật bắt đầu vào tuần sau."],
      ["least privilege", "nguyên tắc đặc quyền tối thiểu", "We follow the principle of least privilege.", "Chúng tôi tuân theo nguyên tắc đặc quyền tối thiểu."],
      ["certificate", "chứng chỉ số", "The SSL certificate expires in five days.", "Chứng chỉ SSL sẽ hết hạn sau năm ngày."],
      ["encryption", "mã hóa", "All data is protected by encryption.", "Toàn bộ dữ liệu được bảo vệ bằng mã hóa."],
      ["intrusion", "xâm nhập trái phép", "The system detected an intrusion attempt.", "Hệ thống đã phát hiện một nỗ lực xâm nhập trái phép."],
      ["compliance", "sự tuân thủ quy định", "We need to prove compliance with the security policy.", "Chúng ta cần chứng minh sự tuân thủ chính sách bảo mật."],
      ["access control", "kiểm soát truy cập", "Strong access control reduces the risk.", "Kiểm soát truy cập chặt chẽ làm giảm rủi ro."]
    ]},
    { id: "change", name: "Quản lý thay đổi", icon: "📝", words: [
      ["change request", "yêu cầu thay đổi", "Please submit a change request first.", "Vui lòng gửi yêu cầu thay đổi trước."],
      ["approval", "sự phê duyệt", "We are waiting for approval from the manager.", "Chúng tôi đang chờ quản lý phê duyệt."],
      ["maintenance window", "khung giờ bảo trì", "The maintenance window is Sunday from 1 a.m. to 3 a.m.", "Khung giờ bảo trì là Chủ nhật từ 1 giờ đến 3 giờ sáng."],
      ["impact analysis", "phân tích tác động", "We did an impact analysis before the migration.", "Chúng tôi đã phân tích tác động trước khi di chuyển hệ thống."],
      ["downtime notice", "thông báo ngừng dịch vụ", "We sent a downtime notice to all users.", "Chúng tôi đã gửi thông báo ngừng dịch vụ đến tất cả người dùng."],
      ["rollback plan", "kế hoạch hoàn tác", "Every change needs a rollback plan.", "Mọi thay đổi đều cần có kế hoạch hoàn tác."],
      ["change freeze", "thời gian đóng băng thay đổi", "There is a change freeze during the holiday.", "Có thời gian đóng băng thay đổi trong kỳ nghỉ lễ."],
      ["stakeholder", "bên liên quan", "We informed all stakeholders about the change.", "Chúng tôi đã thông báo cho tất cả bên liên quan về thay đổi."],
      ["sign-off", "sự xác nhận chấp thuận", "We need the final sign-off before we go live.", "Chúng ta cần xác nhận chấp thuận cuối cùng trước khi đưa vào chạy thật."],
      ["go live", "đưa vào hoạt động chính thức", "The new system will go live on Monday.", "Hệ thống mới sẽ đi vào hoạt động chính thức vào thứ Hai."]
    ]},
    { id: "cloud-virt", name: "Ảo hóa, container và đám mây", icon: "☁️", words: [
      ["virtual machine", "máy ảo", "We run twenty virtual machines on this host.", "Chúng tôi chạy hai mươi máy ảo trên máy chủ này."],
      ["hypervisor", "phần mềm ảo hóa (hypervisor)", "The hypervisor needs a security update.", "Phần mềm ảo hóa cần được cập nhật bảo mật."],
      ["container", "container", "Each service runs in its own container.", "Mỗi dịch vụ chạy trong một container riêng."],
      ["cluster", "cụm máy chủ", "The cluster has five nodes.", "Cụm máy chủ có năm node."],
      ["orchestration", "điều phối (orchestration)", "Container orchestration makes scaling much easier.", "Điều phối container giúp việc mở rộng dễ hơn rất nhiều."],
      ["scale up", "nâng cấu hình máy", "We decided to scale up the database server.", "Chúng tôi quyết định nâng cấu hình máy chủ cơ sở dữ liệu."],
      ["scale out", "mở rộng thêm máy", "We can scale out by adding more nodes.", "Chúng ta có thể mở rộng bằng cách thêm các node."],
      ["instance", "phiên bản máy chạy (instance)", "Please stop the unused instance to save cost.", "Vui lòng dừng instance không dùng để tiết kiệm chi phí."],
      ["snapshot", "ảnh chụp trạng thái (snapshot)", "Take a snapshot before you change the configuration.", "Hãy tạo snapshot trước khi thay đổi cấu hình."],
      ["region", "khu vực đặt hạ tầng đám mây", "We host the service in the Singapore region.", "Chúng tôi đặt dịch vụ ở khu vực Singapore."]
    ]},
    { id: "collab", name: "Làm việc với developer", icon: "👥", words: [
      ["pull request", "yêu cầu gộp mã (pull request)", "I opened a pull request for the script changes.", "Tôi đã mở một pull request cho các thay đổi của script."],
      ["code review", "đánh giá mã nguồn", "Please finish the code review today.", "Vui lòng hoàn thành việc đánh giá mã nguồn trong hôm nay."],
      ["requirement", "yêu cầu (nghiệp vụ, kỹ thuật)", "The requirements are not clear yet.", "Các yêu cầu vẫn chưa rõ ràng."],
      ["backlog", "danh sách công việc tồn đọng", "This task is still in the backlog.", "Công việc này vẫn nằm trong danh sách tồn đọng."],
      ["sprint", "chu kỳ làm việc (sprint)", "We will finish this in the next sprint.", "Chúng tôi sẽ hoàn thành việc này trong sprint tới."],
      ["stand-up", "họp đứng hằng ngày (stand-up)", "The stand-up starts at nine every morning.", "Cuộc họp stand-up bắt đầu lúc chín giờ mỗi sáng."],
      ["blocker", "vấn đề đang chặn tiến độ", "My only blocker is the missing access.", "Vấn đề duy nhất đang chặn tôi là thiếu quyền truy cập."],
      ["bug report", "báo cáo lỗi", "Please add logs to the bug report.", "Vui lòng đính kèm nhật ký vào báo cáo lỗi."],
      ["handover", "bàn giao", "The handover to the new team is next week.", "Việc bàn giao cho nhóm mới diễn ra vào tuần sau."],
      ["dependency", "sự phụ thuộc", "This service has a dependency on the database.", "Dịch vụ này phụ thuộc vào cơ sở dữ liệu."]
    ]},
    { id: "vendor", name: "Nhà cung cấp và dự án", icon: "📦", words: [
      ["vendor", "nhà cung cấp", "We are changing our storage vendor.", "Chúng tôi đang đổi nhà cung cấp hệ thống lưu trữ."],
      ["contract", "hợp đồng", "The support contract ends in December.", "Hợp đồng hỗ trợ kết thúc vào tháng Mười hai."],
      ["quotation", "bảng báo giá", "Could you send us a quotation for ten servers?", "Bạn có thể gửi cho chúng tôi bảng báo giá cho mười máy chủ không?"],
      ["warranty", "bảo hành", "The warranty covers hardware failures for three years.", "Bảo hành bao gồm các lỗi phần cứng trong ba năm."],
      ["renewal", "gia hạn", "The license renewal is due next month.", "Việc gia hạn bản quyền đến hạn vào tháng sau."],
      ["deliverable", "sản phẩm bàn giao", "The main deliverable is the migration report.", "Sản phẩm bàn giao chính là báo cáo di chuyển hệ thống."],
      ["milestone", "cột mốc", "We reached the first milestone on time.", "Chúng tôi đã đạt cột mốc đầu tiên đúng hạn."],
      ["budget", "ngân sách", "We have a limited budget for new hardware.", "Chúng tôi có ngân sách hạn chế cho phần cứng mới."],
      ["procurement", "mua sắm", "Procurement usually takes about two weeks.", "Việc mua sắm thường mất khoảng hai tuần."],
      ["support agreement", "thỏa thuận hỗ trợ", "Our support agreement includes 24/7 service.", "Thỏa thuận hỗ trợ của chúng tôi bao gồm dịch vụ 24/7."]
    ]}
  ],
  dialogues: [
    { title: "Họp xử lý sự cố", icon: "🚨", lines: [
      ["A", "The payment service is down. What is the impact?", "Dịch vụ thanh toán đang ngừng hoạt động. Mức độ ảnh hưởng thế nào?"],
      ["B", "All customers are affected. We have severity one.", "Tất cả khách hàng đều bị ảnh hưởng. Đây là sự cố cấp một."],
      ["A", "Do we know the root cause yet?", "Chúng ta đã biết nguyên nhân gốc chưa?"],
      ["B", "Not yet. The logs show many database timeouts.", "Chưa. Nhật ký cho thấy nhiều lần quá thời gian chờ ở cơ sở dữ liệu."],
      ["A", "Let's start the mitigation. Can we fail over to the backup site?", "Hãy bắt đầu biện pháp giảm thiểu. Chúng ta chuyển sang site dự phòng được không?"],
      ["B", "Yes, I'll start the failover now. It should take about ten minutes.", "Được, tôi sẽ bắt đầu chuyển đổi ngay. Sẽ mất khoảng mười phút."],
      ["A", "Please update the status page and keep me informed.", "Vui lòng cập nhật trang trạng thái và báo cho tôi liên tục."],
      ["B", "Understood. I'll write the first update in five minutes.", "Tôi hiểu rồi. Năm phút nữa tôi sẽ viết bản cập nhật đầu tiên."]
    ]},
    { title: "Xin duyệt thay đổi", icon: "📝", lines: [
      ["A", "I'd like to submit a change request to upgrade the database server.", "Tôi muốn gửi yêu cầu thay đổi để nâng cấp máy chủ cơ sở dữ liệu."],
      ["B", "Have you done the impact analysis?", "Bạn đã phân tích tác động chưa?"],
      ["A", "Yes. The downtime will be about thirty minutes.", "Rồi. Thời gian ngừng dịch vụ khoảng ba mươi phút."],
      ["B", "Do you have a rollback plan?", "Bạn đã có kế hoạch hoàn tác chưa?"],
      ["A", "Yes. We will take a snapshot before the upgrade.", "Có. Chúng tôi sẽ tạo snapshot trước khi nâng cấp."],
      ["B", "Good. Please use the Sunday maintenance window.", "Tốt. Hãy dùng khung giờ bảo trì vào Chủ nhật."],
      ["A", "Understood. I'll send the downtime notice to all stakeholders.", "Tôi hiểu rồi. Tôi sẽ gửi thông báo ngừng dịch vụ cho tất cả bên liên quan."]
    ]},
    { title: "Họp stand-up hằng ngày", icon: "🧍", lines: [
      ["A", "Good morning, everyone. Let's start the stand-up. What did you do yesterday?", "Chào buổi sáng mọi người. Bắt đầu họp stand-up nhé. Hôm qua bạn đã làm gì?"],
      ["B", "I finished the monitoring dashboard and fixed two alerts.", "Tôi đã hoàn thành dashboard giám sát và sửa hai cảnh báo."],
      ["A", "Great. What are you working on today?", "Tốt. Hôm nay bạn làm gì?"],
      ["B", "I'll review the pull request for the backup script.", "Tôi sẽ xem pull request của script sao lưu."],
      ["A", "Do you have any blockers?", "Bạn có vấn đề nào đang chặn tiến độ không?"],
      ["B", "Yes, I still don't have access to the production server.", "Có, tôi vẫn chưa có quyền truy cập máy chủ vận hành thật."],
      ["A", "I'll ask the security team to approve it today.", "Tôi sẽ nhờ nhóm bảo mật duyệt trong hôm nay."]
    ]},
    { title: "Lên kế hoạch triển khai", icon: "🚀", lines: [
      ["A", "When can we deploy the new version to production?", "Khi nào chúng ta có thể triển khai phiên bản mới lên môi trường thật?"],
      ["B", "After the tests pass in staging. We plan to release on Thursday night.", "Sau khi các bài kiểm thử đạt trên staging. Chúng tôi dự định phát hành vào đêm thứ Năm."],
      ["A", "Is the pipeline stable now?", "Pipeline hiện đã ổn định chưa?"],
      ["B", "Yes, the last five builds were successful.", "Rồi, năm bản build gần nhất đều thành công."],
      ["A", "What is the rollback plan if something goes wrong?", "Kế hoạch hoàn tác thế nào nếu có sự cố?"],
      ["B", "We can go back to the previous version in about five minutes.", "Chúng ta có thể quay lại phiên bản trước trong khoảng năm phút."],
      ["A", "Perfect. Let's get the final sign-off from the manager.", "Tuyệt. Hãy xin quản lý xác nhận chấp thuận cuối cùng."]
    ]},
    { title: "Tìm nguyên nhân gốc", icon: "🔎", lines: [
      ["A", "The website was slow for an hour yesterday. Do you know why?", "Hôm qua website chậm trong một giờ. Bạn có biết vì sao không?"],
      ["B", "I checked the metrics. CPU usage on the database was close to one hundred percent.", "Tôi đã xem các chỉ số. Mức dùng CPU của cơ sở dữ liệu gần một trăm phần trăm."],
      ["A", "What caused the spike?", "Cái gì gây ra đợt tăng vọt đó?"],
      ["B", "A slow query from the new report feature.", "Một truy vấn chậm từ tính năng báo cáo mới."],
      ["A", "Can we add an index to fix it?", "Chúng ta thêm chỉ mục để khắc phục được không?"],
      ["B", "Yes, I tested it in staging and the query is ten times faster.", "Được, tôi đã thử trên staging và truy vấn nhanh gấp mười lần."],
      ["A", "Good. Please include this in the postmortem.", "Tốt. Hãy đưa việc này vào báo cáo postmortem."]
    ]},
    { title: "Trao đổi với nhà cung cấp", icon: "🤝", lines: [
      ["A", "Thank you for joining the call. We'd like to renew our support contract.", "Cảm ơn bạn đã tham gia cuộc gọi. Chúng tôi muốn gia hạn hợp đồng hỗ trợ."],
      ["B", "Of course. Would you like to keep the same support level?", "Dĩ nhiên. Bạn có muốn giữ nguyên mức hỗ trợ như cũ không?"],
      ["A", "We need 24/7 support and a response time of one hour for critical issues.", "Chúng tôi cần hỗ trợ 24/7 và thời gian phản hồi một giờ cho sự cố nghiêm trọng."],
      ["B", "That's possible. I'll send you a quotation by tomorrow.", "Việc đó khả thi. Ngày mai tôi sẽ gửi bảng báo giá cho bạn."],
      ["A", "Does the price include the hardware warranty?", "Giá đã bao gồm bảo hành phần cứng chưa?"],
      ["B", "Yes, the warranty is included for three years.", "Rồi, bảo hành ba năm đã được bao gồm."],
      ["A", "Great. Our budget is limited, so please check for a discount.", "Tốt. Ngân sách của chúng tôi hạn chế nên bạn hãy xem có giảm giá được không."]
    ]},
    { title: "Kiểm toán bảo mật", icon: "🔐", lines: [
      ["A", "The auditor wants to see our access control policy.", "Kiểm toán viên muốn xem chính sách kiểm soát truy cập của chúng ta."],
      ["B", "I have it ready. We follow the principle of least privilege.", "Tôi đã chuẩn bị sẵn. Chúng ta tuân theo nguyên tắc đặc quyền tối thiểu."],
      ["A", "Did we fix the vulnerabilities from the last penetration test?", "Chúng ta đã sửa các lỗ hổng từ đợt kiểm thử xâm nhập trước chưa?"],
      ["B", "Most of them. Two medium issues are still open.", "Phần lớn rồi. Còn hai vấn đề mức trung bình chưa xử lý."],
      ["A", "When will they be patched?", "Khi nào chúng sẽ được vá?"],
      ["B", "In this Sunday's maintenance window.", "Trong khung giờ bảo trì Chủ nhật này."],
      ["A", "Please document everything for the compliance report.", "Hãy ghi lại mọi việc cho báo cáo tuân thủ."]
    ]},
    { title: "Bàn giao ca trực", icon: "🌙", lines: [
      ["A", "Hi, I'm taking over the on-call shift. Is there anything I should know?", "Chào, tôi nhận ca trực. Có gì tôi cần biết không?"],
      ["B", "There was a minor outage this afternoon, but it's resolved now.", "Chiều nay có một sự cố gián đoạn nhỏ nhưng hiện đã xử lý xong."],
      ["A", "What was the cause?", "Nguyên nhân là gì?"],
      ["B", "A full disk on the log server. I cleaned it up and added an alert.", "Ổ đĩa đầy trên máy chủ nhật ký. Tôi đã dọn dẹp và thêm một cảnh báo."],
      ["A", "Are there any planned changes tonight?", "Tối nay có thay đổi nào đã lên kế hoạch không?"],
      ["B", "Yes, a certificate renewal at eleven. The steps are in the ticket.", "Có, gia hạn chứng chỉ lúc mười một giờ. Các bước nằm trong ticket."],
      ["A", "Thanks for the handover. Have a good evening.", "Cảm ơn bạn đã bàn giao. Chúc bạn buổi tối vui vẻ."]
    ]}
  ]
});
