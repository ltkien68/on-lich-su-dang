// Nguồn: De_Cuong_On_Tap_Lich_Su_Dang_Barem.docx (12 câu, mỗi câu 2 điểm).
// ideas = các ý trong barem: t = tên ý, p = điểm, d = dàn ý chi tiết, kw = từ khóa để gợi ý chấm (viết thường), min = số từ khóa tối thiểu (mặc định 1).
export const DATA: any = {
  events: [
    { n: 1, date: "Cuối TK XIX - đầu TK XX", short: "Bối cảnh VN, giai cấp, mâu thuẫn xã hội",
      title: "Bối cảnh Việt Nam, tình hình giai cấp và mâu thuẫn cơ bản trong xã hội cuối thế kỷ XIX đầu thế kỷ XX",
      ctx: "Năm 1858, thực dân Pháp nổ súng xâm lược Việt Nam. Sau khi hoàn thành xâm lược, Pháp khai thác thuộc địa quy mô lớn, biến nước ta từ quốc gia phong kiến độc lập thành nước thuộc địa nửa phong kiến, làm biến đổi sâu sắc cơ cấu kinh tế - xã hội.",
      ideas: [
        { t: "Bối cảnh: Pháp xâm lược (1858), xã hội thuộc địa nửa phong kiến", p: .5, kw: ["1858", "thuộc địa nửa phong kiến", "nửa phong kiến"],
          d: ["1858: Pháp nổ súng xâm lược", "Khai thác thuộc địa quy mô lớn", "Từ phong kiến độc lập thành thuộc địa nửa phong kiến", "Biến đổi sâu sắc cơ cấu kinh tế - xã hội"] },
        { t: "Phân hóa giai cấp (đặc điểm từng giai cấp)", p: .75, kw: ["nông dân", "địa chủ", "công nhân", "tư sản", "tiểu tư sản"], min: 3,
          d: ["Nông dân: đông nhất, bị bóc lột nặng nhất, giàu yêu nước", "Địa chủ: một bộ phận làm tay sai, địa chủ vừa và nhỏ có tinh thần yêu nước", "Công nhân: ra đời cùng khai thác thuộc địa, chịu 3 tầng áp bức, cách mạng triệt để nhất", "Tư sản: mại bản (gắn lợi ích thực dân) và dân tộc (yếu đuối)", "Tiểu tư sản: nhạy bén với thời cuộc, dễ tiếp thu tư tưởng mới"] },
        { t: "Mâu thuẫn xã hội", p: .25, kw: ["mâu thuẫn"],
          d: ["Mâu thuẫn dân tộc (chủ yếu, gay gắt nhất): nhân dân VN với Pháp", "Mâu thuẫn giai cấp: nông dân với địa chủ phong kiến"] },
        { t: "Phong trào yêu nước và nguyên nhân thất bại", p: .5, kw: ["cần vương", "yên thế", "phan bội châu", "phan chu trinh", "thất bại"],
          d: ["Phong kiến: Cần Vương, Yên Thế", "Dân chủ tư sản: Phan Bội Châu, Phan Chu Trinh", "Thất bại: chưa nhìn rõ bản chất đế quốc, dựa vào ngoại lực", "Thiếu đường lối đúng, thiếu tổ chức lãnh đạo, phương pháp chưa phù hợp"] }
      ] },
    { n: 2, date: "1911 - 1930", short: "Nguyễn Ái Quốc chọn con đường vô sản, chuẩn bị lập Đảng",
      title: "Quá trình Nguyễn Ái Quốc lựa chọn con đường cách mạng vô sản (1911-1920) và chuẩn bị điều kiện thành lập Đảng (1920-1930)",
      ctx: "Sinh ra trên mảnh đất giàu truyền thống yêu nước, chứng kiến đời sống lầm than của nhân dân và sự thất bại của các phong trào yêu nước tiền bối, Người quyết định ra đi tìm con đường cứu nước mới.",
      ideas: [
        { t: "Quê hương, gia đình, bản thân Hồ Chí Minh", p: .25, kw: ["19/5/1890", "làng sen", "kim liên", "nam đàn", "nghệ an", "nhà nho"],
          d: ["Sinh 19/5/1890 tại làng Sen, xã Kim Liên, huyện Nam Đàn, Nghệ An", "Gia đình nhà nho yêu nước"] },
        { t: "Lựa chọn con đường cách mạng vô sản (1911-1920)", p: .75, kw: ["5/6/1911", "nhà rồng", "1911", "lênin", "tours", "quốc tế iii", "quốc tế thứ ba"],
          d: ["5/6/1911: Nguyễn Tất Thành ra đi từ Cảng Nhà Rồng", "Nhận thức: ở đâu đế quốc cũng tàn bạo, người lao động cũng bị bóc lột", "7/1920: đọc Sơ thảo lần thứ nhất những luận cương của Lênin, tìm thấy con đường giải phóng dân tộc", "12/1920: Đại hội Tours, tán thành gia nhập Quốc tế III, tham gia thành lập Đảng Cộng sản Pháp", "Bước chuyển về chất: từ người yêu nước thành chiến sĩ cộng sản"] },
        { t: "Chuẩn bị về tư tưởng, chính trị", p: .5, kw: ["le paria", "người cùng khổ", "đường cách mệnh", "đường kách mệnh", "truyền bá"],
          d: ["Tố cáo chủ nghĩa thực dân: báo Le Paria, Nhân đạo, Đời sống công nhân", "Tác phẩm Đường Cách mệnh (1927)", "Truyền bá chủ nghĩa Mác - Lênin vào Việt Nam", "Phác thảo đường lối: mục tiêu, lực lượng, phương pháp"] },
        { t: "Chuẩn bị về tổ chức", p: .5, kw: ["thanh niên", "1925", "quảng châu", "vô sản hóa", "1928"],
          d: ["6/1925: thành lập Hội Việt Nam Cách mạng Thanh niên tại Quảng Châu", "Mở lớp huấn luyện chính trị", "1928: phong trào vô sản hóa"] }
      ] },
    { n: 3, date: "2/1930", short: "Cương lĩnh chính trị đầu tiên",
      title: "Hoàn cảnh ra đời, nội dung và ý nghĩa của Cương lĩnh chính trị đầu tiên của Đảng (2/1930)",
      ctx: "Cuối năm 1929, ở Việt Nam xuất hiện 3 tổ chức cộng sản hoạt động riêng rẽ, tranh giành ảnh hưởng, đặt ra yêu cầu cấp bách phải hợp nhất.",
      ideas: [
        { t: "Hoàn cảnh ra đời", p: .5, kw: ["3 tổ chức", "ba tổ chức", "đông dương cộng sản đảng", "an nam cộng sản đảng", "hợp nhất", "hương cảng", "cửu long"],
          d: ["Cuối 1929: 3 tổ chức cộng sản (Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng, Đông Dương Cộng sản Liên đoàn)", "6/1 - 7/2/1930: Hội nghị hợp nhất tại Cửu Long (Hương Cảng), Nguyễn Ái Quốc chủ trì", "Thông qua Chánh cương vắn tắt, Sách lược vắn tắt"] },
        { t: "Nội dung Cương lĩnh", p: 1, kw: ["tư sản dân quyền", "thổ địa cách mạng", "xã hội cộng sản", "giải phóng dân tộc", "công nhân và nông dân", "bộ phận của cách mạng thế giới"], min: 2,
          d: ["Phương hướng chiến lược: tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản", "Nhiệm vụ: đánh đổ Pháp và phong kiến, độc lập hoàn toàn; chia ruộng cho dân cày; trọng tâm là giải phóng dân tộc", "Lực lượng: công - nông là gốc; đoàn kết tiểu tư sản, trí thức; tranh thủ/trung lập tư sản dân tộc, địa chủ vừa và nhỏ", "Lãnh đạo: giai cấp công nhân qua Đảng Cộng sản Việt Nam", "Quan hệ quốc tế: bộ phận của cách mạng thế giới"] },
        { t: "Ý nghĩa lịch sử", p: .5, kw: ["sợi chỉ đỏ", "đúng đắn", "sáng tạo", "ngọn cờ"],
          d: ["Đúng đắn, sáng tạo: vận dụng Mác - Lênin phù hợp thực tiễn Việt Nam", "Giải quyết đúng quan hệ dân tộc và giai cấp", "Sợi chỉ đỏ xuyên suốt con đường cách mạng Việt Nam"] }
      ] },
    { n: 4, date: "5/1941 - 8/1945", short: "Hội nghị TW 8 và Cách mạng Tháng Tám",
      title: "Chuyển hướng chỉ đạo chiến lược tại Hội nghị Trung ương 8 (5/1941) và ý nghĩa thắng lợi Cách mạng Tháng Tám 1945",
      ctx: "Chiến tranh thế giới II bùng nổ, Nhật vào Đông Dương, nhân dân ta chịu 2 tầng áp bức Pháp - Nhật. Tháng 5/1941, Nguyễn Ái Quốc chủ trì Hội nghị Trung ương 8 tại Pắc Bó (Cao Bằng).",
      ideas: [
        { t: "Hoàn cảnh và nội dung chuyển hướng chiến lược (TW 8, 5/1941)", p: 1, kw: ["pắc bó", "việt minh", "1941", "khởi nghĩa vũ trang", "giải phóng dân tộc lên hàng đầu", "tạm gác"], min: 2,
          d: ["Giải phóng dân tộc lên hàng đầu, tạm gác khẩu hiệu cách mạng ruộng đất", "Thành lập Mặt trận Việt Minh để tập hợp toàn dân", "Chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm, từ khởi nghĩa từng phần tiến lên Tổng khởi nghĩa"] },
        { t: "Ý nghĩa của sự chuyển hướng chiến lược", p: .25, kw: ["hoàn chỉnh", "chuẩn bị trực tiếp"],
          d: ["Hoàn chỉnh đường lối chuyển hướng chiến lược", "Chuẩn bị trực tiếp về đường lối và lực lượng cho Tổng khởi nghĩa"] },
        { t: "Ý nghĩa thắng lợi Cách mạng Tháng Tám 1945", p: .75, kw: ["việt nam dân chủ cộng hòa", "kỷ nguyên", "làm chủ", "thuộc địa nhỏ bé", "cổ vũ"], min: 2,
          d: ["Dân tộc: đập tan ách thống trị thực dân, phát xít, phong kiến; lập nước Việt Nam Dân chủ Cộng hòa; từ nô lệ thành người làm chủ; kỷ nguyên độc lập gắn liền CNXH", "Quốc tế: thắng lợi đầu tiên của nước thuộc địa nhỏ bé do Đảng Cộng sản lãnh đạo; cổ vũ phong trào giải phóng dân tộc thế giới"] }
      ] },
    { n: 5, date: "1946 - 1954", short: "Đường lối kháng chiến chống Pháp",
      title: "Đường lối kháng chiến chống Pháp (1946-1947) và ý nghĩa cuộc kháng chiến chống Pháp (1945-1954)",
      ctx: "Thực dân Pháp bội ước, liên tiếp khiêu khích, buộc nhân dân ta phải đứng lên cầm súng bảo vệ nền độc lập.",
      ideas: [
        { t: "Hoàn cảnh ra đời đường lối kháng chiến", p: .5, kw: ["bội ước", "12/12/1946", "19/12/1946", "toàn quốc kháng chiến", "kháng chiến nhất định thắng lợi", "trường chinh"],
          d: ["Pháp bội ước, khiêu khích", "Chỉ thị Toàn dân kháng chiến (12/12/1946)", "Lời kêu gọi toàn quốc kháng chiến của Hồ Chí Minh (19/12/1946)", "Tác phẩm Kháng chiến nhất định thắng lợi của Trường Chinh"] },
        { t: "Nội dung cốt lõi của đường lối", p: .75, kw: ["toàn dân", "toàn diện", "lâu dài", "dựa vào sức mình"], min: 3,
          d: ["Kháng chiến toàn dân, toàn diện, lâu dài, dựa vào sức mình là chính"] },
        { t: "Ý nghĩa đường lối kháng chiến", p: .25, kw: ["ngọn cờ", "đúng đắn", "sáng tạo", "kế thừa"],
          d: ["Đúng đắn, sáng tạo, kế thừa kinh nghiệm dân tộc", "Ngọn cờ soi đường dẫn tới thắng lợi"] },
        { t: "Ý nghĩa lịch sử cuộc kháng chiến chống Pháp 1945-1954", p: .5, kw: ["điện biên phủ", "giải phóng hoàn toàn miền bắc", "thành quả cách mạng tháng tám", "thực dân cũ"],
          d: ["Đánh bại chiến tranh xâm lược quy mô lớn của Pháp có Mỹ giúp sức", "Bảo vệ và phát triển thành quả Cách mạng Tháng Tám", "Giải phóng hoàn toàn miền Bắc, cơ sở đi lên CNXH", "Giáng đòn vào chủ nghĩa thực dân cũ; Điện Biên Phủ"] }
      ] },
    { n: 6, date: "2/1951", short: "Chính cương Đảng Lao động Việt Nam",
      title: "Hoàn cảnh, nội dung, ý nghĩa Chính cương Đảng Lao động Việt Nam (2/1951), Cương lĩnh thứ 3",
      ctx: "Đầu năm 1951 thế giới và Đông Dương có nhiều chuyển biến (Liên Xô mạnh, Trung Quốc ra đời, Mỹ can thiệp Đông Dương). Đại hội II họp tại Chiêm Hóa (Tuyên Quang).",
      ideas: [
        { t: "Hoàn cảnh: Đại hội II và sự ra đời Đảng Lao động Việt Nam", p: .5, kw: ["chiêm hóa", "1951", "đảng lao động", "tách", "3 đảng", "ba đảng"],
          d: ["Liên Xô mạnh, Trung Quốc ra đời, Mỹ can thiệp Đông Dương", "Đại hội II (2/1951) tại Chiêm Hóa, Tuyên Quang", "Tách Đảng Cộng sản Đông Dương thành 3 Đảng", "Ở VN: hoạt động công khai, tên Đảng Lao động Việt Nam"] },
        { t: "Nội dung Chính cương", p: 1, kw: ["dân chủ nhân dân", "15 chính sách", "mười lăm chính sách", "đối tượng", "một phần thuộc địa", "xóa bỏ di tích phong kiến"], min: 2,
          d: ["Tính chất xã hội: dân chủ nhân dân, một phần thuộc địa và nửa phong kiến", "Đối tượng: đế quốc xâm lược (Pháp, Mỹ) và phong kiến phản động", "Nhiệm vụ: đánh đuổi đế quốc, xóa di tích phong kiến, phát triển dân chủ nhân dân, gây mầm mống CNXH", "Lực lượng: công nhân, nông dân, tiểu tư sản, tư sản dân tộc, địa chủ yêu nước (nền tảng công - nông, lao động trí óc)", "15 chính sách lớn"] },
        { t: "Ý nghĩa và khẳng định Cương lĩnh thứ 3", p: .5, kw: ["cương lĩnh thứ 3", "cương lĩnh thứ ba", "thứ 3", "thứ ba"],
          d: ["Cương lĩnh thứ 3 của Đảng", "Phản ánh đường lối kháng chiến kiến quốc", "Bổ sung lý luận cách mạng dân chủ nhân dân tiến lên CNXH"] }
      ] },
    { n: 7, date: "9/1960 - 1975", short: "Đường lối hai miền và kháng chiến chống Mỹ",
      title: "Đường lối cách mạng hai miền tại Đại hội III (9/1960) và ý nghĩa cuộc kháng chiến chống Mỹ (1954-1975)",
      ctx: "Đại hội III (9/1960) giải quyết vấn đề chưa có tiền lệ lịch sử: một nước có hai miền với hai chiến lược cách mạng khác nhau.",
      ideas: [
        { t: "Đường lối cách mạng hai miền", p: .75, kw: ["quyết định nhất", "quyết định trực tiếp", "xã hội chủ nghĩa", "cnxh", "dân tộc dân chủ nhân dân"], min: 2,
          d: ["Miền Bắc: cách mạng XHCN, vai trò quyết định nhất", "Miền Nam: cách mạng dân tộc dân chủ nhân dân, vai trò quyết định trực tiếp"] },
        { t: "Mối quan hệ hai miền và ý nghĩa đường lối", p: .5, kw: ["khăng khít", "tác động lẫn nhau", "mục tiêu chung", "độc lập, tự chủ", "tự chủ"],
          d: ["Khăng khít, tác động lẫn nhau", "Mục tiêu chung: giải phóng miền Nam, hòa bình thống nhất Tổ quốc", "Ý nghĩa: độc lập, tự chủ, sáng tạo của Đảng"] },
        { t: "Ý nghĩa lịch sử kháng chiến chống Mỹ (1954-1975)", p: .75, kw: ["quét sạch", "thống nhất tổ quốc", "quá độ", "thực dân mới", "bá chủ"], min: 2,
          d: ["Dân tộc: quét sạch đế quốc Mỹ, hoàn thành cách mạng dân tộc dân chủ nhân dân cả nước, thống nhất Tổ quốc, đưa cả nước quá độ lên CNXH", "Quốc tế: giáng đòn vào âm mưu bá chủ của Mỹ, góp phần làm sụp đổ chủ nghĩa thực dân mới, cổ vũ hòa bình và độc lập"] }
      ] },
    { n: 8, date: "12/1986", short: "Đại hội VI, khởi xướng Đổi mới",
      title: "Hoàn cảnh, nội dung và ý nghĩa đổi mới của Đại hội đại biểu toàn quốc lần thứ VI (12/1986)",
      ctx: "Đất nước lâm vào khủng hoảng kinh tế - xã hội trầm trọng, lạm phát tăng cao, đời sống nhân dân cực kỳ khó khăn. Cơ chế tập trung bao cấp bộc lộ nhiều khuyết điểm.",
      ideas: [
        { t: "Hoàn cảnh lịch sử", p: .5, kw: ["khủng hoảng", "lạm phát", "bao cấp"],
          d: ["Khủng hoảng KT-XH trầm trọng, lạm phát cao, đời sống khó khăn", "Cơ chế tập trung bao cấp bộc lộ khuyết điểm", "Yêu cầu cấp bách đổi mới toàn diện"] },
        { t: "Nội dung đổi mới", p: 1, kw: ["3 chương trình", "ba chương trình", "lương thực", "nhiều thành phần", "hạch toán", "tư duy"], min: 2,
          d: ["Kinh tế (trọng tâm): 3 chương trình lớn (lương thực - thực phẩm, hàng tiêu dùng, hàng xuất khẩu)", "Kinh tế nhiều thành phần, xóa tập trung bao cấp, hạch toán kinh doanh", "Đổi mới tư duy, trước hết là tư duy kinh tế; nhìn thẳng vào sự thật", "Đổi mới công tác cán bộ, phong cách làm việc, giữ vững nguyên tắc tổ chức"] },
        { t: "Ý nghĩa lịch sử và hạn chế", p: .5, kw: ["khởi xướng", "bước ngoặt", "hạn chế", "phân phối lưu thông"],
          d: ["Khởi xướng đường lối Đổi mới toàn diện, bước ngoặt phát triển mới", "Hạn chế: chưa tìm ra giải pháp hiệu quả cho rối ren trong phân phối lưu thông"] }
      ] },
    { n: 9, date: "6/1991", short: "Cương lĩnh 1991, Cương lĩnh thứ 4",
      title: "Hoàn cảnh, nội dung, ý nghĩa Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH (1991), Cương lĩnh thứ 4",
      ctx: "Liên Xô và hệ thống XHCN Đông Âu giải thể, gây chấn động toàn thế giới. Đất nước qua 4 năm đổi mới cơ bản ổn định nhưng chưa thoát khỏi khủng hoảng.",
      ideas: [
        { t: "Hoàn cảnh lịch sử", p: .5, kw: ["liên xô", "đông âu", "đại hội vii", "6/1991", "giải thể"],
          d: ["Liên Xô và hệ thống XHCN Đông Âu giải thể", "4 năm đổi mới: cơ bản ổn định nhưng chưa thoát khủng hoảng", "Đại hội VII (6/1991) thông qua Cương lĩnh"] },
        { t: "Nội dung Cương lĩnh 1991", p: 1, kw: ["6 đặc trưng", "sáu đặc trưng", "7 phương hướng", "bảy phương hướng", "kinh tế thị trường định hướng"],
          d: ["6 đặc trưng cơ bản của xã hội XHCN", "7 phương hướng: đẩy mạnh CNH-HĐH, kinh tế thị trường định hướng XHCN, xây dựng văn hóa, quốc phòng an ninh, đối ngoại hội nhập, dân chủ XHCN, xây dựng Đảng"] },
        { t: "Ý nghĩa và khẳng định Cương lĩnh thứ 4", p: .5, kw: ["cương lĩnh thứ 4", "cương lĩnh thứ tư", "thứ 4", "thứ tư"],
          d: ["Cương lĩnh thứ 4 của Đảng", "Vận dụng sáng tạo Mác - Lênin và tư tưởng Hồ Chí Minh", "Định hình mô hình CNXH ở Việt Nam"] }
      ] },
    { n: 10, date: "1/2011", short: "Cương lĩnh bổ sung, phát triển 2011",
      title: "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH (bổ sung, phát triển năm 2011)",
      ctx: "Sau 20 năm thực hiện Cương lĩnh 1991 và 25 năm đổi mới, đất nước đạt thành tựu to lớn nhưng bối cảnh quốc tế thay đổi nhanh chóng.",
      ideas: [
        { t: "Hoàn cảnh ra đời", p: .5, kw: ["20 năm", "25 năm", "đại hội xi", "1/2011", "2011"],
          d: ["Sau 20 năm thực hiện Cương lĩnh 1991, 25 năm đổi mới", "Thành tựu lớn nhưng quốc tế thay đổi nhanh", "Đại hội XI (1/2011) thông qua Cương lĩnh bổ sung, phát triển"] },
        { t: "Nội dung bổ sung, phát triển", p: 1, kw: ["8 đặc trưng", "tám đặc trưng", "8 phương hướng", "tám phương hướng", "đội tiên phong"],
          d: ["Phát triển thành 8 đặc trưng của xã hội XHCN", "8 phương hướng cơ bản: CNH-HĐH gắn với kinh tế tri thức, bảo vệ môi trường", "Bổ sung bản chất của Đảng (đội tiên phong của giai cấp công nhân, nhân dân lao động và dân tộc)"] },
        { t: "Ý nghĩa lịch sử", p: .5, kw: ["tổng kết", "hoàn thiện lý luận", "phát triển bền vững", "con đường đi lên"],
          d: ["Tổng kết sâu sắc thực tiễn 25 năm đổi mới", "Tiếp tục hoàn thiện lý luận về CNXH và con đường đi lên CNXH ở Việt Nam"] }
      ] },
    { n: 11, date: "Từ 1986", short: "Thành tựu và hạn chế của Đổi mới",
      title: "Thành tựu và hạn chế của công cuộc đổi mới ở Việt Nam",
      ctx: "Tổng kết công cuộc đổi mới. Hai mốc kinh tế cần nhớ: chấm dứt khủng hoảng KT-XH (1996) và trở thành nước thu nhập trung bình (2008).",
      ideas: [
        { t: "Thành tựu về kinh tế", p: .5, kw: ["1996", "thu nhập trung bình", "2008", "chấm dứt khủng hoảng"],
          d: ["Chấm dứt khủng hoảng KT-XH (1996)", "Ra khỏi nước nghèo kém phát triển, thành nước thu nhập trung bình (2008)", "Kinh tế thị trường định hướng XHCN phát triển, quy mô và tiềm lực tăng"] },
        { t: "Thành tựu về xã hội, chính trị, quốc phòng an ninh, đối ngoại", p: .5, kw: ["đời sống", "chính trị ổn định", "quốc phòng", "đối ngoại", "vị thế"], min: 2,
          d: ["Đời sống nhân dân cải thiện rõ rệt", "Chính trị ổn định, quốc phòng an ninh giữ vững", "Mở rộng đối ngoại, nâng cao vị thế quốc tế"] },
        { t: "Hạn chế, khuyết điểm", p: .5, kw: ["chưa bền vững", "chưa thật bền vững", "sức cạnh tranh", "chưa đồng bộ", "tham nhũng", "suy thoái"], min: 2,
          d: ["Kinh tế chưa thật bền vững, chất lượng tăng trưởng và sức cạnh tranh chưa cao", "Đổi mới chính trị chưa đồng bộ với đổi mới kinh tế", "Xây dựng Đảng: suy thoái tư tưởng chính trị, tham nhũng còn phức tạp"] }
      ] },
    { n: 12, date: "Tổng kết", short: "Ba thắng lợi vĩ đại và năm bài học lớn",
      title: "Những thắng lợi vĩ đại và bài học lớn về sự lãnh đạo của Đảng",
      ctx: "Câu tổng kết toàn bộ quá trình lãnh đạo của Đảng, nối các câu trước: Cách mạng Tháng Tám, hai cuộc kháng chiến, công cuộc Đổi mới.",
      ideas: [
        { t: "Ba thắng lợi vĩ đại", p: 1, kw: ["cách mạng tháng tám", "kháng chiến", "đổi mới"], min: 3,
          d: ["Cách mạng Tháng Tám 1945, thành lập nước Việt Nam Dân chủ Cộng hòa", "Các cuộc kháng chiến giải phóng dân tộc, bảo vệ Tổ quốc (chống Pháp, chống Mỹ)", "Sự nghiệp Đổi mới, từng bước đưa đất nước quá độ lên CNXH"] },
        { t: "Năm bài học lớn", p: 1, kw: ["độc lập dân tộc", "của nhân dân", "đoàn kết", "sức mạnh thời đại", "nhân tố hàng đầu"], min: 3,
          d: ["1. Ngọn cờ độc lập dân tộc và CNXH", "2. Cách mạng là của nhân dân, do nhân dân, vì nhân dân", "3. Củng cố đoàn kết (toàn Đảng, toàn dân, dân tộc, quốc tế)", "4. Kết hợp sức mạnh dân tộc với thời đại, trong nước với quốc tế", "5. Sự lãnh đạo đúng đắn của Đảng là nhân tố hàng đầu"] }
      ] }
  ],
  keys: [
    { label: "Phương hướng chiến lược, Cương lĩnh 2/1930 (câu 3)", text: "Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản." },
    { label: "Đường lối kháng chiến chống Pháp (câu 5)", text: "Kháng chiến toàn dân, toàn diện, lâu dài, dựa vào sức mình là chính." },
    { label: "Vai trò hai miền, Đại hội III (câu 7)", text: "Miền Bắc tiến hành cách mạng xã hội chủ nghĩa, giữ vai trò quyết định nhất đối với sự phát triển của toàn bộ cách mạng Việt Nam và sự nghiệp thống nhất nước nhà. Miền Nam tiếp tục cách mạng dân tộc dân chủ nhân dân, giữ vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam." },
    { label: "Ba chương trình kinh tế lớn, Đại hội VI (câu 8)", text: "Chương trình lương thực - thực phẩm, chương trình hàng tiêu dùng, chương trình hàng xuất khẩu." },
    { label: "Bản chất của Đảng, Cương lĩnh 2011 (câu 10)", text: "Đảng Cộng sản Việt Nam là đội tiên phong của giai cấp công nhân, đồng thời là đội tiên phong của nhân dân lao động và của dân tộc Việt Nam." },
    { label: "Ba thắng lợi vĩ đại (câu 12)", text: "Thắng lợi của Cách mạng Tháng Tám năm 1945, thành lập nước Việt Nam Dân chủ Cộng hòa. Thắng lợi của các cuộc kháng chiến giải phóng dân tộc, bảo vệ Tổ quốc. Thắng lợi của sự nghiệp Đổi mới và từng bước đưa đất nước quá độ lên chủ nghĩa xã hội." },
    { label: "Năm bài học lớn (câu 12)", text: "Một, nắm vững ngọn cờ độc lập dân tộc và chủ nghĩa xã hội. Hai, sự nghiệp cách mạng là của nhân dân, do nhân dân và vì nhân dân. Ba, không ngừng củng cố, tăng cường đoàn kết. Bốn, kết hợp sức mạnh dân tộc với sức mạnh thời đại, sức mạnh trong nước với sức mạnh quốc tế. Năm, sự lãnh đạo đúng đắn của Đảng là nhân tố hàng đầu quyết định thắng lợi của cách mạng Việt Nam." }
  ]
};
