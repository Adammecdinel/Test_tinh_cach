/**
 * Cơ sở dữ liệu 28 Hồ sơ Nghề nghiệp Hiện đại cho Hệ thống Đối sánh Tâm lý học Big 5 (OCEAN + 30 Facets)
 *
 * Quy ước định lượng:
 * - idealDomains: Bách phân vị mục tiêu (15–85) phản ánh cấu trúc tính cách thuận lợi nhất trong thực tế nghề nghiệp.
 * - domainWeights: Trọng số tầm quan trọng của từng miền (1 = Bổ trợ, 2 = Quan trọng, 3 = Cốt lõi quyết định).
 * - keyFacets: 3–4 khía cạnh (facets) tạo lợi thế bứt phá khi người dùng đạt điểm cao.
 */

export const CAREER_PROFILES = [
  // =========================================================================
  // NHÓM 1: CÔNG NGHỆ & DỮ LIỆU (TECH & DATA) — 5 NGÀNH
  // =========================================================================
  {
    id: 'data_scientist_quant',
    title: 'Chuyên gia Khoa học Dữ liệu & Phân tích Định lượng (Data Scientist / Quant)',
    category: 'Công nghệ & Dữ liệu',
    summary:
      'Xây dựng mô hình thống kê, thuật toán học máy và kiểm định giả thuyết định lượng từ dữ liệu lớn để dự báo xu hướng hoặc tối ưu hóa quyết định kinh doanh – tài chính.',
    idealDomains: { O: 78, C: 78, E: 35, A: 46, N: 30 },
    domainWeights: { O: 3, C: 3, E: 1, A: 1, N: 2 },
    keyFacets: ['O5_Intellect', 'C6_Cautiousness', 'C5_SelfDiscipline', 'C1_SelfEfficacy'],
    workEnvironment:
      'Môi trường đề cao tư duy bằng chứng (evidence-based), nhiều khoảng thời gian làm việc tập trung sâu độc lập (deep work), tự chủ cao về phương pháp kỹ thuật và phối hợp tinh gọn với nhóm sản phẩm hoặc đầu tư.',
    burnoutWarning:
      'Dễ kiệt sức nếu dữ liệu đầu vào hỗn loạn kéo dài mà thiếu quy chuẩn hạ tầng, hoặc khi lãnh đạo liên tục ép bẻ cong kết luận thống kê để chiều theo cảm tính chính trị nội bộ.'
  },
  {
    id: 'software_architect',
    title: 'Kiến trúc sư Phần mềm & Hệ thống Phân tán (Software / Cloud Architect)',
    category: 'Công nghệ & Dữ liệu',
    summary:
      'Thiết kế cấu trúc tổng thể, chuẩn giao tiếp kỹ thuật, khả năng mở rộng (scalability) và độ tin cậy dài hạn cho các nền tảng công nghệ phức tạp quy mô lớn.',
    idealDomains: { O: 76, C: 82, E: 42, A: 50, N: 24 },
    domainWeights: { O: 3, C: 3, E: 1, A: 2, N: 2 },
    keyFacets: ['O5_Intellect', 'C2_Orderliness', 'C6_Cautiousness', 'C1_SelfEfficacy'],
    workEnvironment:
      'Văn hóa kỹ thuật chuẩn mực, coi trọng tư duy hệ thống dài hạn hơn giải pháp chắp vá ngắn hạn, trao quyền tự quyết kiến trúc đi kèm trách nhiệm rà soát chất lượng chéo.',
    burnoutWarning:
      'Căng thẳng nặng nề nếu phải liên tục chữa cháy sự cố hệ thống cũ (legacy) trong áp lực trực chiến 24/7 mà không được phân bổ nguồn lực để tái cấu trúc nền tảng gốc.'
  },
  {
    id: 'product_manager',
    title: 'Quản lý Sản phẩm Công nghệ (Product Manager)',
    category: 'Công nghệ & Dữ liệu',
    summary:
      'Đứng ở giao điểm giữa nhu cầu người dùng, chiến lược kinh doanh và năng lực kỹ thuật để định hình tầm nhìn sản phẩm, sắp xếp thứ tự ưu tiên và dẫn dắt lộ trình ra mắt.',
    idealDomains: { O: 75, C: 76, E: 72, A: 60, N: 28 },
    domainWeights: { O: 3, C: 3, E: 3, A: 2, N: 2 },
    keyFacets: ['E3_Assertiveness', 'O5_Intellect', 'C4_AchievementStriving', 'A4_Cooperation'],
    workEnvironment:
      'Nhịp độ linh hoạt, liên tục điều phối đa phòng ban (Kỹ thuật, Thiết kế, Kinh doanh, Marketing), đòi hỏi khả năng gây ảnh hưởng không dùng quyền lực hành chính và ra quyết định giữa thông tin bất định.',
    burnoutWarning:
      'Rất dễ quá tải cảm xúc nếu bạn có xu hướng ôm trọn trách nhiệm lớn nhưng thiếu quyền tự quyết thực chất, hoặc bị kẹt giữa các luồng họp hành phân mảnh suốt ngày không còn thời gian tư duy chiến lược.'
  },
  {
    id: 'cybersecurity_specialist',
    title: 'Chuyên gia An ninh mạng & Phòng thủ Hệ thống (Cybersecurity Analyst)',
    category: 'Công nghệ & Dữ liệu',
    summary:
      'Giám sát lỗ hổng bảo mật, kiểm thử xâm nhập, điều tra dấu vết tấn công số và thiết lập các lớp phòng thủ bảo vệ tài sản dữ liệu trọng yếu của tổ chức.',
    idealDomains: { O: 68, C: 84, E: 30, A: 35, N: 22 },
    domainWeights: { O: 2, C: 3, E: 1, A: 2, N: 3 },
    keyFacets: ['C6_Cautiousness', 'O5_Intellect', 'C3_Dutifulness', 'C5_SelfDiscipline'],
    workEnvironment:
      'Môi trường kỷ luật bảo mật nghiêm ngặt, đề cao tư duy hoài nghi kiểm chứng (zero-trust), quy trình phản ứng sự cố rõ ràng và làm việc tập trung cùng đội ngũ chuyên môn sâu.',
    burnoutWarning:
      'Nguy cơ bào mòn thần kinh cao nếu người có mức lo âu cao phải trực cảnh báo khẩn cấp liên tục, nơi một sơ suất nhỏ cũng có thể dẫn tới thiệt hại nghiêm trọng.'
  },
  {
    id: 'ai_ml_engineer',
    title: 'Kỹ sư Nghiên cứu & Ứng dụng Trí tuệ Nhân tạo (AI / Machine Learning Engineer)',
    category: 'Công nghệ & Dữ liệu',
    summary:
      'Nghiên cứu, tinh chỉnh và triển khai các mô hình trí tuệ nhân tạo, xử lý ngôn ngữ tự nhiên hoặc thị giác máy tính vào hệ thống vận hành thực tế hiệu năng cao.',
    idealDomains: { O: 84, C: 75, E: 38, A: 50, N: 32 },
    domainWeights: { O: 3, C: 3, E: 1, A: 1, N: 2 },
    keyFacets: ['O5_Intellect', 'O4_Adventurousness', 'C4_AchievementStriving', 'C5_SelfDiscipline'],
    workEnvironment:
      'Môi trường đổi mới công nghệ cực nhanh, khuyến khích tự học các công trình nghiên cứu mới nhất, thử nghiệm lặp lại liên tục và tự chủ cao trong thiết kế thực nghiệm.',
    burnoutWarning:
      'Dễ hụt hơi nếu bạn không thoải mái với tốc độ lỗi thời công nghệ chóng mặt hoặc bị áp chỉ tiêu thương mại hóa tức thì cho các bài toán nghiên cứu chưa chắc chắn lời giải.'
  },

  // =========================================================================
  // NHÓM 2: TÀI CHÍNH & CHIẾN LƯỢC KINH DOANH (FINANCE & BUSINESS STRATEGY) — 5 NGÀNH
  // =========================================================================
  {
    id: 'management_consultant',
    title: 'Chuyên gia Tư vấn Quản trị Chiến lược (Management Consultant)',
    category: 'Tài chính & Chiến lược Kinh doanh',
    summary:
      'Chẩn đoán các điểm nghẽn tăng trưởng, tái cấu trúc mô hình vận hành và xây dựng lộ trình chiến lược sắc bén cho ban điều hành các tập đoàn đa ngành.',
    idealDomains: { O: 74, C: 82, E: 76, A: 48, N: 22 },
    domainWeights: { O: 2, C: 3, E: 3, A: 1, N: 3 },
    keyFacets: ['C4_AchievementStriving', 'E3_Assertiveness', 'O5_Intellect', 'E4_ActivityLevel'],
    workEnvironment:
      'Cường độ trí tuệ cao, cấu trúc tư duy mạch lạc (MECE), thay đổi bài toán và ngành hàng theo chu kỳ dự án ngắn, tiếp xúc trực tiếp và thuyết trình trước lãnh đạo cấp cao.',
    burnoutWarning:
      'Dễ suy kiệt thể chất lẫn tinh thần do lịch trình di chuyển dày đặc, thời hạn gấp gáp liên tiếp và văn hóa đánh giá thành tích cạnh tranh khốc liệt.'
  },
  {
    id: 'financial_risk_analyst',
    title: 'Chuyên gia Phân tích Rủi ro Tài chính & Đầu tư (Financial Risk Analyst)',
    category: 'Tài chính & Chiến lược Kinh doanh',
    summary:
      'Đo lường rủi ro tín dụng, thanh khoản, biến động thị trường và thực hiện kiểm định sức chịu đựng (stress-testing) nhằm bảo toàn nguồn vốn cho định chế tài chính.',
    idealDomains: { O: 46, C: 85, E: 36, A: 40, N: 28 },
    domainWeights: { O: 1, C: 3, E: 1, A: 2, N: 2 },
    keyFacets: ['C6_Cautiousness', 'C2_Orderliness', 'C3_Dutifulness', 'A2_Morality'],
    workEnvironment:
      'Văn hóa chuẩn xác, tôn trọng dữ liệu lịch sử và quy chuẩn quản trị rủi ro quốc tế, độc lập trong đánh giá phản biện và tách biệt rõ với áp lực doanh số ngắn hạn.',
    burnoutWarning:
      'Dễ bức bối nếu bạn ưa sự phóng khoáng sáng tạo nhưng phải làm việc trong khuôn khổ quy định chặt chẽ, hoặc khi bộ phận kinh doanh tìm cách phớt lờ cảnh báo rủi ro.'
  },
  {
    id: 'venture_capital_bd',
    title: 'Giám đốc Phát triển Kinh doanh Chiến lược & Đầu tư (Venture Capital / Strategic BD)',
    category: 'Tài chính & Chiến lược Kinh doanh',
    summary:
      'Mở rộng mạng lưới đối tác chiến lược, thẩm định tiềm năng các mô hình kinh doanh mới và trực tiếp đàm phán các thương vụ hợp tác hoặc đầu tư quy mô lớn.',
    idealDomains: { O: 76, C: 68, E: 84, A: 50, N: 20 },
    domainWeights: { O: 2, C: 2, E: 3, A: 1, N: 3 },
    keyFacets: ['E3_Assertiveness', 'E5_ExcitementSeeking', 'O4_Adventurousness', 'E1_Friendliness'],
    workEnvironment:
      'Môi trường mở, di chuyển và giao thiệp xã hội dày đặc, tự chủ cao về thời gian biểu nhưng đo lường kết quả thẳng thắn qua chất lượng thương vụ và mạng lưới quan hệ.',
    burnoutWarning:
      'Gây vắt kiệt năng lượng cực nhanh với người hướng nội hoặc người nhạy cảm với lời từ chối, do phải liên tục tiếp khách, đàm phán căng thẳng và chịu tỷ lệ thương vụ thất bại cao.'
  },
  {
    id: 'startup_founder_growth',
    title: 'Nhà Sáng lập Khởi nghiệp & Giám đốc Tăng trưởng (Startup Founder / Growth Lead)',
    category: 'Tài chính & Chiến lược Kinh doanh',
    summary:
      'Kiến tạo mô hình kinh doanh từ con số 0, thử nghiệm nhanh để tìm điểm khớp thị trường (product-market fit), huy động nguồn lực và dẫn dắt đội ngũ vượt qua bất định.',
    idealDomains: { O: 82, C: 74, E: 78, A: 42, N: 18 },
    domainWeights: { O: 3, C: 2, E: 3, A: 1, N: 3 },
    keyFacets: ['C4_AchievementStriving', 'O4_Adventurousness', 'C1_SelfEfficacy', 'E3_Assertiveness'],
    workEnvironment:
      'Tự do tuyệt đối đi kèm trách nhiệm sinh tồn trực diện, không có quy trình dựng sẵn, xoay trục nhanh và đòi hỏi khả năng ra quyết định quyết liệt khi dữ kiện chỉ mới đạt 60%.',
    burnoutWarning:
      'Áp lực dòng tiền, sự cô đơn trên đỉnh trách nhiệm và biến động sinh tử liên tục sẽ bào mòn nghiêm trọng những ai cần sự ổn định dự đoán được hoặc dễ lo âu kéo dài.'
  },
  {
    id: 'corporate_finance_controller',
    title: 'Kiểm soát viên Tài chính & Kế hoạch Ngân sách (FP&A / Financial Controller)',
    category: 'Tài chính & Chiến lược Kinh doanh',
    summary:
      'Quản trị dòng tiền, lập mô hình ngân sách định kỳ, kiểm soát tính minh bạch của báo cáo tài chính và tối ưu hóa hiệu quả sử dụng vốn cho toàn doanh nghiệp.',
    idealDomains: { O: 34, C: 85, E: 42, A: 54, N: 26 },
    domainWeights: { O: 2, C: 3, E: 1, A: 2, N: 2 },
    keyFacets: ['C2_Orderliness', 'C3_Dutifulness', 'C6_Cautiousness', 'C5_SelfDiscipline'],
    workEnvironment:
      'Chu kỳ công việc rõ ràng theo tháng/quý/năm, tiêu chuẩn kế toán – kiểm soát minh bạch, đề cao tính tỉ mỉ, chữ tín nghề nghiệp và sự ổn định hệ thống.',
    burnoutWarning:
      'Các mùa khóa sổ quyết toán dồn dập cùng yêu cầu chính xác tuyệt đối đến từng con số rất dễ gây ngột ngạt cho người ghét chi tiết lặp lại hoặc làm việc ngẫu hứng.'
  },

  // =========================================================================
  // NHÓM 3: SÁNG TẠO, THIẾT KẾ & TRUYỀN THÔNG (CREATIVE & MEDIA) — 5 NGÀNH
  // =========================================================================
  {
    id: 'ux_ui_designer',
    title: 'Nhà Thiết kế Trải nghiệm & Giao diện Số (UX/UI Product Designer)',
    category: 'Sáng tạo, Thiết kế & Truyền thông',
    summary:
      'Nghiên cứu hành vi, tâm lý người dùng để chuyển hóa những luồng nghiệp vụ phức tạp thành trải nghiệm tương tác trực quan, giàu tính thẩm mỹ và dễ sử dụng.',
    idealDomains: { O: 82, C: 66, E: 52, A: 72, N: 42 },
    domainWeights: { O: 3, C: 2, E: 1, A: 3, N: 1 },
    keyFacets: ['O2_ArtisticInterests', 'A6_Sympathy', 'O1_Imagination', 'O5_Intellect'],
    workEnvironment:
      'Văn hóa lấy người dùng làm trung tâm, kết hợp hài hòa giữa khoảng lặng thiết kế sáng tạo cá nhân và các phiên phỏng vấn người dùng, phản biện thiết kế đa chiều.',
    burnoutWarning:
      'Dễ nản lòng nếu môi trường xem thiết kế chỉ là khâu tô vẽ bề mặt cuối quy trình, bác bỏ nghiên cứu người dùng và ép sửa giao diện theo ý thích chủ quan của cấp trên.'
  },
  {
    id: 'brand_strategist',
    title: 'Chiến lược gia Thương hiệu & Định vị Thị trường (Brand Strategist)',
    category: 'Sáng tạo, Thiết kế & Truyền thông',
    summary:
      'Giải mã động lực văn hóa – tâm lý người tiêu dùng (consumer insight) để kiến tạo bản sắc, câu chuyện định vị và kiến trúc thương hiệu có sức sống dài hạn.',
    idealDomains: { O: 84, C: 65, E: 72, A: 62, N: 38 },
    domainWeights: { O: 3, C: 2, E: 2, A: 2, N: 1 },
    keyFacets: ['O1_Imagination', 'O2_ArtisticInterests', 'E3_Assertiveness', 'O3_Emotionality'],
    workEnvironment:
      'Không gian giàu cảm hứng văn hóa – nghệ thuật, khuyến khích góc nhìn khác biệt, kết hợp giữa nghiên cứu chiều sâu và trình bày truyền cảm hứng cho khách hàng hoặc ban giám đốc.',
    burnoutWarning:
      'Dễ cạn kiệt chất xám nếu bị cuốn vào guồng chạy chiến dịch khuyến mãi ngắn hạn liên miên mà thiếu thời gian lắng đọng quan sát văn hóa và đào sâu bản chất thương hiệu.'
  },
  {
    id: 'creative_art_director',
    title: 'Giám đốc Sáng tạo & Nghệ thuật Thị giác (Creative / Art Director)',
    category: 'Sáng tạo, Thiết kế & Truyền thông',
    summary:
      'Định hình ngôn ngữ hình ảnh, ý tưởng lớn (big idea) cho các chiến dịch truyền thông – nghệ thuật và dẫn dắt đội ngũ thiết kế, biên kịch, sản xuất hiện thực hóa tác phẩm.',
    idealDomains: { O: 85, C: 58, E: 64, A: 48, N: 46 },
    domainWeights: { O: 3, C: 1, E: 2, A: 1, N: 1 },
    keyFacets: ['O2_ArtisticInterests', 'O1_Imagination', 'O6_Liberalism', 'E3_Assertiveness'],
    workEnvironment:
      'Môi trường studio hoặc agency đề cao cá tính thẩm mỹ độc bản, tự do thử nghiệm chất liệu mới, làm việc theo nhịp dự án sôi nổi cùng tập thể đa tài năng.',
    burnoutWarning:
      'Áp lực phải sáng tạo theo mệnh lệnh dưới thời hạn gấp của khách hàng cùng những vòng duyệt sửa cắt gọt ý tưởng dễ gây tổn thương cái tôi nghệ thuật nếu thiếu ranh giới tâm lý.'
  },
  {
    id: 'editorial_content_creator',
    title: 'Biên tập viên Chuyên sâu & Nhà Sáng tạo Nội dung (Editorial & Multimedia Storyteller)',
    category: 'Sáng tạo, Thiết kế & Truyền thông',
    summary:
      'Nghiên cứu chủ đề, phỏng vấn nhân vật và chắp bút hoặc sản xuất các tác phẩm bài viết, podcast, phim tài liệu ngắn có chiều sâu tri thức và sức chạm cảm xúc.',
    idealDomains: { O: 83, C: 58, E: 46, A: 66, N: 50 },
    domainWeights: { O: 3, C: 2, E: 1, A: 2, N: 1 },
    keyFacets: ['O1_Imagination', 'O3_Emotionality', 'O5_Intellect', 'O2_ArtisticInterests'],
    workEnvironment:
      'Tự chủ cao về không gian và nhịp làm việc, coi trọng giọng văn riêng, sự trung thực tri thức và cho phép dành thời gian ấp ủ, biên tập kỹ lưỡng từng sản phẩm.',
    burnoutWarning:
      'Rất dễ rơi vào khủng hoảng sáng tạo nếu phải sản xuất nội dung công nghiệp chạy theo thuật toán giật gân hàng ngày hoặc đặt giá trị bản thân phụ thuộc vào lượt tương tác ảo.'
  },
  {
    id: 'pr_communications_lead',
    title: 'Trưởng bộ phận Quan hệ Công chúng & Truyền thông Đối ngoại (PR & Corporate Comms)',
    category: 'Sáng tạo, Thiết kế & Truyền thông',
    summary:
      'Xây dựng uy tín công chúng, kết nối báo chí – cộng đồng lãnh đạo ý kiến và trực tiếp điều phối thông điệp bảo vệ danh tiếng tổ chức trong các tình huống nhạy cảm.',
    idealDomains: { O: 68, C: 70, E: 85, A: 70, N: 26 },
    domainWeights: { O: 2, C: 2, E: 3, A: 2, N: 2 },
    keyFacets: ['E1_Friendliness', 'E2_Gregariousness', 'E6_Cheerfulness', 'A4_Cooperation'],
    workEnvironment:
      'Nhịp độ sôi động, giàu tương tác sự kiện và đối thoại xã hội, cần sự tinh tế ngoại giao, khả năng ứng biến ngôn từ sắc sảo và mạng lưới quan hệ rộng khắp.',
    burnoutWarning:
      'Trực khủng hoảng truyền thông bất ngờ trên mạng xã hội và việc phải luôn giữ vẻ ngoài rạng rỡ, khéo léo sẽ nhanh chóng làm kiệt quệ những người hướng nội hoặc dễ lo âu.'
  },

  // =========================================================================
  // NHÓM 4: KỸ THUẬT & VẬN HÀNH CHUỖI CUNG ỨNG (ENGINEERING & OPERATIONS) — 4 NGÀNH
  // =========================================================================
  {
    id: 'operations_supply_chain',
    title: 'Quản lý Vận hành & Chuỗi cung ứng Toàn cầu (Operations & Supply Chain Manager)',
    category: 'Kỹ thuật & Vận hành Chuỗi cung ứng',
    summary:
      'Điều phối luồng cung ứng nguyên vật liệu, sản xuất, kho vận và phân phối đa điểm nhằm tối ưu chi phí, tốc độ giao nhận và khả năng chống chịu đứt gãy.',
    idealDomains: { O: 44, C: 84, E: 62, A: 58, N: 20 },
    domainWeights: { O: 1, C: 3, E: 2, A: 2, N: 3 },
    keyFacets: ['C2_Orderliness', 'C5_SelfDiscipline', 'E4_ActivityLevel', 'C1_SelfEfficacy'],
    workEnvironment:
      'Môi trường thực tiễn, đo lường bằng chỉ số SLA/KPI cụ thể từng giờ, phối hợp nhịp nhàng giữa hiện trường kho xưởng, nhà cung cấp quốc tế và hệ thống hoạch định ERP.',
    burnoutWarning:
      'Biến động đứt gãy logistics, chậm trễ dây chuyền ngoài tầm kiểm soát và áp lực chi phí sát sườn dễ gây căng thẳng cực độ cho người khó chịu đựng áp lực khẩn cấp.'
  },
  {
    id: 'quality_assurance_lean',
    title: 'Chuyên gia Đảm bảo Chất lượng & Tối ưu Quy trình (QA / Lean Six Sigma Specialist)',
    category: 'Kỹ thuật & Vận hành Chuỗi cung ứng',
    summary:
      'Thiết lập tiêu chuẩn kiểm định, phân tích nguyên nhân gốc rễ sai lỗi (root-cause analysis) và chuẩn hóa quy trình vận hành nhằm loại bỏ lãng phí trong sản xuất – dịch vụ.',
    idealDomains: { O: 36, C: 85, E: 38, A: 50, N: 28 },
    domainWeights: { O: 2, C: 3, E: 1, A: 1, N: 2 },
    keyFacets: ['C2_Orderliness', 'C6_Cautiousness', 'C3_Dutifulness', 'C5_SelfDiscipline'],
    workEnvironment:
      'Tôn trọng quy chuẩn ISO/Lean, dữ liệu đo lường khách quan, quy trình tuần tự rõ ràng và trao quyền tạm dừng dây chuyền/sản phẩm khi chưa đạt ngưỡng an toàn chất lượng.',
    burnoutWarning:
      'Người giàu tính phiêu lưu sáng tạo sẽ thấy ngột ngạt bởi tính lặp lại chuẩn hóa cao; ngược lại, người ngại va chạm dễ mệt mỏi khi phải tuýt còi nhắc nhở sai sót của bộ phận khác.'
  },
  {
    id: 'industrial_automation_engineer',
    title: 'Kỹ sư Hệ thống Công nghiệp, Cơ điện tử & Tự động hóa (R&D / Automation Engineer)',
    category: 'Kỹ thuật & Vận hành Chuỗi cung ứng',
    summary:
      'Thiết kế, lập trình điều khiển và tích hợp dây chuyền tự động hóa, robot công nghiệp hoặc thiết bị thông minh giúp nâng cao năng suất và độ chính xác vật lý.',
    idealDomains: { O: 66, C: 80, E: 40, A: 52, N: 24 },
    domainWeights: { O: 2, C: 3, E: 1, A: 1, N: 2 },
    keyFacets: ['C1_SelfEfficacy', 'O5_Intellect', 'C5_SelfDiscipline', 'C6_Cautiousness'],
    workEnvironment:
      'Kết hợp giữa phòng thí nghiệm kỹ thuật và nhà máy thực địa, tập trung vào giải quyết bài toán cơ – điện – phần mềm hữu hình với tiêu chuẩn an toàn kỹ thuật rõ ràng.',
    burnoutWarning:
      'Áp lực nghiệm thu chạy thử tại hiện trường (commissioning) xa nhà dài ngày hoặc thiếu thiết bị chuẩn dễ gây mệt mỏi nếu tiến độ dự án bị ép bất hợp lý.'
  },
  {
    id: 'project_pmo_director',
    title: 'Giám đốc Quản trị Dự án & Điều phối Thực thi (PMO / Technical Project Manager)',
    category: 'Kỹ thuật & Vận hành Chuỗi cung ứng',
    summary:
      'Lập kế hoạch tổng thể về phạm vi, ngân sách, tiến độ và nguồn lực; chủ động tháo gỡ vướng mắc liên phòng ban để đưa các dự án phức tạp về đích đúng cam kết.',
    idealDomains: { O: 52, C: 84, E: 68, A: 64, N: 24 },
    domainWeights: { O: 1, C: 3, E: 2, A: 2, N: 3 },
    keyFacets: ['C2_Orderliness', 'C3_Dutifulness', 'E3_Assertiveness', 'A4_Cooperation'],
    workEnvironment:
      'Cấu trúc quản trị minh bạch, nhịp họp rà soát gọn gàng, đề cao chữ tín cam kết và sự phối hợp đồng bộ giữa nhiều nhóm chuyên môn khác nhau.',
    burnoutWarning:
      'Dễ rơi vào trạng thái kiệt sức nếu phạm vi dự án liên tục phình to (scope creep) mà không được bổ sung nguồn lực, hoặc khi bạn quá cả nể không dám từ chối yêu cầu phát sinh.'
  },

  // =========================================================================
  // NHÓM 5: Y TẾ, TÂM LÝ & PHÁT TRIỂN CON NGƯỜI (HEALTHCARE & PSYCHOLOGY) — 5 NGÀNH
  // =========================================================================
  {
    id: 'clinical_counseling_psychologist',
    title: 'Chuyên gia Tâm lý Lâm sàng & Tham vấn Trị liệu (Clinical / Counseling Psychologist)',
    category: 'Y tế, Tâm lý & Phát triển Con người',
    summary:
      'Lượng giá tâm lý, lắng nghe chuyên sâu và đồng hành trị liệu bằng các phương pháp khoa học chứng thực nhằm giúp thân chủ tháo gỡ sang chấn, lo âu và phục hồi nội lực.',
    idealDomains: { O: 78, C: 72, E: 46, A: 84, N: 34 },
    domainWeights: { O: 3, C: 2, E: 1, A: 3, N: 2 },
    keyFacets: ['A6_Sympathy', 'O3_Emotionality', 'A3_Altruism', 'A1_Trust'],
    workEnvironment:
      'Không gian tham vấn riêng tư, tĩnh lặng, đạo đức bảo mật nghiêm ngặt, tương tác một-đối-một chiều sâu và có hệ thống giám sát chuyên môn (supervision) định kỳ.',
    burnoutWarning:
      'Nguy cơ sang chấn thứ cấp và cạn kiệt thấu cảm (compassion fatigue) rất lớn nếu bạn có mức dễ tổn thương cao mà chưa rèn vững ranh giới tách biệt cảm xúc sau giờ làm việc.'
  },
  {
    id: 'hrbp_org_development',
    title: 'Đối tác Nhân sự Chiến lược & Phát triển Tổ chức (HRBP / Organizational Development)',
    category: 'Y tế, Tâm lý & Phát triển Con người',
    summary:
      'Thiết kế văn hóa doanh nghiệp, khung năng lực, lộ trình kế thừa lãnh đạo và đồng hành cùng các trưởng bộ phận giải quyết bài toán gắn kết, hiệu suất đội ngũ.',
    idealDomains: { O: 66, C: 74, E: 74, A: 78, N: 30 },
    domainWeights: { O: 2, C: 2, E: 3, A: 3, N: 2 },
    keyFacets: ['E1_Friendliness', 'A4_Cooperation', 'A3_Altruism', 'E3_Assertiveness'],
    workEnvironment:
      'Môi trường doanh nghiệp xem con người là trọng tâm chiến lược, giao tiếp đa tầng từ nhân viên mới tới ban điều hành, cân bằng giữa sự thấu cảm và tính công bằng hệ thống.',
    burnoutWarning:
      'Dễ kiệt sức cảm xúc khi bị kẹt ở thế đứng giữa: vừa phải lắng nghe tâm tư người lao động vừa phải thực thi các quyết định cắt giảm hoặc tái cấu trúc cứng rắn từ công ty.'
  },
  {
    id: 'clinical_physician',
    title: 'Bác sĩ Lâm sàng & Chuyên gia Chẩn đoán Điều trị (Clinical Physician / Medical Specialist)',
    category: 'Y tế, Tâm lý & Phát triển Con người',
    summary:
      'Khám, chẩn đoán phân biệt dựa trên y học chứng cứ và trực tiếp thực hiện phác đồ điều trị nhằm bảo vệ tính mạng, sức khỏe thể chất cho người bệnh.',
    idealDomains: { O: 64, C: 85, E: 54, A: 76, N: 18 },
    domainWeights: { O: 2, C: 3, E: 1, A: 3, N: 3 },
    keyFacets: ['C3_Dutifulness', 'C6_Cautiousness', 'A3_Altruism', 'C1_SelfEfficacy'],
    workEnvironment:
      'Môi trường bệnh viện/phòng khám chuyên môn cao, phác đồ nghiêm ngặt, đòi hỏi cái đầu lạnh quyết đoán giữa áp lực sinh tử đi cùng trái tim nhân hậu với bệnh nhân.',
    burnoutWarning:
      'Lịch trực đêm kéo dài, quá tải bệnh nhân và gánh nặng trách nhiệm không được phép sai lầm dễ gây kiệt quệ nghiêm trọng nếu thiếu cơ chế nghỉ hồi phục hợp lý.'
  },
  {
    id: 'executive_career_coach',
    title: 'Chuyên gia Khai vấn Lãnh đạo & Định hướng Sự nghiệp (Executive & Career Coach)',
    category: 'Y tế, Tâm lý & Phát triển Con người',
    summary:
      'Sử dụng nghệ thuật đặt câu hỏi phản tư và công cụ đánh giá hành vi để giúp các nhà quản lý, chuyên gia nhận diện điểm mù, mở khóa tiềm năng và chuyển đổi sự nghiệp.',
    idealDomains: { O: 75, C: 68, E: 72, A: 80, N: 28 },
    domainWeights: { O: 2, C: 2, E: 2, A: 3, N: 2 },
    keyFacets: ['E1_Friendliness', 'A6_Sympathy', 'O3_Emotionality', 'E6_Cheerfulness'],
    workEnvironment:
      'Tính tự chủ chuyên môn cao, lịch trình linh hoạt theo phiên khai vấn sâu, đối thoại tin cậy và định hướng phát triển tích cực cùng những khách hàng cầu tiến.',
    burnoutWarning:
      'Dễ hụt năng lượng nếu bạn mang tâm lý muốn giải quyết thay vấn đề của khách hàng hoặc gặp áp lực tự xây dựng thương hiệu cá nhân liên tục khi hành nghề độc lập.'
  },
  {
    id: 'social_impact_esg_lead',
    title: 'Quản lý Chương trình Phát triển Bền vững & Tác động Xã hội (ESG / NGO Program Lead)',
    category: 'Y tế, Tâm lý & Phát triển Con người',
    summary:
      'Thiết kế, huy động tài trợ và triển khai các sáng kiến phát triển bền vững (ESG), giáo dục cộng đồng, y tế công hoặc bảo vệ môi trường tạo tác động xã hội đo lường được.',
    idealDomains: { O: 74, C: 68, E: 66, A: 85, N: 36 },
    domainWeights: { O: 2, C: 2, E: 2, A: 3, N: 1 },
    keyFacets: ['A3_Altruism', 'A6_Sympathy', 'O6_Liberalism', 'A2_Morality'],
    workEnvironment:
      'Tập thể gắn kết bởi sứ mệnh nhân văn rõ ràng, kết hợp giữa làm việc thực địa đa văn hóa và điều phối các bên liên quan (nhà tài trợ, chính quyền, cộng đồng địa phương).',
    burnoutWarning:
      'Sự chênh lệch giữa lý tưởng nhân văn lớn và nguồn lực hạn hẹp, thủ tục hành chính chậm chạp dễ gây thất vọng sâu sắc nếu thiếu sự kiên nhẫn thực tế.'
  },

  // =========================================================================
  // NHÓM 6: GIÁO DỤC, NGHIÊN CỨU & PHÁP LÝ (EDUCATION, RESEARCH & LAW) — 4 NGÀNH
  // =========================================================================
  {
    id: 'academic_researcher',
    title: 'Nhà Nghiên cứu Học thuật & Viện Nghiên cứu Chiến lược (Academic Researcher)',
    category: 'Giáo dục, Nghiên cứu & Pháp lý',
    summary:
      'Đặt câu hỏi khoa học nguyên bản, thiết kế phương pháp nghiên cứu nghiêm ngặt, phân tích dữ liệu chuyên sâu và công bố tri thức mới đóng góp cho nền tảng học thuật.',
    idealDomains: { O: 85, C: 78, E: 30, A: 54, N: 36 },
    domainWeights: { O: 3, C: 3, E: 1, A: 1, N: 1 },
    keyFacets: ['O5_Intellect', 'C5_SelfDiscipline', 'O6_Liberalism', 'C4_AchievementStriving'],
    workEnvironment:
      'Tự do học thuật cao, ưu tiên sự tĩnh lặng để đọc sâu – viết sâu, tôn trọng tranh luận khoa học ngang hàng và theo đuổi các đề tài dài hơi nhiều tháng hoặc nhiều năm.',
    burnoutWarning:
      'Chu kỳ phản hồi thành quả rất chậm, áp lực xin quỹ tài trợ/công bố quốc tế và sự cô lập xã hội kéo dài dễ làm nản lòng những người cần ghi nhận tức thời hoặc ưa sôi động.'
  },
  {
    id: 'corporate_litigation_lawyer',
    title: 'Luật sư Thương mại, Tranh tụng & Pháp chế Cấp cao (Corporate & Litigation Counsel)',
    category: 'Giáo dục, Nghiên cứu & Pháp lý',
    summary:
      'Soạn thảo cấu trúc hợp đồng phức tạp, rà soát rủi ro pháp lý trong giao dịch M&A và đại diện bảo vệ quyền lợi hợp pháp tối đa cho thân chủ trên bàn đàm phán hoặc tòa án.',
    idealDomains: { O: 62, C: 84, E: 64, A: 30, N: 22 },
    domainWeights: { O: 2, C: 3, E: 2, A: 2, N: 3 },
    keyFacets: ['C6_Cautiousness', 'E3_Assertiveness', 'O5_Intellect', 'C3_Dutifulness'],
    workEnvironment:
      'Môi trường lập luận chặt chẽ đến từng câu chữ, đề cao tính bảo mật, bản lĩnh đối kháng lý tính trên bàn đàm phán và kỷ luật chuẩn bị hồ sơ chứng cứ không kẽ hở.',
    burnoutWarning:
      'Người có tính dễ chịu, chuộng hòa khí cao sẽ bị bào mòn tâm lý nặng nề khi phải đối đầu tranh chấp lợi ích gay gắt hàng ngày và soi xét mọi kịch bản xấu nhất của con người.'
  },
  {
    id: 'educator_learning_designer',
    title: 'Giảng viên & Chuyên gia Thiết kế Trải nghiệm Học tập (Educator / Instructional Designer)',
    category: 'Giáo dục, Nghiên cứu & Pháp lý',
    summary:
      'Chuyển hóa các hệ thống tri thức phức tạp thành lộ trình sư phạm hấp dẫn, trực tiếp giảng dạy khai phóng tư duy và đánh giá sự tiến bộ năng lực của người học.',
    idealDomains: { O: 76, C: 72, E: 68, A: 80, N: 32 },
    domainWeights: { O: 3, C: 2, E: 2, A: 3, N: 2 },
    keyFacets: ['A3_Altruism', 'O5_Intellect', 'E1_Friendliness', 'E6_Cheerfulness'],
    workEnvironment:
      'Môi trường giáo dục tiến bộ, tôn trọng sự phát triển từng cá nhân, kết hợp giữa nghiên cứu thiết kế học liệu và truyền lửa trực tiếp trên giảng đường hoặc nền tảng số.',
    burnoutWarning:
      'Khối lượng chấm bài, thủ tục hành chính giáo dục rườm rà hoặc lớp học thụ động thiếu tương tác dễ làm hao hụt nhiệt huyết của người giảng dạy tâm huyết.'
  },
  {
    id: 'public_policy_governance',
    title: 'Chuyên gia Phân tích Chính sách Công & Quản trị Tuân thủ (Policy & Compliance Specialist)',
    category: 'Giáo dục, Nghiên cứu & Pháp lý',
    summary:
      'Đánh giá tác động kinh tế – xã hội của các khung quy định pháp luật, xây dựng tiêu chuẩn quản trị minh bạch và đảm bảo hoạt động tổ chức tuân thủ chuẩn mực bền vững.',
    idealDomains: { O: 70, C: 80, E: 48, A: 66, N: 28 },
    domainWeights: { O: 2, C: 3, E: 1, A: 2, N: 2 },
    keyFacets: ['A2_Morality', 'C3_Dutifulness', 'O5_Intellect', 'C6_Cautiousness'],
    workEnvironment:
      'Văn hóa đề cao tính chính trực, lợi ích công cộng dài hạn, quy trình tham vấn đa bên cẩn trọng và phân tích lập luận dựa trên dữ liệu vĩ mô.',
    burnoutWarning:
      'Tốc độ phê duyệt nhiều tầng nấc và sự thỏa hiệp lợi ích giữa các bên liên quan dễ gây sốt ruột cho những ai thích hành động nhanh và thấy ngay kết quả thương mại tức thì.'
  }
];
