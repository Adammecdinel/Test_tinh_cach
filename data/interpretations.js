/**
 * Big 5 (OCEAN + 30 Facets) Psychometric Interpretations in Vietnamese
 *
 * Exports:
 * - DOMAIN_INFO: Comprehensive definitions and 3-tier percentile profiles
 *   (low: < 35th, average: 35th–65th, high: > 65th) covering workplace style,
 *   interpersonal dynamics, and potential blind spots for each of the 5 domains.
 * - FACET_INFO: Detailed descriptions and low/high behavioral anchors for all 30 facets.
 */

export const DOMAIN_INFO = {
  O: {
    code: 'O',
    titleVi: 'Sẵn sàng trải nghiệm',
    subtitleEn: 'Openness to Experience',
    definition:
      'Phản ánh độ rộng, chiều sâu và tính linh hoạt của đời sống tinh thần. Miền tính cách này đo lường mức độ tò mò trí tuệ, khả năng liên tưởng sáng tạo, sự nhạy cảm trước cái đẹp, độ thấu suốt cảm xúc nội tâm và mức độ cởi mở trước những ý tưởng, giá trị hoặc trải nghiệm mới lạ.',
    facets: [
      'O1_Imagination',
      'O2_ArtisticInterests',
      'O3_Emotionality',
      'O4_Adventurousness',
      'O5_Intellect',
      'O6_Liberalism'
    ],
    tiers: {
      low: {
        percentileRange: '< 35',
        label: 'Thực tế & Chuộng sự ổn định',
        summary:
          'Bạn là người bám sát thực tiễn, đề cao tính ứng dụng cụ thể và cảm thấy an tâm nhất với những phương pháp, quy trình đã được kiểm chứng rõ ràng.',
        workplaceStyle:
          'Làm việc hiệu quả cao trong các vai trò vận hành chuẩn hóa, kiểm soát chất lượng hoặc thực thi kỹ thuật rõ đầu vào – đầu ra. Bạn ưu tiên giải pháp thiết thực, tiết kiệm nguồn lực hơn là thử nghiệm các ý tưởng trừu tượng chưa rõ tính khả thi.',
        interpersonalDynamics:
          'Giao tiếp trực diện, rõ ràng, không vòng vo hoa mỹ. Bạn trân trọng những mối quan hệ gắn bó lâu dài, chia sẻ các giá trị truyền thống và thói quen sinh hoạt quen thuộc.',
        blindSpots:
          'Có thể chậm thích nghi khi tổ chức tái cấu trúc đột ngột, hoặc vô tình gạt bỏ sớm những ý tưởng đổi mới mang tính đột phá chỉ vì chúng chưa có tiền lệ.'
      },
      average: {
        percentileRange: '35 – 65',
        label: 'Cân bằng giữa Sáng tạo & Thực tiễn',
        summary:
          'Bạn kết hợp hài hòa giữa sự cởi mở đón nhận cái mới và tư duy thực tế, biết lúc nào cần đổi mới và lúc nào nên giữ vững quy trình cốt lõi.',
        workplaceStyle:
          'Đóng vai trò cầu nối rất tốt giữa nhóm hoạch định ý tưởng bay bổng và nhóm triển khai thực thi. Bạn sẵn sàng thử nghiệm công cụ hoặc phương pháp mới khi thấy lợi ích cụ thể, nhưng không chạy theo trào lưu một cách cảm tính.',
        interpersonalDynamics:
          'Dễ dàng trò chuyện hợp gu với cả những người thiên về nghệ thuật, học thuật lẫn những người thực tế. Bạn tôn trọng sự khác biệt quan điểm trong khi vẫn giữ những nguyên tắc nền tảng riêng.',
        blindSpots:
          'Đôi khi đứng giữa hai luồng tư duy bảo toàn và cách tân khiến bạn mất thêm thời gian cân nhắc trước khi chọn hướng đi dứt khoát trong môi trường biến động nhanh.'
      },
      high: {
        percentileRange: '> 65',
        label: 'Giàu Sáng tạo & Ham Khám phá',
        summary:
          'Bạn sở hữu đời sống tinh thần phong phú, tư duy đa chiều, luôn bị thu hút bởi tri thức mới, vẻ đẹp nghệ thuật và những góc nhìn vượt ra khỏi khuôn mẫu thông thường.',
        workplaceStyle:
          'Phát huy tối đa năng lực trong nghiên cứu – phát triển (R&D), chiến lược, thiết kế, sáng tạo nội dung hoặc giải quyết các bài toán phức tạp chưa có lời giải sẵn. Bạn dễ cảm thấy tù túng nếu phải lặp lại một quy trình hành chính cứng nhắc ngày này qua ngày khác.',
        interpersonalDynamics:
          'Cởi mở, bao dung với lối sống và hệ giá trị đa dạng. Bạn thích những cuộc đối thoại có chiều sâu về ý tưởng, văn hóa, tâm lý hoặc tương lai hơn là các câu chuyện xã giao bề nổi.',
        blindSpots:
          'Dễ rơi vào trạng thái dàn trải quá nhiều ý tưởng mới mà thiếu bước đóng gói thực thi, hoặc cảm thấy nhanh chán khi dự án bước qua giai đoạn sáng tạo ban đầu sang giai đoạn duy trì lặp lại.'
      }
    }
  },

  C: {
    code: 'C',
    titleVi: 'Tận tâm',
    subtitleEn: 'Conscientiousness',
    definition:
      'Phản ánh năng lực tự điều chỉnh hành vi hướng tới mục tiêu dài hạn. Miền tính cách này đo lường mức độ ngăn nắp, tinh thần trách nhiệm với cam kết, khát vọng vươn tới chuẩn mực cao, tính kỷ luật tự giác và sự thận trọng cân nhắc trước khi hành động.',
    facets: [
      'C1_SelfEfficacy',
      'C2_Orderliness',
      'C3_Dutifulness',
      'C4_AchievementStriving',
      'C5_SelfDiscipline',
      'C6_Cautiousness'
    ],
    tiers: {
      low: {
        percentileRange: '< 35',
        label: 'Linh hoạt & Tự nhiên theo Cảm hứng',
        summary:
          'Bạn ưa sự tự do, ứng biến tức thời theo hoàn cảnh thay vì tự trói buộc mình vào lịch trình chi tiết hay các quy tắc khắt khe.',
        workplaceStyle:
          'Thích hợp với môi trường linh hoạt, xử lý tình huống ngắn hạn hoặc công việc sáng tạo theo nhịp cảm hứng. Bạn xoay chuyển hướng đi nhanh khi bối cảnh thay đổi vì không bị nặng tâm lý bám chấp vào kế hoạch ban đầu.',
        interpersonalDynamics:
          'Thoải mái, phóng khoáng, không cầu kỳ tiểu tiết nên tạo cảm giác dễ chịu, ít gây áp lực tiêu chuẩn lên người xung quanh.',
        blindSpots:
          'Dễ trì hoãn các đầu việc khô khan, ước lượng thời gian quá lạc quan dẫn đến trễ hạn, hoặc làm giảm độ tin cậy trong mắt những đồng nghiệp coi trọng cam kết chính xác.'
      },
      average: {
        percentileRange: '35 – 65',
        label: 'Chủ động & Biết điều tiết Kỷ luật',
        summary:
          'Bạn duy trì được sự tin cậy và tổ chức tốt trong các công việc quan trọng, đồng thời vẫn chừa không gian cho sự nghỉ ngơi và linh hoạt khi cần.',
        workplaceStyle:
          'Đáp ứng ổn định tiến độ và tiêu chuẩn chất lượng mà không rơi vào chủ nghĩa hoàn hảo cực đoan. Bạn biết lập kế hoạch cho mục tiêu chính nhưng vẫn sẵn sàng điều chỉnh khi thực tế phát sinh biến số mới.',
        interpersonalDynamics:
          'Giữ chữ tín trong cam kết chung nhưng vẫn thông cảm được cho những sai sót nhỏ ngoài ý muốn của người khác, tạo sự cân bằng lành mạnh giữa hiệu suất và tình cảm.',
        blindSpots:
          'Khi thiếu động lực nội tại hoặc mục tiêu chưa đủ hấp dẫn, tính tự giác của bạn có thể giảm xuống mức làm vừa đủ qua chuyện thay vì bứt phá hết tiềm năng.'
      },
      high: {
        percentileRange: '> 65',
        label: 'Kỷ luật cao & Hướng tới Chuẩn mực Xuất sắc',
        summary:
          'Bạn là người có định hướng mục tiêu rõ ràng, làm việc có hệ thống, đáng tin cậy cao và luôn đòi hỏi sự chỉn chu trong từng cam kết.',
        workplaceStyle:
          'Là trụ cột vận hành và quản trị dự án đáng tin cậy. Bạn chủ động lập kế hoạch phòng ngừa rủi ro, bền bỉ theo đuổi mục tiêu dài hạn ngay cả khi công việc khó khăn và hiếm khi cần sự giám sát nhắc nhở từ cấp trên.',
        interpersonalDynamics:
          'Chữ tín và sự nhất quán là nền tảng trong cách bạn đối đãi với mọi người. Bạn thể hiện sự quan tâm thông qua hành động thực tế và hoàn thành trọn vẹn trách nhiệm chung.',
        blindSpots:
          'Dễ rơi vào cầu toàn quá mức, ôm đồm công việc vì khó yên tâm giao phó, tự tạo áp lực kiệt sức (burnout) hoặc trở nên cứng nhắc, khắt khe khi người khác làm việc ngẫu hứng hơn mình.'
      }
    }
  },

  E: {
    code: 'E',
    titleVi: 'Hướng ngoại',
    subtitleEn: 'Extraversion',
    definition:
      'Phản ánh xu hướng hướng nguồn năng lượng tâm lý ra thế giới bên ngoài và mức độ nhạy bén với các kích thích tích cực, sôi động. Miền này bao gồm sự nồng hậu giao tiếp, nhu cầu gắn kết đám đông, tính quyết đoán dẫn dắt, nhịp độ hoạt động, xu hướng tìm kiếm cảm giác hứng khởi và sắc thái lạc quan.',
    facets: [
      'E1_Friendliness',
      'E2_Gregariousness',
      'E3_Assertiveness',
      'E4_ActivityLevel',
      'E5_ExcitementSeeking',
      'E6_Cheerfulness'
    ],
    tiers: {
      low: {
        percentileRange: '< 35',
        label: 'Hướng nội, Điềm tĩnh & Sâu sắc',
        summary:
          'Bạn nạp lại năng lượng từ không gian tĩnh lặng, ưu tiên chiều sâu suy ngẫm nội tâm và các mối quan hệ chất lượng cao hơn là sự náo nhiệt rộng khắp.',
        workplaceStyle:
          'Phát huy thế mạnh vượt trội ở những công việc đòi hỏi sự tập trung sâu độc lập (deep work), nghiên cứu, phân tích hoặc trao đổi chuyên môn một-đối-một. Bạn thường lắng nghe kỹ toàn bộ dữ kiện trước khi phát biểu những nhận định cô đọng.',
        interpersonalDynamics:
          'Kín đáo, chừng mực khi mới quen nhưng chân thành và gắn bó bền chặt với nhóm bạn thân thiết. Bạn tôn trọng không gian riêng tư của người khác cũng như của chính mình.',
        blindSpots:
          'Trong môi trường tập thể cạnh tranh nhanh, sự kiệm lời có thể khiến ý kiến giá trị của bạn bị lấn át, hoặc bị người mới tiếp xúc hiểu nhầm là lạnh lùng, xa cách.'
      },
      average: {
        percentileRange: '35 – 65',
        label: 'Linh hoạt Xã hội (Ambivert)',
        summary:
          'Bạn thích nghi tự nhiên với cả hoạt động tập thể sôi nổi lẫn những khoảng thời gian làm việc độc lập yên tĩnh, biết cân đối nhịp tiêu hao và tái tạo năng lượng.',
        workplaceStyle:
          'Có thể đứng ra trình bày, điều phối nhóm khi vai trò yêu cầu nhưng cũng hoàn toàn thoải mái ngồi tập trung giải quyết chuyên môn một mình suốt nhiều giờ mà không thấy bức bối.',
        interpersonalDynamics:
          'Hòa đồng vừa đủ để mở rộng mạng lưới quan hệ xã hội, đồng thời biết lắng nghe tinh tế không lấn át cuộc trò chuyện.',
        blindSpots:
          'Nếu lịch trình nghiêng lệch quá lâu về một phía (quá nhiều sự kiện liên tiếp hoặc làm việc cô lập dài ngày), bạn dễ bị hụt năng lượng mà đôi khi không nhận ra sớm để điều chỉnh.'
      },
      high: {
        percentileRange: '> 65',
        label: 'Nhiệt huyết, Năng động & Lan tỏa Năng lượng',
        summary:
          'Bạn được tiếp thêm sinh lực từ tương tác con người, nhịp sống sôi động, sẵn sàng lên tiếng dẫn dắt và mang lại bầu không khí hứng khởi cho tập thể.',
        workplaceStyle:
          'Tỏa sáng trong các vai trò đối ngoại, kinh doanh, truyền thông, phát triển cộng đồng hoặc lãnh đạo đội ngũ tiên phong. Bạn phản ứng nhanh, thúc đẩy nhịp độ hành động và dễ dàng kết nối các nguồn lực khác nhau.',
        interpersonalDynamics:
          'Chủ động phá băng, nồng nhiệt, giàu biểu cảm tích cực và có mạng lưới quen biết rộng. Mọi người dễ cảm nhận được nguồn năng lượng lạc quan của bạn ngay từ lần gặp đầu.',
        blindSpots:
          'Đôi khi nói trước khi kịp lắng nghe trọn vẹn góc nhìn của người trầm tính hơn, dễ bồn chồn khi phải làm việc độc lập kéo dài, hoặc quyết định vội vàng dưới tác động của sự phấn khích nhất thời.'
      }
    }
  },

  A: {
    code: 'A',
    titleVi: 'Dễ chịu',
    subtitleEn: 'Agreeableness',
    definition:
      'Phản ánh định hướng ứng xử trong quan hệ liên cá nhân và mức độ ưu tiên sự gắn kết, hài hòa xã hội. Miền tính cách này đo lường niềm tin vào thiện chí con người, sự ngay thẳng chân thành, lòng vị tha giúp đỡ, tinh thần hợp tác nhượng bộ, sự khiêm tốn và lòng trắc ẩn đồng cảm.',
    facets: [
      'A1_Trust',
      'A2_Morality',
      'A3_Altruism',
      'A4_Cooperation',
      'A5_Modesty',
      'A6_Sympathy'
    ],
    tiers: {
      low: {
        percentileRange: '< 35',
        label: 'Lý tính, Độc lập & Sắc bén Phản biện',
        summary:
          'Bạn đặt tính khách quan, hiệu quả thực chất và lợi ích rõ ràng lên trên việc giữ hòa khí bề mặt; bạn sẵn sàng hoài nghi kiểm chứng và tranh luận thẳng thắn.',
        workplaceStyle:
          'Phù hợp với các vị trí đòi hỏi tư duy phản biện sắc sảo, đàm phán thương mại cứng rắn, kiểm toán, pháp chế hoặc ra quyết định tái cấu trúc khó khăn mà không bị cảm tính chi phối.',
        interpersonalDynamics:
          'Thẳng thắn, sòng phẳng, rõ ràng ranh giới cá nhân. Người xung quanh luôn biết chính xác quan điểm thật của bạn mà không cần đoán ý qua lời nói xã giao.',
        blindSpots:
          'Phong cách phản biện trực diện dễ làm tổn thương những người nhạy cảm, tạo cảm giác xa cách cạnh tranh và đôi khi bỏ lỡ sức mạnh đồng thuận của tập thể.'
      },
      average: {
        percentileRange: '35 – 65',
        label: 'Hài hòa Thực tế & Biết giữ Ranh giới',
        summary:
          'Bạn đối xử thiện chí, tôn trọng và sẵn sàng hợp tác với mọi người, nhưng vẫn giữ sự tỉnh táo cần thiết để bảo vệ quyền lợi và nguyên tắc chính đáng.',
        workplaceStyle:
          'Hợp tác hiệu quả trong làm việc nhóm mà không đánh mất tiếng nói độc lập. Bạn biết góp ý xây dựng một cách lịch thiệp nhưng vẫn kiên quyết không thỏa hiệp với những yêu cầu phi lý.',
        interpersonalDynamics:
          'Ấm áp vừa đủ để xây dựng lòng tin lâu dài, đồng thời có ranh giới lành mạnh để không bị lợi dụng lòng tốt.',
        blindSpots:
          'Trong những xung đột gay gắt giữa tình cảm cá nhân và nguyên tắc công việc, bạn có thể tốn khá nhiều năng lượng nội tâm để tìm phương án dung hòa cả hai phía.'
      },
      high: {
        percentileRange: '> 65',
        label: 'Thấu cảm, Chân thành & Gắn kết Tập thể',
        summary:
          'Bạn giàu lòng nhân ái, tin tưởng vào điều tốt đẹp ở con người, luôn sẵn lòng nâng đỡ người khác và là chất keo gắn kết hòa khí trong mọi tập thể.',
        workplaceStyle:
          'Xuất sắc trong các vai trò chăm sóc khách hàng, nhân sự, tư vấn tâm lý, giáo dục, y tế hoặc điều phối đội nhóm đa chức năng. Bạn tạo ra môi trường an toàn tâm lý giúp các thành viên yên tâm cống hiến.',
        interpersonalDynamics:
          'Biết lắng nghe không phán xét, khiêm nhường và luôn để tâm tới cảm nhận của người đối diện, nhờ đó xây dựng được những mối quan hệ bền chặt, đầy sự tin cậy.',
        blindSpots:
          'Khó nói lời từ chối dẫn đến quá tải việc của người khác, né tránh va chạm cần thiết khiến vấn đề âm ỉ kéo dài, hoặc chịu thiệt thòi trong đàm phán quyền lợi cá nhân.'
      }
    }
  },

  N: {
    code: 'N',
    titleVi: 'Nhạy cảm tâm lý',
    subtitleEn: 'Neuroticism',
    definition:
      'Phản ánh độ nhạy của hệ thống cảnh báo cảm xúc trước các tác nhân gây căng thẳng, rủi ro hoặc bất trắc từ môi trường. Điểm thấp biểu thị sự điềm tĩnh, vững vàng tâm lý; điểm cao biểu thị biên độ dao động cảm xúc lớn, khả năng nhận diện sớm mối đe dọa đi kèm xu hướng dễ lo âu, bức bối hoặc quá tải khi chịu áp lực.',
    facets: [
      'N1_Anxiety',
      'N2_Anger',
      'N3_Depression',
      'N4_SelfConsciousness',
      'N5_Immoderation',
      'N6_Vulnerability'
    ],
    tiers: {
      low: {
        percentileRange: '< 35',
        label: 'Điềm tĩnh & Vững vàng trước Sóng gió',
        summary:
          'Bạn sở hữu nền tảng tâm lý ổn định, ít bị xáo trộn bởi áp lực ngoại cảnh và nhanh chóng phục hồi trạng thái cân bằng sau biến cố.',
        workplaceStyle:
          'Là điểm tựa tinh thần trong các tình huống khủng hoảng, thời hạn gấp gáp hoặc môi trường rủi ro cao. Bạn giữ được cái đầu lạnh để phân tích dữ kiện mà không bị cảm xúc hoảng loạn dẫn dắt.',
        interpersonalDynamics:
          'Tâm trạng ổn định, dễ đoán định và không trút căng thẳng vô cớ sang người xung quanh, tạo cảm giác an tâm cho đồng đội và người thân.',
        blindSpots:
          'Đôi khi quá bình thản trước rủi ro tiềm ẩn dẫn đến chủ quan, hoặc khó thấu hiểu trọn vẹn vì sao người khác lại lo lắng, tổn thương sâu sắc trước những áp lực mà bạn thấy bình thường.'
      },
      average: {
        percentileRange: '35 – 65',
        label: 'Nhạy bén Vừa phải & Tự Cân bằng tốt',
        summary:
          'Bạn trải nghiệm đầy đủ các cung bậc lo lắng, trăn trở tự nhiên trước những sự kiện quan trọng, nhưng vẫn đủ nội lực kiểm soát để không bị cảm xúc nhấn chìm.',
        workplaceStyle:
          'Mức độ lo lắng vừa phải đóng vai trò như động lực giúp bạn chuẩn bị kỹ lưỡng trước hạn chót hoặc bài thuyết trình lớn, trong khi vẫn giữ được hiệu suất làm việc ổn định hàng ngày.',
        interpersonalDynamics:
          'Dễ đồng điệu với những trăn trở đời thường của người xung quanh, biết chia sẻ cảm xúc chân thực nhưng vẫn giữ được sự chừng mực cần thiết.',
        blindSpots:
          'Khi nhiều biến cố công việc và đời sống cá nhân dồn tụ kéo dài mà thiếu thời gian nghỉ ngơi, hệ thống cân bằng của bạn vẫn có thể tạm thời bị quá tải.'
      },
      high: {
        percentileRange: '> 65',
        label: 'Nhạy bén Cảnh giác & Giàu Dao động Nội tâm',
        summary:
          'Hệ thần kinh cảm xúc của bạn phản ứng rất nhạy với tín hiệu bất ổn, giúp bạn phát hiện rủi ro và sắc thái tinh tế từ sớm nhưng cũng khiến bạn tiêu hao nhiều năng lượng tâm lý.',
        workplaceStyle:
          'Có khả năng dự phóng kịch bản xấu và nhận diện lỗ hổng rủi ro mà người lạc quan dễ bỏ sót; làm việc sâu sắc khi có môi trường rõ ràng, ổn định và được ghi nhận kịp thời. Tuy nhiên, hiệu suất dễ bị ảnh hưởng nếu môi trường hỗn loạn, mập mờ hoặc phê bình gay gắt.',
        interpersonalDynamics:
          'Sống chân thật với cảm xúc, tinh tế nhận ra nỗi bất an của người khác và khao khát sự thấu hiểu, đồng hành sâu sắc trong các mối quan hệ thân thiết.',
        blindSpots:
          'Dễ suy diễn quá mức (overthinking), tự phê bình bản thân khắt khe, phản ứng phòng vệ khi căng thẳng hoặc tìm đến các thói quen giải tỏa tức thời gây bất lợi về lâu dài.'
      }
    }
  }
};

