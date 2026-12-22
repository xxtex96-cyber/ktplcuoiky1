// ÔN TẬP KTCKI (2026 - 2027) — Giáo dục Kinh tế và Pháp luật 12
// Phần I: 50 câu Trắc nghiệm nhiều phương án lựa chọn (Chủ đề 2 + Chủ đề 3)
const PASSAGE_C2_18_19 =
  "Năm 2023 đánh dấu nhiều cột mốc đáng chú ý trong tiến trình hội nhập kinh tế quốc tế của Việt Nam. Bên cạnh việc triển khai 15 Hiệp định thương mại tự do (FTA), Việt Nam đã ký FTA song phương với Israel (VIFTA) và kết thúc đàm phán với UAE, mở ra cánh cửa vào thị trường Trung Đông với quy mô GDP khoảng 2.000 tỉ USD.";

const PASSAGE_C2_23_24 =
  "Diễn đàn hợp tác kinh tế là hình thức hội nhập kinh tế quốc tế hình thành từ thập niên 80 thế kỉ XX, tiêu biểu như Diễn đàn hợp tác kinh tế châu Á – Thái Bình Dương (APEC) và Diễn đàn hợp tác Á – Âu (ASEM). Các nước tham gia không chịu cam kết ràng buộc bắt buộc mà hoạt động trên tinh thần định hướng, khuyến nghị, linh hoạt và tự nguyện nhằm tự do hóa, thuận lợi hóa thương mại và đầu tư, đồng thời giải quyết các vấn đề kinh tế – xã hội chung của khu vực.";

const PASSAGE_C3_6_8 =
  "Chia sẻ về việc tham gia BHXH tự nguyện, chị D kể trước đây làm công nhân chị đã đóng BHXH bắt buộc suốt 10 năm; sau khi nghỉ việc ở nhà bán hàng ăn, công việc vất vả, thức khuya dậy sớm khiến sức khỏe giảm sút nên chị quyết định tham gia BHXH tự nguyện (đến nay đã đóng được 5 năm, mỗi quý hơn 600 nghìn đồng) cùng với BHYT hộ gia đình. Chị xúc động cho biết bản thân vừa trải qua ca mổ u nên càng thấy rõ giá trị của các loại hình bảo hiểm Nhà nước khi ốm đau và lúc về già.";

