/**
 * Big 5 (OCEAN + 30 Facets) Vietnamese Item Pool
 * Inspired by the public-domain International Personality Item Pool (IPIP) 30-facet framework.
 * All 120 behavioral statements are original, contextually natural Vietnamese items.
 *
 * Structure:
 * - 5 domains (O, C, E, A, N) × 6 facets each (30 facets) × 4 items per facet = 120 items.
 * - Within every facet, items strictly alternate: [positive, reverse, positive, reverse]
 *   (reverse: false, true, false, true). Slicing the first 2 items of each facet yields
 *   a 100% balanced 60-item short assessment.
 */

export const QUESTIONS = [
  // =========================================================================
  // DOMAIN O: SẴN SÀNG TRẢI NGHIỆM (OPENNESS TO EXPERIENCE)
  // =========================================================================

  // O1_Imagination (Trí tưởng tượng)
  {
    id: 1,
    domain: 'O',
    facet: 'O1_Imagination',
    reverse: false,
    text: 'Tôi thường tự dựng lên những kịch bản hoặc thế giới sống động trong tâm trí khi rảnh rỗi.'
  },
  {
    id: 2,
    domain: 'O',
    facet: 'O1_Imagination',
    reverse: true,
    text: 'Tôi hiếm khi thả hồn mơ mộng mà luôn chỉ tập trung vào những việc cụ thể trước mắt.'
  },
  {
    id: 3,
    domain: 'O',
    facet: 'O1_Imagination',
    reverse: false,
    text: 'Chỉ cần một chi tiết gợi mở nhỏ, trí tưởng tượng của tôi có thể liên tưởng ra cả một câu chuyện dài.'
  },
  {
    id: 4,
    domain: 'O',
    facet: 'O1_Imagination',
    reverse: true,
    text: 'Tôi thấy việc tưởng tượng ra những điều viển vông, phi thực tế là khá tốn thời gian.'
  },

  // O2_ArtisticInterests (Cảm thụ thẩm mỹ)
  {
    id: 5,
    domain: 'O',
    facet: 'O2_ArtisticInterests',
    reverse: false,
    text: 'Tôi dễ rung động trước vẻ đẹp của một giai điệu, bức tranh hay khoảnh khắc thiên nhiên tinh tế.'
  },
  {
    id: 6,
    domain: 'O',
    facet: 'O2_ArtisticInterests',
    reverse: true,
    text: 'Các buổi triển lãm nghệ thuật hay chương trình biểu diễn âm nhạc thính phòng thường ít thu hút sự chú ý của tôi.'
  },
  {
    id: 7,
    domain: 'O',
    facet: 'O2_ArtisticInterests',
    reverse: false,
    text: 'Tôi hay để ý đến bố cục, màu sắc và chiều sâu thẩm mỹ của không gian sống xung quanh mình.'
  },
  {
    id: 8,
    domain: 'O',
    facet: 'O2_ArtisticInterests',
    reverse: true,
    text: 'Khi chọn đồ dùng hay xem phim ảnh, tôi chủ yếu quan tâm tính thực dụng hoặc giải trí chứ ít để ý giá trị nghệ thuật.'
  },

  // O3_Emotionality (Chiều sâu cảm xúc)
  {
    id: 9,
    domain: 'O',
    facet: 'O3_Emotionality',
    reverse: false,
    text: 'Tôi nhận biết khá rõ những chuyển biến tinh tế trong cảm xúc của chính mình qua từng trải nghiệm.'
  },
  {
    id: 10,
    domain: 'O',
    facet: 'O3_Emotionality',
    reverse: true,
    text: 'Tôi hiếm khi dừng lại để lắng nghe hay phân tích xem nội tâm mình đang thực sự cảm thấy điều gì.'
  },
  {
    id: 11,
    domain: 'O',
    facet: 'O3_Emotionality',
    reverse: false,
    text: 'Những câu chuyện đời thường hay bộ phim sâu sắc có thể khơi gợi trong tôi nhiều tầng cảm xúc mạnh mẽ.'
  },
  {
    id: 12,
    domain: 'O',
    facet: 'O3_Emotionality',
    reverse: true,
    text: 'Trong cuộc sống hàng ngày, tôi ít khi coi trọng những rung cảm cá nhân vì thấy chúng không mấy thiết thực.'
  },

  // O4_Adventurousness (Ưa khám phá cái mới)
  {
    id: 13,
    domain: 'O',
    facet: 'O4_Adventurousness',
    reverse: false,
    text: 'Tôi thích thử một cung đường mới, món ăn lạ hoặc cách làm khác đi thay vì lặp lại thói quen cũ.'
  },
  {
    id: 14,
    domain: 'O',
    facet: 'O4_Adventurousness',
    reverse: true,
    text: 'Tôi cảm thấy thoải mái nhất khi duy trì lịch trình quen thuộc và ít có sự xáo trộn mỗi ngày.'
  },
  {
    id: 15,
    domain: 'O',
    facet: 'O4_Adventurousness',
    reverse: false,
    text: 'Việc bước chân vào một môi trường hoàn toàn xa lạ thường khiến tôi háo hức khám phá hơn là e ngại.'
  },
  {
    id: 16,
    domain: 'O',
    facet: 'O4_Adventurousness',
    reverse: true,
    text: 'Khi đã tìm được một quán quen hay phương pháp làm việc ưng ý, tôi hầu như không muốn đổi sang lựa chọn khác.'
  },

  // O5_Intellect (Ham học hỏi tư duy)
  {
    id: 17,
    domain: 'O',
    facet: 'O5_Intellect',
    reverse: false,
    text: 'Tôi hứng thú với những cuộc trò chuyện xoay quanh các khái niệm trừu tượng hoặc góc nhìn triết lý đa chiều.'
  },
  {
    id: 18,
    domain: 'O',
    facet: 'O5_Intellect',
    reverse: true,
    text: 'Tôi thường né tránh những bài đọc dài, nặng về lý thuyết hoặc phân tích học thuật phức tạp.'
  },
  {
    id: 19,
    domain: 'O',
    facet: 'O5_Intellect',
    reverse: false,
    text: 'Khi bắt gặp một hiện tượng lạ, tôi thích tự đào sâu tìm hiểu bản chất và nguyên lý vận hành đằng sau nó.'
  },
  {
    id: 20,
    domain: 'O',
    facet: 'O5_Intellect',
    reverse: true,
    text: 'Các cuộc thảo luận về ý tưởng vĩ mô hay giả thuyết xa xôi thường làm tôi nhanh thấy mệt và chán.'
  },

  // O6_Liberalism (Tư duy cởi mở, cấp tiến)
  {
    id: 21,
    domain: 'O',
    facet: 'O6_Liberalism',
    reverse: false,
    text: 'Tôi cho rằng các chuẩn mực truyền thống luôn cần được nhìn nhận lại để phù hợp với bối cảnh xã hội mới.'
  },
  {
    id: 22,
    domain: 'O',
    facet: 'O6_Liberalism',
    reverse: true,
    text: 'Tôi tin việc giữ gìn nghiêm ngặt các quy tắc và khuôn mẫu lâu đời là nền tảng tốt nhất cho sự ổn định.'
  },
  {
    id: 23,
    domain: 'O',
    facet: 'O6_Liberalism',
    reverse: false,
    text: 'Tôi sẵn sàng lắng nghe và cân nhắc những quan điểm đi ngược lại số đông nếu chúng có lập luận thuyết phục.'
  },
  {
    id: 24,
    domain: 'O',
    facet: 'O6_Liberalism',
    reverse: true,
    text: 'Tôi thường tin tưởng lối đi đã được thế hệ trước kiểm chứng hơn là những tư duy cải cách mang tính phá cách.'
  },

  // =========================================================================
  // DOMAIN C: TẬN TÂM (CONSCIENTIOUSNESS)
  // =========================================================================

  // C1_SelfEfficacy (Tự tin năng lực)
  {
    id: 25,
    domain: 'C',
    facet: 'C1_SelfEfficacy',
    reverse: false,
    text: 'Khi nhận một nhiệm vụ khó, tôi tin mình đủ khả năng tìm ra hướng giải quyết thỏa đáng.'
  },
  {
    id: 26,
    domain: 'C',
    facet: 'C1_SelfEfficacy',
    reverse: true,
    text: 'Tôi đôi khi hoài nghi không biết mình có đủ năng lực để xử lý trọn vẹn các công việc phức tạp hay không.'
  },
  {
    id: 27,
    domain: 'C',
    facet: 'C1_SelfEfficacy',
    reverse: false,
    text: 'Tôi thường nắm bắt nhanh yêu cầu công việc và biết cách tháo gỡ từng nút thắt để làm chủ tình hình.'
  },
  {
    id: 28,
    domain: 'C',
    facet: 'C1_SelfEfficacy',
    reverse: true,
    text: 'Trước những sự cố phát sinh ngoài dự kiến, tôi hay cảm thấy lúng túng và thiếu tự tin vào cách xử lý của mình.'
  },

  // C2_Orderliness (Ngăn nắp, trật tự)
  {
    id: 29,
    domain: 'C',
    facet: 'C2_Orderliness',
    reverse: false,
    text: 'Tôi luôn giữ góc làm việc và dữ liệu cá nhân ngăn nắp, đâu ra đấy để cần là tìm thấy ngay.'
  },
  {
    id: 30,
    domain: 'C',
    facet: 'C2_Orderliness',
    reverse: true,
    text: 'Đồ đạc quanh phòng hoặc thư mục trong máy tính của tôi thường để khá lộn xộn mà tôi không mấy bận tâm.'
  },
  {
    id: 31,
    domain: 'C',
    facet: 'C2_Orderliness',
    reverse: false,
    text: 'Tôi thích lập danh sách rõ ràng và sắp xếp các đầu việc theo trình tự hợp lý trước khi bắt tay vào làm.'
  },
  {
    id: 32,
    domain: 'C',
    facet: 'C2_Orderliness',
    reverse: true,
    text: 'Sau khi dùng xong một món đồ, tôi hay tiện tay đặt tạm ở đâu đó thay vì cất ngay về đúng chỗ cũ.'
  },

  // C3_Dutifulness (Tinh thần trách nhiệm)
  {
    id: 33,
    domain: 'C',
    facet: 'C3_Dutifulness',
    reverse: false,
    text: 'Một khi đã nhận lời với ai, tôi luôn cố gắng thực hiện đúng cam kết dù có phát sinh bất tiện cá nhân.'
  },
  {
    id: 34,
    domain: 'C',
    facet: 'C3_Dutifulness',
    reverse: true,
    text: 'Đôi khi tôi cho phép mình lách qua một vài quy định chung nếu thấy chúng rườm rà và không ai để ý.'
  },
  {
    id: 35,
    domain: 'C',
    facet: 'C3_Dutifulness',
    reverse: false,
    text: 'Mọi người xung quanh có thể yên tâm rằng tôi luôn hoàn thành nghiêm túc phần nghĩa vụ đã được giao.'
  },
  {
    id: 36,
    domain: 'C',
    facet: 'C3_Dutifulness',
    reverse: true,
    text: 'Tôi từng quên hoặc trễ hẹn một số việc đã hứa vì mải cuốn theo những mối bận tâm khác.'
  },

  // C4_AchievementStriving (Khát vọng vươn lên)
  {
    id: 37,
    domain: 'C',
    facet: 'C4_AchievementStriving',
    reverse: false,
    text: 'Tôi luôn đặt ra tiêu chuẩn cao cho bản thân và nỗ lực vượt qua mức hoàn thành trung bình.'
  },
  {
    id: 38,
    domain: 'C',
    facet: 'C4_AchievementStriving',
    reverse: true,
    text: 'Tôi chỉ cần làm vừa đủ để đạt yêu cầu cơ bản chứ không có nhu cầu phải phấn đấu vượt trội.'
  },
  {
    id: 39,
    domain: 'C',
    facet: 'C4_AchievementStriving',
    reverse: false,
    text: 'Khi theo đuổi một mục tiêu quan trọng, tôi sẵn sàng đầu tư nhiều tâm sức để đạt kết quả xuất sắc nhất có thể.'
  },
  {
    id: 40,
    domain: 'C',
    facet: 'C4_AchievementStriving',
    reverse: true,
    text: 'Tôi không mấy mặn mà với những kế hoạch sự nghiệp dài hạn đòi hỏi phải liên tục bứt phá bản thân.'
  },

  // C5_SelfDiscipline (Kỷ luật tự giác)
  {
    id: 41,
    domain: 'C',
    facet: 'C5_SelfDiscipline',
    reverse: false,
    text: 'Tôi có thể bắt tay ngay vào việc cần làm mà không phải đợi đến khi có hứng hay sát hạn chót.'
  },
  {
    id: 42,
    domain: 'C',
    facet: 'C5_SelfDiscipline',
    reverse: true,
    text: 'Tôi dễ bị mạng xã hội hoặc những việc lặt vặt làm xao nhãng khi đang giải quyết công việc chính.'
  },
  {
    id: 43,
    domain: 'C',
    facet: 'C5_SelfDiscipline',
    reverse: false,
    text: 'Dù công việc trở nên khô khan hay lặp đi lặp lại, tôi vẫn kiên trì bám sát đến bước cuối cùng.'
  },
  {
    id: 44,
    domain: 'C',
    facet: 'C5_SelfDiscipline',
    reverse: true,
    text: 'Tôi thường trì hoãn những đầu việc khó nhằn sang ngày hôm sau dù biết rõ nên giải quyết sớm.'
  },

  // C6_Cautiousness (Thận trọng cân nhắc)
  {
    id: 45,
    domain: 'C',
    facet: 'C6_Cautiousness',
    reverse: false,
    text: 'Trước mỗi quyết định quan trọng, tôi thường cân nhắc kỹ các phương án và hệ quả có thể xảy ra.'
  },
  {
    id: 46,
    domain: 'C',
    facet: 'C6_Cautiousness',
    reverse: true,
    text: 'Tôi hay hành động hoặc phát ngôn theo phản xạ tức thời rồi sau đó mới ngồi nghĩ lại.'
  },
  {
    id: 47,
    domain: 'C',
    facet: 'C6_Cautiousness',
    reverse: false,
    text: 'Tôi có thói quen rà soát lại thông tin một lượt trước khi đưa ra kết luận hay gửi kết quả đi.'
  },
  {
    id: 48,
    domain: 'C',
    facet: 'C6_Cautiousness',
    reverse: true,
    text: 'Khi cao hứng, tôi dễ chốt nhanh một lựa chọn mua sắm hay kế hoạch lớn mà chưa tính toán thiệt hơn kỹ lưỡng.'
  },

  // =========================================================================
  // DOMAIN E: HƯỚNG NGOẠI (EXTRAVERSION)
  // =========================================================================

  // E1_Friendliness (Thân thiện, cởi mở)
  {
    id: 49,
    domain: 'E',
    facet: 'E1_Friendliness',
    reverse: false,
    text: 'Tôi dễ dàng bắt chuyện và tạo bầu không khí gần gũi ngay cả với người mới gặp lần đầu.'
  },
  {
    id: 50,
    domain: 'E',
    facet: 'E1_Friendliness',
    reverse: true,
    text: 'Tôi thường giữ khoảng cách nhất định và cần khá nhiều thời gian mới mở lòng với người lạ.'
  },
  {
    id: 51,
    domain: 'E',
    facet: 'E1_Friendliness',
    reverse: false,
    text: 'Bạn bè và đồng nghiệp thường nhận xét tôi là người ấm áp, dễ mến khi tiếp xúc.'
  },
  {
    id: 52,
    domain: 'E',
    facet: 'E1_Friendliness',
    reverse: true,
    text: 'Trong các buổi gặp mặt có nhiều người chưa quen, tôi hiếm khi là người chủ động bước tới làm quen trước.'
  },

  // E2_Gregariousness (Ưa hội họp đông vui)
  {
    id: 53,
    domain: 'E',
    facet: 'E2_Gregariousness',
    reverse: false,
    text: 'Tôi cảm thấy được tiếp thêm năng lượng khi hòa mình vào các buổi tụ tập đông người nhộn nhịp.'
  },
  {
    id: 54,
    domain: 'E',
    facet: 'E2_Gregariousness',
    reverse: true,
    text: 'Tôi thích dành thời gian yên tĩnh một mình hoặc trò chuyện riêng với một hai người thân hơn là dự tiệc đông đúc.'
  },
  {
    id: 55,
    domain: 'E',
    facet: 'E2_Gregariousness',
    reverse: false,
    text: 'Ngày nghỉ của tôi thường trọn vẹn và vui hơn hẳn nếu có lịch hẹn giao lưu cùng một nhóm bạn đông vui.'
  },
  {
    id: 56,
    domain: 'E',
    facet: 'E2_Gregariousness',
    reverse: true,
    text: 'Những sự kiện tập thể ồn ào thường làm tôi nhanh cạn năng lượng và chỉ mong sớm được trở về nhà.'
  },

  // E3_Assertiveness (Quyết đoán, dẫn dắt)
  {
    id: 57,
    domain: 'E',
    facet: 'E3_Assertiveness',
    reverse: false,
    text: 'Khi nhóm đang lúng túng chưa có định hướng, tôi thường chủ động đứng ra điều phối công việc.'
  },
  {
    id: 58,
    domain: 'E',
    facet: 'E3_Assertiveness',
    reverse: true,
    text: 'Trong các cuộc họp đông người, tôi thường nhường lời cho người khác phát biểu thay vì nêu ý kiến của mình.'
  },
  {
    id: 59,
    domain: 'E',
    facet: 'E3_Assertiveness',
    reverse: false,
    text: 'Tôi không ngại trình bày dứt khoát quan điểm cá nhân và thuyết phục mọi người cùng hành động.'
  },
  {
    id: 60,
    domain: 'E',
    facet: 'E3_Assertiveness',
    reverse: true,
    text: 'Tôi thoải mái với vai trò hỗ trợ thầm lặng phía sau hơn là đứng mũi chịu sào dẫn dắt tập thể.'
  },

  // E4_ActivityLevel (Nhịp độ năng động)
  {
    id: 61,
    domain: 'E',
    facet: 'E4_ActivityLevel',
    reverse: false,
    text: 'Nhịp sống hàng ngày của tôi khá nhanh, tôi thích cảm giác bận rộn với nhiều hoạt động nối tiếp nhau.'
  },
  {
    id: 62,
    domain: 'E',
    facet: 'E4_ActivityLevel',
    reverse: true,
    text: 'Tôi ưa nhịp sinh hoạt thong thả, làm từng việc chậm rãi chứ không thích cảnh tất bật vội vàng.'
  },
  {
    id: 63,
    domain: 'E',
    facet: 'E4_ActivityLevel',
    reverse: false,
    text: 'Ngay cả trong ngày cuối tuần, tôi vẫn thích ra ngoài vận động hoặc giải quyết nhiều việc thay vì ngồi không.'
  },
  {
    id: 64,
    domain: 'E',
    facet: 'E4_ActivityLevel',
    reverse: true,
    text: 'Nếu lịch trình trong ngày dày đặc quá vài ba hoạt động, tôi dễ thấy ngợp và muốn giãn bớt ra.'
  },

  // E5_ExcitementSeeking (Tìm kiếm cảm giác mạnh)
  {
    id: 65,
    domain: 'E',
    facet: 'E5_ExcitementSeeking',
    reverse: false,
    text: 'Tôi bị cuốn hút bởi những trải nghiệm kịch tính, tốc độ cao hoặc bầu không khí sôi động, cuồng nhiệt.'
  },
  {
    id: 66,
    domain: 'E',
    facet: 'E5_ExcitementSeeking',
    reverse: true,
    text: 'Tôi luôn chủ động tránh xa các trò chơi cảm giác mạnh hay những tụ điểm quá ồn ào, náo nhiệt.'
  },
  {
    id: 67,
    domain: 'E',
    facet: 'E5_ExcitementSeeking',
    reverse: false,
    text: 'Một chút mạo hiểm và yếu tố bất ngờ gay cấn khiến cuộc sống đối với tôi thú vị hơn rất nhiều.'
  },
  {
    id: 68,
    domain: 'E',
    facet: 'E5_ExcitementSeeking',
    reverse: true,
    text: 'Tôi chuộng sự bình yên, êm ả và an toàn hơn bất kỳ hoạt động mạo hiểm hay kích thích mạnh nào.'
  },

  // E6_Cheerfulness (Vui vẻ, lạc quan)
  {
    id: 69,
    domain: 'E',
    facet: 'E6_Cheerfulness',
    reverse: false,
    text: 'Tôi thường nhìn thấy mặt tích cực của vấn đề và dễ bật cười sảng khoái trong sinh hoạt thường ngày.'
  },
  {
    id: 70,
    domain: 'E',
    facet: 'E6_Cheerfulness',
    reverse: true,
    text: 'Tôi hiếm khi thể hiện sự phấn khích rạng rỡ dù vừa đón nhận một tin tức khá tốt lành.'
  },
  {
    id: 71,
    domain: 'E',
    facet: 'E6_Cheerfulness',
    reverse: false,
    text: 'Sự hào hứng và nguồn năng lượng tươi vui của tôi thường giúp bầu không khí chung bớt căng thẳng.'
  },
  {
    id: 72,
    domain: 'E',
    facet: 'E6_Cheerfulness',
    reverse: true,
    text: 'Biểu cảm và tâm trạng thường ngày của tôi khá trầm lắng, ít khi bộc lộ niềm vui sôi nổi ra bên ngoài.'
  },

  // =========================================================================
  // DOMAIN A: DỄ CHỊU (AGREEABLENESS)
  // =========================================================================

  // A1_Trust (Tin tưởng tha nhân)
  {
    id: 73,
    domain: 'A',
    facet: 'A1_Trust',
    reverse: false,
    text: 'Tôi thường mặc định rằng mọi người đến với mình bằng thiện chí cho đến khi có bằng chứng ngược lại.'
  },
  {
    id: 74,
    domain: 'A',
    facet: 'A1_Trust',
    reverse: true,
    text: 'Khi ai đó tỏ ra đặc biệt tử tế, tôi hay tự hỏi liệu họ có mục đích riêng nào ẩn phía sau không.'
  },
  {
    id: 75,
    domain: 'A',
    facet: 'A1_Trust',
    reverse: false,
    text: 'Tôi khá yên tâm khi giao phó công việc và đặt niềm tin vào sự trung thực của người cộng tác.'
  },
  {
    id: 76,
    domain: 'A',
    facet: 'A1_Trust',
    reverse: true,
    text: 'Tôi cho rằng phải luôn giữ sự đề phòng nhất định vì con người rất dễ đặt lợi ích cá nhân lên trên hết.'
  },

  // A2_Morality (Ngay thẳng, chân thành)
  {
    id: 77,
    domain: 'A',
    facet: 'A2_Morality',
    reverse: false,
    text: 'Tôi chọn cách trao đổi thẳng thắn, chân thật thay vì dùng lời khéo léo lấy lòng để đạt mục đích riêng.'
  },
  {
    id: 78,
    domain: 'A',
    facet: 'A2_Morality',
    reverse: true,
    text: 'Đôi khi tôi thấy việc nói vòng vo hoặc tô vẽ sự thật một chút là cần thiết để giành lợi thế trong giao tiếp.'
  },
  {
    id: 79,
    domain: 'A',
    facet: 'A2_Morality',
    reverse: false,
    text: 'Tôi không thoải mái với việc lợi dụng sơ hở của người khác dù điều đó có thể mang lại lợi ích rõ ràng cho mình.'
  },
  {
    id: 80,
    domain: 'A',
    facet: 'A2_Morality',
    reverse: true,
    text: 'Tôi biết cách dẫn dắt tâm lý hoặc chiều theo ý người khác một cách khôn khéo khi muốn họ làm theo kế hoạch của mình.'
  },

  // A3_Altruism (Vị tha, hay giúp đỡ)
  {
    id: 81,
    domain: 'A',
    facet: 'A3_Altruism',
    reverse: false,
    text: 'Tôi sẵn lòng dành thời gian hỗ trợ khi thấy người xung quanh đang chật vật xoay xở với công việc của họ.'
  },
  {
    id: 82,
    domain: 'A',
    facet: 'A3_Altruism',
    reverse: true,
    text: 'Tôi thường ngại can dự vào rắc rối của người khác nếu việc đó làm ảnh hưởng đến quỹ thời gian riêng của mình.'
  },
  {
    id: 83,
    domain: 'A',
    facet: 'A3_Altruism',
    reverse: false,
    text: 'Việc giúp ai đó tháo gỡ được khó khăn mang lại cho tôi niềm vui và cảm giác ý nghĩa rất tự nhiên.'
  },
  {
    id: 84,
    domain: 'A',
    facet: 'A3_Altruism',
    reverse: true,
    text: 'Tôi nghĩ mỗi cá nhân nên tự giải quyết vấn đề của mình thay vì mong chờ sự giúp đỡ từ người xung quanh.'
  },

  // A4_Cooperation (Hợp tác, chuộng hòa khí)
  {
    id: 85,
    domain: 'A',
    facet: 'A4_Cooperation',
    reverse: false,
    text: 'Khi xảy ra bất đồng ý kiến, tôi ưu tiên tìm điểm chung ôn hòa hơn là cố tranh phần thắng bằng được.'
  },
  {
    id: 86,
    domain: 'A',
    facet: 'A4_Cooperation',
    reverse: true,
    text: 'Nếu thấy lập luận của ai đó thiếu thuyết phục, tôi sẵn sàng phản bác thẳng thừng ngay tại chỗ.'
  },
  {
    id: 87,
    domain: 'A',
    facet: 'A4_Cooperation',
    reverse: false,
    text: 'Tôi dễ nhượng bộ ở những chi tiết không cốt lõi để giữ bầu không khí hợp tác êm đẹp cho cả tập thể.'
  },
  {
    id: 88,
    domain: 'A',
    facet: 'A4_Cooperation',
    reverse: true,
    text: 'Tôi không ngại va chạm hay tranh luận căng thẳng đến cùng để bảo vệ quan điểm mà mình cho là đúng.'
  },

  // A5_Modesty (Khiêm tốn)
  {
    id: 89,
    domain: 'A',
    facet: 'A5_Modesty',
    reverse: false,
    text: 'Dù đạt được kết quả đáng tự hào, tôi cũng ít khi chủ động nhắc nhiều về thành tích của mình trước đám đông.'
  },
  {
    id: 90,
    domain: 'A',
    facet: 'A5_Modesty',
    reverse: true,
    text: 'Tôi thấy hoàn toàn bình thường khi thẳng thắn khẳng định mình vượt trội hơn người khác ở những lĩnh vực mình giỏi.'
  },
  {
    id: 91,
    domain: 'A',
    facet: 'A5_Modesty',
    reverse: false,
    text: 'Tôi xem mình chỉ là một cá nhân bình thường như bao người xung quanh và luôn còn nhiều điều phải học hỏi.'
  },
  {
    id: 92,
    domain: 'A',
    facet: 'A5_Modesty',
    reverse: true,
    text: 'Tôi thích được mọi người chú ý và dành lời khen ngợi công khai mỗi khi mình hoàn thành xuất sắc một công việc.'
  },

  // A6_Sympathy (Đồng cảm, trắc ẩn)
  {
    id: 93,
    domain: 'A',
    facet: 'A6_Sympathy',
    reverse: false,
    text: 'Tôi dễ chạnh lòng và đồng cảm sâu sắc khi chứng kiến hoàn cảnh thiệt thòi hay éo le của người khác.'
  },
  {
    id: 94,
    domain: 'A',
    facet: 'A6_Sympathy',
    reverse: true,
    text: 'Tôi cho rằng khi đánh giá con người hay xử lý công việc, nên dựa trên lý lẽ khách quan hơn là lòng thương cảm.'
  },
  {
    id: 95,
    domain: 'A',
    facet: 'A6_Sympathy',
    reverse: false,
    text: 'Nỗi buồn của người thân hay bạn bè xung quanh thường chạm tới tâm trạng của tôi rất rõ rệt.'
  },
  {
    id: 96,
    domain: 'A',
    facet: 'A6_Sympathy',
    reverse: true,
    text: 'Tôi ít khi bị mủi lòng trước những câu chuyện buồn nếu nhận thấy hệ quả đó phần nhiều do chính họ tự gây ra.'
  },

  // =========================================================================
  // DOMAIN N: NHẠY CẢM TÂM LÝ (NEUROTICISM)
  // =========================================================================

  // N1_Anxiety (Hay lo âu)
  {
    id: 97,
    domain: 'N',
    facet: 'N1_Anxiety',
    reverse: false,
    text: 'Tôi hay lo xa về những rủi ro chưa xảy ra dù tình hình hiện tại vẫn đang diễn tiến ổn thỏa.'
  },
  {
    id: 98,
    domain: 'N',
    facet: 'N1_Anxiety',
    reverse: true,
    text: 'Ngay cả trước những kỳ đánh giá hay sự kiện quan trọng, tôi vẫn giữ được tâm thế khá thư thái, ít bồn chồn.'
  },
  {
    id: 99,
    domain: 'N',
    facet: 'N1_Anxiety',
    reverse: false,
    text: 'Chỉ một dấu hiệu bất thường nhỏ trong công việc cũng dễ khiến đầu óc tôi căng thẳng suy nghĩ mãi không thôi.'
  },
  {
    id: 100,
    domain: 'N',
    facet: 'N1_Anxiety',
    reverse: true,
    text: 'Tôi hiếm khi mất ngủ hay trằn trọc vì những chuyện chưa biết rõ kết quả ở tương lai.'
  },

  // N2_Anger (Dễ nóng giận, bức bối)
  {
    id: 101,
    domain: 'N',
    facet: 'N2_Anger',
    reverse: false,
    text: 'Tôi dễ bực dọc hoặc nóng nảy ra mặt khi công việc bị đình trệ bởi sự thiếu trách nhiệm của người khác.'
  },
  {
    id: 102,
    domain: 'N',
    facet: 'N2_Anger',
    reverse: true,
    text: 'Rất hiếm có chuyện phiền toái nào trong sinh hoạt thường ngày có thể làm tôi thực sự nổi giận.'
  },
  {
    id: 103,
    domain: 'N',
    facet: 'N2_Anger',
    reverse: false,
    text: 'Khi gặp chuyện bất công hoặc trục trặc liên tiếp, cơn cáu gắt trong tôi thường dâng lên khá nhanh.'
  },
  {
    id: 104,
    domain: 'N',
    facet: 'N2_Anger',
    reverse: true,
    text: 'Dù bị làm phiền hay khiêu khích vô lý, tôi vẫn dễ dàng giữ được giọng điệu điềm tĩnh và nguôi ngoai nhanh chóng.'
  },

  // N3_Depression (Dễ chùng tâm trạng)
  {
    id: 105,
    domain: 'N',
    facet: 'N3_Depression',
    reverse: false,
    text: 'Có những giai đoạn tâm trạng tôi chùng xuống nặng nề và cảm thấy hụt hơi, thiếu động lực dù không rõ nguyên cớ.'
  },
  {
    id: 106,
    domain: 'N',
    facet: 'N3_Depression',
    reverse: true,
    text: 'Sau một thất bại hay chuyện không vui, tôi thường lấy lại cân bằng tinh thần khá nhanh chứ không ủ rũ lâu.'
  },
  {
    id: 107,
    domain: 'N',
    facet: 'N3_Depression',
    reverse: false,
    text: 'Khi mắc sai lầm, tôi hay tự trách bản thân dai dẳng và nhìn nhận mọi thứ trước mắt theo chiều hướng bi quan.'
  },
  {
    id: 108,
    domain: 'N',
    facet: 'N3_Depression',
    reverse: true,
    text: 'Nhìn chung tôi luôn cảm thấy hài lòng với giá trị bản thân và hiếm khi rơi vào cảm giác trống rỗng, chán nản.'
  },

  // N4_SelfConsciousness (E dè, bận tâm đánh giá xã hội)
  {
    id: 109,
    domain: 'N',
    facet: 'N4_SelfConsciousness',
    reverse: false,
    text: 'Tôi thường lúng túng và bận tâm xem người khác đang đánh giá mình thế nào khi vô tình trở thành tâm điểm chú ý.'
  },
  {
    id: 110,
    domain: 'N',
    facet: 'N4_SelfConsciousness',
    reverse: true,
    text: 'Dù lỡ nói hớ hay gặp sự cố nhỏ trước đám đông, tôi cũng chỉ cười xòa cho qua chứ không thấy ngượng ngùng lâu.'
  },
  {
    id: 111,
    domain: 'N',
    facet: 'N4_SelfConsciousness',
    reverse: false,
    text: 'Một lời nhận xét hơi thẳng thắn từ người xung quanh cũng dễ làm tôi chạnh lòng và suy nghĩ suốt nhiều giờ.'
  },
  {
    id: 112,
    domain: 'N',
    facet: 'N4_SelfConsciousness',
    reverse: true,
    text: 'Tôi cảm thấy hoàn toàn tự nhiên, thoải mái khi bước vào một căn phòng toàn người lạ hoặc người có vị thế cao hơn mình.'
  },

  // N5_Immoderation (Khó kiềm chế ham muốn tức thời)
  {
    id: 113,
    domain: 'N',
    facet: 'N5_Immoderation',
    reverse: false,
    text: 'Khi đang căng thẳng hoặc trống trải, tôi khó cưỡng lại ham muốn ăn uống, mua sắm hoặc giải trí quá đà.'
  },
  {
    id: 114,
    domain: 'N',
    facet: 'N5_Immoderation',
    reverse: true,
    text: 'Tôi dễ dàng tự dừng lại đúng lúc trước các món đồ hấp dẫn hay những thói quen tiêu tốn thời gian vô bổ.'
  },
  {
    id: 115,
    domain: 'N',
    facet: 'N5_Immoderation',
    reverse: false,
    text: 'Đôi khi tôi biết rõ việc thức khuya lướt mạng hay chi tiêu theo cảm hứng là bất lợi nhưng vẫn chiều theo bản thân.'
  },
  {
    id: 116,
    domain: 'N',
    facet: 'N5_Immoderation',
    reverse: true,
    text: 'Hiếm khi nào cảm xúc bốc đồng nhất thời khiến tôi làm điều gì quá trớn để rồi phải tiếc nuối về sau.'
  },

  // N6_Vulnerability (Dễ quá tải trước áp lực)
  {
    id: 117,
    domain: 'N',
    facet: 'N6_Vulnerability',
    reverse: false,
    text: 'Khi nhiều áp lực dồn dập ập đến cùng lúc, tôi dễ rơi vào trạng thái rối bời và không biết phải xoay xở từ đâu.'
  },
  {
    id: 118,
    domain: 'N',
    facet: 'N6_Vulnerability',
    reverse: true,
    text: 'Trong những tình huống khẩn cấp, đầu óc tôi thường trở nên đặc biệt tỉnh táo để xử lý từng bước một.'
  },
  {
    id: 119,
    domain: 'N',
    facet: 'N6_Vulnerability',
    reverse: false,
    text: 'Dưới sức ép thời gian gắt gao, khả năng tập trung và ra quyết định của tôi giảm sút rõ rệt, dễ cần người điểm tựa.'
  },
  {
    id: 120,
    domain: 'N',
    facet: 'N6_Vulnerability',
    reverse: true,
    text: 'Tôi vẫn giữ được sự điềm tĩnh và làm chủ tình thế ngay cả khi công việc xung quanh đang hỗn loạn.'
  }
];
