import { ContactForm } from "./contact-form";

const jobs = [
  {
    title: "Kỹ sư giám sát công trường",
    team: "Điện, điện nhẹ, HVAC, PCCC",
    type: "Toàn thời gian",
    location: "Hà Nội và công trường dự án",
    summary:
      "Theo dõi tiến độ, chất lượng thi công, phối hợp nhà thầu và báo cáo hiện trường theo kế hoạch dự án.",
    duties: [
      "Giám sát thi công hệ thống M&E theo bản vẽ, tiêu chuẩn kỹ thuật và biện pháp đã phê duyệt.",
      "Kiểm tra vật tư, khối lượng, nhật ký công trường và hỗ trợ nghiệm thu từng giai đoạn.",
      "Phối hợp với chỉ huy trưởng, tư vấn giám sát và các đội thi công để xử lý vướng mắc tại hiện trường."
    ],
    requirements: [
      "Tốt nghiệp chuyên ngành điện, nhiệt lạnh, cấp thoát nước, PCCC hoặc ngành liên quan.",
      "Có kinh nghiệm công trường là lợi thế, chấp nhận đào tạo ứng viên tiềm năng.",
      "Đọc hiểu bản vẽ kỹ thuật, sử dụng AutoCAD và tin học văn phòng cơ bản."
    ]
  },
  {
    title: "Kỹ sư dự án HVAC/PCCC",
    team: "Quản lý kỹ thuật và thi công",
    type: "Toàn thời gian",
    location: "Hà Nội",
    summary:
      "Quản lý hồ sơ kỹ thuật, kế hoạch thi công và phối hợp vận hành dự án HVAC/PCCC từ chuẩn bị đến bàn giao.",
    duties: [
      "Lập tiến độ, bóc tách khối lượng, theo dõi vật tư và hỗ trợ kiểm soát chi phí dự án.",
      "Rà soát shop drawing, hồ sơ nghiệm thu, hồ sơ hoàn công và đề xuất xử lý kỹ thuật.",
      "Làm việc với chủ đầu tư, tư vấn, nhà cung cấp và đội thi công để bảo đảm mục tiêu dự án."
    ],
    requirements: [
      "Có nền tảng HVAC hoặc PCCC, hiểu quy trình triển khai dự án xây dựng.",
      "Kỹ năng tổ chức công việc, giao tiếp hiện trường và xử lý vấn đề tốt.",
      "Ưu tiên ứng viên từng tham gia dự án tòa nhà, trường học, nhà máy hoặc hạ tầng."
    ]
  },
  {
    title: "Kỹ sư thiết kế PCCC",
    team: "Thiết kế kỹ thuật",
    type: "Toàn thời gian",
    location: "Hà Nội",
    summary:
      "Thiết kế hệ thống PCCC cho công trình dân dụng và công nghiệp, phối hợp hồ sơ thẩm duyệt và triển khai thi công.",
    duties: [
      "Thiết kế hệ thống báo cháy, chữa cháy, hút khói và các hạng mục PCCC liên quan.",
      "Tính toán thông số kỹ thuật, lập bản vẽ, thuyết minh và bảng khối lượng.",
      "Phối hợp với bộ phận dự án để giải trình kỹ thuật và cập nhật thay đổi trong quá trình thi công."
    ],
    requirements: [
      "Sử dụng tốt AutoCAD, ưu tiên biết Revit hoặc phần mềm tính toán chuyên ngành.",
      "Nắm tiêu chuẩn, quy chuẩn PCCC hiện hành và quy trình thẩm duyệt cơ bản.",
      "Cẩn thận, có tư duy hệ thống và mong muốn phát triển chuyên sâu trong lĩnh vực PCCC."
    ]
  },
  {
    title: "Trưởng bộ phận thi công M&E",
    team: "Quản lý thi công",
    type: "Toàn thời gian",
    location: "Theo dự án",
    summary:
      "Tổ chức, điều phối và kiểm soát chất lượng thi công M&E, bảo đảm an toàn, tiến độ và tiêu chuẩn bàn giao.",
    duties: [
      "Lập kế hoạch nguồn lực, phân công đội thi công và kiểm soát tiến độ theo mốc cam kết.",
      "Đánh giá rủi ro thi công, kiểm tra chất lượng và tổ chức nghiệm thu nội bộ.",
      "Đào tạo đội nhóm, phối hợp các phòng ban và báo cáo tình trạng dự án cho ban quản lý."
    ],
    requirements: [
      "Có kinh nghiệm quản lý đội thi công M&E tại công trường.",
      "Am hiểu hệ thống điện, HVAC, PCCC và tiêu chuẩn an toàn lao động.",
      "Kỹ năng lãnh đạo nhóm, ra quyết định và phối hợp đa bên tốt."
    ]
  }
];