const QUESTIONS_DATA = [
  // ===== CHỦ ĐỀ 2: HỘI NHẬP KINH TẾ QUỐC TẾ (25 câu) =====
  {
    id: 1,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Theo Hiến pháp và pháp luật Việt Nam, hội nhập kinh tế quốc tế phải gắn liền với việc bảo vệ?",
    options: [
      "Độc lập, chủ quyền và lợi ích quốc gia, dân tộc.",
      "Lợi nhuận tuyệt đối của các tập đoàn nước ngoài.",
      "Các bí mật quốc phòng cho nước láng giềng.",
      "Quyền được vi phạm pháp luật quốc tế."
    ],
    answer: 0
  },
  {
    id: 2,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Việc Việt Nam ký kết Hiệp định thương mại tự do với Liên minh châu Âu (EVFTA) là hình thức hội nhập?",
    options: [
      "Song phương giữa hai cá nhân.",
      "Hội nhập khu vực (giữa một nước và một khối kinh tế).",
      "Hội nhập toàn cầu bắt buộc.",
      "Hội nhập kinh tế tập trung."
    ],
    answer: 1
  },
  {
    id: 3,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Hoạt động nào dưới đây đóng góp vào nguồn ngoại tệ cho đất nước?",
    options: [
      "Mua máy móc từ nước ngoài về.",
      "Đi du lịch nước ngoài và chi tiêu nhiều tiền.",
      "Lượng kiều hối gửi về từ người lao động Việt Nam ở nước ngoài.",
      "Vay nợ từ các ngân hàng tư nhân quốc tế."
    ],
    answer: 2
  },
  {
    id: 4,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Vốn viện trợ không hoàn lại hoặc vốn vay ưu đãi từ các quốc gia và tổ chức quốc tế được gọi là?",
    options: [
      "Vốn FDI.",
      "Vốn ODA.",
      "Vốn tín dụng đen.",
      "Vốn điều lệ doanh nghiệp."
    ],
    answer: 1
  },
  {
    id: 5,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Việc người Việt Nam đi lao động có thời hạn ở nước ngoài thuộc hoạt động nào?",
    options: [
      "Đầu tư trực tiếp nước ngoài.",
      "Các dịch vụ thu ngoại tệ.",
      "Nhập khẩu hàng hóa tiêu dùng.",
      "Trợ cấp xã hội quốc tế."
    ],
    answer: 1
  },
  {
    id: 6,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Việt Nam thực hiện đường lối đối ngoại nào trong quá trình hội nhập?",
    options: [
      "Độc lập, tự chủ, đa phương hóa, đa dạng hóa quan hệ.",
      "Chỉ quan hệ với các nước có cùng thể chế chính trị.",
      "Liên minh quân sự với các nước lớn để phát triển kinh tế.",
      "Đóng cửa thị trường để bảo vệ sản xuất trong nước."
    ],
    answer: 0
  },
  {
    id: 7,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Hội nhập kinh tế quốc tế là quá trình một quốc gia thực hiện gắn kết nền kinh tế của mình với nền kinh tế thế giới dựa trên cơ sở nào?",
    options: [
      "Sự áp đặt của các nước lớn.",
      "Sự chia sẻ lợi ích giữa các bên tham gia.",
      "Việc xóa bỏ hoàn toàn chủ quyền quốc gia.",
      "Sự hỗ trợ miễn phí từ các tổ chức quốc tế."
    ],
    answer: 1
  },
  {
    id: 8,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Trách nhiệm của công dân trong hội nhập kinh tế quốc tế là?",
    options: [
      "Tìm cách ngăn cản hàng ngoại vào Việt Nam.",
      "Chủ động học tập, bồi dưỡng kiến thức, kỹ năng và ngoại ngữ.",
      "Chỉ sử dụng hàng hóa nước ngoài để sành điệu.",
      "Không cần quan tâm vì đó là việc của Nhà nước."
    ],
    answer: 1
  },
  {
    id: 9,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Việc Nhà nước cải cách thủ tục hành chính, tạo môi trường kinh doanh thông thoáng nhằm mục đích gì trong hội nhập?",
    options: [
      "Thu hút đầu tư nước ngoài và thúc đẩy kinh doanh trong nước.",
      "Để các doanh nghiệp nước ngoài quản lí thay Nhà nước.",
      "Để tăng số lượng cán bộ công chức địa phương.",
      "Để hạn chế sự phát triển của doanh nghiệp tư nhân."
    ],
    answer: 0
  },
  {
    id: 10,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Hội nhập kinh tế quốc tế góp phần gì vào vấn đề việc làm tại Việt Nam?",
    options: [
      "Làm tăng tỉ lệ người thất nghiệp.",
      "Tạo thêm nhiều cơ hội việc làm mới và nâng cao thu nhập cho người lao động.",
      "Buộc mọi người lao động phải đi nước ngoài hết.",
      "Chỉ tạo việc làm cho những người có quan hệ thân thiết."
    ],
    answer: 1
  },
  {
    id: 11,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Khi Việt Nam tham gia vào chuỗi cung ứng toàn cầu, điều đó chứng tỏ?",
    options: [
      "Nền kinh tế Việt Nam ngày càng gắn kết sâu rộng với kinh tế thế giới.",
      "Việt Nam đã trở thành nước giàu nhất thế giới.",
      "Việt Nam không còn cần sản xuất nông nghiệp nữa.",
      "Các doanh nghiệp Việt Nam đã thâu tóm toàn bộ thị trường thế giới."
    ],
    answer: 0
  },
  {
    id: 12,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Nhân tố nào dưới đây thúc đẩy sự hình thành và phát triển của hội nhập kinh tế quốc tế?",
    options: [
      "Sự phát triển mạnh mẽ của khoa học – kĩ thuật và phân công lao động.",
      "Việc các quốc gia muốn đóng cửa thị trường nội địa.",
      "Sự sụt giảm của nhu cầu trao đổi hàng hóa toàn cầu.",
      "Ý muốn chủ quan của một cá nhân duy nhất."
    ],
    answer: 0
  },
  {
    id: 13,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Đối với các nước đang phát triển như Việt Nam, hội nhập kinh tế quốc tế là cơ hội để?",
    options: [
      "Trở thành nước có nợ công cao nhất.",
      "Tiếp cận vốn, công nghệ và thu hẹp khoảng cách phát triển.",
      "Ngừng sản xuất hàng hóa trong nước.",
      "Phụ thuộc hoàn toàn vào viện trợ nước ngoài."
    ],
    answer: 1
  },
  {
    id: 14,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Sự liên kết hợp tác giữa hai quốc gia dựa trên nguyên tắc bình đẳng, cùng có lợi được gọi là?",
    options: [
      "Hội nhập đa phương.",
      "Hội nhập song phương.",
      "Hội nhập khu vực.",
      "Hội nhập toàn cầu."
    ],
    answer: 1
  },
  {
    id: 15,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Hội nhập kinh tế khu vực là quá trình liên kết giữa các quốc gia dựa trên sự tương đồng về?",
    options: [
      "Địa lí, văn hóa, xã hội hoặc có chung mục tiêu phát triển.",
      "Hệ thống pháp luật tuyệt đối giống nhau.",
      "Việc sử dụng chung một ngôn ngữ duy nhất.",
      "Tỉ lệ lạm phát hằng năm bằng 0."
    ],
    answer: 0
  },
  {
    id: 16,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Tổ chức Thương mại Thế giới (WTO) là ví dụ điển hình cho hình thức hội nhập nào?",
    options: [
      "Hội nhập song phương.",
      "Hội nhập tiểu vùng.",
      "Hội nhập toàn cầu.",
      "Hội nhập nội bộ doanh nghiệp."
    ],
    answer: 2
  },
  {
    id: 17,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Để thành lập và tham gia Hiệp định Đối tác Toàn diện và Tiến bộ Xuyên Thái Bình Dương (CPTPP), các quốc gia phải cam kết thực hiện điều gì?",
    options: [
      "Từ chối giải quyết tranh chấp đầu tư.",
      "Từ chối giải quyết trên lĩnh vực mới.",
      "Tuân thủ toàn bộ các quy định toàn diện của CPTPP.",
      "Tuân thủ toàn bộ các thỏa ước cá nhân của mỗi bên."
    ],
    answer: 2
  },
  {
    id: 18,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    passage: PASSAGE_C2_18_19,
    question: "Việc Việt Nam tham gia hợp tác kinh tế quốc tế với Israel (VIFTA) thể hiện cấp độ nào của hội nhập kinh tế quốc tế?",
    options: [
      "Cấp độ song phương.",
      "Cấp độ đa phương.",
      "Cấp độ khu vực.",
      "Cấp độ toàn cầu."
    ],
    answer: 0
  },
  {
    id: 19,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    passage: PASSAGE_C2_18_19,
    question: "Việc Việt Nam tham gia các Hiệp định thương mại tự do (FTA) sẽ đem lại lợi ích gì?",
    options: [
      "Thu hẹp thị trường xuất, nhập khẩu.",
      "Tách biệt mối quan hệ kinh tế.",
      "Giảm nguy cơ cạnh tranh.",
      "Mở rộng thị trường xuất khẩu."
    ],
    answer: 3
  },
  {
    id: 20,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Ngày 28-7-1995, Việt Nam trở thành thành viên thứ bảy của ASEAN, đánh dấu bước đi đầu tiên của đất nước trong hành trình hội nhập khu vực và thế giới. Việc gia nhập ASEAN là biểu hiện của hình thức hội nhập kinh tế nào dưới đây?",
    options: [
      "Song phương.",
      "Toàn quốc.",
      "Khu vực.",
      "Toàn cầu."
    ],
    answer: 2
  },
  {
    id: 21,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Là hình thức xóa bỏ thuế quan và những hàng rào phi thuế quan đối với những hàng hóa, dịch vụ trong quan hệ buôn bán của các nước thành viên, đồng thời thiết lập và áp dụng một biểu thuế quan chung của các nước thành viên với các nước khác là thể hiện mức độ hội nhập kinh tế quốc tế ở mức độ",
    options: [
      "liên minh thuế quan.",
      "thỏa thuận thương mại ưu đãi.",
      "hiệp định thương mại tự do.",
      "thị trường chung."
    ],
    answer: 0
  },
  {
    id: 22,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Ngày 11/11/2011 Hiệp định Thương mại tự do Việt Nam – Chi Lê được ký kết và có hiệu lực từ ngày 1/1/2014, xét về cấp độ hợp tác đây là hình thức hợp tác",
    options: [
      "khu vực.",
      "song phương.",
      "châu lục.",
      "toàn cầu."
    ],
    answer: 1
  },
  {
    id: 23,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    passage: PASSAGE_C2_23_24,
    question: "Diễn đàn hợp tác kinh tế châu Á – Thái Bình Dương (APEC) và Diễn đàn hợp tác Á – Âu (ASEM) là những diễn đàn đi sâu giải quyết các vấn đề nào dưới đây?",
    options: [
      "Chính trị – quân sự.",
      "Kinh tế – quốc phòng.",
      "Kinh tế – thương mại.",
      "Ngoại giao – quốc phòng."
    ],
    answer: 2
  },
  {
    id: 24,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    passage: PASSAGE_C2_23_24,
    question: "Diễn đàn hợp tác kinh tế châu Á – Thái Bình Dương (APEC) và Diễn đàn hợp tác Á – Âu (ASEM) là biểu hiện của hình thức hợp tác kinh tế nào dưới đây?",
    options: [
      "Hợp tác toàn cầu.",
      "Hợp tác khu vực.",
      "Hợp tác song phương.",
      "Hợp tác quốc tế."
    ],
    answer: 1
  },
  {
    id: 25,
    topic: "Chủ đề 2: Hội nhập kinh tế quốc tế",
    question: "Nội dung nào dưới đây thể hiện mục đích của hội nhập kinh tế song phương và đa phương giữa các nước trên thế giới hiện nay?",
    options: [
      "Thúc đẩy chuyển giao vũ khí.",
      "Phân chia lợi nhuận bình quân.",
      "Phân chia lại phạm vi quyền lực.",
      "Thúc đẩy tự do hóa thương mại."
    ],
    answer: 3
  },

  // ===== CHỦ ĐỀ 3: BẢO HIỂM VÀ AN SINH XÃ HỘI (25 câu) =====
  {
    id: 26,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Bảo hiểm là một dịch vụ tài chính thông qua đó người tham gia bảo hiểm sẽ thực hiện việc gì?",
    options: [
      "Cho vay tiền để lấy lãi suất cao.",
      "Đóng phí bảo hiểm để được hưởng bồi thường hoặc chi trả khi rủi ro xảy ra.",
      "Nhận tiền trợ cấp hằng tháng mà không cần điều kiện.",
      "Gửi tiết kiệm để rút vốn bất cứ lúc nào."
    ],
    answer: 1
  },
  {
    id: 27,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Loại hình bảo hiểm nào do Nhà nước tổ chức nhằm thay thế hoặc bù đắp một phần thu nhập của người lao động khi họ bị giảm hoặc mất thu nhập do ốm đau, thai sản, tai nạn lao động...?",
    options: [
      "Bảo hiểm xã hội.",
      "Bảo hiểm thương mại.",
      "Bảo hiểm tài sản.",
      "Bảo hiểm trách nhiệm dân sự."
    ],
    answer: 0
  },
  {
    id: 28,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Hình thức bảo hiểm xã hội nào yêu cầu người lao động và người sử dụng lao động phải tham gia theo quy định của pháp luật?",
    options: [
      "Bảo hiểm xã hội tự nguyện.",
      "Bảo hiểm xã hội bắt buộc.",
      "Bảo hiểm nhân thọ.",
      "Bảo hiểm sức khỏe."
    ],
    answer: 1
  },
  {
    id: 29,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Ông M được cơ quan có thẩm quyền ra quyết định nghỉ hưu theo quy định, sau khi hoàn thiện các thủ tục, ông M được nhận chế độ hưu trí hằng tháng. Ông M đã tham gia loại hình bảo hiểm nào dưới đây?",
    options: [
      "Bảo hiểm y tế.",
      "Bảo hiểm xã hội.",
      "Bảo hiểm thương mại.",
      "Bảo hiểm thất nghiệp."
    ],
    answer: 1
  },
  {
    id: 30,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Loại hình bảo hiểm nào dưới đây thuộc lĩnh vực chăm sóc sức khỏe cộng đồng do Nhà nước thực hiện; theo đó, người tham gia bảo hiểm sẽ được chi trả một phần hoặc toàn bộ chi phí thăm khám, điều trị, phục hồi sức khỏe nếu không may xảy ra tai nạn hoặc bệnh tật?",
    options: [
      "Bảo hiểm y tế.",
      "Bảo hiểm con người.",
      "Bảo hiểm xã hội.",
      "Bảo hiểm thất nghiệp."
    ],
    answer: 0
  },
  {
    id: 31,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    passage: PASSAGE_C3_6_8,
    question: "Ngoài loại hình bảo hiểm xã hội, chị D còn tham gia loại hình bảo hiểm nào dưới đây?",
    options: [
      "Bảo hiểm thương mại.",
      "Bảo hiểm y tế.",
      "Bảo hiểm thất nghiệp.",
      "Bảo hiểm dân sự."
    ],
    answer: 1
  },
  {
    id: 32,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    passage: PASSAGE_C3_6_8,
    question: "Các loại hình bảo hiểm mà chị D tham gia có đặc điểm chung nào dưới đây?",
    options: [
      "Được hưởng ngay sau khi đóng phí.",
      "Do Nhà nước tổ chức.",
      "Do cá nhân triển khai.",
      "Bắt buộc đối với mọi công dân."
    ],
    answer: 1
  },
  {
    id: 33,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    passage: PASSAGE_C3_6_8,
    question: "Thông tin trên cho biết chị D đã và đang tham gia các loại hình bảo hiểm xã hội nào dưới đây?",
    options: [
      "Bắt buộc và tài trợ.",
      "Thất nghiệp và tự nguyện.",
      "Tự nguyện và tài trợ.",
      "Tự nguyện và bắt buộc."
    ],
    answer: 3
  },
  {
    id: 34,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Bảo hiểm y tế là loại hình bảo hiểm thuộc lĩnh vực nào?",
    options: [
      "Đầu tư tài chính.",
      "Chăm sóc sức khỏe cộng đồng.",
      "Kinh doanh bất động sản.",
      "Vận tải hàng hóa."
    ],
    answer: 1
  },
  {
    id: 35,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Bảo hiểm thất nghiệp hỗ trợ người lao động trong trường hợp nào dưới đây?",
    options: [
      "Khi người lao động muốn xin nghỉ việc để đi du lịch.",
      "Khi người lao động bị mất việc làm, hỗ trợ học nghề và tìm kiếm việc làm mới.",
      "Khi người lao động được thăng chức và tăng lương.",
      "Khi người lao động đủ tuổi nghỉ hưu theo quy định."
    ],
    answer: 1
  },
  {
    id: 36,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Bảo hiểm thương mại hoạt động dựa trên cơ sở nào?",
    options: [
      "Sự thỏa thuận trong hợp đồng bảo hiểm giữa bên mua và tổ chức bảo hiểm.",
      "Mệnh lệnh bắt buộc của chính quyền địa phương.",
      "Sự quyên góp tự nguyện của các tổ chức từ thiện.",
      "Quỹ ngân sách nhà nước cấp phát miễn phí."
    ],
    answer: 0
  },
  {
    id: 37,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Loại hình bảo hiểm nào bồi thường thiệt hại khi xảy ra rủi ro gây tổn thất cho các đối tượng như nhà cửa, máy móc, vật tư?",
    options: [
      "Bảo hiểm con người.",
      "Bảo hiểm tài sản.",
      "Bảo hiểm thất nghiệp.",
      "Bảo hiểm y tế tự nguyện."
    ],
    answer: 1
  },
  {
    id: 38,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Bảo hiểm con người có đối tượng bảo hiểm trực tiếp là gì?",
    options: [
      "Sức khỏe, thân thể và tính mạng của con người.",
      "Xe cộ và phương tiện đi lại.",
      "Hàng hóa xuất nhập khẩu.",
      "Trách nhiệm bồi thường cho bên thứ ba."
    ],
    answer: 0
  },
  {
    id: 39,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Bảo hiểm trách nhiệm dân sự bắt buộc áp dụng phổ biến nhất đối với đối tượng nào hiện nay?",
    options: [
      "Người đi bộ trên vỉa hè.",
      "Chủ xe cơ giới (ô tô, xe máy).",
      "Học sinh mầm non.",
      "Người gửi tiền tiết kiệm."
    ],
    answer: 1
  },
  {
    id: 40,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Một trong những vai trò kinh tế của bảo hiểm là gì?",
    options: [
      "Là một kênh huy động vốn để đầu tư phát triển kinh tế – xã hội.",
      "Làm giảm tổng sản phẩm quốc nội (GDP).",
      "Giúp các doanh nghiệp không cần phải cạnh tranh.",
      "Loại bỏ hoàn toàn mọi rủi ro trong sản xuất."
    ],
    answer: 0
  },
  {
    id: 41,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Vai trò xã hội của bảo hiểm thể hiện ở việc?",
    options: [
      "Góp phần chia sẻ rủi ro, giảm thiểu tổn thất và ổn định cuộc sống con người.",
      "Làm cho khoảng cách giàu nghèo tăng lên.",
      "Khuyến khích lối sống lãng phí, dựa dẫm.",
      "Thay thế hoàn toàn các hoạt động từ thiện cộng đồng."
    ],
    answer: 0
  },
  {
    id: 42,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "An sinh xã hội là hệ thống các chính sách, chương trình của Nhà nước nhằm mục đích gì?",
    options: [
      "Ép buộc mọi người dân phải có thu nhập bằng nhau.",
      "Hạn chế, phòng ngừa và khắc phục rủi ro cho các thành viên trong xã hội.",
      "Cung cấp hàng hóa miễn phí cho tất cả mọi người.",
      "Kiểm soát toàn bộ chi tiêu cá nhân của công dân."
    ],
    answer: 1
  },
  {
    id: 43,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Chính sách hỗ trợ việc làm, thu nhập và giảm nghèo có tác động gì?",
    options: [
      "Hỗ trợ người lao động nâng cao cơ hội tìm việc, đảm bảo thu nhập tối thiểu.",
      "Loại bỏ hoàn toàn người lao động ra khỏi thị trường.",
      "Chỉ dành riêng cho những người đã có công việc ổn định.",
      "Ngăn cản sự dịch chuyển lao động giữa các vùng."
    ],
    answer: 0
  },
  {
    id: 44,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Các loại hình bảo hiểm xã hội, bảo hiểm y tế, bảo hiểm thất nghiệp được xếp vào chính sách nào của an sinh xã hội?",
    options: [
      "Chính sách trợ giúp xã hội.",
      "Chính sách dịch vụ xã hội cơ bản.",
      "Chính sách về bảo hiểm.",
      "Chính sách ưu đãi người có công."
    ],
    answer: 2
  },
  {
    id: 45,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Chính sách trợ giúp xã hội bao gồm những hình thức nào?",
    options: [
      "Trợ giúp thường xuyên và trợ giúp đột xuất (khi gặp thiên tai, dịch bệnh).",
      "Chỉ tặng quà vào các dịp lễ tết.",
      "Cho vay vốn với lãi suất cao nhất thị trường.",
      "Cấp thẻ hội viên cho các câu lạc bộ giải trí."
    ],
    answer: 0
  },
  {
    id: 46,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Các dịch vụ xã hội cơ bản mà Nhà nước bảo đảm cho người dân bao gồm?",
    options: [
      "Du lịch, làm đẹp, mua sắm hàng hiệu.",
      "Giáo dục, y tế, nhà ở, nước sạch, thông tin.",
      "Sử dụng mạng xã hội miễn phí 24/7.",
      "Cung cấp xe hơi cho mỗi hộ gia đình."
    ],
    answer: 1
  },
  {
    id: 47,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Việc hỗ trợ gạo và tiền cho người dân vùng lũ lụt là biểu hiện của hình thức?",
    options: [
      "Trợ giúp xã hội thường xuyên.",
      "Trợ giúp xã hội đột xuất.",
      "Bảo hiểm thất nghiệp.",
      "Dịch vụ xã hội cơ bản."
    ],
    answer: 1
  },
  {
    id: 48,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Trụ cột nào được coi là “lưới đỡ” quan trọng nhất trong hệ thống an sinh xã hội tại Việt Nam hiện nay?",
    options: [
      "Trợ giúp xã hội.",
      "Hệ thống bảo hiểm (xã hội, y tế).",
      "Dịch vụ cung cấp thông tin.",
      "Chính sách giảm thuế thu nhập."
    ],
    answer: 1
  },
  {
    id: 49,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Mục tiêu cốt lõi của an sinh xã hội là hướng tới?",
    options: [
      "Sự công bằng, ổn định và phát triển bền vững xã hội.",
      "Thu lợi nhuận tối đa cho ngân sách nhà nước.",
      "Sự phát triển riêng lẻ của các tập đoàn kinh tế.",
      "Việc phụ thuộc hoàn toàn vào các tổ chức quốc tế."
    ],
    answer: 0
  },
  {
    id: 50,
    topic: "Chủ đề 3: Bảo hiểm và an sinh xã hội",
    question: "Đối với người yếu thế trong xã hội, an sinh xã hội giúp họ?",
    options: [
      "Tăng khả năng tiếp cận các dịch vụ cơ bản và cải thiện đời sống.",
      "Trở thành những người giàu có nhất vùng.",
      "Không cần phải nỗ lực vươn lên trong cuộc sống.",
      "Được phép vi phạm pháp luật mà không bị xử lý."
    ],
    answer: 0
  }
];