export const FACET_INFO = {
  // =========================================================================
  // DOMAIN O FACETS
  // =========================================================================
  O1_Imagination: {
    domain: 'O',
    nameVi: 'Trí tưởng tượng',
    description:
      'Mức độ phong phú của thế giới nội tâm và xu hướng hình dung ra những kịch bản, ý tưởng vượt khỏi thực tại hữu hình.',
    lowText:
      'Tâm trí bám sát dữ kiện thực tế, cụ thể trước mắt; ít tốn thời gian cho những suy tưởng mơ mộng hay giả định xa xôi.',
    highText:
      'Sở hữu trí tưởng tượng sống động, giàu khả năng liên tưởng sáng tạo và coi thế giới ý niệm phong phú là nguồn cảm hứng lớn.'
  },
  O2_ArtisticInterests: {
    domain: 'O',
    nameVi: 'Cảm thụ thẩm mỹ',
    description:
      'Sự nhạy cảm và niềm yêu thích tự nhiên đối với nghệ thuật, âm nhạc, văn chương cũng như vẻ đẹp hài hòa trong thiên nhiên và đời sống.',
    lowText:
      'Ưu tiên công năng và tính hiệu quả thực chất hơn hình thức thẩm mỹ; ít bị cuốn hút bởi các hoạt động thưởng lãm nghệ thuật thuần túy.',
    highText:
      'Dễ rung cảm sâu sắc trước cái đẹp, tinh tế nhận ra giá trị thẩm mỹ trong không gian sống, thiết kế, âm nhạc và thiên nhiên.'
  },
  O3_Emotionality: {
    domain: 'O',
    nameVi: 'Chiều sâu cảm xúc',
    description:
      'Khả năng nhận diện, gọi tên và trân trọng những chuyển biến cảm xúc tinh vi bên trong đời sống nội tâm của chính mình.',
    lowText:
      'Tiếp cận vấn đề thiên về lý trí tách bạch; ít dừng lại phân tích nội tâm hay để cảm xúc cá nhân chi phối nhận định.',
    highText:
      'Thấu hiểu sâu sắc các tầng cảm xúc phức hợp của bản thân, sống giàu rung cảm và coi trải nghiệm nội tâm là phần cốt lõi của cuộc sống.'
  },
  O4_Adventurousness: {
    domain: 'O',
    nameVi: 'Ưa khám phá cái mới',
    description:
      'Sự sẵn sàng bước ra khỏi vùng quen thuộc để thử nghiệm địa điểm mới, ẩm thực lạ, phương thức làm việc khác biệt và trải nghiệm đa dạng.',
    lowText:
      'Đề cao sự ổn định của lịch trình và thói quen đã quen thuộc, giúp duy trì nhịp sống bền bỉ, ít bị xao nhãng bởi sự thay đổi không cần thiết.',
    highText:
      'Hào hứng với sự đổi mới, thích trải nghiệm môi trường lạ và luôn chủ động tìm cách cải tiến thay vì lặp lại lối mòn cũ.'
  },
  O5_Intellect: {
    domain: 'O',
    nameVi: 'Ham học hỏi tư duy',
    description:
      'Sự tò mò trí tuệ, niềm hứng thú giải mã các nguyên lý phức tạp, khái niệm trừu tượng và những cuộc thảo luận đa chiều (khác với chỉ số IQ).',
    lowText:
      'Thích đi thẳng vào hướng dẫn ứng dụng thực hành cụ thể hơn là sa vào tranh luận lý thuyết trừu tượng hay triết lý vĩ mô.',
    highText:
      'Đam mê khám phá tri thức sâu, thích mổ xẻ bản chất vấn đề, đọc rộng và tận hưởng các bài toán tư duy phức tạp.'
  },
  O6_Liberalism: {
    domain: 'O',
    nameVi: 'Tư duy cởi mở, cấp tiến',
    description:
      'Mức độ sẵn sàng đặt câu hỏi phản tư lại các chuẩn mực truyền thống, quy ước xã hội lâu đời để đón nhận góc nhìn tiến bộ mới.',
    lowText:
      'Trân trọng các giá trị truyền thống, chuẩn mực đạo đức và trật tự đã được đúc kết bền vững qua nhiều thế hệ.',
    highText:
      'Cởi mở xem xét lại các khuôn mẫu cũ, đề cao tư duy độc lập và ủng hộ sự cải cách phù hợp với bối cảnh thời đại mới.'
  },

  // =========================================================================
  // DOMAIN C FACETS
  // =========================================================================
  C1_SelfEfficacy: {
    domain: 'C',
    nameVi: 'Tự tin năng lực',
    description:
      'Niềm tin nội tại vào khả năng làm chủ công việc, tháo gỡ vướng mắc và hoàn thành hiệu quả những nhiệm vụ được giao.',
    lowText:
      'Hay tự nghi ngờ độ sẵn sàng của bản thân trước nhiệm vụ mới phức tạp, dễ lúng túng khi thiếu hướng dẫn rõ ràng.',
    highText:
      'Tin tưởng vững vàng vào năng lực giải quyết vấn đề của bản thân, chủ động làm chủ tình thế ngay cả trước bài toán khó.'
  },
  C2_Orderliness: {
    domain: 'C',
    nameVi: 'Ngăn nắp, trật tự',
    description:
      'Xu hướng sắp xếp không gian vật lý, dữ liệu số và quy trình làm việc một cách gọn gàng, có cấu trúc rõ ràng.',
    lowText:
      'Thoải mái làm việc trong không gian hơi bề bộn ngẫu hứng, ít bận tâm đến việc phân loại chi tiết từng thứ theo quy chuẩn.',
    highText:
      'Chuộng sự ngăn nắp, hệ thống hóa tài liệu và lập danh sách rõ ràng để mọi việc luôn vận hành trơn tru, dễ kiểm soát.'
  },
  C3_Dutifulness: {
    domain: 'C',
    nameVi: 'Tinh thần trách nhiệm',
    description:
      'Mức độ coi trọng chữ tín, nghĩa vụ đạo đức, sự tuân thủ nguyên tắc chung và cam kết thực hiện đến cùng lời đã hứa.',
    lowText:
      'Xem các quy tắc và cam kết một cách tương đối linh hoạt, đôi khi ưu tiên sự thuận tiện thực tế hơn là tuân thủ cứng nhắc.',
    highText:
      'Giữ chữ tín nghiêm ngặt, luôn hoàn thành đầy đủ bổn phận và là người mà tập thể có thể hoàn toàn cậy nhờ.'
  },
  C4_AchievementStriving: {
    domain: 'C',
    nameVi: 'Khát vọng vươn lên',
    description:
      'Động lực nội tại đặt ra những cột mốc mục tiêu cao và nỗ lực bền bỉ để vươn tới thành quả xuất sắc vượt chuẩn trung bình.',
    lowText:
      'Ưu tiên sự cân bằng nhẹ nhàng trong cuộc sống, hài lòng với mức hoàn thành đạt yêu cầu mà không bị áp lực đua tranh thành tích.',
    highText:
      'Luôn hướng tới tiêu chuẩn chất lượng cao, giàu tham vọng phát triển bản thân và sẵn sàng dốc sức cho những mục tiêu lớn.'
  },
  C5_SelfDiscipline: {
    domain: 'C',
    nameVi: 'Kỷ luật tự giác',
    description:
      'Khả năng bắt tay ngay vào việc cần làm và duy trì sự tập trung hoàn thành tới cùng bất chấp sự nhàm chán hay xao nhãng xung quanh.',
    lowText:
      'Phụ thuộc nhiều vào cảm hứng làm việc, dễ bị cuốn theo yếu tố gây xao nhãng hoặc trì hoãn đầu việc khó sang sát hạn chót.',
    highText:
      'Chủ động khởi động công việc từ sớm, bền bỉ vượt qua sự đơn điệu để dứt điểm từng mục tiêu đúng kế hoạch.'
  },
  C6_Cautiousness: {
    domain: 'C',
    nameVi: 'Thận trọng cân nhắc',
    description:
      'Thói quen suy xét thấu đáo các phương án, kiểm chứng thông tin và lường trước hệ quả trước khi phát ngôn hay ra quyết định.',
    lowText:
      'Quyết đoán nhanh theo trực giác tức thời, sẵn sàng vừa làm vừa sửa nhưng đôi khi vấp phải sai sót do thiếu bước rà soát.',
    highText:
      'Điềm đạm cân nhắc lợi hại đa chiều, rà soát chi tiết kỹ lưỡng giúp hạn chế tối đa các quyết định bốc đồng rủi ro.'
  },

  // =========================================================================
  // DOMAIN E FACETS
  // =========================================================================
  E1_Friendliness: {
    domain: 'E',
    nameVi: 'Thân thiện, cởi mở',
    description:
      'Sự ấm áp tự nhiên, thiện cảm chân thành và khả năng dễ dàng bắt nhịp kết nối với cả người quen lẫn người mới gặp.',
    lowText:
      'Giữ thái độ lịch sự nhưng dè dặt ban đầu, cần thời gian quan sát đủ lâu mới mở lòng chia sẻ thân tình.',
    highText:
      'Nồng hậu, dễ gần, chủ động tạo cảm giác chào đón thoải mái giúp xóa tan khoảng cách xa lạ rất nhanh.'
  },
  E2_Gregariousness: {
    domain: 'E',
    nameVi: 'Ưa hội họp đông vui',
    description:
      'Mức độ yêu thích và được tiếp thêm năng lượng khi hiện diện giữa các tập thể đông người, sự kiện giao lưu nhộn nhịp.',
    lowText:
      'Trân trọng không gian tĩnh lặng cá nhân hoặc những cuộc trò chuyện sâu với một vài người thân thiết hơn là đám đông ồn ào.',
    highText:
      'Hào hứng với các buổi tụ họp, sự kiện cộng đồng đông đúc và cảm thấy tràn đầy sinh khí khi có nhiều người xung quanh.'
  },
  E3_Assertiveness: {
    domain: 'E',
    nameVi: 'Quyết đoán, dẫn dắt',
    description:
      'Xu hướng tự tin cất tiếng nói nêu quan điểm, chủ động cầm trịch định hướng và tạo ảnh hưởng dẫn dắt trong tập thể.',
    lowText:
      'Khiêm nhường lắng nghe, thích đóng góp ở vai trò chuyên môn hậu phương hơn là đứng ra chỉ huy hay áp đặt định hướng.',
    highText:
      'Tự tin phát biểu dứt khoát, tự nhiên bước lên nhận vai trò điều phối và thuyết phục đội ngũ khi tập thể cần người cầm lái.'
  },
  E4_ActivityLevel: {
    domain: 'E',
    nameVi: 'Nhịp độ năng động',
    description:
      'Tốc độ vận hành trong sinh hoạt hàng ngày, thể hiện qua nhu cầu duy trì lịch trình bận rộn, tháo vát và giàu sinh lực hành động.',
    lowText:
      'Chuộng nhịp sống thư thái, điềm đạm, dành đủ khoảng nghỉ giữa các đầu việc thay vì cuốn vào guồng quay vội vã.',
    highText:
      'Nhịp sống nhanh, tháo vát, thích xử lý liên tiếp nhiều hoạt động và cảm thấy khỏe khoắn khi cơ thể lẫn trí óc luôn vận động.'
  },
  E5_ExcitementSeeking: {
    domain: 'E',
    nameVi: 'Tìm kiếm cảm giác mạnh',
    description:
      'Nhu cầu trải nghiệm sự kịch tính, bầu không khí sôi động cuồng nhiệt, tốc độ cao hoặc những thử thách có yếu tố mạo hiểm.',
    lowText:
      'Ưa môi trường êm đềm, dự đoán được và chủ động tránh xa những rủi ro mạo hiểm hoặc nơi quá tải âm thanh, ánh sáng.',
    highText:
      'Bị thu hút mạnh bởi sự gay cấn, bầu không khí lễ hội sôi động và những trải nghiệm mới mẻ mang lại cảm giác phấn khích cao.'
  },
  E6_Cheerfulness: {
    domain: 'E',
    nameVi: 'Vui vẻ, lạc quan',
    description:
      'Khả năng cảm nhận và biểu đạt niềm vui, sự hào hứng, khiếu hài hước tích cực và tinh thần lạc quan trong đời sống thường nhật.',
    lowText:
      'Sắc thái biểu cảm điềm đạm, chững chạc, ít bộc lộ sự phấn khích sôi nổi ra bên ngoài dù bên trong vẫn hài lòng.',
    highText:
      'Giàu năng lượng tươi sáng, dễ tìm thấy niềm vui giản dị mỗi ngày và lan tỏa tinh thần lạc quan tới những người xung quanh.'
  },

  // =========================================================================
  // DOMAIN A FACETS
  // =========================================================================
  A1_Trust: {
    domain: 'A',
    nameVi: 'Tin tưởng tha nhân',
    description:
      'Xu hướng mặc định rằng người xung quanh nhìn chung trung thực, đáng tin cậy và hành xử dựa trên thiện chí tốt đẹp.',
    lowText:
      'Thận trọng, có xu hướng kiểm chứng động cơ thực sự phía sau lời nói trước khi trao gửi niềm tin trọn vẹn.',
    highText:
      'Cởi mở tin tưởng vào sự tử tế và minh bạch của người khác, tạo điều kiện thuận lợi cho sự ủy quyền và gắn kết đội ngũ.'
  },
  A2_Morality: {
    domain: 'A',
    nameVi: 'Ngay thẳng, chân thành',
    description:
      'Sự minh bạch, chân thật trong giao tiếp ứng xử, không dùng thủ thuật khéo léo thao túng hay tô vẽ để trục lợi cá nhân.',
    lowText:
      'Thực dụng và khôn khéo về mặt chiến thuật giao tiếp; sẵn sàng giữ kín bài vở hoặc lựa lời dẫn dắt để đạt mục tiêu đàm phán.',
    highText:
      'Chân thành, lời nói đi đôi với suy nghĩ thật, đề cao sự chính trực minh bạch trong mọi mối quan hệ.'
  },
  A3_Altruism: {
    domain: 'A',
    nameVi: 'Vị tha, hay giúp đỡ',
    description:
      'Sự quan tâm chủ động tới phúc lợi của người xung quanh, thể hiện qua tinh thần sẵn lòng sẻ chia thời gian và công sức hỗ trợ.',
    lowText:
      'Đề cao tính tự lập cá nhân, tập trung giải quyết tốt phần việc của mình và giữ ranh giới rõ để không gánh thay trách nhiệm người khác.',
    highText:
      'Nhiệt tình nâng đỡ người gặp khó khăn một cách tự nguyện, tìm thấy niềm vui chân thực khi đóng góp cho cộng đồng.'
  },
  A4_Cooperation: {
    domain: 'A',
    nameVi: 'Hợp tác, chuộng hòa khí',
    description:
      'Xu hướng giải quyết bất đồng bằng sự ôn hòa, tìm tiếng nói chung và sẵn sàng nhượng bộ hợp lý để bảo toàn sự đoàn kết.',
    lowText:
      'Không ngại đối đầu trực diện hay tranh luận sắc bén đến cùng để bảo vệ lẽ phải hoặc tiêu chuẩn công việc.',
    highText:
      'Ứng xử mềm mỏng, khéo léo hóa giải căng thẳng và ưu tiên sự đồng thuận bền vững hơn là thắng thua cá nhân.'
  },
  A5_Modesty: {
    domain: 'A',
    nameVi: 'Khiêm tốn',
    description:
      'Thái độ nhìn nhận bản thân bình dị, không phô trương thành tích cá nhân hay đặt mình cao hơn người xung quanh.',
    lowText:
      'Tự tin khẳng định giá trị, thế mạnh vượt trội của bản thân và thoải mái đón nhận sự chú ý, tán thưởng công khai.',
    highText:
      'Giữ thái độ khiêm nhường, đề cao công sức tập thể và luôn giữ tâm thế cầu thị học hỏi dù đã có nhiều thành tựu.'
  },
  A6_Sympathy: {
    domain: 'A',
    nameVi: 'Đồng cảm, trắc ẩn',
    description:
      'Độ nhạy cảm của trái tim trước nỗi đau, sự thiệt thòi của tha nhân và xu hướng đặt lòng nhân ái lên hàng đầu khi đánh giá tình huống.',
    lowText:
      'Phân tích tình huống dựa trên nguyên tắc công bằng lý tính và trách nhiệm cá nhân hơn là để lòng thương cảm làm mềm lòng.',
    highText:
      'Giàu lòng trắc ẩn, dễ rung động sẻ chia trước nghịch cảnh của người khác và luôn ưu tiên góc nhìn nhân văn.'
  },

  // =========================================================================
  // DOMAIN N FACETS
  // =========================================================================
  N1_Anxiety: {
    domain: 'N',
    nameVi: 'Hay lo âu',
    description:
      'Mức độ thường xuyên dự cảm về các rủi ro tiềm ẩn, cảm giác bồn chồn căng thẳng trước những điều chưa chắc chắn ở tương lai.',
    lowText:
      'Tâm thế bình thản, thư giãn, hiếm khi trằn trọc lo xa về những kịch bản xấu chưa xảy ra.',
    highText:
      'Thường xuyên trăn trở dự phòng rủi ro từ sớm; dễ căng thẳng thần kinh khi đối diện sự mập mờ chưa rõ kết quả.'
  },
  N2_Anger: {
    domain: 'N',
    nameVi: 'Dễ nóng giận, bức bối',
    description:
      'Ngưỡng phản ứng bực dọc, cáu gắt hoặc phẫn nộ khi gặp sự cản trở, bất công hoặc cách hành xử thiếu trách nhiệm từ xung quanh.',
    lowText:
      'Tính khí ôn hòa, kiên nhẫn cao, rất khó bị chọc giận và nhanh chóng bỏ qua những phiền toái vặt vãnh.',
    highText:
      'Nhạy cảm với sự bất công hay trì trệ, cơn bức bối dễ bùng lên nhanh khi kỳ vọng hoặc công việc bị cản trở vô lý.'
  },
  N3_Depression: {
    domain: 'N',
    nameVi: 'Dễ chùng tâm trạng',
    description:
      'Xu hướng trải nghiệm những khoảng lặng buồn bã, hụt hẫng động lực hoặc tự trách bản thân dai dẳng sau vấp ngã (ở góc độ nét tính cách, không phải chẩn đoán lâm sàng).',
    lowText:
      'Khả năng đàn hồi tâm trạng tốt, nhanh chóng khép lại chuyện buồn để hướng sự chú ý về phía trước.',
    highText:
      'Nội tâm sâu nặng, dễ bị cảm giác thất vọng hoặc tự phê bình kéo tâm trạng đi xuống lâu hơn sau mỗi biến cố.'
  },
  N4_SelfConsciousness: {
    domain: 'N',
    nameVi: 'E dè, bận tâm đánh giá xã hội',
    description:
      'Mức độ nhạy cảm trước ánh nhìn phán xét của đám đông, cảm giác ngượng ngùng hoặc tự ti khi mắc lỗi nhỏ trước mặt người khác.',
    lowText:
      'Tự nhiên, vững vàng trước đám đông; ít bị lời bàn tán hay sự cố xã giao nhỏ làm ảnh hưởng tới sự tự tin.',
    highText:
      'Nhạy cảm với phản hồi xã hội, dễ ngại ngùng khi bị chú ý bất ngờ và hay suy nghĩ nhiều về ấn tượng mình để lại.'
  },
  N5_Immoderation: {
    domain: 'N',
    nameVi: 'Khó kiềm chế ham muốn tức thời',
    description:
      'Mức độ bị thôi thúc bởi các thói quen giải tỏa ngắn hạn (ăn uống, mua sắm, giải trí quá đà) đặc biệt khi đang căng thẳng cảm xúc.',
    lowText:
      'Kiểm soát xung động tốt, dễ dàng giữ chừng mực sinh hoạt ngay cả khi tâm trạng không thuận lợi.',
    highText:
      'Dễ chiều theo các ham muốn xoa dịu cảm xúc tức thời dù nhận thức rõ bất lợi dài hạn đối với sức khỏe hay kế hoạch cá nhân.'
  },
  N6_Vulnerability: {
    domain: 'N',
    nameVi: 'Dễ quá tải trước áp lực',
    description:
      'Phản ứng của khả năng tư duy và điều hành bản thân khi đối diện khủng hoảng dồn dập hoặc sức ép thời gian khắc nghiệt.',
    lowText:
      'Giữ được sự điềm tĩnh, mạch lạc và khả năng ra quyết định độc lập ngay giữa tâm điểm khủng hoảng.',
    highText:
      'Dễ bị choáng ngợp, rối mạch suy nghĩ khi quá nhiều áp lực ập tới cùng lúc; làm việc tốt hơn nhiều khi có kế hoạch đệm và điểm tựa hỗ trợ.'
  }
};