const benefits = [
  "Thu nhập thỏa thuận theo năng lực, xét điều chỉnh theo hiệu quả công việc.",
  "Tham gia BHXH, BHYT, BHTN và các chế độ nghỉ phép theo quy định.",
  "Cơ hội tham gia dự án thực tế trong lĩnh vực hạ tầng, xây dựng và cơ điện.",
  "Môi trường trẻ, tốc độ cao, có lộ trình đào tạo kỹ thuật và quản lý.",
  "Hỗ trợ công tác phí, trang bị làm việc và phụ cấp theo tính chất dự án.",
  "Hoạt động nội bộ, sinh nhật, thăm hỏi và gắn kết đội ngũ định kỳ."
];

const careerStats = [
  { value: "2017", label: "Năm thành lập" },
  { value: "6", label: "Lĩnh vực hoạt động" },
  { value: "M&E", label: "Năng lực trọng tâm" }
];

const faqs = [
  {
    question: "Ứng viên mới ra trường có thể ứng tuyển không?",
    answer:
      "Có. Một số vị trí kỹ thuật chấp nhận ứng viên tiềm năng và đào tạo thêm tại dự án nếu có nền tảng chuyên ngành phù hợp."
  },
  {
    question: "Công ty có nhận CV qua email không?",
    answer:
      "Có. Ứng viên có thể gửi CV về info@phucangroup.net.vn hoặc dùng form liên hệ trên trang này để mở email ứng tuyển nhanh."
  },
  {
    question: "Địa điểm làm việc cố định hay theo dự án?",
    answer:
      "Khối văn phòng làm việc tại Hà Nội. Các vị trí thi công, giám sát và quản lý dự án có thể làm việc tại công trường theo phân công."
  },
  {
    question: "Quy trình tuyển dụng dự kiến gồm những bước nào?",
    answer:
      "Thông thường gồm sàng lọc hồ sơ, trao đổi với tuyển dụng, phỏng vấn chuyên môn và thống nhất điều kiện nhận việc."
  }
];