// Phần II: 4 câu Trắc nghiệm Đúng / Sai (16 ý)
const TF_QUESTIONS_DATA = [
  {
    id: "tf1",
    num: 1,
    lead: "Đọc đoạn thông tin sau:",
    passageHtml: `
      <p>Theo báo cáo của Tổng cục Thống kê (12/2023), năm 2023 Việt Nam ước đạt 108 triệu lượt khách du lịch nội địa; doanh thu dịch vụ lưu trú, ăn uống đạt 673,5 nghìn tỉ đồng (+14,7%), doanh thu du lịch lữ hành đạt 37,8 nghìn tỉ đồng (+52,5%) so với năm trước.</p>
      <p>Theo Bộ Lao động, Thương binh và Xã hội, năm 2023 có gần 160 nghìn lao động Việt Nam đi làm việc ở nước ngoài. Người lao động Việt Nam hiện làm việc tại hơn 40 quốc gia và vùng lãnh thổ với thu nhập ổn định, gửi về lượng kiều hối hơn 3 tỉ USD/năm.</p>
    `,
    source: "(Nguồn: Báo Nhân dân, 12/2023 & 01/2024)",
    statements: [
      {
        key: "a",
        text: "Một trong các hình thức hội nhập kinh tế quốc tế ở Việt Nam là dịch vụ thu ngoại tệ.",
        answer: true
      },
      {
        key: "b",
        text: "Dịch vụ thu ngoại tệ ở Việt Nam bao gồm các dịch vụ quốc tế như du lịch, xuất, nhập khẩu lao động.",
        answer: true
      },
      {
        key: "c",
        text: "Tác động tiêu cực của dịch vụ thu ngoại tệ ở Việt Nam là làm gia tăng nợ nần, tạo ra rủi ro tài chính.",
        answer: false
      },
      {
        key: "d",
        text: "Dịch vụ thu ngoại tệ góp phần thúc đẩy tăng trưởng và phát triển kinh tế ở Việt Nam, tạo việc làm và nâng cao thu nhập cho các tầng lớp dân cư.",
        answer: true
      }
    ]
  },
  {
    id: "tf2",
    num: 2,
    lead: "Đọc đoạn thông tin sau:",
    passageHtml: `
      <p>Hà Nội có nhiều danh thắng nổi tiếng thu hút du khách trong và ngoài nước. Muốn góp phần hỗ trợ hoạt động kinh tế, vào cuối tuần B đến các điểm du lịch làm hướng dẫn viên tình nguyện. Nhờ vậy, B có thêm nhiều bạn mới, cải thiện đáng kể khả năng giao tiếp ngoại ngữ, đồng thời tích cực tìm hiểu nền kinh tế và sự đa dạng văn hóa thế giới để chủ động hội nhập và mở rộng cơ hội trong tương lai.</p>
    `,
    source: "",
    statements: [
      {
        key: "a",
        text: "Việc làm của B thể hiện trách nhiệm của công dân trong hội nhập kinh tế quốc tế.",
        answer: true
      },
      {
        key: "b",
        text: "Dịch vụ du lịch tại Hà Nội góp phần làm hài lòng du khách tham quan, không có vai trò trong hội nhập kinh tế quốc tế.",
        answer: false
      },
      {
        key: "c",
        text: "Trong quá trình tiếp xúc với du khách nước ngoài, B nên tranh thủ học tất cả các yếu tố khác nhau của các nước.",
        answer: false
      },
      {
        key: "d",
        text: "Việc B làm hướng dẫn viên tình nguyện cho du khách trong và ngoài nước là việc làm không phù hợp.",
        answer: false
      }
    ]
  },
  {
    id: "tf3",
    num: 3,
    lead: "Đọc đoạn thông tin sau:",
    passageHtml: `
      <p>Nhà nước đã dành 21% ngân sách cho phúc lợi xã hội — mức cao nhất khu vực ASEAN — góp phần hoàn thành các mục tiêu đề ra. Trong đại dịch COVID-19, các chính sách hỗ trợ từ ngân sách, BHXH và BHTN đã hỗ trợ hơn 14,4 triệu người với tổng kinh phí hơn 33.000 tỉ đồng. Hằng năm ngân sách dành hơn 32.000 tỉ đồng cho chế độ ưu đãi người có công và thân nhân; BHXH và BHYT từng bước trở thành trụ cột của hệ thống an sinh xã hội.</p>
    `,
    source: "",
    statements: [
      {
        key: "a",
        text: "Việc hỗ trợ kinh phí với các đối tượng là người có công và thân nhân là thực hiện chính sách trợ giúp xã hội.",
        answer: true
      },
      {
        key: "b",
        text: "Tăng trưởng kinh tế đóng vai trò quan trọng trong việc thực hiện các chính sách an sinh xã hội.",
        answer: true
      },
      {
        key: "c",
        text: "Việt Nam vừa chú trọng phát triển kinh tế vừa quan tâm thực hiện chính sách an sinh xã hội.",
        answer: true
      },
      {
        key: "d",
        text: "Ngân sách nhà nước là nguồn lực duy nhất để thực hiện các chính sách an sinh.",
        answer: false
      }
    ]
  },
  {
    id: "tf4",
    num: 4,
    lead: "Đọc đoạn thông tin sau:",
    passageHtml: `
      <p>Nhà nước đã ban hành chính sách phổ cập giáo dục và hỗ trợ giáo dục cho học sinh hộ nghèo, đối tượng bảo trợ xã hội, dân tộc thiểu số và vùng đặc biệt khó khăn. Trong y tế, Nhà nước tập trung phát triển hệ thống khám chữa bệnh, BHYT và y tế dự phòng; ưu tiên trẻ em dưới 6 tuổi, người từ 80 tuổi trở lên, người dân tộc thiểu số, hộ nghèo và đối tượng yếu thế, đồng thời giảm rào cản dịch vụ qua liên thông tuyến khám chữa bệnh.</p>
    `,
    source: "",
    statements: [
      {
        key: "a",
        text: "Nhà nước cũng đã quan tâm phát triển hệ thống y tế dự phòng là phù hợp với chính sách bảo hiểm xã hội trong hệ thống an sinh xã hội.",
        answer: false
      },
      {
        key: "b",
        text: "Chính sách ưu tiên cho trẻ em dưới 6 tuổi, người cao tuổi từ 80 tuổi trở lên, người dân tộc thiểu số, người nghèo và các đối tượng yếu thế là thể hiện chính sách trợ giúp xã hội.",
        answer: true
      },
      {
        key: "c",
        text: "Hoàn thiện hệ thống chính sách khám chữa bệnh để đảm bảo dịch vụ y tế tối thiểu tới từng người dân là phù hợp chính sách an sinh xã hội.",
        answer: true
      },
      {
        key: "d",
        text: "Phổ cập giáo dục và hỗ trợ giáo dục là một trong những dịch vụ xã hội tối thiểu trong hệ thống an sinh xã hội của nước ta.",
        answer: true
      }
    ]
  }
];