const projectImages = [
  {
    src: "https://phucangroup.net.vn/wp-content/uploads/2025/02/TH-Yen-So.jpg",
    alt: "Dự án trường học do Phúc An Group đăng tải",
    title: "Công trình giáo dục"
  },
  {
    src: "https://phucangroup.net.vn/wp-content/uploads/2025/02/PCCC.jpg",
    alt: "Hệ thống PCCC minh họa lĩnh vực hoạt động của Phúc An Group",
    title: "Hệ thống PCCC"
  },
  {
    src: "https://phucangroup.net.vn/wp-content/uploads/2025/02/building-wallpaper-11-1.png",
    alt: "Công trình xây dựng minh họa lĩnh vực hoạt động",
    title: "Xây dựng và M&E"
  }
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Phúc An Group Careers">
          <img
            src="https://phucangroup.net.vn/wp-content/uploads/2025/02/logo-1024x614-1.png"
            alt="Phúc An Group"
          />
          <span>Tuyển dụng</span>
        </a>
        <nav aria-label="Điều hướng chính">
          <a href="#about">Công ty</a>
          <a href="#jobs">Vị trí</a>
          <a href="#benefits">Phúc lợi</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Liên hệ</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Tuyển dụng Phúc An Group</p>
          <h1>Cơ hội nghề nghiệp tại Phúc An Group.</h1>
          <p className="hero-text">
            Phát triển năng lực kỹ thuật cùng đội ngũ dự án trong lĩnh vực xây dựng hạ tầng, cơ điện, HVAC và PCCC.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#jobs">Xem vị trí tuyển dụng</a>
            <a className="secondary-button" href="#contact">Gửi CV</a>
          </div>
          <div className="hero-stats" aria-label="Thông tin nhanh về Phúc An Group">
            {careerStats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-media">
          <img
            src="https://phucangroup.net.vn/wp-content/uploads/2025/02/building-wallpaper-8-1-1.jpg"
            alt="Công trình xây dựng hiện đại"
          />
          <div className="hero-panel">
            <strong>Đội ngũ kỹ thuật dự án</strong>
            <span>Phát triển năng lực trong đầu tư, xây dựng hạ tầng và thi công cơ điện.</span>
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div>
          <p className="section-label">Về công ty</p>
          <h2>Phúc An Group phát triển trong các lĩnh vực xây dựng cần năng lực kỹ thuật vững.</h2>
        </div>
        <div className="about-copy">
          <p>
            Công ty Cổ phần Tập đoàn Phúc An được thành lập năm 2017 với định hướng trở thành công ty đa lĩnh vực trong ngành xây dựng. Từ nền tảng đó, công ty từng bước xây dựng năng lực ở đầu tư, xây dựng hạ tầng, giao thông, thủy lợi và thi công cơ điện.
          </p>
          <p>
            Trang tuyển dụng mẫu này tập trung vào các nhóm vị trí đang phù hợp với định hướng hoạt động của doanh nghiệp: M&E, HVAC, PCCC, điện và quản lý thi công.
          </p>
          <div className="capability-grid">
            <span>Tổng thầu cơ điện</span>
            <span>Điều hòa không khí</span>
            <span>Phòng cháy chữa cháy</span>
            <span>Điện</span>
            <span>Đầu tư</span>
            <span>Xây dựng</span>
          </div>
        </div>
      </section>

      <section className="project-strip" aria-label="Hình ảnh lĩnh vực hoạt động">
        {projectImages.map((image) => (
          <figure key={image.title}>
            <img src={image.src} alt={image.alt} />
            <figcaption>{image.title}</figcaption>
          </figure>
        ))}
      </section>

      <section className="section jobs-section" id="jobs">
        <div className="section-heading">
          <p className="section-label">Vị trí mẫu</p>
          <h2>Các vị trí đang tuyển dụng</h2>
          <p>
            Dữ liệu dưới đây là sample để duyệt giao diện và luồng nội dung. Sau khi có JD chính thức, có thể thay trực tiếp trong danh sách này.
          </p>
        </div>
        <div className="job-list">
          {jobs.map((job) => (
            <article className="job-card" key={job.title}>
              <div className="job-topline">
                <div>
                  <p>{job.team}</p>
                  <h3>{job.title}</h3>
                </div>
                <a href="#contact">Ứng tuyển</a>
              </div>
              <div className="job-meta">
                <span>{job.type}</span>
                <span>{job.location}</span>
                <span>Lương thỏa thuận</span>
              </div>
              <p className="job-summary">{job.summary}</p>
              <div className="jd-grid">
                <div>
                  <h4>Công việc chính</h4>
                  <ul>
                    {job.duties.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Yêu cầu</h4>
                  <ul>
                    {job.requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section benefits-section" id="benefits">
        <div className="section-heading compact">
          <p className="section-label">Phúc lợi</p>
          <h2>Chế độ để đội ngũ yên tâm làm nghề.</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit, index) => (
            <article className="benefit-item" key={benefit}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{benefit}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="section-heading compact">
          <p className="section-label">FAQ</p>
          <h2>Câu hỏi thường gặp</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-card">
          <div className="contact-copy">
            <p className="section-label">Liên hệ</p>
            <h2>Sẵn sàng trao đổi về cơ hội tại Phúc An Group?</h2>
            <p>
              Gửi thông tin ứng tuyển hoặc câu hỏi của bạn. Bộ phận tuyển dụng sẽ phản hồi theo thông tin liên hệ bạn cung cấp.
            </p>
            <address>
              <span>Công ty Cổ phần Tập đoàn Phúc An</span>
              <span>105 Hoàng Văn Thái, P. Khương Trung, Q. Thanh Xuân, Hà Nội</span>
              <a href="tel:02462857565">024 - 6285.7565</a>
              <a href="mailto:info@phucangroup.net.vn">info@phucangroup.net.vn</a>
              <a href="https://phucangroup.net.vn/">phucangroup.net.vn</a>
            </address>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer>
        <span>Phúc An Group Careers</span>
        <a href="#top">Lên đầu trang</a>
      </footer>
    </main>
  );
}
